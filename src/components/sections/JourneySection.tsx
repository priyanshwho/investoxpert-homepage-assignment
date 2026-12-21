const steps = [
  { title: "Select Property", subtitle: "Find Your Perfect Match", description: "Browse verified properties and choose the one that fits your needs and budget.", icon: "search" },
  { title: "Meet Our Expert", subtitle: "Guidance Every Step Of The Way", description: "Get expert advice to help you make the right decision with confidence.", icon: "user" },
  { title: "Visit Property", subtitle: "See It For Yourself", description: "Schedule a visit and experience the property firsthand before making your choice.", icon: "building" },
  { title: "Loan Assistance", subtitle: "Easy Financing Options", description: "We help you find the right home loan with guidance throughout the process.", icon: "loan" },
  { title: "Book Your Home", subtitle: "Make It Yours", description: "Complete the paperwork with our support and book your new home.", icon: "handshake" },
  { title: "Customer Support", subtitle: "We’re Here for You", description: "Even after your purchase, we’re here to help with any questions or assistance you need.", icon: "support" },
] as const;

function StepIcon({ kind }: { kind: (typeof steps)[number]["icon"] }) {
  if (kind === "search") {
    return (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
        <circle cx="11" cy="11" r="6" />
        <path d="m20 20-4-4" />
      </svg>
    );
  }
  if (kind === "user") {
    return (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <circle cx="12" cy="8" r="3.5" />
        <path d="M5 20c0-3.5 3.1-6 7-6s7 2.5 7 6H5Z" />
      </svg>
    );
  }
  if (kind === "building") {
    return (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M4 21h16M6 21V6l6-3 6 3v15M10 9h4M10 13h4M10 17h4" />
      </svg>
    );
  }
  if (kind === "loan") {
    return (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="12" cy="9" r="5" />
        <path d="M10 8h4M10 10.5h3.5M12 8v4M4 18h16" />
      </svg>
    );
  }
  if (kind === "handshake") {
    return (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M7 12l4-4 3 3 4-4M3 12l4 4 4-4M17 12l4 4" />
      </svg>
    );
  }
  return (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M4 13a8 8 0 0 1 16 0v4a2 2 0 0 1-2 2h-2v-6h4M4 13v4a2 2 0 0 0 2 2h2v-6H4" />
    </svg>
  );
}

export default function JourneySection() {
  return (
    <section className="section wrap">
      <div className="journey-banner grid grid-cols-1 md:grid-cols-2 rounded-md">
        <div className="p-8 md:p-12 flex flex-col justify-center text-white">
          <p className="eyebrow">OUR INVESTMENT JOURNEY</p>
          <h2>Buy Your Dream Home with Confidence</h2>
          <p className="mt-4 text-gray-300 leading-relaxed text-sm">
            Finding the right home doesn’t have to be complicated. Our team guides you from property search to home ownership.
          </p>
        </div>
        <img className="w-full h-full object-cover min-h-64" src="/images/journey-0.jpg" alt="Real estate advisor meeting clients" />
      </div>
      <div className="text-center py-10">
        <h3 className="text-lg font-semibold tracking-wide">OUR COMMITMENT. YOUR GROWTH.</h3>
        <p className="text-sm text-[#666] mt-3 max-w-2xl mx-auto">
          Our experts guide you through every stage with clear advice, honest support, and complete transparency.
        </p>
      </div>
      <div className="journey-timeline relative">
        <div className="hidden md:block absolute left-1/2 top-6 bottom-6 w-px bg-[#e0e0e4] -translate-x-1/2" aria-hidden="true" />
        {steps.map((step, i) => (
          <article key={step.title} className="timeline-row relative">
            <span className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#19191c] ring-4 ring-white z-10" aria-hidden="true" />
            <img className="timeline-image" src={`/images/journey-${i + 1}.jpg`} alt={step.title} />
            <div className="timeline-copy items-center">
              <span className="timeline-number">{String(i + 1).padStart(2, "0")}</span>
              <div className="flex-1">
                <h3>{step.title}</h3>
                <span className="block w-8 h-0.5 bg-[#d52d50] my-1.5" aria-hidden="true" />
                <strong>{step.subtitle}</strong>
                <p>{step.description}</p>
              </div>
              <span className="hidden sm:grid place-items-center shrink-0 w-16 h-16 rounded-full bg-[#fce9ed] text-[#d52d50]">
                <StepIcon kind={step.icon} />
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
