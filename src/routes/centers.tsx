import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, CalendarDays, Sparkles, Trophy, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SessionRecommender } from "@/components/session-recommender";
import {
  centerFeatures,
  events,
  images,
  pricing,
  pricingNote,
  sessionSteps,
} from "@/data/site";

export const Route = createFileRoute("/centers")({
  head: () => ({
    meta: [
      { title: "Gaming Centers — Book a PlayStation Station | RedHurricane Studio" },
      {
        name: "description",
        content:
          "PlayStation gaming centers by RedHurricane Studio: pay-per-play sessions, memberships, tournaments and group bookings. Transparent timing, fair pricing, squad-ready stations.",
      },
      {
        property: "og:title",
        content: "Gaming Centers — Book a PlayStation Station | RedHurricane Studio",
      },
      {
        property: "og:description",
        content:
          "Pay-per-play PlayStation sessions, memberships, tournaments and group bookings — powered by our own session software.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Gaming Centers — Book a PlayStation Station | RedHurricane Studio",
      },
      {
        name: "twitter:description",
        content:
          "Pay-per-play PlayStation sessions, memberships, tournaments and group bookings.",
      },
    ],
  }),
  component: CentersPage,
});

function CentersPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <img
          src={images.lounge}
          alt="RedHurricane gaming center interior"
          width={1536}
          height={864}
          className="absolute inset-0 -z-10 size-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-background via-background/75 to-background/40" />
        <div className="mx-auto w-full max-w-6xl px-4 py-28 sm:px-6">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-primary">
            RedHu Gaming Centers
          </p>
          <h1 className="max-w-2xl font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            Console gaming, done properly.
          </h1>
          <p className="mt-4 max-w-xl text-lg text-muted-foreground">
            High-definition PlayStation stations, squad-ready seating and session timing you can
            trust. Pay for exactly the time you play — nothing more.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="hero" size="xl">
              <Link to="/contact">
                Reserve a station <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="outline" size="xl">
              <a href="#pricing">See pricing</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
          What's inside the center
        </h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {centerFeatures.map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl border border-border/60 bg-card p-6 transition-colors hover:border-primary/40"
            >
              <BadgeCheck className="size-5 text-primary" />
              <h3 className="mt-3 font-semibold">{feature.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{feature.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Session journey */}
      <section className="border-y border-border/60 bg-card/30">
        <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="max-w-2xl font-display text-3xl font-bold tracking-tight sm:text-4xl">
            From front desk to game over — in six steps.
          </h2>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sessionSteps.map((step) => (
              <li
                key={step.step}
                className="rounded-xl border border-border/60 bg-card p-6 transition-colors hover:border-primary/40"
              >
                <p className="font-display text-2xl font-extrabold text-primary/80">{step.step}</p>
                <h3 className="mt-2 font-semibold">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* AI session recommender */}
      <section className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
        <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-primary">
          <Sparkles className="size-3.5" /> Powered by RedHu AI
        </p>
        <h2 className="max-w-2xl font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Not sure what to play? Let our concierge decide.
        </h2>
        <p className="mt-3 max-w-xl text-muted-foreground">
          Tell us your favourite genres, squad size and budget — we'll match you to the right games
          and the smartest session package.
        </p>
        <div className="mt-8">
          <SessionRecommender />
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="mx-auto w-full max-w-6xl scroll-mt-20 border-t border-border/60 px-4 py-20 sm:px-6">
        <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Simple, time-based pricing
        </h2>
        <p className="mt-3 max-w-xl text-muted-foreground">
          No hidden charges, no confusing packages. You see the price before your session starts.
        </p>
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
      </section>

      {/* Events */}
      <section className="border-y border-border/60 bg-card/30">
        <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            More than walk-in play
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {events.map((event, i) => {
              const icons = [Trophy, CalendarDays, Users] as const;
              const Icon = icons[i] ?? Trophy;
              return (
                <div
                  key={event.title}
                  className="rounded-2xl border border-border/60 bg-card p-7 transition-colors hover:border-primary/50"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex size-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
                      <Icon className="size-5" />
                    </span>
                    <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">
                      {event.tag}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold">{event.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{event.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto w-full max-w-6xl px-4 py-20 text-center sm:px-6">
        <h2 className="mx-auto max-w-2xl font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
          Ready when you are.
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
          Send a booking request with your date, time and squad size — we'll confirm your station.
        </p>
        <Button asChild variant="hero" size="xl" className="mt-8">
          <Link to="/contact">
            Book a station <ArrowRight />
          </Link>
        </Button>
      </section>
    </div>
  );
}
