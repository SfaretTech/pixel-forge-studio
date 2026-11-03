import { describe, expect, it } from "vitest";
import { normalizeRecommendation } from "@/lib/recommender-schema";

const knownSlugs = ["red-deep", "street-league", "rumble-arena"];

const baseRecommendation = {
  recommendedGames: [
    { slug: "red-deep", title: "Red Deep", reason: "Racing at night, your thing." },
    { slug: "rumble-arena", title: "Rumble Arena", reason: "Four-player chaos." },
  ],
  recommendedPackage: {
    name: "Squad Hour",
    price: "₦3,500",
    why: "Four players, one station, one hour.",
  },
  sessionTip: "Book the corner stations for split-screen.",
};

describe("normalizeRecommendation", () => {
  it("keeps only games that exist in the catalog", () => {
    const result = normalizeRecommendation(
      {
        ...baseRecommendation,
        recommendedGames: [
          ...baseRecommendation.recommendedGames,
          { slug: "made-up-game", title: "Made Up", reason: "Does not exist." },
        ],
      },
      knownSlugs,
    );
    expect(result?.recommendedGames.map((g) => g.slug)).toEqual(["red-deep", "rumble-arena"]);
  });

  it("caps game picks at 3", () => {
    const many = [1, 2, 3, 4].map((n) => ({
      slug: "red-deep",
      title: `Red Deep v${n}`,
      reason: "Racing.",
    }));
    const result = normalizeRecommendation(
      { ...baseRecommendation, recommendedGames: many },
      knownSlugs,
    );
    expect(result?.recommendedGames).toHaveLength(3);
  });

  it("returns null when nothing matches the catalog", () => {
    const result = normalizeRecommendation(
      {
        ...baseRecommendation,
        recommendedGames: [{ slug: "nope", title: "Nope", reason: "Unknown." }],
      },
      knownSlugs,
    );
    expect(result).toBeNull();
  });

  it("returns null when the package is incomplete", () => {
    const result = normalizeRecommendation(
      { ...baseRecommendation, recommendedPackage: { name: "", price: "", why: "" } },
      knownSlugs,
    );
    expect(result).toBeNull();
  });
});
