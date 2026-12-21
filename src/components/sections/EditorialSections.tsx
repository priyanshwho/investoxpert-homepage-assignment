const insights = [
  ["Regional Plan 2041: A New Era for NCR", "Featured by United News of India"],
  ["What Really Determines Real Estate Returns Today", "Why infrastructure-led growth is becoming the biggest driver of long-term real estate returns."],
  ["Jewar Airport Inaugurated | Property Prices Along Yamuna Expressway Surge Up To 500%", "Exploring the property market along the Yamuna Expressway."],
  ["North Chennai’s New Momentum", "Exploring the transformation of North Chennai."],
];
const awards = [
  ["Excellent Iconic Real Estate Consultancy", "Awarded at ET Now Business Conclave & Awards"],
  ["Excellence in Real Estate Consultancy (2025)", "Awarded at ET Leadership Excellence Awards"],
  ["Emerging Proptech Brand of the Year", "Awarded at ET Young Industry Leaders Awards 2025"],
  ["Excellence in Real Estate Advisory Services (2024)", "Awarded at Times Realty & Infrastructure Conclave"],
];

export function InsightsSection() {
  return <Editorial title="Insights That Move Markets" label="MARKET INTELLIGENCE" description="Stay ahead with expert perspectives, industry developments, and market analysis shaping the future of real estate." items={insights} kind="insight" />;
}

export function AwardsSection() {
  return <Editorial title="A Decade of Trust. A Legacy of Excellence." label="AWARD & RECOGNITION" description="Our achievements reflect the trust of our clients, the strength of our partnerships, and our commitment to raising industry standards." items={awards} kind="award" />;
}

function Editorial({ title, label, description, items, kind }: {title:string; label:string; description:string; items:string[][]; kind:"insight"|"award"}) {
  return (
    <section className={`section ${kind === "award" ? "section-tint" : ""}`}>
      <div className="wrap">
        <p className="eyebrow">{label}</p>
        <h2 className="editorial-title">{title}</h2>
        <p className="editorial-description">{description}</p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 mt-5">
          {items.map(([heading,copy],index) => (
            <article className="editorial-card" key={heading}>
              <img src={`/images/${kind}-${index+1}.jpg`} alt={heading} />
              <div className="editorial-copy">
                <span>{kind === "award" ? "Award" : "Market Insights"}</span>
                <h3>{heading}</h3><p>{copy}</p>
                <a href="https://investoxpert.com/blog">Read more...</a>
              </div>
            </article>
          ))}
        </div>
        {kind === "award" && <a className="editorial-all" href="https://investoxpert.com/blog">Click here To View All</a>}
      </div>
    </section>
  );
}
