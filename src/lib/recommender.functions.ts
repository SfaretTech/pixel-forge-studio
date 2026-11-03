import { createOpenAI } from "@ai-sdk/openai";
import { createServerFn, getRequest } from "@tanstack/react-start";
import { NoObjectGeneratedError, Output, streamText } from "ai";
import { z } from "zod";
import { games, pricing } from "@/data/site";
import {
  createLovableAiGatewayRunIdFetch,
  getLovableAiGatewayRunId,
} from "@/lib/ai/run-id";
import { normalizeRecommendation, recommendationSchema } from "@/lib/recommender-schema";

const MODEL = "openai/gpt-6-astra";
const GATEWAY_URL = "https://ai.gateway.lovable.dev/v1";

const catalogSummary = [
  "Games in our catalog:",
  ...games.map(
    (g) =>
      `- slug: ${g.slug} | title: ${g.title} | genre: ${g.genre} | status: ${g.status} | tagline: ${g.tagline} | players: ${g.players} | platforms: ${g.platforms}`,
  ),
  "",
  "Session packages:",
  ...pricing.map(
    (p) => `- ${p.name} | ${p.price} ${p.unit} | ${p.text} | perks: ${p.perks.join("; ")}`,
  ),
].join("\n");

const instructions = `You are the RedHu Session Concierge for RedHurricane Studio, a PlayStation gaming center and game studio in Port Harcourt, Nigeria.

A visitor tells you their favourite genres, group size and budget. Recommend the best fit from ONLY the catalog below: 2 to 3 games (use their exact slugs) and exactly one session package. Write in a warm, confident, playful tone. Every "reason" and "why" must be one or two short sentences grounded in what the visitor said. Add one practical session tip (station choice, squad setup, or extending time). Never invent games, packages or prices outside the catalog.

${catalogSummary}`;

export const getSessionRecommendation = createServerFn({ method: "POST" })
  .inputValidator((input: { genres: string[]; groupSize: number; budget: string; notes?: string }) => {
    if (!input || !Array.isArray(input.genres) || input.genres.length === 0) {
      throw new Error("Pick at least one genre you enjoy.");
    }
    return {
      genres: input.genres.slice(0, 6).map((g) => String(g).slice(0, 60)),
      groupSize: Math.min(8, Math.max(1, Math.round(Number(input.groupSize) || 1))),
      budget: String(input.budget ?? "").slice(0, 80),
      notes: String(input.notes ?? "").slice(0, 400),
    };
  })
  .handler(async ({ data }) => {
    const apiKey = process.env["LOVABLE_API_KEY"];
    if (!apiKey) {
      return { ok: false as const, error: "The AI concierge is not configured yet. Please try again later." };
    }

    const request = getRequest();
    const runIdFetch = createLovableAiGatewayRunIdFetch(getLovableAiGatewayRunId(request));

    try {
      const provider = createOpenAI({
        baseURL: GATEWAY_URL,
        apiKey,
        headers: { "Lovable-API-Key": apiKey, "X-Lovable-AIG-SDK": "vercel-ai-sdk" },
        fetch: runIdFetch.fetch,
      });

      const userPrompt = [
        `Favourite genres: ${data.genres.join(", ")}`,
        `Group size: ${data.groupSize} ${data.groupSize === 1 ? "player" : "players"}`,
        `Budget: ${data.budget || "not specified"}`,
        data.notes ? `Anything else: ${data.notes}` : "",
      ]
        .filter(Boolean)
        .join("\n");

      const result = streamText({
        model: provider.responses(MODEL),
        instructions,
        messages: [{ role: "user", content: userPrompt }],
        output: Output.object({ schema: recommendationSchema }),
        providerOptions: {
          openai: {
            store: false,
            forceReasoning: true,
            reasoningEffort: "low",
            reasoningSummary: "auto",
            include: ["reasoning.encrypted_content"],
          },
        },
      });

      const output = await result.output;
      const parsed = recommendationSchema.parse(output);
      const normalized = normalizeRecommendation(parsed, games.map((g) => g.slug));
      if (!normalized) {
        return { ok: false as const, error: "The concierge could not match your taste to our catalog. Try a different mix of genres." };
      }
      return { ok: true as const, recommendation: normalized };
    } catch (error) {
      if (NoObjectGeneratedError.isInstance(error)) {
        return { ok: false as const, error: "The concierge lost its train of thought. Give it another go." };
      }
      const message = error instanceof Error ? error.message : "Something went wrong.";
      return { ok: false as const, error: `The concierge is unavailable right now: ${message.slice(0, 160)}` };
    }
  });

// Keep zod in the module's type graph for the validator pipeline.
export type RecommendationInput = z.infer<typeof recommendationSchema> extends never ? never : never;
