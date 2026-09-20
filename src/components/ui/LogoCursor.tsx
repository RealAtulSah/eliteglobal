"use client";

import { useEffect, useRef } from "react";

export function LogoCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );

    const cursor = cursorRef.current;
    const tilt = tiltRef.current;
    const image = imgRef.current;

    if (!cursor || !tilt || !image || !mediaQuery.matches) return;

    const elCursor = cursor;
    const elTilt = tilt;
    const elImage = image;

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

    function updateSpinSpeed() {
      if (reducedMotion.matches) return;

      const movementSpeed = Math.min(speed, 80);

      /*
        Idle: 6s
        Fast movement: approaches 2.5s
      */
      const normalized = clamp(movementSpeed / 80, 0, 1);

      const duration =
        6 - normalized * 3.5;

      elImage.style.setProperty(
        "--spin-duration",
        `${duration.toFixed(2)}s`
      );
    }

    function animate() {
      currentX = lerp(currentX, mouseX, 0.2);
      currentY = lerp(currentY, mouseY, 0.2);

      /*
        The outer cursor uses translate3d only.
        The logo itself stays centered around the pointer.
      */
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

        /*
          Gradually reduce velocity when the mouse stops.
        */
        velocityX = lerp(velocityX, 0, 0.12);
        velocityY = lerp(velocityY, 0, 0.12);

        speed = Math.sqrt(
          velocityX * velocityX +
          velocityY * velocityY
        );

        /*
          Tilt follows movement direction.
        */
        targetTiltX = clamp(
          velocityY * -0.55,
          -20,
          20
        );

        targetTiltY = clamp(
          velocityX * 0.55,
          -20,
          20
        );

        updateSpinSpeed();
      } else {
        targetTiltX = 0;
        targetTiltY = 0;

        currentTiltX = lerp(currentTiltX, 0, 0.15);
        currentTiltY = lerp(currentTiltY, 0, 0.15);

        elTilt.style.setProperty(
          "--tilt-x",
          `${currentTiltX}deg`
        );

        elTilt.style.setProperty(
          "--tilt-y",
          `${currentTiltY}deg`
        );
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

    const handleReducedMotionChange = () => {
      if (reducedMotion.matches) {
        elImage.style.animation = "none";
        targetTiltX = 0;
        targetTiltY = 0;
      } else {
        elImage.style.animation = "";
      }
    };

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

    reducedMotion.addEventListener("change", handleReducedMotionChange);

    elCursor.classList.add("is-hidden");

    rafId = requestAnimationFrame(animate);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("mouseenter", handleMouseEnter);
      reducedMotion.removeEventListener("change", handleReducedMotionChange);
    };
  }, []);

  return (
    <div id="logo-cursor" ref={cursorRef} aria-hidden="true">
      <div className="logo-cursor-tilt" ref={tiltRef}>
        <img
          ref={imgRef}
          src="/icon_logo.png"
          alt=""
          draggable="false"
          width="128"
          height="128"
        />
      </div>
    </div>
  );
}
