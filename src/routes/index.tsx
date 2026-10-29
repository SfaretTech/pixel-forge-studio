import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Cpu, Gamepad2, Sparkles, Tv } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  games,
  images,
  pillars,
  pricing,
  pricingNote,
  sessionSteps,
  tickerItems,
} from "@/data/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "RedHurricane Studio — Original Games & PlayStation Gaming Centers",
      },
      {
        name: "description",
        content:
          "RedHu (Red Hurricane) Studio builds original video games and runs premium PlayStation gaming centers in Port Harcourt, Nigeria. Book a station, join a tournament, play something new.",
      },
      { property: "og:title", content: "RedHurricane Studio — Original Games & Gaming Centers" },
      {
        property: "og:description",
        content:
          "Original video games plus premium pay-per-play PlayStation gaming centers — Port Harcourt, Nigeria.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "RedHurricane Studio — Original Games & Gaming Centers" },
      {
        name: "twitter:description",
        content: "Original video games plus premium pay-per-play PlayStation gaming centers.",
      },
    ],
  }),
  component: Index,
});

function SectionLabel({ children }: { children: string }) {
  return (
    <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-primary">
      <Sparkles className="size-3.5" />
      {children}
    </p>
  );
}

function Ticker() {
  const row = [...tickerItems, ...tickerItems];
  return (
    <div className="overflow-hidden border-y border-border/60 bg-card/50 py-3">
      <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
        {row.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex items-center gap-8 font-display text-sm font-bold uppercase tracking-[0.2em] text-muted-foreground"
          >
            {item}
            <span className="size-1.5 rounded-full bg-primary" aria-hidden />
          </span>
        ))}
      </div>
    </div>
  );
}

function Index() {
  return (
    <div>
      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <img
          src={images.lounge}
          alt="RedHurricane gaming lounge with PlayStation stations under red lighting"
          width={1536}
          height={864}
          className="absolute inset-0 -z-10 size-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-background via-background/70 to-background/30" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background/80 via-transparent to-transparent" />

        <div className="mx-auto flex min-h-[88vh] w-full max-w-6xl flex-col justify-center px-4 py-24 sm:px-6">
          <Badge
            variant="outline"
            className="mb-6 w-fit gap-2 border-primary/40 bg-primary/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary"
          >
            Port Harcourt · Pilot center 2026
          </Badge>
          <h1 className="max-w-3xl font-display text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            Play harder.
            <br />
            <span className="bg-gradient-to-r from-primary to-ember bg-clip-text text-transparent text-glow">
              Own the arena.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            RedHurricane Studio builds original games and runs the PlayStation gaming centers they
            were born in. Walk in, grab a controller, and play on stations powered by our own
            session software.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button asChild variant="hero" size="xl">
              <Link to="/centers">
                Book a session <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="outline" size="xl">
              <Link to="/games">Explore our games</Link>
            </Button>
          </div>

          <dl className="mt-16 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-xl border border-border/60 bg-border/60 sm:grid-cols-4">
            {[
              ["PS4 · PS5", "Console stations"],
              ["₦1,000/hr", "Pay & play from"],
              ["2026", "Pilot center opens"],
              ["100%", "Original RedHu IP"],
            ].map(([value, label]) => (
              <div key={label} className="bg-background/80 px-4 py-5 backdrop-blur-sm">
                <dt className="sr-only">{label}</dt>
                <dd className="font-display text-xl font-bold text-foreground">{value}</dd>
                <dd className="mt-1 text-xs text-muted-foreground">{label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Ticker />

      {/* Pillars */}
      <section className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
        <SectionLabel>One studio, three engines</SectionLabel>
        <h2 className="max-w-2xl font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Games, centers and the software that runs it all.
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {pillars.map((pillar, i) => {
            const icons = [Gamepad2, Tv, Cpu] as const;
            const Icon = icons[i] ?? Gamepad2;
            return (
              <div
                key={pillar.title}
                className="group rounded-2xl border border-border/60 bg-card p-7 transition-colors hover:border-primary/50"
              >
                <span className="flex size-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{pillar.text}</p>
                <Link
                  to={pillar.cta.to}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-transform group-hover:translate-x-1"
                >
                  {pillar.cta.label} <ArrowRight className="size-4" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* Featured games */}
      <section className="border-y border-border/60 bg-card/30">
        <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <SectionLabel>Original IP</SectionLabel>
              <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Games we're building
              </h2>
            </div>
            <Button asChild variant="ghost" className="text-primary hover:text-primary">
              <Link to="/games">
                All games <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {games.map((game) => (
              <Link
                key={game.slug}
                to="/games"
                className="group overflow-hidden rounded-2xl border border-border/60 bg-card transition-colors hover:border-primary/50"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={game.image}
                    alt={`${game.title} key art`}
                    width={1600}
                    height={912}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-background/80 px-3 py-1 text-xs font-semibold text-primary backdrop-blur">
                    {game.status}
                  </span>
                </div>
                <div className="p-6">
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                    {game.genre}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-bold">{game.title}</h3>
                  <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{game.tagline}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How a session works */}
      <section className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
        <SectionLabel>Fair play, every time</SectionLabel>
        <h2 className="max-w-2xl font-display text-3xl font-bold tracking-tight sm:text-4xl">
          How a RedHu session works
        </h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sessionSteps.map((step) => (
            <div
              key={step.step}
              className="rounded-xl border border-border/60 bg-card p-6 transition-colors hover:border-primary/40"
            >
              <p className="font-display text-2xl font-extrabold text-primary/80">{step.step}</p>
              <h3 className="mt-2 font-semibold">{step.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing preview */}
      <section className="border-y border-border/60 bg-card/30">
        <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
          <SectionLabel>Straightforward pricing</SectionLabel>
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Pay for time. Play everything.
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {pricing.map((tier) => (
              <div
                key={tier.name}
                className={
                  tier.featured
                    ? "relative rounded-2xl border border-primary/60 bg-gradient-to-b from-primary/15 to-card p-7 shadow-[0_20px_60px_-30px_var(--color-primary)]"
                    : "rounded-2xl border border-border/60 bg-card p-7"
                }
              >
                {tier.featured && (
                  <span className="absolute -top-3 left-6 rounded-full bg-gradient-to-r from-primary to-ember px-3 py-1 text-xs font-bold text-primary-foreground">
                    Most popular
                  </span>
                )}
                <h3 className="font-display text-lg font-bold">{tier.name}</h3>
                <p className="mt-3 font-display text-3xl font-extrabold">{tier.price}</p>
                <p className="text-xs text-muted-foreground">{tier.unit}</p>
                <p className="mt-3 text-sm text-muted-foreground">{tier.text}</p>
                <ul className="mt-4 space-y-1.5 text-sm text-muted-foreground">
                  {tier.perks.map((perk) => (
                    <li key={perk} className="flex gap-2">
                      <span className="text-primary">▸</span>
                      {perk}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs text-muted-foreground">{pricingNote}</p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative isolate overflow-hidden">
        <div className="hairline-grid absolute inset-0 -z-10 opacity-40" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background via-primary/5 to-background" />
        <div className="mx-auto w-full max-w-6xl px-4 py-24 text-center sm:px-6">
          <h2 className="mx-auto max-w-2xl font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            Your station is <span className="text-primary text-glow">waiting.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Reserve ahead or walk in. Squad nights, tournaments and birthday takeovers — we run it
            all.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild variant="hero" size="xl">
              <Link to="/contact">Book your session</Link>
            </Button>
            <Button asChild variant="outline" size="xl">
              <Link to="/about">Meet the studio</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
