"use client";

import { useState } from "react";

const projects = [
  { name: "Samsara Vilasa 2.0", city: "Gurgaon", location: "Sector 63, Gurgaon", price: "₹ 4.97 Cr*", type: "3, 4 BHK", possession: "Dec 2027", roi: "Potential ROI: 8-12%", tag: "Luxury", developer: "ADANI", image: "samsara" },
  { name: "Ace The Nest Noida", city: "Noida", location: "Sector 22A, Greater Noida", price: "₹ 55 Lakhs*", type: "1 BHK residences", possession: "Dec 2026", roi: "Potential ROI: 10-14%", tag: "New Launch", developer: "ACE", image: "ace" },
  { name: "M3M Capital Gurgaon", city: "Gurgaon", location: "Sector 113, Gurugram", price: "₹ 2.93 Cr*", type: "2, 4 BHK residences", possession: "Dec 2026", roi: "Potential ROI: 9-13%", tag: "Premium", developer: "M3M", image: "m3m" },
  { name: "Emaar Urban Oasis", city: "Gurgaon", location: "Sector 71, Gurgaon", price: "₹ 4 Cr*", type: "3, 4 BHK residences", possession: "Dec 2027", roi: "Potential ROI: 8-11%", tag: "High ROI", developer: "EMAAR", image: "emaar" },
];
const filters = ["Newest", "Highest ROI", "Luxury", "Ready To Move", "Under construction"];
const cities = ["Gurgaon", "Noida", "All Cities"];

export default function ProjectsSection() {
  const [filter, setFilter] = useState("Newest");
  const [city, setCity] = useState("Gurgaon");

  const byCity = city === "All Cities" ? projects : projects.filter((p) => p.city === city || filter === "Newest");
  const visible =
    filter === "Luxury"
      ? byCity.filter((p) => p.tag === "Luxury")
      : filter === "Highest ROI"
        ? byCity.filter((p) => p.tag === "High ROI")
        : filter === "Ready To Move"
          ? byCity.filter((p) => p.possession === "Dec 2026")
          : filter === "Under construction"
            ? byCity.filter((p) => p.possession === "Dec 2027")
            : city === "Noida"
              ? projects.filter((p) => p.city === "Noida")
              : projects;

  return (
    <section className="section wrap" id="projects">
      <p className="eyebrow">Feature Projects</p>
      <div className="project-heading">
        <div>
          <h2 className="flex items-center gap-2 flex-wrap">
            <span>Featured Project in</span>
            <label className="inline-flex items-center">
              <span className="sr-only">Select city</span>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="bg-transparent font-semibold text-[#19191c] pr-1 focus:outline-none cursor-pointer"
              >
                {cities.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>
          </h2>
          <p>Curated opportunities matching your search</p>
        </div>
        <div className="project-filters">
          {filters.map((item) => (
            <button type="button" aria-pressed={filter === item} key={item} onClick={() => setFilter(item)}>
              {item}
            </button>
          ))}
          <button
            type="button"
            className="text-link !border-0 !px-2 font-medium"
            onClick={() => {
              setFilter("Newest");
              setCity("All Cities");
            }}
          >
            View All Projects →
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {visible.map((project, index) => (
          <article key={project.name} className="project-card flex flex-col">
            <div className="relative">
              <img src={`/images/${project.image}.jpg`} alt={project.name} />
              <span className="project-tag">{project.tag}</span>
              <span className="absolute bottom-2.5 left-2.5 bg-white/95 text-[#19191c] font-extrabold text-[10px] tracking-wider px-2 py-1 rounded shadow-sm">
                {project.developer}
              </span>
            </div>
            <div className="project-copy flex-1 flex flex-col">
              <h3>{project.name}</h3>
              <p>{project.location}</p>
              <strong>
                {project.price} <small>Onwards</small>
              </strong>
              <p>{project.type}</p>
              <div className="flex items-center justify-between gap-2 mt-1 mb-2">
                <p className="!m-0">Possession: {project.possession}</p>
                <span className="text-[10px] font-medium text-[#1b8a4b] bg-[#e9f7ef] border border-[#bde6ce] rounded-full px-2 py-0.5 whitespace-nowrap">
                  {project.roi}
                </span>
              </div>
              <a
                className={`project-button mt-auto transition-colors ${
                  index === 0 ? "" : "!bg-[#8b8e94] hover:!bg-[#d52d50]"
                }`}
                href="#contact"
              >
                View Details <span>→</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
