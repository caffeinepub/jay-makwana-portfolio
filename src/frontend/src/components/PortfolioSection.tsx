import AnimatedSection from "@/components/AnimatedSection";
import { type PortfolioProject, portfolioProjects } from "@/types";
import { useState } from "react";

const FILTERS = [
  { label: "All", value: "all" },
  { label: "Posters", value: "poster" },
  { label: "Social Media", value: "campaign" },
  { label: "Weddings", value: "wedding" },
  { label: "Branding", value: "brand" },
] as const;

type FilterValue = (typeof FILTERS)[number]["value"];

function matchesFilter(
  project: PortfolioProject,
  filter: FilterValue,
): boolean {
  if (filter === "all") return true;
  const cat = project.category.toLowerCase();
  const tags = project.tags.map((t) => t.toLowerCase());
  if (filter === "poster") return cat.includes("poster");
  if (filter === "campaign")
    return cat.includes("campaign") || tags.includes("social media");
  if (filter === "wedding") return cat.includes("wedding");
  if (filter === "brand")
    return (
      cat.includes("brand") ||
      cat.includes("logo") ||
      cat.includes("identity") ||
      cat.includes("luxury")
    );
  return false;
}

function ProjectCard({
  project,
  index,
}: { project: PortfolioProject; index: number }) {
  return (
    <AnimatedSection
      delay={index * 80}
      direction="up"
      className="group relative overflow-hidden rounded-xl cursor-pointer"
    >
      {/* Image */}
      <div
        className="relative w-full overflow-hidden"
        style={{ aspectRatio: "4/5" }}
      >
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-all duration-500 ease-out group-hover:scale-105"
          loading="lazy"
        />

        {/* Overlay — slides up on hover */}
        <div
          className="absolute inset-0 flex flex-col justify-end p-5 transition-all duration-400 ease-out"
          style={{
            background:
              "linear-gradient(to top, oklch(0.06 0 0 / 0.92) 0%, oklch(0.06 0 0 / 0.4) 50%, transparent 100%)",
            opacity: 0,
          }}
          data-ocid="portfolio-card-overlay"
        >
          {/* Category badge */}
          <span
            className="inline-block self-start mb-2 px-2.5 py-0.5 text-xs font-semibold tracking-widest uppercase rounded-full glassmorphic"
            style={{
              color: "oklch(0.75 0.2 53)",
              border: "1px solid oklch(0.75 0.2 53 / 0.4)",
            }}
          >
            {project.category}
          </span>
          <h3
            className="text-base font-bold leading-tight"
            style={{
              fontFamily: "var(--font-display)",
              color: "oklch(0.95 0 0)",
            }}
          >
            {project.title}
          </h3>
          <p
            className="mt-1 text-xs leading-relaxed line-clamp-2"
            style={{ color: "oklch(0.78 0 0)" }}
          >
            {project.description}
          </p>
          {/* Tags */}
          <div className="flex flex-wrap gap-1 mt-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-[10px] px-2 py-0.5 rounded-full"
                style={{
                  background: "oklch(0.75 0.2 53 / 0.12)",
                  color: "oklch(0.75 0.2 53)",
                  border: "1px solid oklch(0.75 0.2 53 / 0.2)",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* 3D hover frame — always visible gold border on hover */}
        <div
          className="absolute inset-0 rounded-xl pointer-events-none transition-all duration-400"
          style={{
            border: "1.5px solid transparent",
          }}
          data-ocid="portfolio-card-border"
        />
      </div>
    </AnimatedSection>
  );
}

export default function PortfolioSection() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");

  const filtered = portfolioProjects.filter((p) =>
    matchesFilter(p, activeFilter),
  );

  return (
    <section
      id="portfolio"
      className="relative py-24 px-4"
      style={{ background: "oklch(0.06 0 0)" }}
      data-ocid="portfolio-section"
    >
      {/* Subtle radial glow backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          style={{
            position: "absolute",
            top: "10%",
            left: "50%",
            transform: "translateX(-50%)",
            width: "70%",
            height: "40%",
            background:
              "radial-gradient(ellipse at center, oklch(0.75 0.2 53 / 0.07) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
      </div>

      <div className="relative max-w-6xl mx-auto">
        {/* Section Header */}
        <AnimatedSection direction="up" className="text-center mb-14">
          <p
            className="text-xs font-semibold tracking-[0.3em] uppercase mb-3"
            style={{ color: "oklch(0.75 0.2 53)" }}
          >
            Creative Work
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{
              fontFamily: "var(--font-display)",
              color: "oklch(0.95 0 0)",
            }}
          >
            My Portfolio
          </h2>
          {/* Gold accent underline */}
          <div className="flex items-center justify-center gap-2 mx-auto">
            <div
              className="h-px w-16"
              style={{ background: "oklch(0.75 0.2 53 / 0.4)" }}
            />
            <div
              className="w-2 h-2 rotate-45"
              style={{ background: "oklch(0.75 0.2 53)" }}
            />
            <div
              className="h-px w-16"
              style={{ background: "oklch(0.75 0.2 53 / 0.4)" }}
            />
          </div>
          <p
            className="mt-5 max-w-xl mx-auto text-sm leading-relaxed"
            style={{ color: "oklch(0.6 0 0)" }}
          >
            A curated selection of design work spanning cinematic posters,
            luxury campaigns, brand identities, and wedding aesthetics — each
            crafted with intentional artistry.
          </p>
        </AnimatedSection>

        {/* Filter Tabs */}
        <AnimatedSection
          direction="fade"
          delay={100}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {FILTERS.map((f) => {
            const isActive = activeFilter === f.value;
            return (
              <button
                key={f.value}
                type="button"
                onClick={() => setActiveFilter(f.value)}
                data-ocid={`filter-tab-${f.value}`}
                className="px-5 py-2 rounded-full text-sm font-medium tracking-wide transition-all duration-300"
                style={{
                  background: isActive
                    ? "oklch(0.75 0.2 53)"
                    : "oklch(0.75 0.2 53 / 0.08)",
                  color: isActive ? "oklch(0.06 0 0)" : "oklch(0.75 0.2 53)",
                  border: `1px solid ${isActive ? "oklch(0.75 0.2 53)" : "oklch(0.75 0.2 53 / 0.25)"}`,
                  boxShadow: isActive
                    ? "0 0 18px oklch(0.75 0.2 53 / 0.45), 0 0 36px oklch(0.75 0.2 53 / 0.2)"
                    : "none",
                }}
              >
                {f.label}
              </button>
            );
          })}
        </AnimatedSection>

        {/* Grid */}
        <div
          className="grid gap-5"
          style={{
            gridTemplateColumns:
              "repeat(auto-fill, minmax(min(100%, 280px), 1fr))",
          }}
          data-ocid="portfolio-grid"
        >
          {filtered.map((project, i) => (
            <div
              key={project.id}
              className="group"
              style={{
                transform: "perspective(800px) translateZ(0)",
                transition: "transform 0.4s cubic-bezier(0.22,1,0.36,1)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.transform =
                  "perspective(800px) translateZ(14px) scale(1.02)";
                const overlay = e.currentTarget.querySelector<HTMLDivElement>(
                  "[data-ocid='portfolio-card-overlay']",
                );
                if (overlay) overlay.style.opacity = "1";
                const border = e.currentTarget.querySelector<HTMLDivElement>(
                  "[data-ocid='portfolio-card-border']",
                );
                if (border) {
                  border.style.border = "1.5px solid oklch(0.75 0.2 53 / 0.7)";
                  border.style.boxShadow =
                    "inset 0 0 20px oklch(0.75 0.2 53 / 0.08)";
                }
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.transform =
                  "perspective(800px) translateZ(0) scale(1)";
                const overlay = e.currentTarget.querySelector<HTMLDivElement>(
                  "[data-ocid='portfolio-card-overlay']",
                );
                if (overlay) overlay.style.opacity = "0";
                const border = e.currentTarget.querySelector<HTMLDivElement>(
                  "[data-ocid='portfolio-card-border']",
                );
                if (border) {
                  border.style.border = "1.5px solid transparent";
                  border.style.boxShadow = "none";
                }
              }}
            >
              <ProjectCard project={project} index={i} />
            </div>
          ))}
        </div>

        {/* Empty state (if filter yields nothing) */}
        {filtered.length === 0 && (
          <div className="text-center py-20" data-ocid="portfolio-empty-state">
            <p className="text-4xl mb-4">✦</p>
            <p className="text-sm" style={{ color: "oklch(0.5 0 0)" }}>
              No projects in this category yet.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
