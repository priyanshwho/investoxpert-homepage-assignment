import { questions } from "../../data/homepage";

export default function FaqSection() {
  return (
    <section className="section section-tint"><div className="wrap"><p className="eyebrow">FAQS</p><h2>Frequently Asked Questions</h2><div className="faq">{questions.map(([question,answer])=><details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></div></section>
  );
}
