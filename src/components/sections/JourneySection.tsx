const steps = [
  ["Select Property","Find Your Perfect Match","Browse verified properties and choose the one that fits your needs and budget."],
  ["Meet Our Expert","Guidance Every Step Of The Way","Get expert advice to help you make the right decision with confidence."],
  ["Visit Property","See It For Yourself","Schedule a visit and experience the property firsthand before making your choice."],
  ["Loan Assistance","Easy Financing Options","We help you find the right home loan with guidance throughout the process."],
  ["Book Your Home","Make It Yours","Complete the paperwork with our support and book your new home."],
  ["Customer Support","We’re Here for You","Even after your purchase, we’re here to help with any questions or assistance you need."],
];
export default function JourneySection() {
  return (
    <section className="section wrap">
      <div className="journey-banner grid grid-cols-1 md:grid-cols-2">
        <div className="p-8 md:p-12 flex flex-col justify-center text-white"><p className="eyebrow">OUR INVESTMENT JOURNEY</p><h2>Buy Your Dream Home with Confidence</h2><p className="mt-4 text-gray-300 leading-relaxed">Finding the right home doesn’t have to be complicated. Our team guides you from property search to home ownership.</p></div>
        <img className="w-full h-full object-cover" src="/images/journey-0.jpg" alt="Real estate advisor meeting clients"/>
      </div>
      <div className="text-center py-10"><h3 className="text-lg">OUR COMMITMENT. YOUR GROWTH.</h3><p className="text-sm mt-3">Our experts guide you through every stage with clear advice, honest support, and complete transparency.</p></div>
      <div className="journey-timeline">
        {steps.map(([title,subtitle,description],i) => (
          <article key={title} className="timeline-row">
            <img className="timeline-image" src={`/images/journey-${i+1}.jpg`} alt={title} />
            <div className="timeline-copy"><span className="timeline-number">{String(i+1).padStart(2,"0")}</span><div><h3>{title}</h3><strong>{subtitle}</strong><p>{description}</p></div></div>
          </article>
        ))}
      </div>
    </section>
  );
}
