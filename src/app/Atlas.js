"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import * as d3 from "d3";
import { eras, items } from "../data/items";

// ---------------------------------------------------------------
// WORLD LAYOUT
// The "world" is a big canvas. The user zooms and drags over it.
// x = time (stretched so the busy ancient-historic period has room)
// y = one horizontal lane per era (lesson)
// ---------------------------------------------------------------
const PAD = 300;
const WORLD_W = 9400;
const WORLD_H = 900;
const LANE_TOP = 140;
const LANE_GAP = 150;

// year -> x position. Each pair of numbers is a "waypoint".
const timeScale = d3
  .scaleLinear()
  .domain([-38000, -8000, -1500, -500, 200, 1100])
  .range([0, 1800, 2600, 3800, 6600, 8600])
  .clamp(true);
const px = (year) => timeScale(year) + PAD;

const eraInfo = eras.map((era, i) => {
  const xs = items.filter((it) => it.era === era.id).map((it) => px(it.year));
  return {
    ...era,
    y: LANE_TOP + i * LANE_GAP,
    minX: Math.min(...xs),
    maxX: Math.max(...xs),
  };
});
const eraById = Object.fromEntries(eraInfo.map((e) => [e.id, e]));

const placed = items.map((it) => ({
  ...it,
  x: px(it.year),
  y: eraById[it.era].y,
}));

const ticks = [
  { year: -36000, label: "36,000 years ago" },
  { year: -26000, label: "26,000 years ago" },
  { year: -10000, label: "10,000 years ago" },
  { year: -1000, label: "1000 BC" },
  { year: 0, label: "1 AD" },
  { year: 1000, label: "1000 AD" },
];

// Small repeatable "random" so server and browser draw the same stars
function rand(i) {
  const x = Math.sin(i * 127.1) * 43758.5453;
  return x - Math.floor(x);
}
const bgTile = Array.from({ length: 18 }, (_, i) => ({
  x: Math.round(rand(i + 1) * 600),
  y: Math.round(rand(i + 100) * 600),
  r: Math.round((0.6 + rand(i + 200) * 1.2) * 10) / 10,
  o: Math.round((0.25 + rand(i + 300) * 0.6) * 100) / 100,
}));

function startTransform(height) {
  const k = 0.5;
  return d3.zoomIdentity.translate(40, height / 2 - (WORLD_H / 2) * k).scale(k);
}

