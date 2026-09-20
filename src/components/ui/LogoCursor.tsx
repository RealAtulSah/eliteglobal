"use client";

import { useEffect, useRef } from "react";

interface Sparkle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  maxLife: number;
  life: number;
  type: "square" | "dot";
  color: string;
}

interface TrailPoint {
  x: number;
  y: number;
  time: number;
}

export function LogoCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shockwaveContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const cursor = cursorRef.current;
    const tilt = tiltRef.current;
    const canvas = canvasRef.current;
    const shockwaves = shockwaveContainerRef.current;

    if (!cursor || !tilt || !canvas || !mediaQuery.matches) return;

    const elCursor = cursor;
    const elTilt = tilt;
    const elShockwaves = shockwaves;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    // Handle high DPI display canvas scaling
    function resizeCanvas() {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx?.scale(dpr, dpr);
    }
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas, { passive: true });

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let currentX = mouseX;
    let currentY = mouseY;
    let prevX = mouseX;
    let prevY = mouseY;

    let targetAngle = 0;
    let currentAngle = 0;
    let targetPitch = 0;
    let currentPitch = 0;

    let isInside = false;
    let isTextMode = false;
    let rafId: number | null = null;
    let lastTime = performance.now();

    // Sparkles & stream trail system
    const sparkles: Sparkle[] = [];
    const trailPoints: TrailPoint[] = [];

    const lerp = (start: number, end: number, factor: number) =>
      start + (end - start) * factor;
    const clamp = (value: number, min: number, max: number) =>
      Math.max(min, Math.min(max, value));

    function updateCursorMode(target: Element | null) {
      if (!target) return;

      const isText = !!target.closest(
        'input[type="text"], input[type="search"], input[type="email"], input[type="password"], input[type="tel"], input[type="url"], textarea, [contenteditable="true"]'
      );
      isTextMode = isText;
      elCursor.classList.toggle("is-text", isText);

      const isHover =
        !isText &&
        !!target.closest(
          'a, button, [role="button"], input[type="submit"], input[type="button"], [data-cursor="hover"], .interactive, select, summary'
        );
      elCursor.classList.toggle("is-hovering", isHover);
    }

    function addSparkle(
      x: number,
      y: number,
      dirX: number,
      dirY: number,
      speed: number
    ) {
      // Color palette matching the reference image (electric cyan & sky blue)
      const colors = [
        "rgba(0, 240, 255, ALPHA)",
        "rgba(80, 220, 255, ALPHA)",
        "rgba(0, 190, 255, ALPHA)",
        "rgba(140, 245, 255, ALPHA)",
      ];
      const color = colors[Math.floor(Math.random() * colors.length)];

      // Backward impulse + outward random spread
      const backwardMag = Math.min(speed * 0.25, 4);
      const spreadX = (Math.random() - 0.5) * 2.2;
      const spreadY = (Math.random() - 0.5) * 2.2;

      const vx = -dirX * backwardMag + spreadX;
      const vy = -dirY * backwardMag + spreadY;

      // 70% chance of digital square spark (matching image), 30% glowing micro-dot
      const isSquare = Math.random() < 0.72;

      sparkles.push({
        x,
        y,
        vx,
        vy,
        size: isSquare ? 3.5 + Math.random() * 4.5 : 2 + Math.random() * 2.5,
        maxLife: 400 + Math.random() * 250, // 400-650ms
        life: 0,
        type: isSquare ? "square" : "dot",
        color,
      });

      // Keep array bounded for performance
      if (sparkles.length > 90) {
        sparkles.shift();
      }
    }

    function renderSparklesAndTrails(dt: number) {
      if (!ctx || !canvas) return;

      const now = Date.now();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      // 1. Remove expired trail points (> 320ms old)
      while (trailPoints.length > 0 && now - trailPoints[0].time > 320) {
        trailPoints.shift();
      }

      // 2. Draw flowing electric cyan stream ribbons if motion trail points exist
      if (trailPoints.length >= 3 && !reducedMotion.matches && !isTextMode) {
        // Draw 3 flowing streamlined threads (center, top, bottom)
        const offsets = [-3.5, 0, 3.5];

        offsets.forEach((off, idx) => {
          ctx.save();
          ctx.beginPath();

          for (let i = 0; i < trailPoints.length; i++) {
            const pt = trailPoints[i];
            const age = now - pt.time;
            const progress = i / (trailPoints.length - 1); // 0 (oldest) to 1 (newest)

            // Perpendicular displacement for wavy ribbon effect
            const wave = Math.sin(progress * Math.PI * 2 + idx) * 1.5;
            const px = pt.x + off * (1 - progress * 0.4) + wave;
            const py = pt.y + off * (1 - progress * 0.4) - wave;

            if (i === 0) {
              ctx.moveTo(px, py);
            } else {
              const prev = trailPoints[i - 1];
              const midX = (prev.x + px) / 2;
              const midY = (prev.y + py) / 2;
              ctx.quadraticCurveTo(prev.x, prev.y, midX, midY);
            }
          }

          ctx.strokeStyle = idx === 1 ? "rgba(0, 240, 255, 0.75)" : "rgba(40, 200, 255, 0.5)";
          ctx.lineWidth = idx === 1 ? 1.8 : 1.1;
          ctx.shadowColor = "#00f0ff";
          ctx.shadowBlur = 8;
          ctx.lineCap = "round";
          ctx.lineJoin = "round";
          ctx.stroke();
          ctx.restore();
        });
      }

      // 3. Update & render active digital square particles & sparks
      for (let i = sparkles.length - 1; i >= 0; i--) {
        const s = sparkles[i];
        s.life += dt;

        if (s.life >= s.maxLife) {
          sparkles.splice(i, 1);
          continue;
        }

        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.94;
        s.vy *= 0.94;

        const progress = s.life / s.maxLife;
        const alpha = Math.max(0, 1 - progress);
        const curSize = s.size * (1 - progress * 0.3);

        ctx.save();
        if (s.type === "square") {
          // Digital square spark with neon glow
          ctx.shadowColor = "#00f0ff";
          ctx.shadowBlur = 10;
          ctx.fillStyle = s.color.replace("ALPHA", (alpha * 0.95).toFixed(2));
          ctx.fillRect(s.x - curSize / 2, s.y - curSize / 2, curSize, curSize);

          // White-hot energetic inner core
          ctx.fillStyle = `rgba(255, 255, 255, ${(alpha * 0.9).toFixed(2)})`;
          const core = Math.max(1.2, curSize * 0.48);
          ctx.fillRect(s.x - core / 2, s.y - core / 2, core, core);
        } else {
          // Glowing micro-dot
          ctx.shadowColor = "#00e5ff";
          ctx.shadowBlur = 6;
          ctx.fillStyle = `rgba(120, 235, 255, ${(alpha * 0.85).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(s.x, s.y, curSize / 2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    }

    function animate(timestamp: number) {
      const dt = Math.min(timestamp - lastTime, 50);
      lastTime = timestamp;

      // Responsive cursor position interpolation
      currentX = lerp(currentX, mouseX, 0.42);
      currentY = lerp(currentY, mouseY, 0.42);

      // Render offset: element size is 38x38, arrowhead tip is at (4.5, 4.5)
      elCursor.style.transform = `translate3d(${currentX - 4.5}px, ${currentY - 4.5}px, 0)`;

      const vx = currentX - prevX;
      const vy = currentY - prevY;
      const speed = Math.hypot(vx, vy);
      prevX = currentX;
      prevY = currentY;

      if (!reducedMotion.matches) {
        // Dynamic tilt coupled to movement velocity
        targetAngle = clamp(vx * 0.8, -14, 14);
        targetPitch = clamp(vy * -0.5, -8, 8);

        currentAngle = lerp(currentAngle, targetAngle, 0.2);
        currentPitch = lerp(currentPitch, targetPitch, 0.2);

        if (Math.abs(currentAngle) < 0.02) currentAngle = 0;
        if (Math.abs(currentPitch) < 0.02) currentPitch = 0;

        elTilt.style.setProperty("--cursor-rot", `${currentAngle.toFixed(2)}deg`);
        elTilt.style.setProperty("--cursor-pitch", `${currentPitch.toFixed(2)}deg`);

        // Emit dynamic sparklings & light wake ONLY when cursor moves
        if (speed > 1.2 && !isTextMode) {
          const dirX = vx / (speed || 1);
          const dirY = vy / (speed || 1);

          // Arrow tail/cleft position (behind the pointer tip)
          const tailX = currentX + 14 - dirX * 4;
          const tailY = currentY + 16 - dirY * 4;

          // Add trail point for electric ribbon
          trailPoints.push({ x: tailX, y: tailY, time: Date.now() });

          // Spawn sparkling particles in the wake of the cursor
          const spawnCount = speed > 7 ? 2 : 1;
          for (let k = 0; k < spawnCount; k++) {
            addSparkle(
              tailX + (Math.random() - 0.5) * 6,
              tailY + (Math.random() - 0.5) * 6,
              dirX,
              dirY,
              speed
            );
          }
        }
      } else {
        elTilt.style.setProperty("--cursor-rot", "0deg");
        elTilt.style.setProperty("--cursor-pitch", "0deg");
      }

      // Draw active sparks & trailing wake on canvas (fades out automatically when stationary)
      renderSparklesAndTrails(dt);

      rafId = requestAnimationFrame(animate);
    }

    function spawnShockwave(x: number, y: number) {
      if (!elShockwaves) return;

      const wave = document.createElement("div");
      wave.className = "cyber-shockwave";
      wave.style.left = `${x}px`;
      wave.style.top = `${y}px`;

      wave.innerHTML = `
        <div class="shockwave-outer"></div>
        <div class="shockwave-inner"></div>
        <div class="shockwave-spark spark-1"></div>
        <div class="shockwave-spark spark-2"></div>
        <div class="shockwave-spark spark-3"></div>
      `;

      elShockwaves.appendChild(wave);

      // Also burst a ring of digital square sparks on click
      for (let i = 0; i < 6; i++) {
        const angle = (i / 6) * Math.PI * 2;
        const speed = 3 + Math.random() * 2;
        addSparkle(
          x,
          y,
          -Math.cos(angle),
          -Math.sin(angle),
          speed
        );
      }

      setTimeout(() => {
        if (wave.parentNode === elShockwaves) {
          elShockwaves.removeChild(wave);
        }
      }, 520);
    }

    function handleMouseMove(e: MouseEvent) {
      mouseX = e.clientX;
      mouseY = e.clientY;

      updateCursorMode(e.target as Element);

      if (!isInside) {
        isInside = true;
        elCursor.classList.remove("is-hidden");
      }
    }

    function handleMouseDown(e: MouseEvent) {
      elCursor.classList.add("is-pressed");
      spawnShockwave(e.clientX, e.clientY);
    }

    function handleMouseUp() {
      elCursor.classList.remove("is-pressed");
    }

    function handleMouseLeave() {
      isInside = false;
      elCursor.classList.add("is-hidden");
      elCursor.classList.remove("is-pressed");
      elCursor.classList.remove("is-hovering");
      elCursor.classList.remove("is-text");
    }

    function handleMouseEnter() {
      isInside = true;
      elCursor.classList.remove("is-hidden");
    }

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown, { passive: true });
    window.addEventListener("mouseup", handleMouseUp, { passive: true });
    window.addEventListener("mouseleave", handleMouseLeave, { passive: true });
    window.addEventListener("mouseenter", handleMouseEnter, { passive: true });

    elCursor.classList.add("is-hidden");
    rafId = requestAnimationFrame(animate);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, []);

  return (
    <>
      {/* Fullscreen Canvas for dynamic motion sparklings & electric light wake */}
      <canvas
        id="cyber-sparkles-canvas"
        ref={canvasRef}
        aria-hidden="true"
      />
      {/* Clean Cyber Chrome Arrow Cursor (Zero static trail attached) */}
      <div id="cyber-cursor" ref={cursorRef} aria-hidden="true">
        <div className="cyber-cursor-tilt" ref={tiltRef}>
          {/* Default Clean Chrome Arrow Pointer */}
          <div className="cyber-cursor-layer layer-default" />
          {/* Hover Glow Aura & Laser Flare */}
          <div className="cyber-cursor-layer layer-hover" />
          {/* Glowing Cyber I-Beam for Text Inputs */}
          <div className="cyber-cursor-text" />
        </div>
      </div>
      {/* Container for click shockwaves & sonic pulse */}
      <div
        id="cyber-shockwave-container"
        ref={shockwaveContainerRef}
        aria-hidden="true"
      />
    </>
  );
}
