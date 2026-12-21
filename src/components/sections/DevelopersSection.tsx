export default function DevelopersSection() {
  return (
    <section className="developers" aria-label="Trusted developers">
      <div className="wrap developers-inner">
        <p>
          OUR TRUSTED
          <br />
          DEVELOPERS
        </p>
        <div className="flex items-center gap-6 lg:gap-9 overflow-x-auto py-2 no-scrollbar">
          <span className="flex items-center gap-1.5 text-[#9a7b38] font-semibold text-sm tracking-tight shrink-0">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2 9 8l3 2 3-2-3-6Zm-5 9-4 3 5 3-1-6Zm10 0-1 6 5-3-4-3Zm-5 3-3 7h6l-3-7Z" />
            </svg>
            Palm Olympia
          </span>
          <span className="font-black text-lg tracking-tight shrink-0">
            <span className="text-[#1f2937]">M</span>
            <span className="text-[#7ab82d]">3</span>
            <span className="text-[#1f2937]">M</span>
          </span>
          <span className="font-bold text-base tracking-[0.14em] text-[#1a1a1a] shrink-0">LODHA</span>
          <span className="flex items-center gap-1 font-extrabold italic text-lg tracking-tight text-[#111] shrink-0">
            DLF
            <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path d="M10 3 2 17h16L10 3Zm0 4.5 4.2 7.5H5.8L10 7.5Z" />
            </svg>
          </span>
          <span className="text-center leading-none shrink-0">
            <span className="block font-serif text-base tracking-[0.16em] text-[#222]">SOBHA</span>
            <span className="block text-[8px] tracking-[0.2em] text-gray-500 mt-0.5">REALTY</span>
          </span>
          <span className="flex items-center gap-1 font-extrabold text-sm tracking-wide text-[#0055a5] shrink-0">
            <span className="inline-block w-3.5 h-3.5 bg-[#e1251b] rounded-[2px]" aria-hidden="true" />
            OMAXE
          </span>
          <span className="text-center leading-none shrink-0">
            <span className="block font-semibold text-sm tracking-[0.18em] text-[#222]">EMAAR</span>
            <span className="block text-[8px] tracking-[0.24em] text-gray-500 mt-0.5">INDIA</span>
          </span>
        </div>
        <a href="#projects" className="shrink-0">
          &amp; 50+ More
        </a>
      </div>
    </section>
  );
}
