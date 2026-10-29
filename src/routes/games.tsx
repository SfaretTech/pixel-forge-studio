import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Code2, Gamepad2, PenTool, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { games } from "@/data/site";

export const Route = createFileRoute("/games")({
  head: () => ({
    meta: [
      { title: "Our Games — RedHurricane Studio" },
      {
        name: "description",
        content:
          "Original games built by RedHurricane Studio: Red Deep street racing, Street League football and Rumble Arena — plus how our development pipeline works.",
      },
      { property: "og:title", content: "Our Games — RedHurricane Studio" },
      {
        property: "og:description",
        content: "Original games built by RedHurricane Studio, from street racing to party brawlers.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Our Games — RedHurricane Studio" },
      {
        name: "twitter:description",
        content: "Original games built by RedHurricane Studio, from street racing to party brawlers.",
      },
    ],
  }),
  component: GamesPage,
});

const pipeline = [
  { icon: PenTool, title: "Concept & design", text: "Every title starts as a scoped design document and a playable idea." },
  { icon: Code2, title: "Prototype", text: "We build a rough, playable core loop and test it fast." },
  { icon: Users, title: "Player testing", text: "Real customers in our centers play it before we invest further." },
  { icon: Gamepad2, title: "Production & launch", text: "Full development, QA, and a launch on center stations first." },
];

function GamesPage() {
  const featured = games[0]!;
  const rest = games.slice(1);

  return (
    <div>
      <section className="mx-auto w-full max-w-6xl px-4 pt-20 sm:px-6">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-primary">
          Original IP
        </p>
        <h1 className="max-w-2xl font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
          Games built where they're played.
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Our centers aren't just where people play other people's games — they're our testing
          ground. Every RedHu title is tuned on real players before it goes any further.
        </p>
      </section>

      {/* Featured game */}
      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid overflow-hidden rounded-3xl border border-border/60 bg-card lg:grid-cols-2">
          <div className="relative min-h-[280px]">
            <img
              src={featured.image}
              alt={`${featured.title} key art`}
              width={1600}
              height={912}
              loading="lazy"
              className="absolute inset-0 size-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center p-8 sm:p-12">
            <div className="flex flex-wrap items-center gap-3">
              <Badge className="bg-primary/15 text-primary hover:bg-primary/25">
                {featured.status}
              </Badge>
              <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                {featured.genre}
              </span>
            </div>
            <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight">
              {featured.title}
            </h2>
            <p className="mt-2 font-display text-lg font-semibold text-primary">{featured.tagline}</p>
            <p className="mt-4 leading-relaxed text-muted-foreground">{featured.description}</p>
            <dl className="mt-6 flex gap-8">
              <div>
                <dt className="text-xs uppercase tracking-wider text-muted-foreground">Players</dt>
                <dd className="mt-1 text-sm font-semibold">{featured.players}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-muted-foreground">Platforms</dt>
                <dd className="mt-1 max-w-[220px] text-sm font-semibold">{featured.platforms}</dd>
              </div>
            </dl>
            <div className="mt-8">
              <Button asChild variant="hero">
                <Link to="/contact">
                  Playtest with us <ArrowRight />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Other games */}
      <section className="mx-auto w-full max-w-6xl px-4 pb-14 sm:px-6">
        <div className="grid gap-6 md:grid-cols-2">
          {rest.map((game) => (
            <div
              key={game.slug}
              className="group overflow-hidden rounded-2xl border border-border/60 bg-card transition-colors hover:border-primary/50"
            >
              <div className="relative aspect-[16/9] overflow-hidden">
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
              <div className="p-7">
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                  {game.genre}
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-bold">{game.title}</h3>
                <p className="mt-1 font-display text-sm font-semibold text-primary">{game.tagline}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {game.description}
                </p>
                <p className="mt-4 text-xs text-muted-foreground">
                  {game.players} · {game.platforms}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pipeline */}
      <section className="border-y border-border/60 bg-card/30">
        <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-primary">
            How we build
          </p>
          <h2 className="max-w-2xl font-display text-3xl font-bold tracking-tight sm:text-4xl">
            A disciplined pipeline, from idea to arcade floor.
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {pipeline.map((stage, i) => (
              <div
                key={stage.title}
                className="rounded-xl border border-border/60 bg-card p-6 transition-colors hover:border-primary/40"
              >
                <div className="flex items-center justify-between">
                  <span className="flex size-10 items-center justify-center rounded-lg bg-primary/15 text-primary">
                    <stage.icon className="size-5" />
                  </span>
                  <span className="font-display text-sm font-bold text-muted-foreground">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-4 font-semibold">{stage.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{stage.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto w-full max-w-6xl px-4 py-20 text-center sm:px-6">
        <h2 className="mx-auto max-w-2xl font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
          Want your game built — or built with us?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
          We take on contract development, design and technical partnerships where the fit is
          right. Tell us what you're dreaming about.
        </p>
        <Button asChild variant="hero" size="xl" className="mt-8">
          <Link to="/contact">
            Start a conversation <ArrowRight />
          </Link>
        </Button>
      </section>
    </div>
  );
}
