const principles = [
  {
    title: "INTEGRITY",
    copy: "We believe every relationship begins with trust. That’s why transparency guides every recommendation we make.",
    icon: "shield",
  },
  {
    title: "ACCOUNTABILITY",
    copy: "We take responsibility for outcomes, approaching every challenge with initiative and a solutions-first mindset.",
    icon: "clipboard",
  },
  {
    title: "CLIENT COMMITMENT",
    copy: "Our clients always come first. We listen carefully, understand their needs, and act with their best interests in mind.",
    icon: "handshake",
  },
  {
    title: "EXCELLENCE",
    copy: "We continuously raise our standards and strive for exceptional execution in everything we do.",
    icon: "trophy",
  },
] as const;

function PrincipleIcon({ kind }: { kind: (typeof principles)[number]["icon"] }) {
  if (kind === "shield") {
    return (
      <svg className="w-8 h-8 mx-auto text-[#111]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2 4 5.5v6c0 5 3.4 9.2 8 10.5 4.6-1.3 8-5.5 8-10.5v-6L12 2Zm-1.1 13.1-3.2-3.2 1.4-1.4 1.8 1.8 4-4 1.4 1.4-5.4 5.4Z" />
      </svg>
    );
  }
  if (kind === "clipboard") {
    return (
      <svg className="w-8 h-8 mx-auto text-[#111]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M9 3h6a2 2 0 0 1 2 2h2a1 1 0 0 1 1 1v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1h2a2 2 0 0 1 2-2Zm0 2v1h6V5H9Zm-1 6h8v2H8v-2Zm0 4h6v2H8v-2Z" />
      </svg>
    );
  }
  if (kind === "handshake") {
    return (
      <svg className="w-8 h-8 mx-auto text-[#111]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
        <path d="M7 12l4-4 3 3 4-4M3 12l4 4 4-4M17 12l4 4" />
        <path d="M8 16l3 3 5-5" />
      </svg>
    );
  }
  return (
    <svg className="w-8 h-8 mx-auto text-[#111]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6 3h12v4a6 6 0 0 1-5 5.9V16h3v3H8v-3h3v-3.1A6 6 0 0 1 6 7V3Zm-3 2h2v3a3 3 0 0 1-2-2.8V5Zm16 0h2v.2A3 3 0 0 1 19 8V5Z" />
    </svg>
  );
}

export default function CultureSection() {
  return (
    <section className="section wrap">
      <div className="grid md:grid-cols-2 gap-8 items-start">
        <div>
          <h2 className="font-semibold">What We Stand For</h2>
          <span className="block w-14 h-0.5 bg-[#19191c] mt-3" aria-hidden="true" />
          <p className="mt-6 text-gray-500 text-sm">Guiding every interaction, every relationship, every outcome.</p>
        </div>
        <img className="w-full rounded-sm" src="/images/culture.jpg" alt="InvestoXpert team" />
      </div>
      <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-white shadow-lg rounded-lg p-6 md:-mt-10 border border-[#f0f0f2]">
        {principles.map((item, idx) => (
          <article
            key={item.title}
            className={`p-5 text-center ${idx < principles.length - 1 ? "lg:border-r lg:border-[#ececef]" : ""}`}
          >
            <PrincipleIcon kind={item.icon} />
            <h3 className="mt-4 text-xs font-bold tracking-wider">{item.title}</h3>
            <p className="mt-3 text-xs text-gray-600 leading-relaxed">{item.copy}</p>
            <span className="block w-8 h-px bg-[#bbb] mx-auto mt-4" aria-hidden="true" />
          </article>
        ))}
      </div>
    </section>
  );
}
