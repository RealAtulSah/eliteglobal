"use client";

import { useEffect, useRef } from "react";

export function LogoCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const shockwaveContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const cursor = cursorRef.current;
    const tilt = tiltRef.current;
    const shockwaves = shockwaveContainerRef.current;

    if (!cursor || !tilt || !mediaQuery.matches) return;

    const elCursor = cursor;
    const elTilt = tilt;
    const elShockwaves = shockwaveContainerRef.current;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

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
    let rafId: number | null = null;

    const lerp = (start: number, end: number, factor: number) =>
      start + (end - start) * factor;
    const clamp = (value: number, min: number, max: number) =>
      Math.max(min, Math.min(max, value));

    function updateCursorMode(target: Element | null) {
      if (!target) return;

      const isText = !!target.closest(
        'input[type="text"], input[type="search"], input[type="email"], input[type="password"], input[type="tel"], input[type="url"], textarea, [contenteditable="true"]'
      );
      elCursor.classList.toggle("is-text", isText);

      const isHover =
        !isText &&
        !!target.closest(
          'a, button, [role="button"], input[type="submit"], input[type="button"], [data-cursor="hover"], .interactive, select, summary'
        );
      elCursor.classList.toggle("is-hovering", isHover);
    }

    function animate() {
      // Fluid, responsive cursor tracking
      currentX = lerp(currentX, mouseX, 0.4);
      currentY = lerp(currentY, mouseY, 0.4);

      // Render offset: element size is 100x64, arrow tip is calibrated at (50, 20)
      elCursor.style.transform = `translate3d(${currentX - 50}px, ${currentY - 20}px, 0)`;

      const vx = currentX - prevX;
      const vy = currentY - prevY;
      prevX = currentX;
      prevY = currentY;

      if (!reducedMotion.matches) {
        // Dynamic tilt coupled to movement velocity
        targetAngle = clamp(vx * 0.75, -12, 12);
        targetPitch = clamp(vy * -0.5, -8, 8);

        currentAngle = lerp(currentAngle, targetAngle, 0.18);
        currentPitch = lerp(currentPitch, targetPitch, 0.18);

        // Glide smoothly to rest when stopped
        if (Math.abs(currentAngle) < 0.02) currentAngle = 0;
        if (Math.abs(currentPitch) < 0.02) currentPitch = 0;

        elTilt.style.setProperty("--cursor-rot", `${currentAngle.toFixed(2)}deg`);
        elTilt.style.setProperty("--cursor-pitch", `${currentPitch.toFixed(2)}deg`);
      } else {
        elTilt.style.setProperty("--cursor-rot", "0deg");
        elTilt.style.setProperty("--cursor-pitch", "0deg");
      }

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
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, []);

  return (
    <>
      <div id="cyber-cursor" ref={cursorRef} aria-hidden="true">
        <div className="cyber-cursor-tilt" ref={tiltRef}>
          {/* Default Chrome Arrow with Streaming Cyan Trail */}
          <div className="cyber-cursor-layer layer-default" />
          {/* Hover State: Glowing Neon-Blue Aura & Laser Flare */}
          <div className="cyber-cursor-layer layer-hover" />
          {/* Click State: Electric Concentric Shockwave Pulse */}
          <div className="cyber-cursor-layer layer-click" />
          {/* Text Input State: Glowing Cyber I-Beam */}
          <div className="cyber-cursor-text" />
        </div>
      </div>
      <div
        id="cyber-shockwave-container"
        ref={shockwaveContainerRef}
        aria-hidden="true"
      />
    </>
  );
}
