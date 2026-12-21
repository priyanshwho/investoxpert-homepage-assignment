const markets = [
  ["Gurgaon", "gurgaon", "₹ 16,500"],
  ["Noida", "noida", "₹ 8,250"],
  ["Pune", "pune", "₹ 9,200"],
  ["Mumbai", "mumbai", "₹ 27,000"],
  ["Bangalore", "bangalore", "₹ 11,000"],
];

export default function MarketSection() {
  return (
    <section className="section wrap">
      <p className="eyebrow">Explore Market</p>
      <div className="project-heading">
        <h2>Fastest Growing Real Estate Markets in India</h2>
        <p>Explore high potential cities driving India’s real estate growth and investment returns.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {markets.map(([city, image, price]) => (
          <article className="market-card" key={city}>
            <img src={`/images/${image}.jpg`} alt={city} />
            <div><h3>{city}</h3>{price && <p>Avg Price {price}/ sq. ft.</p>}<a href="#contact">Explore {city} <span>→</span></a></div>
          </article>
        ))}
      </div>
    </section>
  );
}
