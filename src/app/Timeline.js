"use client";

import { useState } from "react";
import { eras, items } from "../data/items";

// Oldest first
const sorted = [...items].sort((a, b) => a.year - b.year);
const eraById = Object.fromEntries(eras.map((e) => [e.id, e]));

export default function Timeline() {
  const [selected, setSelected] = useState(null);
  const selectedEra = selected ? eraById[selected.era] : null;

  return (
    <section id="timeline" className="min-h-screen bg-black px-6 py-20 text-white">
      <p className="text-center text-sm tracking-[0.4em] text-amber-200/70">
        THE TIMELINE
      </p>
      <h2 className="mt-4 text-center font-serif text-4xl md:text-5xl">
        From the oldest caves to the great tanks
      </h2>
      <p className="mx-auto mt-4 max-w-xl text-center text-gray-400">
        Scroll sideways. Click any point to open its story.
      </p>

      {/* Era legend */}
      <div className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
        {eras.map((era) => (
          <div key={era.id} className="flex items-center gap-2 text-gray-300">
            <span
              className="inline-block h-3 w-3 rounded-full"
              style={{ backgroundColor: era.color }}
            />
            {era.name}
          </div>
        ))}
      </div>

      {/* The timeline itself: scrolls sideways */}
      <div className="mt-16 overflow-x-auto pb-8">
        <div className="relative flex w-max items-start px-10">
          {/* the line */}
          <div className="absolute left-0 right-0 top-[46px] h-px bg-white/20" />

          {sorted.map((item) => {
            const era = eraById[item.era];
            return (
              <button
                key={item.id}
                onClick={() => setSelected(item)}
                className="group relative w-56 shrink-0 px-3 text-center focus:outline-none"
              >
                <p className="h-8 text-xs tracking-wide text-gray-400">
                  {item.yearLabel}
                </p>
                <span
                  className="mx-auto mt-3 block h-4 w-4 rounded-full ring-4 ring-black transition group-hover:scale-150"
                  style={{ backgroundColor: era.color }}
                />
                <p className="mt-6 font-serif text-lg text-white group-hover:text-amber-200">
                  {item.name}
                </p>
                <p className="mt-1 text-sm text-gray-500">{item.nameSi}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Detail card */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-6"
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

            <p className="mt-6 text-xs text-[#2a2118]/50">
              3D model: coming soon
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
