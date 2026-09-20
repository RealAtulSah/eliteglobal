"use client";

import { useEffect, useRef } from "react";

export function LogoCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const sphereRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );

    const cursor = cursorRef.current;
    const tilt = tiltRef.current;
    const sphere = sphereRef.current;

    if (!cursor || !tilt || !sphere || !mediaQuery.matches) return;

    const elCursor = cursor;
    const elTilt = tilt;
    const elSphere = sphere;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    let currentX = mouseX;
    let currentY = mouseY;
    let prevCurrentX = mouseX;
    let prevCurrentY = mouseY;

    let targetTiltX = 0;
    let targetTiltY = 0;
    let currentTiltX = 0;
    let currentTiltY = 0;

    let rotationVelocity = 0;
    let sphereAngle = 0;
    let lastDir = 1;

    let isInside = false;
    let rafId: number | null = null;

    const lerp = (start: number, end: number, factor: number) =>
      start + (end - start) * factor;

    const clamp = (value: number, min: number, max: number) =>
      Math.max(min, Math.min(max, value));

    function updateHoverState(target: Element | null) {
      const hoverTarget = target?.closest?.(
        'a, button, [data-cursor="hover"]'
      );

      elCursor.classList.toggle("is-hovering", !!hoverTarget);
    }

    function animate() {
      // Smooth cursor position interpolation
      currentX = lerp(currentX, mouseX, 0.25);
      currentY = lerp(currentY, mouseY, 0.25);

      elCursor.style.transform =
        `translate3d(${currentX - 24}px, ${currentY - 24}px, 0)`;

      // Real movement delta of the cursor element
      const dx = currentX - prevCurrentX;
      const dy = currentY - prevCurrentY;
      prevCurrentX = currentX;
      prevCurrentY = currentY;

      if (!reducedMotion.matches) {
        // Dynamic 3D perspective tilt coupled to cursor movement
        targetTiltX = clamp(dy * -1.8, -15, 15);
        targetTiltY = clamp(dx * 1.8, -15, 15);

        currentTiltX = lerp(currentTiltX, targetTiltX, 0.12);
        currentTiltY = lerp(currentTiltY, targetTiltY, 0.12);

        elTilt.style.setProperty(
          "--tilt-x",
          `${currentTiltX.toFixed(2)}deg`
        );

        elTilt.style.setProperty(
          "--tilt-y",
          `${currentTiltY.toFixed(2)}deg`
        );

        // Track horizontal movement direction
        if (Math.abs(dx) > 0.1) {
          lastDir = dx > 0 ? 1 : -1;
        }

        // Physical rolling impulse driven ONLY by user cursor motion
        // (Circumference ~150px = 24 frames, so ~0.14 frames/px roll ratio)
        const motionImpulse = (dx * 0.14) + (lastDir * Math.abs(dy) * 0.03);

        // Smooth momentum blend
        rotationVelocity = lerp(rotationVelocity, motionImpulse, 0.35);

        // Smooth friction decay so it glides naturally to a stop when mouse stops
        rotationVelocity *= 0.90;

        // When mouse is idle/stopped, halt completely (no autonomous rotation)
        if (
          Math.abs(rotationVelocity) < 0.0008 &&
          Math.abs(dx) < 0.05 &&
          Math.abs(dy) < 0.05
        ) {
          rotationVelocity = 0;
        }

        // Advance 3D turntable frame only when motion velocity exists
        if (rotationVelocity !== 0) {
          sphereAngle = (sphereAngle + rotationVelocity + 24000) % 24;
          const frameIndex = Math.floor(sphereAngle) % 24;
          elSphere.style.backgroundPosition = `${-frameIndex * 48}px 0px`;
        }
      } else {
        currentTiltX = lerp(currentTiltX, 0, 0.15);
        currentTiltY = lerp(currentTiltY, 0, 0.15);

        elTilt.style.setProperty("--tilt-x", "0deg");
        elTilt.style.setProperty("--tilt-y", "0deg");
        elSphere.style.backgroundPosition = "0px 0px";
      }

      rafId = requestAnimationFrame(animate);
    }

    function handleMouseMove(event: MouseEvent) {
      mouseX = event.clientX;
      mouseY = event.clientY;

      updateHoverState(event.target as Element);

      if (!isInside) {
        isInside = true;
        elCursor.classList.remove("is-hidden");
      }
    }

    function handleMouseDown() {
      elCursor.classList.add("is-pressed");
    }

    function handleMouseUp() {
      elCursor.classList.remove("is-pressed");
    }

    function handleMouseLeave() {
      isInside = false;
      elCursor.classList.add("is-hidden");
      elCursor.classList.remove("is-pressed");
      elCursor.classList.remove("is-hovering");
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
    <div id="logo-cursor" ref={cursorRef} aria-hidden="true">
      <div className="logo-cursor-tilt" ref={tiltRef}>
        <div className="logo-cursor-sphere" ref={sphereRef} />
      </div>
    </div>
  );
}
