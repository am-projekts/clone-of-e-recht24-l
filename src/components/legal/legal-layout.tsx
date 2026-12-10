import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

export function LegalLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-5">
          <Link
            to="/"
            className="flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-primary"
          >
            <span aria-hidden className="inline-block h-2.5 w-2.5 rounded-sm bg-primary" />
            PixelFabrik24
          </Link>
          <nav className="flex items-center gap-5 text-sm">
            <Link
              to="/impressum"
              activeProps={{ className: "text-primary font-medium" }}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Impressum
            </Link>
            <Link
              to="/datenschutz"
              activeProps={{ className: "text-primary font-medium" }}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Datenschutz
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-border bg-background/80">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 px-6 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} PixelFabrik24</p>
          <nav className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link to="/impressum" className="transition-colors hover:text-foreground">
              Impressum
            </Link>
            <Link to="/datenschutz" className="transition-colors hover:text-foreground">
              Datenschutzerklärung
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
