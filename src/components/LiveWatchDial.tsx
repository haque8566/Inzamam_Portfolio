"use client";

import { useEffect, useRef } from "react";

const TICKS = Array.from({ length: 60 }, (_, i) => i);

export function LiveWatchDial() {
  const hourRef = useRef<SVGGElement>(null);
  const minRef = useRef<SVGGElement>(null);
  const secRef = useRef<SVGGElement>(null);
  const timeTextRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const ms = now.getMilliseconds();
      const s = now.getSeconds() + ms / 1000;
      const m = now.getMinutes() + s / 60;
      const h = (now.getHours() % 12) + m / 60;

      if (hourRef.current) {
        hourRef.current.setAttribute("transform", `rotate(${h * 30} 100 100)`);
      }
      if (minRef.current) {
        minRef.current.setAttribute("transform", `rotate(${m * 6} 100 100)`);
      }
      if (secRef.current) {
        secRef.current.setAttribute("transform", `rotate(${s * 6} 100 100)`);
      }
      if (timeTextRef.current) {
        timeTextRef.current.textContent = now.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        });
      }
    };

    updateClock();
    const id = setInterval(updateClock, 50);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      className="relative grid size-40 sm:size-44 lg:size-[190px] place-items-center rounded-full border border-border shadow-[var(--shadow-float)] lg:absolute lg:left-1/2 lg:top-0 lg:-translate-x-1/2 lg:translate-y-[-22%]"
      style={{ background: "var(--dial)" }}
      aria-label="Live analog clock"
    >
      <div
        className="absolute inset-2.5 rounded-full border"
        style={{ borderColor: "var(--dial-line)" }}
      />

      <svg viewBox="0 0 200 200" className="relative h-full w-full p-2">
        {/* 60 minute & 12 hour markers */}
        {TICKS.map((i) => {
          const isHour = i % 5 === 0;
          return (
            <line
              key={i}
              x1="100"
              y1="9"
              x2="100"
              y2={isHour ? "20" : "14"}
              stroke="var(--dial-mark)"
              strokeOpacity={isHour ? 0.78 : 0.25}
              strokeWidth={isHour ? 2.4 : 1.1}
              strokeLinecap="round"
              transform={`rotate(${i * 6} 100 100)`}
            />
          );
        })}

        {/* Subtle inner ring */}
        <circle
          cx="100"
          cy="100"
          r="66"
          fill="none"
          stroke="var(--dial-line)"
          strokeWidth="1"
        />

        {/* Hour hand */}
        <g ref={hourRef} transform="rotate(300 100 100)">
          <line
            x1="100"
            y1="108"
            x2="100"
            y2="54"
            stroke="var(--dial-mark)"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
        </g>

        {/* Minute hand */}
        <g ref={minRef} transform="rotate(60 100 100)">
          <line
            x1="100"
            y1="112"
            x2="100"
            y2="34"
            stroke="var(--dial-mark)"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </g>

        {/* Sweeping Second hand */}
        <g ref={secRef} transform="rotate(180 100 100)">
          <line
            x1="100"
            y1="118"
            x2="100"
            y2="24"
            stroke="var(--emerald-accent)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="100" cy="118" r="2.2" fill="var(--emerald-accent)" />
        </g>

        {/* Center cap */}
        <circle cx="100" cy="100" r="5" fill="var(--dial-mark)" />
        <circle cx="100" cy="100" r="2.2" fill="var(--emerald-accent)" />
      </svg>

      {/* Subtle live digital pill at bottom of dial */}
      <span
        ref={timeTextRef}
        className="pointer-events-none absolute bottom-6 font-mono text-[9px] font-semibold tracking-wider text-muted-foreground"
      >
        LIVE
      </span>
    </div>
  );
}
