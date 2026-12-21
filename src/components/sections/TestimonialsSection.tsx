"use client";
import { useState } from "react";
const stories = [
  ["Customer story 1", "Video testimonial", "NpbmE_gLXus"],
  ["Customer story 2", "Video testimonial", "FLYEdaCWw5c"],
  ["Customer story 3", "Video testimonial", "9rMSIzerUuA"],
  ["Customer story 4", "Video testimonial", "qay1_E1o3CE"],
];
export default function TestimonialsSection() {
  const [active,setActive] = useState(0);
  const [playing,setPlaying] = useState(false);
  const [name,city,id] = stories[active];
  return (
    <section className="section bg-[#101613] text-white">
      <div className="wrap grid grid-cols-1 lg:grid-cols-[1fr_2.2fr_1.1fr] gap-7 items-center">
        <div><p className="text-sm">VIDEO TESTIMONIALS</p><h2 className="mt-3">Their Stories<br/>Say It Best</h2><p className="text-sm text-gray-300 my-5">Hear from families and investors who trusted us with one of life’s most important decisions.</p><a href="https://investoxpert.com/" className="text-sm">▶ Watch All Stories</a></div>
        <div className="rounded border border-gray-500 overflow-hidden">
          {playing ? <iframe className="w-full aspect-video" src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`} title={`${name} testimonial`} allow="autoplay; encrypted-media" allowFullScreen /> : <button className="relative w-full block" aria-label="Play testimonial" onClick={()=>setPlaying(true)}><img className="w-full aspect-video object-cover" src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="Customer story preview"/><span className="absolute inset-0 grid place-items-center text-4xl">▶</span></button>}
          <p className="p-4 text-sm">{name} · {city}</p>
        </div>
        <div className="grid gap-3">{stories.map(([person,place,video],index)=><button key={person} className="flex gap-3 items-center text-left rounded border border-gray-600 p-2" onClick={()=>{setActive(index);setPlaying(false)}}><img className="w-20 h-14 object-cover rounded" src={`https://i.ytimg.com/vi/${video}/hqdefault.jpg`} alt=""/><span className="text-sm">{person}<small className="block text-gray-400">{place}</small></span></button>)}</div>
      </div>
    </section>
  );
}
