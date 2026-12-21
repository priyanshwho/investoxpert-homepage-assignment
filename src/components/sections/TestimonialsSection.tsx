"use client";

import { useState } from "react";

const stories = [
  {
    name: "Rahul & Nisha Malhotra",
    role: "Homebuyers, Noida",
    city: "Noida",
    quote: "“Buying a home seemed difficult at first, but the InvestoXpert team made everything easy to understand. They guided us at every step and helped us make the right decision without any pressure.”",
    videoId: "NpbmE_gLXus",
    image: "/images/story-1.jpg",
  },
  {
    name: "Vikram Mehta",
    role: "InvestoXpert in Mumbai",
    city: "Mumbai",
    quote: "“The team helped us compare projects transparently and handled every detail from site visits to paperwork smoothly.”",
    videoId: "FLYEdaCWw5c",
    image: "/images/story-2.jpg",
  },
  {
    name: "Rahul Sharma",
    role: "InvestoXpert in Gurugram",
    city: "Gurugram",
    quote: "“Data-backed recommendations and clear ROI projections gave us complete confidence in our Gurugram investment.”",
    videoId: "9rMSIzerUuA",
    image: "/images/story-3.jpg",
  },
  {
    name: "Rajeev Mehta",
    role: "InvestoXpert in Pune",
    city: "Pune",
    quote: "“From shortlisting high-growth corridors to post-sales support, the advisory experience was seamless.”",
    videoId: "qay1_E1o3CE",
    image: "/images/story-4.jpg",
  },
];

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const current = stories[active];
  const others = stories.map((story, index) => ({ story, index })).filter((item) => item.index !== active);

  return (
    <section className="section bg-[#101613] text-white">
      <div className="wrap grid grid-cols-1 lg:grid-cols-[1fr_2.1fr_1.15fr] gap-7 items-center">
        <div>
          <p className="text-xs tracking-widest text-white/80 uppercase">VIDEO TESTIMONIALS</p>
          <h2 className="mt-3 !text-3xl font-semibold">
            Their Stories
            <br />
            Say It Best
          </h2>
          <p className="text-sm text-gray-300 my-5 leading-relaxed">
            Hear from families and investors who trusted us with one of life’s most important decisions.
          </p>
          <a href="https://investoxpert.com/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 text-sm font-medium hover:text-[#d52d50]">
            <span className="grid place-items-center w-9 h-9 rounded-full bg-white/15 border border-white/25 text-xs">▶</span>
            Watch All Stories
          </a>
        </div>

        <div>
          <div className="rounded-lg border border-white/15 bg-[#151c19] overflow-hidden">
            {playing ? (
              <iframe
                className="w-full aspect-video"
                src={`https://www.youtube-nocookie.com/embed/${current.videoId}?autoplay=1`}
                title={`${current.name} testimonial`}
                allow="autoplay; encrypted-media"
                allowFullScreen
              />
            ) : (
              <button type="button" className="relative w-full block group" aria-label={`Play ${current.name} testimonial`} onClick={() => setPlaying(true)}>
                <img className="w-full aspect-video object-cover" src={current.image} alt={`${current.name} testimonial preview`} />
                <span className="absolute inset-0 bg-black/25 grid place-items-center">
                  <span className="grid place-items-center w-14 h-14 rounded-full bg-white/85 text-[#19191c] text-lg shadow-lg group-hover:scale-105 transition-transform">
                    ▶
                  </span>
                </span>
              </button>
            )}
            <div className="p-5">
              <p className="text-xs sm:text-sm text-gray-200 leading-relaxed">{current.quote}</p>
              <p className="mt-3 text-xs font-semibold text-white">
                — {current.name}, <span className="font-normal text-gray-400">{current.role}</span>
              </p>
            </div>
          </div>
          <div className="flex justify-center gap-2 mt-4" role="tablist" aria-label="Select testimonial">
            {stories.map((story, idx) => (
              <button
                key={story.name}
                type="button"
                aria-label={`Show ${story.name}`}
                aria-selected={active === idx}
                onClick={() => {
                  setActive(idx);
                  setPlaying(false);
                }}
                className={`h-2 rounded-full transition-all ${active === idx ? "w-5 bg-white" : "w-2 bg-white/35"}`}
              />
            ))}
          </div>
        </div>

        <div className="grid gap-3">
          {others.map(({ story, index }) => (
            <button
              key={story.name}
              type="button"
              className="flex gap-3 items-center text-left rounded-md border border-white/15 bg-[#161d1a] hover:border-[#d52d50] p-2.5 transition-colors"
              onClick={() => {
                setActive(index);
                setPlaying(false);
              }}
            >
              <div className="relative shrink-0">
                <img className="w-24 h-16 object-cover rounded" src={story.image} alt="" />
                <span className="absolute bottom-1 right-1 grid place-items-center w-5 h-5 rounded-full bg-black/70 text-[9px] text-white">
                  ▶
                </span>
              </div>
              <span className="text-sm font-medium text-white">
                {story.name}
                <small className="block text-xs text-gray-400 mt-0.5">
                  InvestoXpert in <span className="text-[#d52d50]">{story.city}</span>
                </small>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
