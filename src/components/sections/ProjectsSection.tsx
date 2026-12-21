"use client";

import { useState } from "react";

const projects = [
  { name: "Samsara Vilasa 2.0", location: "Sector 63, Gurgaon", price: "₹ 4.97 Cr*", type: "3, 4 BHK", possession: "Dec 2027", tag: "Luxury", image: "samsara" },
  { name: "Ace The Nest Noida", location: "Sector 22A, Greater Noida", price: "₹ 55 Lakhs*", type: "1 BHK residences", possession: "Dec 2026", tag: "New Launch", image: "ace" },
  { name: "M3M Capital Gurgaon", location: "Sector 113, Gurugram", price: "₹ 2.93 Cr*", type: "2, 4 BHK residences", possession: "Dec 2026", tag: "Premium", image: "m3m" },
  { name: "Emaar Urban Oasis", location: "Sector 71, Gurgaon", price: "₹ 4 Cr*", type: "3, 4 BHK residences", possession: "Dec 2027", tag: "High ROI", image: "emaar" },
];
const filters = ["Newest", "Highest ROI", "Luxury", "Ready To Move", "Under construction"];

export default function ProjectsSection() {
  const [filter, setFilter] = useState("Newest");
  const visible = filter === "Luxury" ? projects.filter(p => p.tag === "Luxury") :
    filter === "Highest ROI" ? projects.filter(p => p.tag === "High ROI") :
    filter === "Ready To Move" ? projects.filter(p => p.possession === "Dec 2026") :
    filter === "Under construction" ? projects.filter(p => p.possession === "Dec 2027") : projects;

  return (
    <section className="section wrap" id="projects">
      <p className="eyebrow">Feature Projects</p>
      <div className="project-heading">
        <div>
          <h2>Featured Project in Gurgaon <span className="text-[#d52d50]">▾</span></h2>
          <p>Curated opportunities matching your search</p>
        </div>
        <div className="project-filters">
          {filters.map(item => <button aria-pressed={filter === item} key={item} onClick={() => setFilter(item)}>{item}</button>)}
          <button className="text-link" onClick={() => setFilter("Newest")}>View All Projects →</button>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {visible.map(project => (
          <article key={project.name} className="project-card">
            <div className="relative"><img src={`/images/${project.image}.jpg`} alt={project.name} /><span className="project-tag">{project.tag}</span></div>
            <div className="project-copy">
              <h3>{project.name}</h3>
              <p>{project.location}</p>
              <strong>{project.price} <small>Onwards</small></strong>
              <p>{project.type}</p>
              <p>Possession: {project.possession}</p>
              <a className="project-button" href="#contact">View Details <span>→</span></a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
