"use client";

import { useEffect, useState } from "react";
import {
  AMBER_PATH,
  BLUE_PATH,
  SILHOUETTE_PATH,
} from "@/components/ui/BrandMark";

type ModuleKey = "desktop" | "web" | "movil" | "nucleo";
type Phase = "pickup" | "walk" | "snap" | "complete";

interface BuildModule {
  key: ModuleKey;
  code: string;
  label: string;
  slotX: number;
  slotY: number;
  slotW: number;
  slotH: number;
  isTopRow: boolean;
  trajectory: string;
}

const BUILD_MODULES: BuildModule[] = [
  {
    key: "desktop",
    code: "01",
    label: "DESKTOP",
    slotX: 270,
    slotY: 110,
    slotW: 132,
    slotH: 108,
    isTopRow: true,
    trajectory: "M 234 114 C 254 116, 260 132, 276 154",
  },
  {
    key: "web",
    code: "02",
    label: "WEB",
    slotX: 416,
    slotY: 110,
    slotW: 132,
    slotH: 108,
    isTopRow: true,
    trajectory: "M 234 102 C 306 72, 376 76, 444 118",
  },
  {
    key: "movil",
    code: "03",
    label: "MÓVIL",
    slotX: 270,
    slotY: 232,
    slotW: 132,
    slotH: 118,
    isTopRow: false,
    trajectory: "M 236 158 C 254 178, 250 232, 282 262",
  },
  {
    key: "nucleo",
    code: "04",
    label: "NÚCLEO",
    slotX: 416,
    slotY: 232,
    slotW: 132,
    slotH: 118,
    isTopRow: false,
    trajectory: "M 236 164 C 308 188, 366 216, 424 264",
  },
];

interface TimelineStep {
  activeIndex: number;
  phase: Phase;
  builtCount: number;
  durationMs: number;
}

const TIMELINE: TimelineStep[] = [
  // 01 DESKTOP
  { activeIndex: 0, phase: "pickup", builtCount: 0, durationMs: 650 },
  { activeIndex: 0, phase: "walk", builtCount: 0, durationMs: 950 },
  { activeIndex: 0, phase: "snap", builtCount: 1, durationMs: 850 },
  // 02 WEB
  { activeIndex: 1, phase: "pickup", builtCount: 1, durationMs: 650 },
  { activeIndex: 1, phase: "walk", builtCount: 1, durationMs: 950 },
  { activeIndex: 1, phase: "snap", builtCount: 2, durationMs: 850 },
  // 03 MÓVIL
  { activeIndex: 2, phase: "pickup", builtCount: 2, durationMs: 650 },
  { activeIndex: 2, phase: "walk", builtCount: 2, durationMs: 950 },
  { activeIndex: 2, phase: "snap", builtCount: 3, durationMs: 850 },
  // 04 NÚCLEO
  { activeIndex: 3, phase: "pickup", builtCount: 3, durationMs: 650 },
  { activeIndex: 3, phase: "walk", builtCount: 3, durationMs: 950 },
  { activeIndex: 3, phase: "snap", builtCount: 4, durationMs: 900 },
  // APP COMPLETA
  { activeIndex: 3, phase: "complete", builtCount: 4, durationMs: 2600 },
];

