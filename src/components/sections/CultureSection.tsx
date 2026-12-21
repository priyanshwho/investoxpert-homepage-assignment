const principles = [
  ["✓","INTEGRITY","We believe every relationship begins with trust. That’s why transparency guides every recommendation we make."],
  ["☷","ACCOUNTABILITY","We take responsibility for outcomes, approaching every challenge with initiative and a solutions-first mindset."],
  ["◇","CLIENT COMMITMENT","Our clients always come first. We listen carefully, understand their needs, and act with their best interests in mind."],
  ["☆","EXCELLENCE","We continuously raise our standards and strive for exceptional execution in everything we do."],
];
export default function CultureSection() {
  return (
    <section className="section wrap">
      <div className="grid md:grid-cols-2 gap-8 items-start"><div><h2 className="font-semibold">What We Stand For</h2><p className="mt-8 text-gray-500">Guiding every interaction, every relationship, every outcome.</p></div><img className="w-full rounded-sm" src="/images/culture.jpg" alt="InvestoXpert team"/></div>
      <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 bg-white shadow-lg rounded-lg p-6 md:-mt-10">
        {principles.map(([icon,title,copy])=><article key={title} className="p-5 text-center"><span className="text-4xl">{icon}</span><h3 className="mt-3 text-sm font-semibold">{title}</h3><p className="mt-3 text-sm text-gray-600">{copy}</p></article>)}
      </div>
    </section>
  );
}
