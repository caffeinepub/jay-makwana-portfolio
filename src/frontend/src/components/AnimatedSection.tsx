import { type ReactNode, useEffect, useRef, useState } from "react";

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right" | "fade";
  id?: string;
}

export default function AnimatedSection({
  children,
  className = "",
  delay = 0,
  direction = "up",
  id,
}: AnimatedSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const prefersReducedMotion =
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false;

  useEffect(() => {
    // If user prefers reduced motion, show immediately without animation
    if (prefersReducedMotion) {
      setVisible(true);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  const getTransform = () => {
    if (visible || prefersReducedMotion) return "translate3d(0,0,0)";
    switch (direction) {
      case "up":
        return "translate3d(0,40px,0)";
      case "left":
        return "translate3d(-40px,0,0)";
      case "right":
        return "translate3d(40px,0,0)";
      default:
        return "translate3d(0,0,0)";
    }
  };

  const transitionStyle = prefersReducedMotion
    ? undefined
    : `opacity 0.7s ease ${delay}ms, transform 0.7s cubic-bezier(0.22,1,0.36,1) ${delay}ms`;

  return (
    <div
      ref={ref}
      id={id}
      className={className}
      style={{
        opacity: visible || prefersReducedMotion ? 1 : 0,
        transform: getTransform(),
        transition: transitionStyle,
      }}
    >
      {children}
    </div>
  );
}
