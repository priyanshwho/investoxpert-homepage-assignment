import { values } from "../../data/homepage";

export default function ValuesSection() {
  return (
    <section className="section section-tint"><div className="wrap"><p className="eyebrow">WHY INVESTOXPERT</p><div className="section-heading flex flex-wrap"><div><h2>Why Thousands Trust InvestoXpert</h2><p>We bring expertise, insights and support to every step of your property journey.</p></div></div><div className="value-grid">{values.map(([icon,title,copy])=><article key={title} className="value-card"><span className="value-icon">{icon}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></div></section>
  );
}
