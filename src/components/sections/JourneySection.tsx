import { company } from "../../data/homepage";

export default function JourneySection() {
  return (
    <section className="section wrap"><p className="eyebrow">YOUR JOURNEY WITH US</p><h2>Unlock the Door to Your Dream Home</h2><p className="subheading">Building lasting relationships, not just transactions.</p><div className="journey-grid">{["Select Property","Meet Our Expert","Visit Property","Buy Property","Loan Assistance","Customer Support"].map((step,i)=><article key={step} className="journey-card"><img src={`${company}/images/step-${i+1}.png`} alt="" /><div><span>0{i+1}</span><h3>{step}</h3><p>Thoughtful support for every step of your real estate journey.</p></div></article>)}</div></section>
  );
}
