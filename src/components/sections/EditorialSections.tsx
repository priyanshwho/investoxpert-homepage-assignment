"use client";

import { useState } from "react";

interface EditorialItem {
  heading: string;
  copy: string;
  badge: string;
  source: string;
  image: string;
}

const insights: EditorialItem[] = [
  {
    heading: "Regional Plan 2041: A New Era for NCR",
    copy: "Featured by United News of India",
    badge: "Market Insights",
    source: "United News of India",
    image: "/images/insight-1.jpg",
  },
  {
    heading: "What Really Determines Real Estate Returns Today",
    copy: "Why infrastructure-led growth is becoming the biggest driver of long-term real estate returns.",
    badge: "Market Insights",
    source: "TIMESPROPERTY",
    image: "/images/insight-2.jpg",
  },
  {
    heading: "Jewar Airport Inaugurated | Property Prices Along Yamuna Expressway Surge Up To 500%",
    copy: "Exploring the property market along the Yamuna Expressway.",
    badge: "Market Insights",
    source: "Economic Times",
    image: "/images/insight-3.jpg",
  },
  {
    heading: "North Chennai’s New Momentum",
    copy: "Exploring the transformation of North Chennai.",
    badge: "Market Insights",
    source: "Media Coverage",
    image: "/images/insight-4.jpg",
  },
];

const awards: EditorialItem[] = [
  {
    heading: "Excellent Iconic Real Estate Consultancy",
    copy: "Awarded at ET Now Business Conclave & Awards",
    badge: "Award",
    source: "Economic Times",
    image: "/images/award-1.jpg",
  },
  {
    heading: "Excellence in Real Estate Consultancy (2025)",
    copy: "Awarded at ET Leadership Excellence Awards",
    badge: "Award",
    source: "Media Coverage",
    image: "/images/award-2.jpg",
  },
  {
    heading: "Emerging Proptech Brand of the Year",
    copy: "Awarded at ET Young Industry Leaders Awards 2025",
    badge: "Award",
    source: "Economic Times",
    image: "/images/award-3.jpg",
  },
  {
    heading: "Excellence in Real Estate Advisory Services (2024)",
    copy: "Awarded at Times Realty & Infrastructure Conclave",
    badge: "Media Coverage",
    source: "Times Realty",
    image: "/images/award-4.jpg",
  },
];

export function InsightsSection() {
  return (
    <Editorial
      title="Insights That Move Markets"
      label="MARKET INTELLIGENCE"
      description="Stay ahead with expert perspectives, industry developments, and market analysis shaping the future of real estate."
      items={insights}
      tinted={false}
      showArrows
      showAll={false}
    />
  );
}

export function AwardsSection() {
  return (
    <Editorial
      title="A Decade of Trust. A Legacy of Excellence."
      label="AWARD & RECOGNITION"
      description="Our achievements reflect the trust of our clients, the strength of our partnerships, and our commitment to raising industry standards."
      items={awards}
      tinted
      showArrows={false}
      showAll
    />
  );
}

function Editorial({
  title,
  label,
  description,
  items,
  tinted,
  showArrows,
  showAll,
}: {
  title: string;
  label: string;
  description: string;
  items: EditorialItem[];
  tinted: boolean;
  showArrows: boolean;
  showAll: boolean;
}) {
  const [offset, setOffset] = useState(0);
  const rotated = items.map((_, idx) => items[(idx + offset) % items.length]);

  return (
    <section className={`section ${tinted ? "section-tint" : ""}`}>
      <div className="wrap relative">
        <p className="eyebrow">{label}</p>
        <h2 className="editorial-title">{title}</h2>
        <p className="editorial-description">{description}</p>
        <div className="relative mt-5">
          {showArrows && (
            <>
              <button
                type="button"
                aria-label="Previous insights"
                onClick={() => setOffset((prev) => (prev - 1 + items.length) % items.length)}
                className="hidden xl:grid place-items-center w-9 h-9 rounded-full bg-[#d52d50] text-white shadow-md absolute -left-12 top-1/2 -translate-y-1/2 hover:bg-[#b51f3e]"
              >
                ←
              </button>
              <button
                type="button"
                aria-label="Next insights"
                onClick={() => setOffset((prev) => (prev + 1) % items.length)}
                className="hidden xl:grid place-items-center w-9 h-9 rounded-full bg-[#d52d50] text-white shadow-md absolute -right-12 top-1/2 -translate-y-1/2 hover:bg-[#b51f3e]"
              >
                →
              </button>
            </>
          )}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            {rotated.map((item) => (
              <article className="editorial-card" key={item.heading}>
                <img src={item.image} alt={item.heading} />
                <div className="editorial-copy">
                  <span>{item.badge}</span>
                  <h3>{item.heading}</h3>
                  <p>{item.copy}</p>
                  <div className="flex items-center justify-between gap-2 mt-4">
                    <a className="!mt-0" href="https://investoxpert.com/blog">
                      Read more...
                    </a>
                    <small className="text-[11px] font-semibold text-[#333]">{item.source}</small>
                  </div>
                </div>
              </article>
            ))}
          </div>
          {showArrows && (
            <div className="flex xl:hidden justify-end gap-2 mt-4">
              <button
                type="button"
                aria-label="Previous insights"
                onClick={() => setOffset((prev) => (prev - 1 + items.length) % items.length)}
                className="grid place-items-center w-9 h-9 rounded-full bg-[#d52d50] text-white"
              >
                ←
              </button>
              <button
                type="button"
                aria-label="Next insights"
                onClick={() => setOffset((prev) => (prev + 1) % items.length)}
                className="grid place-items-center w-9 h-9 rounded-full bg-[#d52d50] text-white"
              >
                →
              </button>
            </div>
          )}
        </div>
        {showAll && (
          <a className="editorial-all" href="https://investoxpert.com/blog">
            Click here To View All
          </a>
        )}
      </div>
    </section>
  );
}
