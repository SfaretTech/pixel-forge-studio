import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Compass, Eye, Flag, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { phases, teamRoles } from "@/data/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — RedHurricane Studio" },
      {
        name: "description",
        content:
          "RedHurricane (RedHu) Studio combines original game development with premium PlayStation gaming centers, starting in Port Harcourt, Nigeria. Vision, mission and roadmap.",
      },
      { property: "og:title", content: "About — RedHurricane Studio" },
      {
        property: "og:description",
        content:
          "Original game development plus premium PlayStation gaming centers — Port Harcourt, Nigeria.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "About — RedHurricane Studio" },
      {
        name: "twitter:description",
        content: "Original game development plus premium PlayStation gaming centers.",
      },
    ],
  }),
  component: AboutPage,
});

const values = [
  {
    icon: Eye,
    title: "Vision",
    text: "A recognized gaming brand that combines original interactive entertainment, accessible gaming spaces and reliable gaming technology.",
  },
  {
    icon: Compass,
    title: "Mission",
    text: "Develop engaging games and deliver affordable, well-managed gaming experiences through centers powered by modern software.",
  },
  {
    icon: ShieldCheck,
    title: "How we operate",
    text: "Transparent time-based pricing, logged sessions, fair rules and equipment treated like the investment it is.",
  },
];

function AboutPage() {
  return (
    <div>
      <section className="mx-auto w-full max-w-6xl px-4 pt-20 sm:px-6">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-primary">
          The studio
        </p>
        <h1 className="max-w-3xl font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
          A game studio and a gaming company — on purpose.
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          RedHu (Red Hurricane) Studio pairs two operations that make each other stronger: original
          game development, and physical gaming centers where people pay to play. The centers
          generate revenue today; the games and our studio software build the brand tomorrow.
        </p>
      </section>

      {/* Values */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-5 md:grid-cols-3">
          {values.map((value) => (
            <div
              key={value.title}
              className="rounded-2xl border border-border/60 bg-card p-7 transition-colors hover:border-primary/50"
            >
              <span className="flex size-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
                <value.icon className="size-5" />
              </span>
              <h2 className="mt-5 font-display text-xl font-bold">{value.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{value.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Roadmap */}
      <section className="border-y border-border/60 bg-card/30">
        <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
          <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-primary">
            <Flag className="size-3.5" /> The plan
          </p>
          <h2 className="max-w-2xl font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Prove one center. Then scale what works.
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {phases.map((phase, i) => (
              <div
                key={phase.phase}
                className="relative rounded-2xl border border-border/60 bg-card p-7 transition-colors hover:border-primary/50"
              >
                <span className="absolute right-6 top-6 font-display text-4xl font-extrabold text-foreground/5">
                  0{i + 1}
                </span>
                <p className="text-xs font-bold uppercase tracking-widest text-primary">
                  {phase.phase} · {phase.window}
                </p>
                <h3 className="mt-2 font-display text-xl font-bold">{phase.title}</h3>
                <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                  {phase.points.map((point) => (
                    <li key={point} className="flex gap-2">
                      <span className="text-primary">▸</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
          The crew behind the hurricane
        </h2>
        <p className="mt-3 max-w-xl text-muted-foreground">
          A lean team where every role earns its keep. Some hats get shared at launch — the
          mission never does.
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {teamRoles.map((member) => (
            <div
              key={member.role}
              className="rounded-xl border border-border/60 bg-card p-6 transition-colors hover:border-primary/40"
            >
              <h3 className="font-semibold">{member.role}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{member.focus}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border/60 bg-card/30">
        <div className="mx-auto w-full max-w-6xl px-4 py-20 text-center sm:px-6">
          <h2 className="mx-auto max-w-2xl font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Investors, partners and players — let's talk.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            We're building in stages with real numbers behind every decision. Reach out and be part
            of the launch.
          </p>
          <Button asChild variant="hero" size="xl" className="mt-8">
            <Link to="/contact">
              Get in touch <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
