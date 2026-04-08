import AnimatedSection from "@/components/AnimatedSection";
import {
  BookHeart,
  Film,
  Fingerprint,
  Palette,
  Share2,
  Sparkles,
} from "lucide-react";

interface Service {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const services: Service[] = [
  {
    icon: <Palette className="w-8 h-8" />,
    title: "Graphic Design",
    description:
      "Crafting visually compelling designs that communicate your brand story with clarity and impact. From print to digital, every pixel is intentional.",
  },
  {
    icon: <Sparkles className="w-8 h-8" />,
    title: "AI-Powered Creatives",
    description:
      "Harnessing cutting-edge AI tools to generate next-generation visuals that push creative boundaries. Faster production, unlimited imagination.",
  },
  {
    icon: <Share2 className="w-8 h-8" />,
    title: "Social Media Design",
    description:
      "Designing scroll-stopping social content that drives engagement and builds a consistent brand presence. Tailored for every platform and audience.",
  },
  {
    icon: <Fingerprint className="w-8 h-8" />,
    title: "Logo & Brand Identity",
    description:
      "Building cohesive brand identities that leave a lasting impression on your audience. From logo to full brand guidelines — distinctive and memorable.",
  },
  {
    icon: <Film className="w-8 h-8" />,
    title: "Movie & Event Posters",
    description:
      "Creating cinematic, high-impact posters that capture the essence of your story or event. Bold compositions designed to command attention.",
  },
  {
    icon: <BookHeart className="w-8 h-8" />,
    title: "Wedding Album Design",
    description:
      "Transforming precious memories into beautifully curated wedding albums with elegant layouts. A timeless keepsake crafted with love and artistry.",
  },
];

function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <AnimatedSection delay={index * 100} direction="up">
      <div
        data-ocid="service-card"
        className="group relative h-full rounded-2xl p-6 cursor-default
          glassmorphic
          border border-border/20
          hover:border-primary/60
          transition-smooth
          hover:neon-glow-gold
          overflow-hidden"
        style={{
          transition:
            "border-color 0.35s ease, box-shadow 0.35s ease, transform 0.35s cubic-bezier(0.22,1,0.36,1)",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLDivElement).style.transform =
            "translateY(-4px)";
          (e.currentTarget as HTMLDivElement).style.boxShadow =
            "0 0 24px oklch(0.75 0.2 53 / 0.55), 0 0 48px oklch(0.75 0.2 53 / 0.28), 0 8px 32px oklch(0 0 0 / 0.4)";
          (e.currentTarget as HTMLDivElement).style.borderColor =
            "oklch(0.75 0.2 53 / 0.7)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
          (e.currentTarget as HTMLDivElement).style.boxShadow = "";
          (e.currentTarget as HTMLDivElement).style.borderColor = "";
        }}
      >
        {/* Gold top accent line on hover */}
        <div
          className="absolute top-0 left-0 right-0 h-[2px] rounded-t-2xl
            bg-gradient-to-r from-transparent via-primary to-transparent
            opacity-0 group-hover:opacity-100
            transition-smooth"
          aria-hidden="true"
        />

        {/* Background radial glow (subtle, on hover) */}
        <div
          className="absolute inset-0 rounded-2xl pointer-events-none
            opacity-0 group-hover:opacity-100 transition-smooth"
          style={{
            background:
              "radial-gradient(ellipse at 30% 20%, oklch(0.75 0.2 53 / 0.06) 0%, transparent 70%)",
          }}
          aria-hidden="true"
        />

        {/* Icon */}
        <div
          className="relative z-10 mb-5 w-14 h-14 rounded-xl flex items-center justify-center
            bg-primary/10 border border-primary/20
            text-primary
            group-hover:bg-primary/20 group-hover:border-primary/40 group-hover:text-primary
            transition-smooth"
        >
          {service.icon}
        </div>

        {/* Title */}
        <h3 className="relative z-10 font-display text-xl font-semibold text-foreground mb-3 leading-snug">
          {service.title}
        </h3>

        {/* Description */}
        <p className="relative z-10 text-muted-foreground text-sm leading-relaxed">
          {service.description}
        </p>
      </div>
    </AnimatedSection>
  );
}

export default function ServicesSection() {
  return (
    <section
      id="services"
      data-ocid="services-section"
      className="relative py-24 px-4"
      style={{
        background:
          "linear-gradient(180deg, oklch(0.06 0 0) 0%, oklch(0.09 0.003 258) 50%, oklch(0.06 0 0) 100%)",
      }}
    >
      {/* Decorative ambient glow */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute left-1/4 top-1/4 w-96 h-96 rounded-full opacity-10"
          style={{
            background:
              "radial-gradient(circle, oklch(0.75 0.2 53 / 0.4) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div
          className="absolute right-1/4 bottom-1/4 w-80 h-80 rounded-full opacity-8"
          style={{
            background:
              "radial-gradient(circle, oklch(0.58 0.25 15 / 0.35) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Header */}
        <AnimatedSection direction="up" delay={0}>
          <div className="text-center mb-16">
            <p className="text-primary text-sm font-mono tracking-[0.25em] uppercase mb-4">
              What I Do
            </p>

            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-5">
              Services
            </h2>

            {/* Gold accent underline */}
            <div className="flex items-center justify-center gap-3">
              <div
                className="h-px w-16 rounded-full"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, oklch(0.75 0.2 53))",
                }}
              />
              <div
                className="w-2 h-2 rounded-full"
                style={{ background: "oklch(0.75 0.2 53)" }}
              />
              <div
                className="h-px w-16 rounded-full"
                style={{
                  background:
                    "linear-gradient(90deg, oklch(0.75 0.2 53), transparent)",
                }}
              />
            </div>

            <p className="mt-6 text-muted-foreground max-w-xl mx-auto text-base leading-relaxed">
              From brand identity to AI-driven visuals — I deliver premium
              creative solutions tailored to modern businesses.
            </p>
          </div>
        </AnimatedSection>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
