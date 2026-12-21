"use client";

import { useState } from "react";

type Mode = "Buy" | "Rent" | "AI ✦";

export default function PropertySearch() {
  const [mode, setMode] = useState<Mode>("Buy");
  const [type, setType] = useState("Residential");
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("");

  function search(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const target = location.trim() ? ` near "${location.trim()}"` : "";
    const intent = mode === "AI ✦" ? "AI-curated recommendations" : `${type.toLowerCase()} properties for ${mode === "Rent" ? "rent" : "sale"}`;
    setMessage(`Showing demo ${intent}${target}. Scroll to Featured Projects below or contact an advisor for live inventory.`);
  }

  return (
    <div className="property-search">
      <div className="search-tabs" role="group" aria-label="Search mode">
        {(["Buy", "Rent", "AI ✦"] as Mode[]).map((item) => (
          <button
            type="button"
            key={item}
            aria-pressed={mode === item}
            onClick={() => {
              setMode(item);
              setMessage("");
            }}
          >
            {item}
          </button>
        ))}
      </div>
      <form className="search-form" onSubmit={search}>
        <label className="search-type">
          <span>Type</span>
          <select aria-label="Property type" value={type} onChange={(e) => setType(e.target.value)} style={{ width: "fit-content", maxWidth: "100%" }}>
            <option>Residential</option>
            <option>Commercial</option>
            <option>Plot</option>
          </select>
        </label>
        <label className="search-location">
          <span>Where</span>
          <div className="flex items-center gap-2.5">
            <svg className="w-4 h-4 shrink-0 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              className="w-full"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Search by location, project, builder, PIN code, or ask AI..."
            />
            <span className="text-gray-400 text-sm shrink-0 select-none" aria-hidden="true">✦</span>
          </div>
        </label>
        <button className="primary-button" type="submit">
          Browse Properties
        </button>
      </form>
      {message && (
        <p role="status" className="search-result">
          {message}
        </p>
      )}
    </div>
  );
}
