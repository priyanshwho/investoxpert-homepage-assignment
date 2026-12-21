const offices = [
  ["Noida HQ", "Riana Aurelia, Plot 93–94, Sector 136, Noida", "Head Office"],
  ["Gurgaon", "JMD Megapolis, Sector 48, Gurugram", "Experience Centre"],
  ["Dubai", "Conrad Business Towers, Sheikh Zayed Road, Dubai", "Experience Centre"],
  ["Mumbai (Thane West)", "Lodha Supremus, Kolshet Road, Thane", "Experience Centre"],
  ["Pune", "Nyati Emporious, Baner, Pune", "Head Office"],
  ["Bangalore", "Joy Life, HRBR Layout, Bengaluru", "Head Office"],
  ["Hyderabad", "Manjeera Trinity Corporate, Kukatpally, Hyderabad", "Head Office"],
  ["Kolkata", "Mani Casadona, New Town, Kolkata", "Head Office"],
] as const;

const stats = [
  { value: "8", label: "Experience Centres", sub: "Across India's top markets", icon: "building" },
  { value: "200+", label: "Investment Advisors", sub: "Certified real estate experts", icon: "users" },
  { value: "5,000+", label: "Client Meetings", sub: "Successful consultations", icon: "handshake" },
  { value: "Pan India Presence", label: "Strong footprint, local expertise, national reach", sub: "", icon: "pin" },
] as const;

function StatIcon({ kind }: { kind: (typeof stats)[number]["icon"] }) {
  if (kind === "building") {
    return (
      <svg className="w-8 h-8 shrink-0 text-white/90" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-4h6v4M9 10h1M14 10h1M9 14h1M14 14h1" />
      </svg>
    );
  }
  if (kind === "users") {
    return (
      <svg className="w-8 h-8 shrink-0 text-white/90" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
        <circle cx="17" cy="9" r="2.2" />
        <path d="M16 14.3c2.4.5 4.2 2.6 4.2 5.2" />
      </svg>
    );
  }
  if (kind === "handshake") {
    return (
      <svg className="w-8 h-8 shrink-0 text-white/90" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M7 12l4-4 3 3 4-4M3 12l4 4 4-4M17 12l4 4" />
        <path d="M8 16l3 3 5-5" />
      </svg>
    );
  }
  return (
    <svg className="w-8 h-8 shrink-0 text-white/90" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M12 21s-6-5.7-6-10.5a6 6 0 1 1 12 0C18 15.3 12 21 12 21Z" />
      <circle cx="12" cy="10.5" r="2.2" />
    </svg>
  );
}

export default function PresenceSection() {
  return (
    <section className="section wrap">
      <p className="eyebrow">OUR PRESENCE</p>
      <div className="project-heading">
        <h2>Across Cities. United by Expertise.</h2>
        <p>Our growing presence across India allows us to deliver local market insights and personalized support wherever your real estate journey takes you.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {offices.map(([city, address, badge], index) => (
          <article key={city} className="project-card flex flex-col">
            <div className="relative">
              <img src={`/images/office-${index + 1}.jpg`} alt={city} />
              <span className="project-tag !bg-[#d52d50] !text-white">{badge}</span>
            </div>
            <div className="project-copy flex-1 flex flex-col">
              <h3>{city}</h3>
              <p>⌖ {address}</p>
              <p>◷ Mon – Fri, 9:30 AM – 6:30 PM</p>
              <p>
                <a href="tel:+919880083870">☎ +91 98800 83870</a>
              </p>
              <p>
                <a href="mailto:info@investoxpert.com">✉ info@investoxpert.com</a>
              </p>
              <div className="flex gap-1 mt-auto pt-2">
                <a
                  className="project-button !mt-0 !bg-white !text-[#19191c] border border-[#dcdce0] hover:!border-[#19191c] flex-1 min-w-0 justify-center gap-1 whitespace-nowrap !px-1 !text-[10px]"
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>View On Maps</span>
                  <span aria-hidden="true">📍</span>
                </a>
                <a className="project-button !mt-0 flex-1 min-w-0 justify-center whitespace-nowrap !px-1 !text-[10px]" href="#contact">
                  Book Appointment
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-6 rounded-lg bg-gradient-to-r from-[#210810] via-[#792437] to-[#210810] text-white p-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((item, idx) => (
          <div
            key={item.value}
            className={`flex items-center gap-4 ${idx < stats.length - 1 ? "lg:border-r lg:border-white/20 lg:pr-5" : ""}`}
          >
            <StatIcon kind={item.icon} />
            <div>
              <div className={`${item.sub ? "text-2xl font-bold" : "text-sm font-semibold"} leading-tight`}>{item.value}</div>
              <div className="text-xs font-medium text-white/90 mt-1">{item.label}</div>
              {item.sub && <div className="text-[11px] text-white/70 mt-0.5">{item.sub}</div>}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
