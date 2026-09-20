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

    let previousX = mouseX;
    let previousY = mouseY;

    let velocityX = 0;
    let velocityY = 0;
    let speed = 0;

    let targetTiltX = 0;
    let targetTiltY = 0;

    let currentTiltX = 0;
    let currentTiltY = 0;

    let isInside = false;
    let rafId: number | null = null;
    let sphereAngle = 0;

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
      currentX = lerp(currentX, mouseX, 0.2);
      currentY = lerp(currentY, mouseY, 0.2);

      elCursor.style.transform =
        `translate3d(${currentX - 24}px, ${currentY - 24}px, 0)`;

      if (!reducedMotion.matches) {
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

        velocityX = lerp(velocityX, 0, 0.12);
        velocityY = lerp(velocityY, 0, 0.12);

        speed = Math.sqrt(
          velocityX * velocityX +
          velocityY * velocityY
        );

        targetTiltX = clamp(velocityY * -0.45, -15, 15);
        targetTiltY = clamp(velocityX * 0.45, -15, 15);

        // Smooth horizontal 3D rotation:
        // Base steady rotation: 0.2 frames per tick (~1.9s per full 360 turn)
        // Velocity adds responsive rotation in the direction of mouse travel
        const rotationDelta = 0.2 + (velocityX * 0.04);
        sphereAngle = (sphereAngle + rotationDelta + 24000) % 24;
        const frameIndex = Math.floor(sphereAngle) % 24;
        elSphere.style.backgroundPosition = `${-frameIndex * 48}px 0px`;
      } else {
        targetTiltX = 0;
        targetTiltY = 0;

        currentTiltX = lerp(currentTiltX, 0, 0.15);
        currentTiltY = lerp(currentTiltY, 0, 0.15);

        elTilt.style.setProperty("--tilt-x", "0deg");
        elTilt.style.setProperty("--tilt-y", "0deg");
        elSphere.style.backgroundPosition = "0px 0px";
      }

      previousX = mouseX;
      previousY = mouseY;

      rafId = requestAnimationFrame(animate);
    }

    function handleMouseMove(event: MouseEvent) {
      mouseX = event.clientX;
      mouseY = event.clientY;

      velocityX = mouseX - previousX;
      velocityY = mouseY - previousY;

      speed = Math.sqrt(
        velocityX * velocityX +
        velocityY * velocityY
      );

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

    window.addEventListener(
      "mousemove",
      handleMouseMove,
      { passive: true }
    );

    window.addEventListener(
      "mousedown",
      handleMouseDown,
      { passive: true }
    );

    window.addEventListener(
      "mouseup",
      handleMouseUp,
      { passive: true }
    );

    window.addEventListener(
      "mouseleave",
      handleMouseLeave,
      { passive: true }
    );

    window.addEventListener(
      "mouseenter",
      handleMouseEnter,
      { passive: true }
    );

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
