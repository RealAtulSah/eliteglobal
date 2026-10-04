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
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    // Optimal 1x DPR canvas for maximum GPU fillrate & zero scroll interference
    function resizeCanvas() {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
    }
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas, { passive: true });

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let currentX = mouseX;
    let currentY = mouseY;
    let prevX = mouseX;
    let prevY = mouseY;

    let prevRenderX = -999;
    let prevRenderY = -999;
    let prevAngle = -999;
    let prevPitch = -999;

    let targetAngle = 0;
    let currentAngle = 0;
    let targetPitch = 0;
    let currentPitch = 0;

    let isInside = false;
    let isTextMode = false;
    let rafId: number | null = null;
    let lastTime = performance.now();
    let canvasIsDirty = false;

    // Sparkles & stream trail system
    const sparkles: Sparkle[] = [];
    const trailPoints: TrailPoint[] = [];

    const lerp = (start: number, end: number, factor: number) =>
      start + (end - start) * factor;
    const clamp = (value: number, min: number, max: number) =>
      Math.max(min, Math.min(max, value));

    // High performance hover detection: decoupled from mousemove to save CPU
    let currentHoverTarget: Element | null = null;
    function updateCursorMode(target: Element | null) {
      if (!target || target === currentHoverTarget) return;
      currentHoverTarget = target;

      const isText = !!target.closest(
        'input[type="text"], input[type="search"], input[type="email"], input[type="password"], input[type="tel"], input[type="url"], textarea, [contenteditable="true"]'
      );
      if (isTextMode !== isText) {
        isTextMode = isText;
        elCursor.classList.toggle("is-text", isText);
      }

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
      speed: number,
      isExplosion = false
    ) {
      // Color palette matching brand electric & fiery orange
      const colors = [
        "rgba(255, 122, 0, ALPHA)",
        "rgba(255, 153, 51, ALPHA)",
        "rgba(255, 90, 0, ALPHA)",
        "rgba(255, 180, 70, ALPHA)",
        "rgba(255, 255, 255, ALPHA)",
      ];
      const color = colors[Math.floor(Math.random() * colors.length)];

      let vx: number;
      let vy: number;

      if (isExplosion) {
        // High-velocity radial explosion with punchy spread
        vx = -dirX * speed + (Math.random() - 0.5) * 2;
        vy = -dirY * speed + (Math.random() - 0.5) * 2;
      } else {
        // Backward impulse + outward random spread
        const backwardMag = Math.min(speed * 0.25, 4);
        const spreadX = (Math.random() - 0.5) * 2.2;
        const spreadY = (Math.random() - 0.5) * 2.2;
        vx = -dirX * backwardMag + spreadX;
        vy = -dirY * backwardMag + spreadY;
      }

      // 72% chance of digital square spark (matching image), 28% glowing micro-dot
      const isSquare = Math.random() < 0.72;
      const baseSize = isExplosion ? 3.5 + Math.random() * 3.5 : 2.6 + Math.random() * 3.2;

      sparkles.push({
        x,
        y,
        vx,
        vy,
        size: isSquare ? baseSize : 1.6 + Math.random() * 2,
        maxLife: isExplosion ? 300 + Math.random() * 250 : 380 + Math.random() * 240,
        life: 0,
        type: isSquare ? "square" : "dot",
        color,
      });

      // Keep bounded for lightweight memory
      if (sparkles.length > 90) {
        sparkles.shift();
      }
    }

    // High performance rendering: zero shadowBlur (avoids expensive 2D Gaussian blurs on main thread)
    function renderSparklesAndTrails(dt: number) {
      if (!ctx || !canvas) return;

      const now = Date.now();

      // 1. Remove expired trail points (> 280ms old)
      while (trailPoints.length > 0 && now - trailPoints[0].time > 280) {
        trailPoints.shift();
      }

      const hasSparks = sparkles.length > 0;
      const hasTrails = trailPoints.length >= 3 && !reducedMotion.matches && !isTextMode;

      // Sleep optimization: If nothing to draw, clear once and rest (0.0% CPU/GPU overhead)
      if (!hasSparks && !hasTrails) {
        if (canvasIsDirty) {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          canvasIsDirty = false;
        }
        return;
      }

      canvasIsDirty = true;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // 2. Draw flowing electric orange stream ribbons (Dual layer pass: glow + core)
      if (hasTrails) {
        // Pass A: Outer soft neon stream ribbon
        ctx.beginPath();
        for (let i = 0; i < trailPoints.length; i++) {
          const pt = trailPoints[i];
          if (i === 0) {
            ctx.moveTo(pt.x, pt.y);
          } else {
            const prev = trailPoints[i - 1];
            ctx.quadraticCurveTo(prev.x, prev.y, (prev.x + pt.x) / 2, (prev.y + pt.y) / 2);
          }
        }
        ctx.strokeStyle = "rgba(255, 122, 0, 0.35)";
        ctx.lineWidth = 2.8;
        ctx.lineCap = "round";
        ctx.stroke();

        // Pass B: Inner electric white-amber beam
        ctx.strokeStyle = "rgba(255, 235, 180, 0.9)";
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      // 3. Render active digital square particles (Instant hardware quad blitting)
      for (let i = sparkles.length - 1; i >= 0; i--) {
        const s = sparkles[i];
        s.life += dt;

        if (s.life >= s.maxLife) {
          sparkles.splice(i, 1);
          continue;
        }

        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.93;
        s.vy *= 0.93;

        const progress = s.life / s.maxLife;
        const alpha = Math.max(0, 1 - progress);
        const curSize = s.size * (1 - progress * 0.25);

        if (s.type === "square") {
          const halfCur = curSize / 2;
          const glowSize = curSize * 2.2;
          const halfGlow = glowSize / 2;

          // Layer 1: Outer orange neon bloom quad
          ctx.fillStyle = s.color.replace("ALPHA", (alpha * 0.35).toFixed(2));
          ctx.fillRect(s.x - halfGlow, s.y - halfGlow, glowSize, glowSize);

          // Layer 2: Core orange square
          ctx.fillStyle = s.color.replace("ALPHA", (alpha * 0.95).toFixed(2));
          ctx.fillRect(s.x - halfCur, s.y - halfCur, curSize, curSize);

          // Layer 3: White-hot energetic center core
          const core = Math.max(1.2, curSize * 0.48);
          ctx.fillStyle = `rgba(255, 255, 255, ${(alpha * 0.95).toFixed(2)})`;
          ctx.fillRect(s.x - core / 2, s.y - core / 2, core, core);
        } else {
          // Glowing micro-dot: outer soft glow + bright core
          ctx.fillStyle = `rgba(255, 122, 0, ${(alpha * 0.45).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(s.x, s.y, curSize, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = `rgba(255, 255, 255, ${(alpha * 0.9).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(s.x, s.y, curSize * 0.45, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    function animate(timestamp: number) {
      const dt = Math.min(timestamp - lastTime, 50);
      lastTime = timestamp;

      // Responsive cursor position interpolation
      currentX = lerp(currentX, mouseX, 0.42);
      currentY = lerp(currentY, mouseY, 0.42);

      // Throttled DOM write: Only update transform if cursor moved > 0.05px
      const dx = Math.abs(currentX - prevRenderX);
      const dy = Math.abs(currentY - prevRenderY);
      if (dx > 0.05 || dy > 0.05) {
        elCursor.style.transform = `translate3d(${currentX - 2.8}px, ${currentY - 2.8}px, 0)`;
        prevRenderX = currentX;
        prevRenderY = currentY;
      }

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

        if (Math.abs(currentAngle - prevAngle) > 0.1) {
          elTilt.style.setProperty("--cursor-rot", `${currentAngle.toFixed(1)}deg`);
          prevAngle = currentAngle;
        }
        if (Math.abs(currentPitch - prevPitch) > 0.1) {
          elTilt.style.setProperty("--cursor-pitch", `${currentPitch.toFixed(1)}deg`);
          prevPitch = currentPitch;
        }

        // Emit dynamic sparklings & light wake ONLY when cursor moves
        if (speed > 1.2 && !isTextMode) {
          const dirX = vx / (speed || 1);
          const dirY = vy / (speed || 1);

          // Arrow tail position (behind the pointer tip for 24px arrow)
          const tailX = currentX + 8.5 - dirX * 2.5;
          const tailY = currentY + 10 - dirY * 2.5;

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
      }

      // Draw active sparks & trailing wake on canvas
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
        <div class="shockwave-flash"></div>
        <div class="shockwave-outer"></div>
        <div class="shockwave-inner"></div>
        <div class="shockwave-echo"></div>
        <div class="shockwave-spark spark-1"></div>
        <div class="shockwave-spark spark-2"></div>
        <div class="shockwave-spark spark-3"></div>
        <div class="shockwave-spark spark-4"></div>
        <div class="shockwave-spark spark-5"></div>
        <div class="shockwave-spark spark-6"></div>
      `;

      elShockwaves.appendChild(wave);

      // Hard energetic burst: 20 explosive digital sparks radiating with high velocity
      const particleCount = 20;
      for (let i = 0; i < particleCount; i++) {
        const angle = (i / particleCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.35;
        const isOuter = i % 2 === 0;
        const speed = isOuter ? 7 + Math.random() * 7 : 3.5 + Math.random() * 3.5;
        addSparkle(
          x,
          y,
          -Math.cos(angle),
          -Math.sin(angle),
          speed,
          true
        );
      }

      setTimeout(() => {
        if (wave.parentNode === elShockwaves) {
          elShockwaves.removeChild(wave);
        }
      }, 550);
    }

    // Ultra lightweight mousemove with viewport boundary detection
    function handleMouseMove(e: MouseEvent) {
      // If cursor touches or crosses the screen edge, smoothly hide it
      if (
        e.clientX <= 0 ||
        e.clientY <= 0 ||
        e.clientX >= window.innerWidth - 1 ||
        e.clientY >= window.innerHeight - 1
      ) {
        handleMouseLeave();
        return;
      }

      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!isInside) {
        handleMouseEnter(e);
      }
    }

    // Hover detection hooked to mouseover: Only runs when hovered element changes!
    function handleMouseOver(e: MouseEvent) {
      updateCursorMode(e.target as Element);
    }

    // Mouseout fallback: detects when cursor leaves the document completely
    function handleMouseOut(e: MouseEvent) {
      if (!e.relatedTarget && !(e as any).toElement) {
        handleMouseLeave();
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
      if (!isInside) return;
      isInside = false;
      elCursor.classList.add("is-hidden");
      elCursor.classList.remove("is-pressed");
      elCursor.classList.remove("is-hovering");
      elCursor.classList.remove("is-text");
      currentHoverTarget = null;
      trailPoints.length = 0; // Clear ribbons so no line is left hanging on screen edge
    }

    function handleMouseEnter(e?: MouseEvent) {
      isInside = true;
      if (e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
        // Snap coordinates immediately to prevent cursor flying in from past exit point
        currentX = mouseX;
        currentY = mouseY;
        prevX = mouseX;
        prevY = mouseY;
        prevRenderX = -999;
        prevRenderY = -999;
        elCursor.style.transform = `translate3d(${currentX - 2.8}px, ${currentY - 2.8}px, 0)`;
      }
      trailPoints.length = 0;
      elCursor.classList.remove("is-hidden");
    }

    function handleVisibilityChange() {
      if (document.hidden) {
        handleMouseLeave();
      }
    }

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseover", handleMouseOver, { passive: true });
    window.addEventListener("mousedown", handleMouseDown, { passive: true });
    window.addEventListener("mouseup", handleMouseUp, { passive: true });

    // Multi-target exit/enter listeners (captures exit to browser address bar, tabs, devtools)
    document.addEventListener("mouseleave", handleMouseLeave, { passive: true });
    document.addEventListener("mouseenter", handleMouseEnter, { passive: true });
    document.addEventListener("mouseout", handleMouseOut, { passive: true });
    document.addEventListener("visibilitychange", handleVisibilityChange);

    document.documentElement.addEventListener("mouseleave", handleMouseLeave, { passive: true });
    document.documentElement.addEventListener("mouseenter", handleMouseEnter, { passive: true });

    elCursor.classList.add("is-hidden");
    rafId = requestAnimationFrame(animate);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("mouseout", handleMouseOut);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave);
      document.documentElement.removeEventListener("mouseenter", handleMouseEnter);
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
