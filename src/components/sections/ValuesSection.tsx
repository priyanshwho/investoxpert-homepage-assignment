import { values } from "../../data/homepage";

function ValueIcon({ kind }: { kind: (typeof values)[number]["icon"] }) {
  if (kind === "shield") {
    return (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M12 3 4 7v5c0 5 3.4 8.7 8 10 4.6-1.3 8-5 8-10V7l-8-4Z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    );
  }
  if (kind === "rupee") {
    return (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M6 5h12M6 10h12M9 5a4 4 0 0 1 0 8H6l7 7" />
      </svg>
    );
  }
  if (kind === "chart") {
    return (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M3 17 9 11l4 4 8-8" />
        <path d="M17 7h4v4" />
      </svg>
    );
  }
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 20.5 4.9 13.8a4.7 4.7 0 0 1 6.6-6.7l.5.5.5-.5a4.7 4.7 0 0 1 6.6 6.7L12 20.5Z" />
    </svg>
  );
}

export default function ValuesSection() {
  return (
    <section className="section bg-[#f6f3f3]">
      <div className="wrap grid grid-cols-1 lg:grid-cols-[1fr_2.2fr] gap-10 items-start">
        <div>
          <p className="eyebrow">WHY INVESTOXPERT</p>
          <h2 className="!text-3xl font-semibold">Why Thousands Trust InvestoXpert</h2>
          <p className="mt-4 text-sm text-[#666] leading-relaxed">
            Backed by market expertise, trusted partnerships, and a client-first approach, we help investors make informed real estate decisions with confidence.
          </p>
          <a href="#contact" className="inline-flex items-center gap-2 mt-6 text-sm font-semibold text-[#19191c] hover:text-[#d52d50]">
            Know more about us <span className="text-[#d52d50]">→</span>
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {values.map((item) => (
            <article key={item.title} className="bg-white p-6 rounded-md shadow-sm border border-[#eee]">
              <span className={`grid place-items-center w-10 h-10 rounded-full ${item.tone}`}>
                <ValueIcon kind={item.icon} />
              </span>
              <h3 className="text-sm font-semibold mt-5 mb-2 text-[#19191c]">{item.title}</h3>
              <p className="text-xs text-[#666] leading-relaxed">{item.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
