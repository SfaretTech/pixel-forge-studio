import { Link } from "@tanstack/react-router";
import { MapPin, Zap } from "lucide-react";

const exploreLinks = [
  { label: "Our Games", to: "/games" },
  { label: "Gaming Centers", to: "/centers" },
  { label: "Pricing", to: "/centers" },
  { label: "About the Studio", to: "/about" },
  { label: "Contact & Booking", to: "/contact" },
] as const;

const services = [
  "Pay-per-play PlayStation sessions",
  "Memberships & loyalty perks",
  "Tournaments & community events",
  "Group & birthday packages",
  "Original game development",
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-card/40">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1.2fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-ember">
              <Zap className="size-5 text-primary-foreground" strokeWidth={2.5} />
            </span>
            <span className="font-display text-lg font-extrabold tracking-tight">
              REDHU
              <span className="ml-1.5 align-middle text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground">
                Studio
              </span>
            </span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Red Hurricane Studio builds original games and runs premium PlayStation gaming centers —
            starting in Port Harcourt, Nigeria.
          </p>
          <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="size-4 text-primary" />
            Port Harcourt, Rivers State, Nigeria
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">Explore</h3>
          <ul className="mt-4 space-y-2.5">
            {exploreLinks.map((link) => (
              <li key={link.label}>
                <Link
                  to={link.to}
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">What we do</h3>
          <ul className="mt-4 space-y-2.5">
            {services.map((service) => (
              <li key={service} className="text-sm text-muted-foreground">
                {service}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-border/60">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>© 2026 RedHurricane (RedHu) Studio. All rights reserved.</p>
          <p>Original games · Gaming centers · Studio software</p>
        </div>
      </div>
    </footer>
  );
}
