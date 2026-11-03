import { z } from "zod";

// Client-safe schema + normalization shared by the server function, the UI and tests.

export const recommendationSchema = z.object({
  recommendedGames: z.array(
    z.object({
      slug: z.string(),
      title: z.string(),
      reason: z.string(),
    }),
  ),
  recommendedPackage: z.object({
    name: z.string(),
    price: z.string(),
    why: z.string(),
  }),
  sessionTip: z.string(),
});

export type Recommendation = z.infer<typeof recommendationSchema>;

/**
 * Clamp a model-generated recommendation back onto the real catalog:
 * only known game slugs, at most 3 picks, non-empty strings everywhere.
 */
export function normalizeRecommendation(
  raw: Recommendation,
  knownSlugs: readonly string[],
): Recommendation | null {
  const games = raw.recommendedGames
    .filter((g) => knownSlugs.includes(g.slug) && g.title.trim() && g.reason.trim())
    .slice(0, 3)
    .map((g) => ({ slug: g.slug, title: g.title.trim(), reason: g.reason.trim() }));

  const pkg = raw.recommendedPackage;
  if (!games.length || !pkg?.name?.trim() || !pkg?.price?.trim() || !pkg?.why?.trim()) {
    return null;
  }

  return {
    recommendedGames: games,
    recommendedPackage: { name: pkg.name.trim(), price: pkg.price.trim(), why: pkg.why.trim() },
    sessionTip: (raw.sessionTip ?? "").trim(),
  };
}
