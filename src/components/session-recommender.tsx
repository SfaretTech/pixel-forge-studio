import { useServerFn } from "@tanstack/react-start";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Loader2, Sparkles, Wand2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { getSessionRecommendation } from "@/lib/recommender.functions";
import type { Recommendation } from "@/lib/recommender-schema";

const GENRE_OPTIONS = [
  "Racing",
  "Football",
  "Fighting",
  "Party & multiplayer",
  "Shooter",
  "Adventure",
  "Sports",
  "Rhythm & music",
];

const BUDGET_OPTIONS = [
  "Under ₦1,000",
  "₦1,000 – ₦2,700",
  "₦2,700 – ₦3,500",
  "₦3,500+",
];

export function SessionRecommender() {
  const getRecommendation = useServerFn(getSessionRecommendation);

  const [genres, setGenres] = useState<string[]>([]);
  const [groupSize, setGroupSize] = useState(2);
  const [budget, setBudget] = useState<string>(BUDGET_OPTIONS[1] ?? BUDGET_OPTIONS[0]);
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Recommendation | null>(null);

  const toggleGenre = (genre: string) => {
    setGenres((prev) =>
      prev.includes(genre) ? prev.filter((g) => g !== genre) : [...prev, genre].slice(0, 6),
    );
  };

  const submit = async () => {
    if (!genres.length) {
      setError("Pick at least one genre you enjoy.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const response = await getRecommendation({ data: { genres, groupSize, budget, notes } });
      if (response.ok) {
        setResult(response.recommendation);
      } else {
        setError(response.error);
      }
    } catch {
      setError("The concierge is unreachable right now. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const chip = (active: boolean) =>
    `rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
      active
        ? "border-primary bg-primary/15 text-primary"
        : "border-border/60 bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
    }`;

  return (
    <div className="rounded-2xl border border-primary/30 bg-card p-6 sm:p-8">
      <div className="flex items-center gap-2">
        <span className="flex size-9 items-center justify-center rounded-xl bg-primary/15 text-primary">
          <Wand2 className="size-4.5" />
        </span>
        <div>
          <h3 className="font-display text-lg font-bold">Tell us how you play</h3>
          <p className="text-xs text-muted-foreground">
            AI-powered picks from our own games and packages.
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-5">
        <div>
          <p className="mb-2 text-sm font-semibold">Favourite genres</p>
          <div className="flex flex-wrap gap-2">
            {GENRE_OPTIONS.map((genre) => (
              <button key={genre} type="button" onClick={() => toggleGenre(genre)} className={chip(genres.includes(genre))}>
                {genre}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="reco-group-size" className="mb-2 block text-sm font-semibold">
              Group size
            </label>
            <select
              id="reco-group-size"
              value={groupSize}
              onChange={(e) => setGroupSize(Number(e.target.value))}
              className="w-full rounded-lg border border-border/60 bg-background px-3 py-2.5 text-sm outline-none focus:border-primary"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? "player" : "players"}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="reco-budget" className="mb-2 block text-sm font-semibold">
              Budget
            </label>
            <select
              id="reco-budget"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="w-full rounded-lg border border-border/60 bg-background px-3 py-2.5 text-sm outline-none focus:border-primary"
            >
              {BUDGET_OPTIONS.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="reco-notes" className="mb-2 block text-sm font-semibold">
            Anything else? <span className="font-normal text-muted-foreground">(optional)</span>
          </label>
          <textarea
            id="reco-notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={2}
            maxLength={400}
            placeholder="e.g. We love FIFA rivalries and want a birthday treat for a friend."
            className="w-full resize-none rounded-lg border border-border/60 bg-background px-3 py-2.5 text-sm outline-none placeholder:text-muted-foreground/60 focus:border-primary"
          />
        </div>
      </div>

      <Button onClick={submit} disabled={loading} variant="hero" className="mt-6 w-full sm:w-auto">
        {loading ? (
          <>
            <Loader2 className="animate-spin" /> Finding your session…
          </>
        ) : (
          <>
            <Sparkles /> Get my recommendation
          </>
        )}
      </Button>

      {error && (
        <p role="alert" className="mt-4 rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {error}
        </p>
      )}

      {result && (
        <div className="mt-8 space-y-4">
          <div className="rounded-xl border border-primary/40 bg-gradient-to-b from-primary/15 to-card p-5">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">Best package for you</p>
            <p className="mt-2 font-display text-2xl font-extrabold">{result.recommendedPackage.name}</p>
            <p className="text-sm text-muted-foreground">{result.recommendedPackage.price}</p>
            <p className="mt-2 text-sm leading-relaxed">{result.recommendedPackage.why}</p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {result.recommendedGames.map((game) => (
              <div key={game.slug} className="rounded-xl border border-border/60 bg-background/60 p-4">
                <p className="text-xs font-bold uppercase tracking-widest text-primary/80">Play this</p>
                <h4 className="mt-1 font-display font-bold">{game.title}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{game.reason}</p>
              </div>
            ))}
          </div>

          {result.sessionTip && (
            <p className="rounded-xl bg-muted/60 px-4 py-3 text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">Tip:</span> {result.sessionTip}
            </p>
          )}

          <Button asChild variant="outline">
            <Link to="/contact">
              Book this session <ArrowRight />
            </Link>
          </Button>
        </div>
      )}
    </div>
  );
}
