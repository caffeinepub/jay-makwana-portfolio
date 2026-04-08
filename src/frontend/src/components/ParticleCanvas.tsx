import { useEffect, useRef, useState } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  color: "gold" | "red" | "white";
  life: number;
  maxLife: number;
}

export default function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const particlesRef = useRef<Particle[]>([]);
  const [dimensions, setDimensions] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const updateDimensions = () => {
      setDimensions({ w: window.innerWidth, h: window.innerHeight });
    };
    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || dimensions.w === 0) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = dimensions.w;
    canvas.height = dimensions.h;

    const COLORS: Particle["color"][] = ["gold", "red", "white"];
    const COLOR_MAP = {
      gold: "rgba(255, 215, 0,",
      red: "rgba(220, 20, 60,",
      white: "rgba(255, 255, 255,",
    };

    const spawnParticle = (): Particle => ({
      x: Math.random() * dimensions.w,
      y: Math.random() * dimensions.h,
      vx: (Math.random() - 0.5) * 0.6,
      vy: -Math.random() * 0.8 - 0.2,
      size: Math.random() * 2.5 + 0.5,
      opacity: 0,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      life: 0,
      maxLife: Math.random() * 200 + 100,
    });

    particlesRef.current = Array.from({ length: 120 }, spawnParticle);

    const draw = () => {
      ctx.clearRect(0, 0, dimensions.w, dimensions.h);

      particlesRef.current.forEach((p, i) => {
        p.life++;
        if (p.life > p.maxLife) {
          particlesRef.current[i] = spawnParticle();
          return;
        }
        const progress = p.life / p.maxLife;
        p.opacity =
          progress < 0.2
            ? progress / 0.2
            : progress > 0.8
              ? 1 - (progress - 0.8) / 0.2
              : 1;
        p.x += p.vx;
        p.y += p.vy;

        const colorStr = COLOR_MAP[p.color];
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `${colorStr}${p.opacity * 0.7})`;
        ctx.fill();

        // Glow
        const grad = ctx.createRadialGradient(
          p.x,
          p.y,
          0,
          p.x,
          p.y,
          p.size * 4,
        );
        grad.addColorStop(0, `${colorStr}${p.opacity * 0.3})`);
        grad.addColorStop(1, `${colorStr}0)`);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 4, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      });

      animRef.current = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animRef.current);
  }, [dimensions]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}
