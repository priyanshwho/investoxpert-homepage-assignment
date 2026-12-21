import { company, cities } from "../../data/homepage";

export default function ProjectsSection() {
  return (
    <section className="section wrap" id="projects"><p className="eyebrow">Featured Projects</p><div className="section-heading flex flex-wrap"><div><h2>Featured Projects in India</h2><p>Explore properties across the country and find a place to call home.</p></div><a className="text-link" href={`${company}/`}>View all properties ↗</a></div><div className="city-grid">{cities.map(([city, image])=><article className="city-card" key={city}><img src={`${company}/images/cities/${image}`} alt={`${city} city`} /><div><span>Explore properties</span><h3>{city}</h3><a href={`${company}/`}>Discover projects <span aria-hidden="true">↗</span></a></div></article>)}</div></section>
  );
}