export default function Atlas() {
  const svgRef = useRef(null);
  const zoomRef = useRef(null);
  const [t, setT] = useState({ x: 40, y: 0, k: 0.5 });
  const [selected, setSelected] = useState(null);
  const [hover, setHover] = useState(null);

  // Set up zoom + drag
  useEffect(() => {
    const svgEl = svgRef.current;
    const svg = d3.select(svgEl);
    const zoom = d3
      .zoom()
      .scaleExtent([0.15, 4])
      .translateExtent([
        [-600, -400],
        [WORLD_W + 600, WORLD_H + 400],
      ])
      .on("zoom", (event) => {
        const { x, y, k } = event.transform;
        setT({ x, y, k });
      });
    zoomRef.current = zoom;
    svg.call(zoom);
    const { height } = svgEl.getBoundingClientRect();
    svg.call(zoom.transform, startTransform(height));
    return () => {
      svg.on(".zoom", null);
    };
  }, []);

  // Close the card with the Escape key
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const zoomBy = useCallback((factor) => {
    d3.select(svgRef.current)
      .transition()
      .duration(300)
      .call(zoomRef.current.scaleBy, factor);
  }, []);

  const resetView = useCallback(() => {
    const { height } = svgRef.current.getBoundingClientRect();
    d3.select(svgRef.current)
      .transition()
      .duration(700)
      .call(zoomRef.current.transform, startTransform(height));
  }, []);

  const flyTo = useCallback((eraId) => {
    const e = eraById[eraId];
    if (!e || !svgRef.current) return;
    const { width, height } = svgRef.current.getBoundingClientRect();
    const span = e.maxX - e.minX + 600;
    const k = Math.max(0.3, Math.min(1.2, (width - 120) / span));
    const cx = (e.minX + e.maxX) / 2;
    const target = d3.zoomIdentity
      .translate(width / 2 - cx * k, height / 2 - e.y * k)
      .scale(k);
    d3.select(svgRef.current)
      .transition()
      .duration(900)
      .call(zoomRef.current.transform, target);
  }, []);

  // Sizes that stay readable at any zoom level
  const k = t.k;
  const fs = Math.min(22, 13 / k); // item name text
  const eraFs = Math.min(36, 18 / k); // era title text
  const tickFs = Math.min(26, 12 / k);
  const sz = Math.max(0.9, Math.min(2.4, 1.2 / k)); // star size
  const showLabels = k >= 0.22;

  const selectedEra = selected ? eraById[selected.era] : null;

  return (
    <section
      id="timeline"
      className="relative h-screen w-full overflow-hidden text-white"
      style={{
        background:
          "radial-gradient(ellipse at 50% 40%, #0f1530 0%, #070a14 60%, #04060d 100%)",
      }}
    >
      <svg
        ref={svgRef}
        className="absolute inset-0 h-full w-full cursor-grab active:cursor-grabbing"
        style={{ touchAction: "none" }}
      >
        <defs>
          <pattern
            id="bgstars"
            width="600"
            height="600"
            patternUnits="userSpaceOnUse"
            patternTransform={`translate(${t.x * 0.1} ${t.y * 0.1})`}
          >
            {bgTile.map((s, i) => (
              <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#ffffff" opacity={s.o} />
            ))}
          </pattern>
          {eraInfo.map((e) => (
            <radialGradient key={e.id} id={`neb-${e.id}`}>
              <stop offset="0%" stopColor={e.color} stopOpacity="0.5" />
              <stop offset="100%" stopColor={e.color} stopOpacity="0" />
            </radialGradient>
          ))}
          {eraInfo.map((e) => (
            <radialGradient key={`g-${e.id}`} id={`glow-${e.id}`}>
              <stop offset="0%" stopColor={e.color} stopOpacity="0.95" />
              <stop offset="100%" stopColor={e.color} stopOpacity="0" />
            </radialGradient>
          ))}
        </defs>

        <rect width="100%" height="100%" fill="url(#bgstars)" />

        <g transform={`translate(${t.x} ${t.y}) scale(${t.k})`}>
          {/* time markers */}
          {ticks.map((tk) => {
            const x = px(tk.year);
            return (
              <g key={tk.label}>
                <line x1={x} x2={x} y1={40} y2={WORLD_H - 70} stroke="#ffffff" strokeOpacity="0.06" />
                <text
                  x={x}
                  y={WORLD_H - 40}
                  textAnchor="middle"
                  fontSize={tickFs}
                  fill="#8890a8"
                >
                  {tk.label}
                </text>
              </g>
            );
          })}

          {/* era clouds (nebulae) + titles */}
          {eraInfo.map((e) => (
            <g key={e.id}>
              <ellipse
                cx={(e.minX + e.maxX) / 2}
                cy={e.y}
                rx={(e.maxX - e.minX) / 2 + 280}
                ry={110}
                fill={`url(#neb-${e.id})`}
              />
              <text
                x={e.minX - 150}
                y={e.y - 66}
                fontSize={eraFs}
                fill={e.color}
                style={{ fontFamily: "Georgia, serif", letterSpacing: "0.04em" }}
              >
                {e.name}
              </text>
            </g>
          ))}

          {/* the stars (items) */}
          {placed.map((it) => {
            const e = eraById[it.era];
            const isHover = hover === it.id;
            const labelY = 16 * sz + fs * 0.9;
            return (
              <g
                key={it.id}
                transform={`translate(${it.x} ${it.y})`}
                className="cursor-pointer"
                onMouseEnter={() => setHover(it.id)}
                onMouseLeave={() => setHover(null)}
                onClick={() => setSelected(it)}
              >
                <circle r={28 * sz} fill="transparent" />
                <circle r={(isHover ? 24 : 15) * sz} fill={`url(#glow-${e.id})`} />
                <circle r={(isHover ? 7.5 : 5) * sz} fill="#fff7e0" />
                {showLabels && (
                  <>
                    <text
                      y={labelY}
                      textAnchor="middle"
                      fontSize={fs}
                      fill={isHover ? "#ffe9a8" : "#f3ead2"}
                      style={{ fontFamily: "Georgia, serif" }}
                    >
                      {it.name}
                    </text>
                    <text
                      y={labelY + fs * 1.15}
                      textAnchor="middle"
                      fontSize={fs * 0.78}
                      fill="#9aa0b4"
                    >
                      {it.yearLabel}
                    </text>
                  </>
                )}
              </g>
            );
          })}
        </g>
      </svg>

      {/* top-left title */}
      <div className="pointer-events-none absolute left-6 top-5">
        <p className="text-[11px] tracking-[0.35em] text-amber-200/70">
          40,000 YEARS OF SRI LANKAN HISTORY
        </p>
        <p className="mt-1 font-serif text-2xl">Time Atlas</p>
      </div>

      {/* top-right era index */}
      <div className="absolute right-6 top-5 flex items-center gap-3">
        <a
          href="#top"
          className="rounded border border-white/20 bg-black/40 px-3 py-2 text-xs tracking-widest text-gray-300 hover:text-white"
        >
          &uarr; START
        </a>
        <select
          value=""
          onChange={(ev) => flyTo(ev.target.value)}
          className="rounded border border-white/20 bg-black/60 px-3 py-2 text-xs tracking-widest text-gray-200"
        >
          <option value="">ERA INDEX</option>
          {eraInfo.map((e) => (
            <option key={e.id} value={e.id}>
              Lesson {e.lesson}: {e.name}
            </option>
          ))}
        </select>
      </div>

      {/* zoom buttons */}
      <div className="absolute bottom-6 right-6 flex flex-col gap-2">
        <button
          onClick={() => zoomBy(1.5)}
          className="h-9 w-9 rounded border border-white/20 bg-black/50 text-lg hover:bg-white/10"
          aria-label="Zoom in"
        >
          +
        </button>
        <button
          onClick={() => zoomBy(1 / 1.5)}
          className="h-9 w-9 rounded border border-white/20 bg-black/50 text-lg hover:bg-white/10"
          aria-label="Zoom out"
        >
          &minus;
        </button>
        <button
          onClick={resetView}
          className="h-9 w-9 rounded border border-white/20 bg-black/50 text-xs hover:bg-white/10"
          aria-label="Reset view"
        >
          &#8634;
        </button>
      </div>

      <p className="pointer-events-none absolute bottom-6 left-6 text-xs tracking-widest text-gray-500">
        DRAG TO MOVE &middot; SCROLL TO ZOOM &middot; CLICK A STAR
      </p>

      {/* detail card */}
      {selected && (
        <div
          className="absolute inset-0 z-50 flex items-center justify-center bg-black/70 p-6"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-lg bg-[#f4ecd8] p-8 text-[#2a2118]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelected(null)}
              className="absolute right-4 top-3 text-2xl text-[#2a2118]/60 hover:text-[#2a2118]"
              aria-label="Close"
            >
              &times;
            </button>
            <p
              className="text-xs font-semibold uppercase tracking-[0.3em]"
              style={{ color: selectedEra.color }}
            >
              Lesson {selectedEra.lesson} &middot; {selectedEra.name}
            </p>
            <h3 className="mt-3 font-serif text-3xl">{selected.name}</h3>
            <p className="mt-1 text-lg text-[#2a2118]/70">{selected.nameSi}</p>
            <p className="mt-4 text-sm font-medium tracking-wide text-[#2a2118]/60">
              {selected.yearLabel}
            </p>
            <p className="mt-5 leading-relaxed">{selected.summary}</p>
            <p className="mt-6 text-xs text-[#2a2118]/50">3D model: coming soon</p>
          </div>
        </div>
      )}
    </section>
  );
}
