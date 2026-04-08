import type { ReactNode } from "react";
import Navbar from "./Navbar";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <main>{children}</main>

      <footer className="bg-card border-t border-border/40 py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center">
              <span className="font-display font-bold text-primary text-xs">
                JM
              </span>
            </div>
            <span className="font-display text-foreground font-semibold tracking-wide">
              Jay Makwana
            </span>
          </div>

          <p className="text-muted-foreground text-sm text-center">
            &copy; {year}. Built with love using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline transition-smooth"
            >
              caffeine.ai
            </a>
          </p>

          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span>Graphic Designer</span>
            <span className="text-primary">✦</span>
            <span>AI Creator</span>
            <span className="text-secondary">◈</span>
            <span>Digital Marketer</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
