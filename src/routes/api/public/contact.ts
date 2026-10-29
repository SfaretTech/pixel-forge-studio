import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2).max(80),
  email: z.string().email().max(120),
  phone: z.string().max(30).optional().or(z.literal("")),
  topic: z.string().min(2).max(60),
  message: z.string().min(10).max(2000),
});

function buildMessageText(d: {
  name: string;
  email: string;
  phone?: string | undefined;
  topic: string;
  message: string;
}) {
  return [
    "🎮 New RedHu Studio enquiry",
    `Topic: ${d.topic}`,
    `Name: ${d.name}`,
    `Email: ${d.email}`,
    d.phone ? `Phone: ${d.phone}` : null,
    "",
    d.message,
  ]
    .filter((line) => line !== null)
    .join("\n");
}

export const Route = createFileRoute("/api/public/contact")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const token = process.env["LARK_BOT_TOKEN"];
        if (!token) {
          return Response.json(
            {
              ok: false,
              error:
                "Messaging isn't set up on our side yet. Please try again later or reach us on WhatsApp.",
            },
            { status: 503 },
          );
        }

        let payload: unknown;
        try {
          payload = await request.json();
        } catch {
          return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
        }

        const parsed = contactSchema.safeParse(payload);
        if (!parsed.success) {
          return Response.json(
            { ok: false, error: "Please complete every required field before sending." },
            { status: 400 },
          );
        }

        try {
          const res = await fetch(`https://open.larksuite.com/open-apis/bot/v2/hook/${token}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              msg_type: "text",
              content: { text: buildMessageText(parsed.data) },
            }),
          });
          const out = (await res.json().catch(() => null)) as { code?: number } | null;

          if (!res.ok || !out || out.code !== 0) {
            console.error("Lark webhook delivery failed", res.status);
            return Response.json(
              { ok: false, error: "We couldn't deliver your message just now. Please try again shortly." },
              { status: 502 },
            );
          }

          return Response.json({ ok: true });
        } catch (err) {
          console.error("Lark webhook request error", err);
          return Response.json(
            { ok: false, error: "Network trouble on our side. Please try again shortly." },
            { status: 502 },
          );
        }
      },
    },
  },
});
