import { useState } from "react";
import AboutSection from "./components/AboutSection";
import AnimatedSection from "./components/AnimatedSection";
import ContactSection from "./components/ContactSection";
import HeroSection from "./components/HeroSection";
import Layout from "./components/Layout";
import { type PortfolioProject, portfolioProjects, services } from "./types";

// ─── Portfolio Card ────────────────────────────────────────────────────────────
function PortfolioCard({
  project,
  index,
}: { project: PortfolioProject; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <AnimatedSection delay={index * 80} direction="up">
      <div
        className="group relative overflow-hidden rounded-xl border border-border/40 cursor-pointer transition-smooth"
        style={{
          transform: hovered ? "scale(1.02)" : "scale(1)",
          boxShadow: hovered
            ? "0 0 30px oklch(0.75 0.2 53 / 0.2), 0 20px 40px oklch(0 0 0 / 0.5)"
            : "0 4px 20px oklch(0 0 0 / 0.3)",
          transition: "transform 0.3s ease, box-shadow 0.3s ease",
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        data-ocid={`portfolio-card-${project.id}`}
      >
        <div className="aspect-[4/3] overflow-hidden bg-muted">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>

        <div
          className="absolute inset-0 flex flex-col justify-end p-5 opacity-0 group-hover:opacity-100 transition-all duration-300"
          style={{
            background:
              "linear-gradient(to top, oklch(0.06 0 0 / 0.95) 0%, oklch(0.06 0 0 / 0.5) 60%, transparent 100%)",
          }}
        >
          <span className="font-mono text-xs text-primary tracking-widest uppercase mb-1">
            {project.category}
          </span>
          <h3 className="font-display text-lg font-semibold text-foreground mb-2">
            {project.title}
          </h3>
          <p className="font-body text-xs text-muted-foreground line-clamp-2">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-1.5 mt-3">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded-full border border-primary/30 text-primary text-xs font-mono"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Always-visible label */}
        <div className="p-4 bg-card/80 border-t border-border/30">
          <span className="font-mono text-xs text-muted-foreground tracking-widest uppercase">
            {project.category}
          </span>
          <h3 className="font-display text-base font-semibold text-foreground mt-0.5">
            {project.title}
          </h3>
        </div>
      </div>
    </AnimatedSection>
  );
}

// ─── Portfolio Section ─────────────────────────────────────────────────────────
function PortfolioSection() {
  return (
    <section id="portfolio" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <AnimatedSection className="text-center mb-16">
          <p className="font-mono text-xs text-primary tracking-[0.25em] uppercase mb-3">
            My Work
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Featured <span className="text-primary">Portfolio</span>
          </h2>
          <p className="font-body text-muted-foreground max-w-xl mx-auto">
            A curated selection of design work — from cinematic movie posters to
            luxury brand campaigns and AI-generated art.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {portfolioProjects.map((project, i) => (
            <PortfolioCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Services Section ──────────────────────────────────────────────────────────
function ServicesSection() {
  return (
    <section
      id="services"
      className="py-24 bg-muted/10 border-y border-border/30"
    >
      <div className="max-w-7xl mx-auto px-6">
        <AnimatedSection className="text-center mb-16">
          <p className="font-mono text-xs text-secondary tracking-[0.25em] uppercase mb-3">
            What I Do
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Creative{" "}
            <span
              className="text-secondary"
              style={{ textShadow: "0 0 30px oklch(0.5 0.15 15 / 0.5)" }}
            >
              Services
            </span>
          </h2>
          <p className="font-body text-muted-foreground max-w-xl mx-auto">
            End-to-end creative solutions for brands that want to stand out in a
            saturated world.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => (
            <AnimatedSection
              key={service.title}
              delay={i * 80}
              direction={i % 2 === 0 ? "left" : "right"}
            >
              <div
                className="glassmorphic rounded-xl p-6 border border-border/30 hover:border-primary/30 transition-smooth group"
                style={{
                  transition: "border-color 0.3s ease, box-shadow 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.boxShadow =
                    "0 0 25px oklch(0.75 0.2 53 / 0.15)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "";
                }}
                data-ocid={`service-card-${i}`}
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center mb-5 group-hover:neon-glow-gold transition-smooth">
                  <span className="text-primary text-xl">{service.icon}</span>
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                  {service.title}
                </h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── App Root ──────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <Layout>
      <HeroSection />
      <PortfolioSection />
      <ServicesSection />
      <AboutSection />
      <ContactSection />
    </Layout>
  );
}
