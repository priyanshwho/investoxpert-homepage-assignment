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
    setMessage(`Property search is a demo. Contact us to enquire about ${type.toLowerCase()} properties${location.trim() ? ` near ${location.trim()}` : ""} for ${mode === "Rent" ? "rent" : "sale"}.`);
  }

  return <div className="property-search">
    <div className="search-tabs" aria-label="Search mode">
      {(["Buy", "Rent", "AI ✦"] as Mode[]).map(item => <button type="button" key={item} aria-pressed={mode === item} onClick={() => {setMode(item); setMessage("");}}>{item}</button>)}
    </div>
    <form className="search-form" onSubmit={search}>
      <label className="search-type"><span>Type</span><select aria-label="Property type" value={type} onChange={event => setType(event.target.value)}><option>Residential</option><option>Commercial</option><option>Plot</option></select></label>
      <label className="search-location"><span>Where</span><input value={location} onChange={event => setLocation(event.target.value)} placeholder="Search by location, project, builder or PIN code" /></label>
      <button className="primary-button" type="submit">Browse Properties</button>
    </form>
    {message && <p role="status" className="search-result">{message}</p>}
  </div>;
}
