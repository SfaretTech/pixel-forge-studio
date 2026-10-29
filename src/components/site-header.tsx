import { useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Games", to: "/games" },
  { label: "Gaming Centers", to: "/centers" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="group flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="flex size-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-ember shadow-[0_6px_20px_-6px_var(--color-primary)]">
            <Zap className="size-5 text-primary-foreground" strokeWidth={2.5} />
          </span>
          <span className="font-display text-lg font-extrabold tracking-tight">
            REDHU
            <span className="ml-1.5 align-middle text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground">
              Studio
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={cn(
                "rounded-md px-3 py-2 text-sm font-medium transition-colors hover:text-foreground",
                pathname.startsWith(link.to) ? "text-primary" : "text-muted-foreground",
              )}
            >
              {link.label}
            </Link>
          ))}
          <Button asChild variant="hero" className="ml-3">
            <Link to="/centers">Book a session</Link>
          </Button>
        </nav>

        <button
          className="flex size-10 items-center justify-center rounded-md text-foreground md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border/60 bg-background px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-md px-3 py-2.5 text-sm font-medium",
                  pathname.startsWith(link.to) ? "bg-accent text-primary" : "text-muted-foreground",
                )}
              >
                {link.label}
              </Link>
            ))}
            <Button asChild variant="hero" className="mt-2">
              <Link to="/centers" onClick={() => setOpen(false)}>
                Book a session
              </Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
