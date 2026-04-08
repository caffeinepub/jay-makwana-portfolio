import AnimatedSection from "./AnimatedSection";
import ParticleCanvas from "./ParticleCanvas";

const scrollTo = (id: string) => {
  const el = document.querySelector(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
};

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.06 0 0) 0%, oklch(0.09 0.004 258) 50%, oklch(0.06 0 0) 100%)",
      }}
    >
      {/* Particle canvas */}
      <ParticleCanvas />

      {/* Ambient radial glows */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 100%, oklch(0.5 0.15 15 / 0.1) 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 20% 50%, oklch(0.75 0.2 53 / 0.07) 0%, transparent 60%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 40% 30% at 80% 30%, oklch(0.58 0.25 15 / 0.06) 0%, transparent 50%)",
        }}
      />

      {/* Glassmorphic content panel */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-6">
        <div
          className="glassmorphic rounded-2xl px-8 py-14 sm:px-14 sm:py-20 text-center"
          style={{
            background: "oklch(0.09 0.004 258 / 0.45)",
            backdropFilter: "blur(18px)",
            border: "1px solid oklch(0.75 0.2 53 / 0.12)",
            boxShadow:
              "0 0 80px oklch(0.75 0.2 53 / 0.06), 0 40px 80px oklch(0 0 0 / 0.4)",
          }}
        >
          {/* Eye-brow label */}
          <AnimatedSection delay={80}>
            <p className="font-mono text-xs tracking-[0.3em] uppercase text-primary/70 mb-6">
              Creative Portfolio
            </p>
          </AnimatedSection>

          {/* Main headline */}
          <AnimatedSection delay={220}>
            <h1 className="font-display font-bold leading-[1.06] mb-5">
              <span className="block text-2xl sm:text-3xl text-muted-foreground/80 font-normal tracking-wide mb-1">
                Hi, I'm
              </span>
              <span
                className="block text-5xl sm:text-7xl lg:text-8xl text-primary"
                style={{
                  textShadow:
                    "0 0 40px oklch(0.75 0.2 53 / 0.65), 0 0 80px oklch(0.75 0.2 53 / 0.3)",
                }}
              >
                Jay Makwana
              </span>
            </h1>
          </AnimatedSection>

          {/* Roles row */}
          <AnimatedSection delay={380}>
            <div className="flex flex-wrap items-center justify-center gap-0 font-body text-base sm:text-xl text-foreground/90 tracking-wide mb-10">
              <span>Graphic Designer</span>
              <span
                className="mx-3 sm:mx-4 text-primary font-bold text-lg sm:text-2xl"
                style={{ textShadow: "0 0 12px oklch(0.75 0.2 53 / 0.7)" }}
                aria-hidden="true"
              >
                |
              </span>
              <span>AI Creator</span>
              <span
                className="mx-3 sm:mx-4 text-secondary font-bold text-lg sm:text-2xl"
                style={{ textShadow: "0 0 12px oklch(0.5 0.15 15 / 0.7)" }}
                aria-hidden="true"
              >
                |
              </span>
              <span>Digital Marketer</span>
            </div>
          </AnimatedSection>

          {/* CTA buttons */}
          <AnimatedSection delay={520}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                type="button"
                onClick={() => scrollTo("#portfolio")}
                className="px-9 py-4 rounded-lg bg-primary text-primary-foreground font-body font-semibold text-sm tracking-widest uppercase neon-glow-gold hover:bg-primary/90 transition-smooth"
                data-ocid="hero-cta-portfolio"
              >
                View My Work
              </button>
              <button
                type="button"
                onClick={() => scrollTo("#contact")}
                className="px-9 py-4 rounded-lg border-2 border-secondary/70 text-secondary font-body font-semibold text-sm tracking-widest uppercase hover:bg-secondary/10 transition-smooth"
                style={{ boxShadow: "0 0 24px oklch(0.5 0.15 15 / 0.35)" }}
                data-ocid="hero-cta-hire"
              >
                Hire Me
              </button>
            </div>
          </AnimatedSection>
        </div>

        {/* Scroll indicator */}
        <AnimatedSection delay={700}>
          <div className="mt-12 flex flex-col items-center gap-3">
            <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-muted-foreground/50">
              Scroll
            </span>
            <button
              type="button"
              onClick={() => scrollTo("#portfolio")}
              aria-label="Scroll to portfolio"
              className="flex flex-col items-center gap-1 group cursor-pointer"
              data-ocid="hero-scroll-indicator"
            >
              <div className="w-px h-10 bg-gradient-to-b from-primary/60 to-transparent" />
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="text-primary/60 group-hover:text-primary transition-smooth"
                style={{
                  animation: "bounceDown 1.6s ease-in-out infinite",
                }}
              >
                <path d="M12 5v14" />
                <path d="m19 12-7 7-7-7" />
              </svg>
            </button>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
