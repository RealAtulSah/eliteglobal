"use client";

import { useRef, useEffect, useCallback } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

export function ParticleNetwork({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particles = useRef<Particle[]>([]);
  const animationRef = useRef<number>(0);
  const isVisibleRef = useRef<boolean>(true);
  const dimensionsRef = useRef<{ w: number; h: number }>({ w: 0, h: 0 });

  const initParticles = useCallback((w: number, h: number) => {
    // Keep count lightweight and battery-friendly, especially on mobile
    const density = typeof window !== "undefined" && window.innerWidth < 768 ? 26000 : 18000;
    const maxCount = typeof window !== "undefined" && window.innerWidth < 768 ? 35 : 65;
    const count = Math.min(Math.floor((w * h) / density), maxCount);
    
    particles.current = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      radius: Math.random() * 1.5 + 0.5,
    }));
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = rect.width;
      const h = rect.height;
      dimensionsRef.current = { w, h };
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
      initParticles(w, h);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    // Pause canvas completely when off-screen to avoid any background CPU/battery drain
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    if (reducedMotion) {
      const { w, h } = dimensionsRef.current;
      drawFrame(ctx, w, h);
      return () => {
        window.removeEventListener("resize", resize);
        observer.disconnect();
      };
    }

    function drawFrame(context: CanvasRenderingContext2D, w: number, h: number) {
      context.clearRect(0, 0, w, h);
      const pts = particles.current;

      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
      }

      // Draw connections
      const maxDist = 130;
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x;
          const dy = pts[i].y - pts[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < maxDist) {
            const opacity = (1 - dist / maxDist) * 0.14;
            context.beginPath();
            context.moveTo(pts[i].x, pts[i].y);
            context.lineTo(pts[j].x, pts[j].y);
            context.strokeStyle = `rgba(0, 163, 255, ${opacity})`;
            context.lineWidth = 0.5;
            context.stroke();
          }
        }
      }

      // Draw particles
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        context.beginPath();
        context.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        context.fillStyle = "rgba(0, 163, 255, 0.4)";
        context.fill();
      }
    }

    const loop = () => {
      if (isVisibleRef.current) {
        const { w, h } = dimensionsRef.current;
        if (w > 0 && h > 0) {
          drawFrame(ctx, w, h);
        }
      }
      animationRef.current = requestAnimationFrame(loop);
    };

    animationRef.current = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animationRef.current);
      window.removeEventListener("resize", resize);
      observer.disconnect();
    };
  }, [initParticles]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
      aria-hidden="true"
    />
  );
}
