"use client";

import { useState } from "react";

const events = [
  { name: "MAPIC 2025", city: "Delhi", image: "/images/event-1.jpg" },
  { name: "InvestoXpert Property Expo", city: "Noida", image: "/images/event-2.jpg" },
  { name: "Maha Property Day 2024", city: "Noida", image: "/images/event-3.jpg" },
  { name: "Maha Property Day", city: "Noida", image: "/images/event-4.jpg" },
];

export default function EventsSection() {
  const [offset, setOffset] = useState(0);
  const rotated = events.map((_, idx) => events[(idx + offset) % events.length]);

  return (
    <section className="section wrap grid grid-cols-1 lg:grid-cols-[1fr_2.8fr] gap-6 items-center">
      <div>
        <p className="eyebrow">PAST EVENTS</p>
        <h2 className="!text-2xl font-semibold">Meet, Learn &amp; Grow Together</h2>
        <p className="text-sm text-gray-600 my-4 leading-relaxed">
          We bring homebuyers, investors, and experts together through events that help you learn, connect, and make better property decisions.
        </p>
        <a className="primary-button inline-button" href="https://investoxpert.com/blog">
          View All Events →
        </a>
      </div>
      <div className="relative flex items-center gap-3">
        <div className="grid grid-cols-2 lg:grid-cols-[1.8fr_1fr_1fr_1fr] gap-2.5 flex-1">
          {rotated.map((item) => (
            <article className="relative overflow-hidden rounded-md min-h-48" key={item.name}>
              <img className="w-full h-full absolute inset-0 object-cover" src={item.image} alt={item.name} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 text-white text-xs">
                <strong>{item.name}</strong>
                <p className="text-white/80">{item.city}</p>
              </div>
            </article>
          ))}
        </div>
        <button
          type="button"
          aria-label="Next event"
          onClick={() => setOffset((prev) => (prev + 1) % events.length)}
          className="grid place-items-center shrink-0 w-9 h-9 rounded-full bg-[#d52d50] text-white shadow hover:bg-[#b51f3e]"
        >
          →
        </button>
      </div>
    </section>
  );
}