export function HeroBeetleBuilder() {
  // Inicia en paso 8 (ensamblando MÓVIL) para que el primer render SSR sea instantáneamente expresivo
  const [stepIndex, setStepIndex] = useState(7);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setStepIndex(TIMELINE.length - 1);
      return;
    }

    const current = TIMELINE[stepIndex];
    const timer = window.setTimeout(() => {
      setStepIndex((prev) => (prev + 1) % TIMELINE.length);
    }, current.durationMs);

    return () => window.clearTimeout(timer);
  }, [stepIndex]);

  const current = TIMELINE[stepIndex];
  const activeMod = BUILD_MODULES[current.activeIndex];
  const isComplete = current.phase === "complete";
  const isWalking = current.phase === "walk" || current.phase === "pickup";
  const progressPct = Math.round((current.builtCount / BUILD_MODULES.length) * 100);

  // Posición y postura del escarabajo según fase y fila (camina hacia adelante y atrás)
  let beetleX = 12;
  let beetleY = 160;
  let beetleRot = 12;

  if (current.phase === "pickup") {
    beetleX = 8;
    beetleY = activeMod.isTopRow ? 148 : 164;
    beetleRot = 10;
  } else if (current.phase === "walk") {
    beetleX = 46;
    beetleY = activeMod.isTopRow ? 128 : 156;
    beetleRot = 24;
  } else if (current.phase === "snap") {
    beetleX = 56;
    beetleY = activeMod.isTopRow ? 124 : 152;
    beetleRot = 30;
  } else {
    // complete: pose orgullosa junto a la app terminada
    beetleX = 28;
    beetleY = 154;
    beetleRot = 16;
  }

  // Posición del bloque que lleva en el cuerno (desaparece al encajar en su ranura)
  const showCarriedBlock = current.phase === "pickup" || current.phase === "walk";
  const carriedX =
    current.phase === "pickup"
      ? 92
      : activeMod.isTopRow
        ? 136
        : 138;
  const carriedY =
    current.phase === "pickup"
      ? activeMod.isTopRow
        ? 64
        : 84
      : activeMod.isTopRow
        ? 46
        : 76;

  const shadowX = beetleX + 90;

  function jumpToModule(moduleIdx: number) {
    // Salta directamente a la fase "walk" del módulo seleccionado
    setStepIndex(moduleIdx * 3 + 1);
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-ms-border bg-ms-surface-alt p-3 sm:p-4">
      <div className="ms-blueprint-grid relative overflow-hidden rounded-2xl border border-ms-border">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 600 450"
          className="block h-auto w-full"
          role="img"
          aria-label="Animación vectorial del escarabajo de Main System caminando y ensamblando cada módulo de tu aplicación a medida"
        >
          <defs>
            <filter
              id="ms-card-shadow"
              x="-12%"
              y="-12%"
              width="128%"
              height="132%"
            >
              <feDropShadow
                dx="0"
                dy="8"
                stdDeviation="10"
                floodColor="var(--ms-shadow)"
                floodOpacity="0.1"
              />
            </filter>
            <filter
              id="ms-block-shadow"
              x="-20%"
              y="-20%"
              width="145%"
              height="150%"
            >
              <feDropShadow
                dx="0"
                dy="10"
                stdDeviation="8"
                floodColor="var(--ms-shadow)"
                floodOpacity="0.18"
              />
            </filter>
            <marker
              id="ms-arrow-amber"
              viewBox="0 0 10 10"
              refX="7"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path
                d="M 1 1 L 8 5 L 1 9"
                fill="none"
                stroke="var(--ms-accent)"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </marker>
          </defs>

          {/* Marcas de registro del plano */}
          <g
            stroke="var(--ms-border-strong)"
            strokeWidth="1.5"
            strokeLinecap="round"
          >
            <path d="M 22 30 L 22 20 L 32 20" fill="none" />
            <path d="M 568 20 L 578 20 L 578 30" fill="none" />
            <path d="M 22 420 L 22 430 L 32 430" fill="none" />
            <path d="M 568 430 L 578 430 L 578 420" fill="none" />
          </g>

          {/* Encabezado técnico superior */}
          <text
            x="38"
            y="34"
            fill="var(--ms-ink-muted)"
            fontSize="10"
            fontWeight="600"
            letterSpacing="1.4"
            fontFamily="var(--font-jetbrains-mono), ui-monospace, monospace"
          >
            INGENIERÍA A MEDIDA · MS
          </text>

          {/* Línea de suelo donde camina el escarabajo */}
          <line
            x1="40"
            y1="406"
            x2="560"
            y2="406"
            stroke="var(--ms-border)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />

          {/* === DERECHA: MARCO MODULAR DE LA APP === */}
          <g filter="url(#ms-card-shadow)">
            <rect
              x="252"
              y="52"
              width="314"
              height="316"
              rx="18"
              fill="var(--ms-surface)"
              stroke={isComplete ? "var(--ms-brand)" : "var(--ms-border-strong)"}
              strokeWidth="1.75"
              style={{ transition: "stroke 350ms ease" }}
            />
          </g>

          {/* Barra superior de la ventana */}
          <path
            d="M 270 52 H 548 A 18 18 0 0 1 566 70 V 92 H 252 V 70 A 18 18 0 0 1 270 52 Z"
            fill="var(--ms-surface-alt)"
          />
          <line
            x1="252"
            y1="92"
            x2="566"
            y2="92"
            stroke="var(--ms-border)"
            strokeWidth="1.25"
          />

          {/* Barra de progreso sutil sobre el borde de la barra superior */}
          <rect
            x="252"
            y="90.5"
            width={(314 * progressPct) / 100}
            height="2.5"
            fill={isComplete ? "var(--ms-brand)" : "var(--ms-accent)"}
            style={{ transition: "width 500ms ease, fill 350ms ease" }}
          />

          {/* Puntos de ventana */}
          <circle cx="272" cy="72" r="4" fill="var(--ms-ink)" />
          <circle cx="286" cy="72" r="4" fill="var(--ms-brand)" />
          <circle cx="300" cy="72" r="4" fill="var(--ms-accent)" />

          <text
            x="550"
            y="76"
            textAnchor="end"
            fill={isComplete ? "var(--ms-brand)" : "var(--ms-ink-muted)"}
            fontSize="9.5"
            fontWeight="600"
            letterSpacing="1.2"
            fontFamily="var(--font-jetbrains-mono), ui-monospace, monospace"
          >
            {isComplete
              ? "TU APP · LISTA (100%)"
              : `ENSAMBLANDO · ${progressPct}%`}
          </text>

          {/* === 4 RANURAS MODULARES (SE VAN CONSTRUYENDO PASO A PASO) === */}
          {BUILD_MODULES.map((mod, idx) => {
            const isBuilt = idx < current.builtCount;
            const isTarget = !isComplete && idx === current.activeIndex && !isBuilt;
            const justSnapped =
              current.phase === "snap" && idx === current.activeIndex;

            if (!isBuilt) {
              return (
                <g key={mod.key}>
                  <rect
                    x={mod.slotX}
                    y={mod.slotY}
                    width={mod.slotW}
                    height={mod.slotH}
                    rx="12"
                    fill={isTarget ? "var(--ms-accent-soft)" : "var(--ms-bg)"}
                    fillOpacity={isTarget ? "0.85" : "0.6"}
                    stroke={isTarget ? "var(--ms-accent)" : "var(--ms-border-strong)"}
                    strokeWidth={isTarget ? "1.8" : "1.25"}
                    strokeDasharray="6 5"
                    style={{ transition: "all 300ms ease" }}
                  />
                  <g
                    stroke={isTarget ? "var(--ms-accent)" : "var(--ms-border-strong)"}
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    className={isTarget ? "ms-anim-spark" : undefined}
                  >
                    <line
                      x1={mod.slotX + mod.slotW / 2}
                      y1={mod.slotY + mod.slotH / 2 - 18}
                      x2={mod.slotX + mod.slotW / 2}
                      y2={mod.slotY + mod.slotH / 2 - 4}
                    />
                    <line
                      x1={mod.slotX + mod.slotW / 2 - 7}
                      y1={mod.slotY + mod.slotH / 2 - 11}
                      x2={mod.slotX + mod.slotW / 2 + 7}
                      y2={mod.slotY + mod.slotH / 2 - 11}
                    />
                  </g>
                  <text
                    x={mod.slotX + mod.slotW / 2}
                    y={mod.slotY + mod.slotH / 2 + 16}
                    textAnchor="middle"
                    fill={isTarget ? "var(--ms-accent-text)" : "var(--ms-ink-subtle)"}
                    fontSize="8.8"
                    fontWeight="600"
                    letterSpacing="1"
                    fontFamily="var(--font-jetbrains-mono), ui-monospace, monospace"
                  >
                    {mod.label}
                  </text>
                  {isTarget && (
                    <text
                      x={mod.slotX + mod.slotW / 2}
                      y={mod.slotY + mod.slotH / 2 + 31}
                      textAnchor="middle"
                      fill="var(--ms-accent-text)"
                      opacity="0.85"
                      fontSize="8.2"
                      fontFamily="var(--font-inter), ui-sans-serif, sans-serif"
                    >
                      En camino...
                    </text>
                  )}
                </g>
              );
            }

            // Módulo ya ensamblado con animación pop al encajar
            return (
              <g
                key={mod.key}
                className={justSnapped ? "ms-module-pop" : undefined}
              >
                {mod.key === "desktop" && (
                  <>
                    <rect
                      x={mod.slotX}
                      y={mod.slotY}
                      width={mod.slotW}
                      height={mod.slotH}
                      rx="12"
                      fill="var(--ms-bg)"
                      stroke="var(--ms-border)"
                      strokeWidth="1.5"
                    />
                    <rect
                      x="282"
                      y="122"
                      width="60"
                      height="18"
                      rx="9"
                      fill="var(--ms-brand-soft)"
                      stroke="var(--ms-brand-border)"
                      strokeWidth="1"
                    />
                    <text
                      x="312"
                      y="134"
                      textAnchor="middle"
                      fill="var(--ms-brand)"
                      fontSize="8.5"
                      fontWeight="600"
                      letterSpacing="0.8"
                      fontFamily="var(--font-jetbrains-mono), ui-monospace, monospace"
                    >
                      DESKTOP
                    </text>
                    <circle
                      cx="384"
                      cy="131"
                      r="7"
                      fill="var(--ms-brand-soft)"
                      stroke="var(--ms-brand-border)"
                      strokeWidth="1"
                    />
                    <path
                      d="M 380.8 131 L 383 133.2 L 387.4 128.8"
                      fill="none"
                      stroke="var(--ms-brand)"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <rect x="282" y="152" width="108" height="10" rx="5" fill="var(--ms-border)" />
                    <rect x="282" y="170" width="76" height="8" rx="4" fill="var(--ms-border)" />
                    <rect
                      x="282"
                      y="186"
                      width="46"
                      height="18"
                      rx="6"
                      fill="var(--ms-brand-soft)"
                      stroke="var(--ms-brand-border)"
                      strokeWidth="1"
                    />
                    <rect
                      x="334"
                      y="186"
                      width="56"
                      height="18"
                      rx="6"
                      fill="var(--ms-surface)"
                      stroke="var(--ms-border)"
                      strokeWidth="1"
                    />
                  </>
                )}

                {mod.key === "web" && (
                  <>
                    <rect
                      x={mod.slotX}
                      y={mod.slotY}
                      width={mod.slotW}
                      height={mod.slotH}
                      rx="12"
                      fill="var(--ms-brand-soft)"
                      stroke="var(--ms-brand-border)"
                      strokeWidth="1.5"
                    />
                    <rect
                      x="428"
                      y="122"
                      width="44"
                      height="18"
                      rx="9"
                      fill="var(--ms-brand)"
                    />
                    <text
                      x="450"
                      y="134"
                      textAnchor="middle"
                      fill="var(--ms-on-brand)"
                      fontSize="8.5"
                      fontWeight="600"
                      letterSpacing="0.8"
                      fontFamily="var(--font-jetbrains-mono), ui-monospace, monospace"
                    >
                      WEB
                    </text>
                    <circle
                      cx="530"
                      cy="131"
                      r="7"
                      fill="var(--ms-surface)"
                      stroke="var(--ms-brand-border)"
                      strokeWidth="1"
                    />
                    <path
                      d="M 526.8 131 L 529 133.2 L 533.4 128.8"
                      fill="none"
                      stroke="var(--ms-brand)"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <rect
                      x="428"
                      y="152"
                      width="108"
                      height="10"
                      rx="5"
                      fill="var(--ms-brand-border)"
                    />
                    <rect
                      x="428"
                      y="170"
                      width="50"
                      height="34"
                      rx="7"
                      fill="var(--ms-surface)"
                      stroke="var(--ms-brand-border)"
                      strokeWidth="1"
                    />
                    <rect
                      x="484"
                      y="170"
                      width="52"
                      height="15"
                      rx="5"
                      fill="var(--ms-surface)"
                      stroke="var(--ms-brand-border)"
                      strokeWidth="1"
                    />
                    <rect
                      x="484"
                      y="190"
                      width="38"
                      height="14"
                      rx="5"
                      fill="var(--ms-surface)"
                      stroke="var(--ms-brand-border)"
                      strokeWidth="1"
                    />
                  </>
                )}

                {mod.key === "movil" && (
                  <>
                    <rect
                      x={mod.slotX}
                      y={mod.slotY}
                      width={mod.slotW}
                      height={mod.slotH}
                      rx="12"
                      fill="var(--ms-accent-soft)"
                      stroke="var(--ms-accent-border)"
                      strokeWidth="1.5"
                    />
                    <rect
                      x="282"
                      y="244"
                      width="52"
                      height="18"
                      rx="9"
                      fill="var(--ms-accent)"
                    />
                    <text
                      x="308"
                      y="256"
                      textAnchor="middle"
                      fill="var(--ms-on-accent)"
                      fontSize="8.5"
                      fontWeight="600"
                      letterSpacing="0.8"
                      fontFamily="var(--font-jetbrains-mono), ui-monospace, monospace"
                    >
                      MÓVIL
                    </text>
                    <circle
                      cx="384"
                      cy="253"
                      r="7"
                      fill="var(--ms-surface)"
                      stroke="var(--ms-accent-border)"
                      strokeWidth="1"
                    />
                    <path
                      d="M 380.8 253 L 383 255.2 L 387.4 250.8"
                      fill="none"
                      stroke="var(--ms-accent-text)"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <rect
                      x="282"
                      y="276"
                      width="108"
                      height="10"
                      rx="5"
                      fill="var(--ms-accent-border)"
                    />
                    <rect
                      x="282"
                      y="296"
                      width="62"
                      height="24"
                      rx="7"
                      fill="var(--ms-brand)"
                    />
                    <rect
                      x="350"
                      y="296"
                      width="40"
                      height="24"
                      rx="7"
                      fill="var(--ms-surface)"
                      stroke="var(--ms-accent-border)"
                      strokeWidth="1"
                    />
                    <rect
                      x="282"
                      y="328"
                      width="84"
                      height="8"
                      rx="4"
                      fill="var(--ms-accent-border)"
                    />
                  </>
                )}

                {mod.key === "nucleo" && (
                  <>
                    <rect
                      x={mod.slotX}
                      y={mod.slotY}
                      width={mod.slotW}
                      height={mod.slotH}
                      rx="12"
                      fill="var(--ms-surface-alt)"
                      stroke="var(--ms-border)"
                      strokeWidth="1.5"
                    />
                    <rect
                      x="428"
                      y="244"
                      width="60"
                      height="18"
                      rx="9"
                      fill="var(--ms-surface)"
                      stroke="var(--ms-border-strong)"
                      strokeWidth="1"
                    />
                    <text
                      x="458"
                      y="256"
                      textAnchor="middle"
                      fill="var(--ms-ink)"
                      fontSize="8.5"
                      fontWeight="600"
                      letterSpacing="0.8"
                      fontFamily="var(--font-jetbrains-mono), ui-monospace, monospace"
                    >
                      NÚCLEO
                    </text>
                    <circle
                      cx="530"
                      cy="253"
                      r="7"
                      fill="var(--ms-brand-soft)"
                      stroke="var(--ms-brand-border)"
                      strokeWidth="1"
                    />
                    <path
                      d="M 526.8 253 L 529 255.2 L 533.4 250.8"
                      fill="none"
                      stroke="var(--ms-brand)"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle
                      cx="482"
                      cy="304"
                      r="24"
                      fill="none"
                      stroke="var(--ms-border-strong)"
                      strokeWidth="1.5"
                      strokeDasharray="4 3"
                    />
                    <circle
                      cx="482"
                      cy="304"
                      r="14"
                      fill="var(--ms-brand-soft)"
                      stroke="var(--ms-brand)"
                      strokeWidth="1.5"
                    />
                    <circle cx="482" cy="304" r="5" fill="var(--ms-accent)" />
                  </>
                )}

                {/* Chispas breves al encajar el módulo */}
                {justSnapped && (
                  <g
                    stroke="var(--ms-accent)"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    className="ms-anim-spark"
                  >
                    <line
                      x1={mod.slotX - 6}
                      y1={mod.slotY - 2}
                      x2={mod.slotX - 6}
                      y2={mod.slotY + 8}
                    />
                    <line
                      x1={mod.slotX - 11}
                      y1={mod.slotY + 3}
                      x2={mod.slotX - 1}
                      y2={mod.slotY + 3}
                    />
                  </g>
                )}
              </g>
            );
          })}

          {/* Trayectoria guía animada mientras el escarabajo transporta el módulo */}
          {current.phase === "walk" && (
            <path
              d={activeMod.trajectory}
              fill="none"
              stroke="var(--ms-accent)"
              strokeWidth="2"
              strokeDasharray="6 5"
              strokeLinecap="round"
              markerEnd="url(#ms-arrow-amber)"
              className="ms-anim-dash"
            />
          )}

          {/* Pequeñas marcas de pasos detrás del escarabajo cuando camina */}
          {isWalking && (
            <g className="ms-step-puff" fill="var(--ms-border-strong)">
              <circle cx={shadowX - 58} cy="402" r="2.8" />
              <circle cx={shadowX - 70} cy="399" r="2" />
            </g>
          )}

          {/* Sombra en el suelo sincronizada con la caminata del escarabajo */}
          <ellipse
            cx={shadowX}
            cy="404"
            rx="70"
            ry="9.5"
            fill="var(--ms-shadow)"
            fillOpacity="0.16"
            style={{ transition: "cx 650ms cubic-bezier(0.25, 0.9, 0.35, 1)" }}
          />

          {/* === IZQUIERDA: NUESTRO ESCARABAJO SVG CAMINANDO Y CONSTRUYENDO === */}
          <g
            style={{
              transform: `translate(${beetleX}px, ${beetleY}px)`,
              transition: "transform 650ms cubic-bezier(0.25, 0.9, 0.35, 1)",
            }}
          >
            <g
              style={{
                transform: `rotate(${beetleRot}deg)`,
                transformOrigin: "88px 120px",
                transition: "transform 650ms cubic-bezier(0.25, 0.9, 0.35, 1)",
              }}
            >
              <g className={isWalking ? "ms-beetle-gait" : "ms-beetle-idle"}>
                <g transform="scale(0.242)">
                  <path
                    d={SILHOUETTE_PATH}
                    fill="var(--ms-logo-outline)"
                    fillRule="evenodd"
                  />
                  <path
                    d={BLUE_PATH}
                    fill="var(--ms-logo-body)"
                    fillRule="evenodd"
                  />
                  <path
                    d={AMBER_PATH}
                    fill="var(--ms-logo-accent)"
                    fillRule="evenodd"
                  />
                </g>
              </g>
            </g>
          </g>

          {/* === MÓDULO TRANSPORTADO EN EL CUERNO DEL ESCARABAJO === */}
          <g
            style={{
              opacity: showCarriedBlock ? 1 : 0,
              transform: showCarriedBlock
                ? `translate(${carriedX}px, ${carriedY}px)`
                : `translate(${activeMod.slotX + 12}px, ${activeMod.slotY + 12}px)`,
              transition:
                "transform 580ms cubic-bezier(0.25, 0.9, 0.35, 1), opacity 240ms ease",
            }}
          >
            <g
              style={{
                transform: showCarriedBlock
                  ? "rotate(-8deg) scale(1)"
                  : "rotate(0deg) scale(0.88)",
                transformOrigin: "53px 39px",
                transition: "transform 580ms cubic-bezier(0.25, 0.9, 0.35, 1)",
              }}
            >
              <g filter="url(#ms-block-shadow)">
                <rect
                  x="0"
                  y="0"
                  width="106"
                  height="78"
                  rx="12"
                  fill="var(--ms-surface)"
                  stroke="var(--ms-accent)"
                  strokeWidth="2.2"
                />
                <rect
                  x="11"
                  y="11"
                  width="58"
                  height="17"
                  rx="8.5"
                  fill="var(--ms-accent-soft)"
                  stroke="var(--ms-accent-border)"
                  strokeWidth="1"
                />
                <text
                  x="40"
                  y="22.5"
                  textAnchor="middle"
                  fill="var(--ms-accent-text)"
                  fontSize="8"
                  fontWeight="700"
                  letterSpacing="0.8"
                  fontFamily="var(--font-jetbrains-mono), ui-monospace, monospace"
                >
                  {activeMod.label}
                </text>
                <circle cx="90" cy="19.5" r="3.8" fill="var(--ms-accent)" />
                <rect
                  x="11"
                  y="37"
                  width="84"
                  height="8"
                  rx="4"
                  fill="var(--ms-border)"
                />
                <rect
                  x="11"
                  y="51"
                  width="50"
                  height="16"
                  rx="5.5"
                  fill="var(--ms-brand)"
                />
                <rect
                  x="67"
                  y="51"
                  width="28"
                  height="16"
                  rx="5.5"
                  fill="var(--ms-surface-alt)"
                  stroke="var(--ms-border)"
                  strokeWidth="1"
                />
              </g>
            </g>
          </g>

          {/* Destellos suaves al completar toda la app */}
          {isComplete && (
            <>
              <g
                stroke="var(--ms-brand)"
                strokeWidth="1.8"
                strokeLinecap="round"
                className="ms-anim-spark"
              >
                <line x1="232" y1="62" x2="232" y2="72" />
                <line x1="227" y1="67" x2="237" y2="67" />
              </g>
              <g
                stroke="var(--ms-accent)"
                strokeWidth="1.8"
                strokeLinecap="round"
                className="ms-anim-spark"
              >
                <line x1="210" y1="126" x2="210" y2="136" />
                <line x1="205" y1="131" x2="215" y2="131" />
              </g>
            </>
          )}

          {/* Pie de plano */}
          <text
            x="38"
            y="431"
            fill="var(--ms-ink-muted)"
            fontSize="9.5"
            fontWeight="500"
            letterSpacing="0.9"
            fontFamily="var(--font-jetbrains-mono), ui-monospace, monospace"
          >
            {isComplete
              ? "SISTEMA INTEGRADO · LISTO PARA TU NEGOCIO"
              : `PASO ${activeMod.code} · CONSTRUYENDO MÓDULO ${activeMod.label}`}
          </text>
        </svg>

        {/* Indicador interactivo de etapas de construcción */}
        <div className="flex flex-wrap items-center justify-between gap-1.5 border-t border-ms-border bg-ms-bg/90 px-3 py-2.5 sm:px-4">
          <div className="flex flex-wrap items-center gap-1.5">
            {BUILD_MODULES.map((mod, idx) => {
              const done = idx < current.builtCount;
              const active = !isComplete && idx === current.activeIndex;
              return (
                <button
                  key={mod.key}
                  type="button"
                  onClick={() => jumpToModule(idx)}
                  className={`font-mono-label cursor-pointer rounded-full border px-2.5 py-1 text-[10px] transition-colors ${
                    active
                      ? "border-ms-accent bg-ms-accent-soft text-ms-accent-text"
                      : done
                        ? "border-ms-brand-border bg-ms-brand-soft text-ms-brand"
                        : "border-ms-border bg-ms-surface text-ms-ink-muted hover:border-ms-border-strong"
                  }`}
                >
                  {mod.code} {mod.label}
                </button>
              );
            })}
          </div>
          <span className="font-mono-label hidden text-[10px] text-ms-ink-muted sm:inline">
            {progressPct}%
          </span>
        </div>
      </div>
    </div>
  );
}
