import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Clock, MapPin, MessageCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { contactTopics, faqs } from "@/data/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Booking — RedHurricane Studio" },
      {
        name: "description",
        content:
          "Book a PlayStation session, plan a tournament or a birthday takeover, or talk game development with RedHurricane Studio in Port Harcourt, Nigeria.",
      },
      { property: "og:title", content: "Contact & Booking — RedHurricane Studio" },
      {
        property: "og:description",
        content: "Book a session, plan an event or talk game development with RedHurricane Studio.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Contact & Booking — RedHurricane Studio" },
      {
        name: "twitter:description",
        content: "Book a session, plan an event or talk game development with RedHurricane Studio.",
      },
    ],
  }),
  component: ContactPage,
});

type Status = "idle" | "sending" | "success" | "error";

function ContactPage() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [topic, setTopic] = useState("");
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    setError("");

    try {
      const res = await fetch("/api/public/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, topic }),
      });
      const out = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;

      if (res.ok && out?.ok) {
        setStatus("success");
      } else {
        setError(out?.error ?? "Something went wrong. Please try again.");
        setStatus("error");
      }
    } catch {
      setError("Network trouble — please check your connection and try again.");
      setStatus("error");
    }
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-primary">
        Contact & booking
      </p>
      <h1 className="max-w-2xl font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
        Let's get you playing.
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
        Book a station, plan a tournament night or a birthday takeover, or talk game development.
        Every message lands directly with the studio team.
      </p>

      <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.3fr]">
        {/* Info column */}
        <div className="space-y-5">
          <div className="rounded-2xl border border-border/60 bg-card p-6">
            <MapPin className="size-5 text-primary" />
            <h2 className="mt-3 font-semibold">Where to find us</h2>
            <p className="mt-1.5 text-sm text-muted-foreground">
              First gaming center — Port Harcourt, Rivers State, Nigeria. Exact address announced
              with the pilot launch.
            </p>
          </div>
          <div className="rounded-2xl border border-border/60 bg-card p-6">
            <Clock className="size-5 text-primary" />
            <h2 className="mt-3 font-semibold">Opening hours</h2>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Monday – Sunday · 10:00 – 22:00. Extended hours on tournament nights.
            </p>
          </div>
          <div className="rounded-2xl border border-border/60 bg-card p-6">
            <MessageCircle className="size-5 text-primary" />
            <h2 className="mt-3 font-semibold">Faster reply?</h2>
            <p className="mt-1.5 text-sm text-muted-foreground">
              WhatsApp is the quickest channel for bookings and quick questions — or send the form
              and we'll get back to you.
            </p>
          </div>

          {/* FAQ */}
          <div className="pt-4">
            <h2 className="font-display text-lg font-bold">Quick answers</h2>
            <div className="mt-4 space-y-2">
              {faqs.map((faq) => (
                <details
                  key={faq.q}
                  className="group rounded-xl border border-border/60 bg-card px-5 py-4"
                >
                  <summary className="cursor-pointer list-none text-sm font-semibold marker:hidden">
                    <span className="mr-2 text-primary transition-transform group-open:rotate-90 inline-block">
                      ▸
                    </span>
                    {faq.q}
                  </summary>
                  <p className="mt-2.5 pl-5 text-sm leading-relaxed text-muted-foreground">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>

        {/* Form column */}
        <div className="rounded-2xl border border-border/60 bg-card p-7 sm:p-9">
          {status === "success" ? (
            <div className="flex h-full min-h-[420px] flex-col items-center justify-center text-center">
              <CheckCircle2 className="size-14 text-primary" />
              <h2 className="mt-5 font-display text-2xl font-bold">Message received!</h2>
              <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                Your enquiry is with the studio team right now. We'll reply using the contact
                details you shared — usually within a few hours during opening times.
              </p>
              <Button
                variant="outline"
                className="mt-7"
                onClick={() => {
                  setStatus("idle");
                  setForm({ name: "", email: "", phone: "", message: "" });
                  setTopic("");
                }}
              >
                Send another message
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Full name *</Label>
                  <Input
                    id="name"
                    required
                    minLength={2}
                    maxLength={80}
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Ada Wokoma"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    required
                    maxLength={120}
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone / WhatsApp</Label>
                  <Input
                    id="phone"
                    type="tel"
                    maxLength={30}
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+234 ..."
                  />
                </div>
                <div className="space-y-2">
                  <Label>What's this about? *</Label>
                  <Select value={topic} onValueChange={setTopic} required>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Choose a topic" />
                    </SelectTrigger>
                    <SelectContent>
                      {contactTopics.map((t) => (
                        <SelectItem key={t} value={t}>
                          {t}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Message *</Label>
                <Textarea
                  id="message"
                  required
                  minLength={10}
                  maxLength={2000}
                  rows={6}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us the date, time, squad size — or the idea you want to build."
                />
              </div>

              {status === "error" && (
                <p className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">
                  {error}
                </p>
              )}

              <Button type="submit" variant="hero" size="xl" className="w-full" disabled={status === "sending"}>
                {status === "sending" ? (
                  "Sending..."
                ) : (
                  <>
                    Send message <Send />
                  </>
                )}
              </Button>
              <p className="text-center text-xs text-muted-foreground">
                By sending, you agree to be contacted about this enquiry. We never share your
                details.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
