import AnimatedSection from "./AnimatedSection";

const skills = [
  "Photoshop",
  "Illustrator",
  "AI Tools",
  "Canva",
  "After Effects",
  "Midjourney",
  "Stable Diffusion",
  "Brand Identity",
];

const stats = [
  { value: "5+", label: "Years Experience" },
  { value: "100+", label: "Projects Delivered" },
  { value: "50+", label: "Happy Clients" },
  { value: "100%", label: "Satisfaction Rate" },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <AnimatedSection className="text-center mb-16">
          <p className="font-mono text-xs text-primary tracking-[0.25em] uppercase mb-3">
            Who I Am
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-foreground">
            About{" "}
            <span
              className="text-primary"
              style={{ textShadow: "0 0 30px oklch(0.75 0.2 53 / 0.55)" }}
            >
              Me
            </span>
          </h2>
          {/* Gold accent divider */}
          <div className="flex items-center justify-center gap-3 mt-5">
            <div
              className="h-px w-16"
              style={{
                background:
                  "linear-gradient(to right, transparent, oklch(0.75 0.2 53 / 0.7))",
              }}
            />
            <div
              className="w-2 h-2 rotate-45 border border-primary/70"
              style={{ boxShadow: "0 0 8px oklch(0.75 0.2 53 / 0.6)" }}
            />
            <div
              className="h-px w-16"
              style={{
                background:
                  "linear-gradient(to left, transparent, oklch(0.75 0.2 53 / 0.7))",
              }}
            />
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
          {/* Left: stylized decorative element with initials */}
          <AnimatedSection direction="left">
            <div className="relative max-w-md mx-auto lg:mx-0">
              <div
                className="rounded-2xl border border-primary/20 flex items-center justify-center aspect-[4/5]"
                style={{
                  background:
                    "radial-gradient(ellipse at 30% 30%, oklch(0.18 0.04 53 / 0.7) 0%, oklch(0.10 0.01 258 / 0.9) 50%, oklch(0.06 0 0 / 1) 100%)",
                  boxShadow:
                    "0 0 60px oklch(0.75 0.2 53 / 0.15), 0 30px 60px oklch(0 0 0 / 0.4)",
                }}
              >
                {/* Outer ring */}
                <div
                  className="relative flex items-center justify-center"
                  style={{ width: 220, height: 220 }}
                >
                  <div
                    className="absolute inset-0 rounded-full border-2 border-primary/30 animate-spin"
                    style={{ animationDuration: "12s" }}
                  />
                  <div
                    className="absolute inset-4 rounded-full border border-primary/15"
                    style={{
                      background:
                        "radial-gradient(circle, oklch(0.20 0.05 53 / 0.4) 0%, transparent 70%)",
                    }}
                  />
                  {/* Corner dots on outer ring */}
                  {[0, 90, 180, 270].map((deg) => (
                    <div
                      key={deg}
                      className="absolute w-2.5 h-2.5 rounded-full bg-primary/70"
                      style={{
                        boxShadow: "0 0 8px oklch(0.75 0.2 53 / 0.8)",
                        top: "50%",
                        left: "50%",
                        transform: `rotate(${deg}deg) translateY(-108px) translateX(-50%)`,
                      }}
                    />
                  ))}
                  {/* Initials */}
                  <div className="relative z-10 text-center select-none">
                    <span
                      className="font-display font-bold leading-none"
                      style={{
                        fontSize: "5.5rem",
                        color: "oklch(0.75 0.2 53)",
                        textShadow:
                          "0 0 40px oklch(0.75 0.2 53 / 0.7), 0 0 80px oklch(0.75 0.2 53 / 0.3)",
                      }}
                    >
                      JM
                    </span>
                    <p
                      className="font-mono text-xs tracking-[0.3em] uppercase mt-1"
                      style={{ color: "oklch(0.75 0.2 53 / 0.6)" }}
                    >
                      Creative Designer
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating experience badge */}
              <div
                className="absolute -bottom-5 -right-4 glassmorphic border border-primary/40 rounded-xl px-5 py-3 neon-glow-gold"
                style={{ zIndex: 10 }}
              >
                <span className="font-display text-primary font-bold text-2xl">
                  5+
                </span>
                <p className="font-mono text-xs text-muted-foreground tracking-wider mt-0.5">
                  Years Creating
                </p>
              </div>

              {/* Decorative corner accent */}
              <div
                className="absolute -top-3 -left-3 w-14 h-14 rounded-lg border border-primary/20 pointer-events-none"
                style={{ boxShadow: "0 0 20px oklch(0.75 0.2 53 / 0.1)" }}
              />
            </div>
          </AnimatedSection>

          {/* Right: bio + skills + stats */}
          <AnimatedSection direction="right" className="space-y-8">
            {/* Bio */}
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-4 leading-snug">
                Blending Craft &{" "}
                <span
                  className="text-primary"
                  style={{ textShadow: "0 0 25px oklch(0.75 0.2 53 / 0.5)" }}
                >
                  AI Creativity
                </span>
              </h3>
              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                I'm{" "}
                <span className="text-foreground font-medium">Jay Makwana</span>{" "}
                — a creative designer who bridges the gap between timeless
                graphic design principles and the frontier of AI-powered
                artistry. With over 5 years of hands-on experience, I craft
                visuals that don't just look good — they communicate, convert,
                and captivate.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed">
                From luxury brand identities and cinematic poster designs to
                Midjourney concept art and Stable Diffusion campaigns, I serve
                premium clients and modern businesses who demand work that
                genuinely stands out in a saturated visual world.
              </p>
            </div>

            {/* Skills chips */}
            <div>
              <p className="font-mono text-xs text-muted-foreground tracking-[0.2em] uppercase mb-4">
                Tools & Skills
              </p>
              <div className="flex flex-wrap gap-2.5" data-ocid="skills-grid">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 rounded-lg font-mono text-xs tracking-wide font-medium text-primary border border-primary/30 transition-smooth cursor-default"
                    style={{
                      background: "oklch(0.12 0.005 258 / 0.7)",
                      backdropFilter: "blur(8px)",
                    }}
                    onMouseEnter={(e) => {
                      const el = e.currentTarget as HTMLSpanElement;
                      el.style.boxShadow =
                        "0 0 14px oklch(0.75 0.2 53 / 0.4), 0 0 28px oklch(0.75 0.2 53 / 0.2)";
                      el.style.borderColor = "oklch(0.75 0.2 53 / 0.7)";
                    }}
                    onMouseLeave={(e) => {
                      const el = e.currentTarget as HTMLSpanElement;
                      el.style.boxShadow = "";
                      el.style.borderColor = "";
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Stat counters */}
            <div className="grid grid-cols-2 gap-4" data-ocid="about-stats">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="glassmorphic rounded-xl p-4 border border-border/30 hover:border-primary/25 transition-smooth group"
                >
                  <span className="font-display text-3xl font-bold text-primary group-hover:drop-shadow-[0_0_12px_oklch(0.75_0.2_53/0.6)] transition-smooth">
                    {stat.value}
                  </span>
                  <p className="font-mono text-xs text-muted-foreground tracking-wider mt-1 uppercase">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <button
              type="button"
              onClick={() => {
                const el = document.querySelector("#contact");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-8 py-3.5 rounded-lg bg-primary text-primary-foreground font-body font-semibold text-sm tracking-wide neon-glow-gold hover:bg-primary/90 transition-smooth"
              data-ocid="about-cta"
            >
              Work With Me
            </button>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
