"use client";

import { useEffect, useRef } from "react";
import { BrandMark } from "@/components/ui/BrandMark";

function shortestAngleDelta(from: number, to: number): number {
  let diff = ((to - from + 180) % 360 + 360) % 360 - 180;
  if (diff < -180) diff += 360;
  return diff;
}

export function CursorBeetle() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const rotRef = useRef<HTMLDivElement | null>(null);
  const walkRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!finePointer || reducedMotion) return;

    const wrapper = wrapperRef.current;
    const rotEl = rotRef.current;
    const walkEl = walkRef.current;
    if (!wrapper || !rotEl || !walkEl) return;

    let mouseX = -100;
    let mouseY = -100;
    let posX = -100;
    let posY = -100;
    let angle = 0;
    let initialized = false;
    let hiddenOverInput = false;
    let pointerInside = false;
    let rafId = 0;
    let idleTimer: number | null = null;

    const STOP_DISTANCE = 36; // Mantiene distancia prudente para nunca tapar el cursor ni el texto

    const setOpacity = (val: string) => {
      wrapper.style.opacity = val;
    };

    const setWalking = (walking: boolean) => {
      if (walking) {
        walkEl.classList.add("ms-mini-beetle-walk");
      } else {
        walkEl.classList.remove("ms-mini-beetle-walk");
      }
    };

    const scheduleIdleFade = () => {
      if (idleTimer !== null) window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        if (pointerInside && !hiddenOverInput) {
          setOpacity("0.22");
        }
      }, 1600);
    };

    const tick = () => {
      rafId = 0;

      const dx = mouseX - posX;
      const dy = mouseY - posY;
      const dist = Math.hypot(dx, dy);

      if (dist > STOP_DISTANCE) {
        // Avanza suavemente deteniéndose a ~36px del puntero
        const targetX = mouseX - (dx / dist) * STOP_DISTANCE;
        const targetY = mouseY - (dy / dist) * STOP_DISTANCE;

        posX += (targetX - posX) * 0.1;
        posY += (targetY - posY) * 0.1;

        // El escarabajo SVG apunta originalmente hacia arriba (-90°), sumamos 90° para alinear el cuerno al avance
        const targetAngle = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
        angle += shortestAngleDelta(angle, targetAngle) * 0.16;

        wrapper.style.transform = `translate3d(${posX}px, ${posY}px, 0) translate(-50%, -50%)`;
        rotEl.style.transform = `rotate(${angle}deg)`;

        const remaining = Math.hypot(targetX - posX, targetY - posY);
        setWalking(remaining > 2.5);

        if (remaining > 0.6) {
          rafId = window.requestAnimationFrame(tick);
        } else {
          setWalking(false);
        }
      } else {
        setWalking(false);
      }
    };

    const startLoop = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;

      mouseX = e.clientX;
      mouseY = e.clientY;
      pointerInside = true;

      // Oculta discretamente sobre campos de texto para no molestar al escribir
      const target = e.target as HTMLElement | null;
      hiddenOverInput = Boolean(
        target?.closest("input, textarea, select, [contenteditable='true']")
      );

      if (!initialized) {
        initialized = true;
        posX = mouseX - STOP_DISTANCE;
        posY = mouseY + STOP_DISTANCE * 0.6;
        wrapper.style.transform = `translate3d(${posX}px, ${posY}px, 0) translate(-50%, -50%)`;
      }

      setOpacity(hiddenOverInput ? "0" : "0.78");
      scheduleIdleFade();
      startLoop();
    };

    const onPointerLeave = () => {
      pointerInside = false;
      setOpacity("0");
      setWalking(false);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (idleTimer !== null) window.clearTimeout(idleTimer);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[60] opacity-0 transition-opacity duration-300"
      style={{ willChange: "transform, opacity" }}
    >
      <div ref={rotRef}>
        <div ref={walkRef}>
          <BrandMark
            variant="color"
            height={22}
            className="drop-shadow-xs"
          />
        </div>
      </div>
    </div>
  );
}
