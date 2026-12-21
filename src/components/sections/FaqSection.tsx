import { questions } from "../../data/homepage";

export default function FaqSection() {
  return (
    <section className="py-14 bg-white" id="faqs">
      <div className="wrap bg-[#f7f8fa] rounded-lg p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-[1fr_1.7fr] gap-8 items-center border border-[#eceef2]">
        <div className="flex items-start gap-5">
          <div className="shrink-0 w-16 h-16 rounded-full border-2 border-[#d52d50] grid place-items-center text-3xl font-semibold text-[#d52d50]">
            ?
          </div>
          <div>
            <h2 className="text-xl font-semibold text-[#19191c]">Still have questions?</h2>
            <p className="text-xs text-[#666] mt-2 leading-relaxed max-w-xs">
              Explore Answers To Some Of The Most Common Queries From Investors Like You.
            </p>
            <a href="#contact" className="inline-flex items-center gap-1.5 mt-4 text-xs font-semibold !text-[#d52d50] uppercase tracking-wider">
              View All FAQs →
            </a>
          </div>
        </div>
        <div className="faq !mt-0">
          {questions.map(([question, answer]) => (
            <details key={question}>
              <summary className="text-sm">{question}</summary>
              <p className="text-sm mt-2">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
