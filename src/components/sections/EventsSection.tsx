const events = [
  ["MAPIC 2025", "Delhi"],
  ["InvestoXpert Property Expo", "Noida"],
  ["Maha Property Day 2024", "Noida"],
  ["Maha Property Day", "Noida"],
];
export default function EventsSection() {
  return (
    <section className="section wrap grid grid-cols-1 lg:grid-cols-[1fr_3fr] gap-6 items-center">
      <div>
        <p className="eyebrow">PAST EVENTS</p>
        <h2 className="!text-2xl font-semibold">Meet, Learn &amp; Grow Together</h2>
        <p className="text-sm text-gray-600 my-4">We bring homebuyers, investors, and experts together through events that help you learn, connect, and make better property decisions.</p>
        <a className="primary-button inline-button" href="https://investoxpert.com/blog">View All Events →</a>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-[1.8fr_1fr_1fr_1fr] gap-2">
        {events.map(([name,city],index) => (
          <article className="relative overflow-hidden rounded-md min-h-44" key={name}>
            <img className="w-full h-full absolute inset-0 object-cover" src={`/images/event-${index+1}.jpg`} alt={name} />
            <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
            <div className="absolute bottom-3 left-3 right-3 text-white text-xs"><strong>{name}</strong><p>{city}</p></div>
          </article>
        ))}
      </div>
    </section>
  );
}
