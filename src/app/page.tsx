import PropertySearch from "../components/PropertySearch";

export const dynamic = "force-dynamic";

const company = "https://investoxpert.com";
const cities = [["Noida", "noida.jpeg"], ["Gurugram", "gurgaon.jpeg"], ["Mumbai", "mumbai.jpg"], ["Bangalore", "bangalore.jpg"], ["Pune", "pune.jpeg"], ["Hyderabad", "hydrabadCharminar.jpeg"]];
const values = [
  ["✓", "Verified properties", "Discover properties with guidance at every step."],
  ["✦", "Strategic advisory", "Get support aligned with your goals and priorities."],
  ["↗", "Research-led insights", "Explore the market with insights from experienced experts."],
  ["♡", "End-to-end assistance", "From your first conversation to the final paperwork."]
];
const questions = [
  ["How do I know if a property is a good investment?", "Consider the location, developer track record, potential for appreciation, rental demand and infrastructure development."],
  ["What are the additional costs involved in buying a property?", "Additional costs can include registration fees, stamp duty, maintenance charges and legal fees."],
  ["How do I apply for a home loan?", "Our team can guide you through loan selection and the documentation process."],
  ["Will I get support after the property is purchased?", "Our team can help coordinate post-sale support and handover queries."]
];

export default function Home() {
  return <main>
    <section className="hero relative overflow-hidden" aria-label="Find a property">
      <header className="header wrap"><a href="/" aria-label="InvestoXpert home"><img className="logo" src={`${company}/logo.png`} alt="InvestoXpert" /></a><a className="contact-pill" href="#contact">Contact Us</a></header>
      <div className="hero-inner wrap"><div className="hero-copy"><p className="hero-kicker">TRUSTED BY 10,000+ PROPERTY BUYERS</p><h1>India’s<br /><small><em>#1</em> Real Estate Partner</small></h1><p>We don’t just help you find a property. From identifying high-potential opportunities to supporting you beyond the purchase, InvestoXpert brings the expertise needed to help you invest with confidence all across India.</p></div><PropertySearch /></div>
    </section>
    <section className="developers"><div className="wrap developers-inner"><p>OUR TRUSTED<br/>DEVELOPERS</p><span>Omaxe</span><span>M3M</span><span>LODHA</span><span>SOBHA</span><span>EMAAR</span><a href="#projects">&amp; 50+ More</a></div></section>
    <section className="section wrap" id="projects"><p className="eyebrow">Featured Projects</p><div className="section-heading flex flex-wrap"><div><h2>Featured Projects in India</h2><p>Explore properties across the country and find a place to call home.</p></div><a className="text-link" href={`${company}/`}>View all properties ↗</a></div><div className="city-grid">{cities.map(([city, image])=><article className="city-card" key={city}><img src={`${company}/images/cities/${image}`} alt={`${city} city`} /><div><span>Explore properties</span><h3>{city}</h3><a href={`${company}/`}>Discover projects <span aria-hidden="true">↗</span></a></div></article>)}</div></section>
    <section className="section section-tint"><div className="wrap"><p className="eyebrow">WHY INVESTOXPERT</p><div className="section-heading flex flex-wrap"><div><h2>Why Thousands Trust InvestoXpert</h2><p>We bring expertise, insights and support to every step of your property journey.</p></div></div><div className="value-grid">{values.map(([icon,title,copy])=><article key={title} className="value-card"><span className="value-icon">{icon}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></div></section>
    <section className="consultation"><div className="wrap"><p>YOUR JOURNEY STARTS HERE</p><h2>Schedule a Free Consultation</h2><p>A home is more than a place. Let us help you find the one that feels right.</p><a className="primary-button inline-button" href="#contact">Contact Us</a></div></section>
    <section className="section wrap"><p className="eyebrow">YOUR JOURNEY WITH US</p><h2>Unlock the Door to Your Dream Home</h2><p className="subheading">Building lasting relationships, not just transactions.</p><div className="journey-grid">{["Select Property","Meet Our Expert","Visit Property","Buy Property","Loan Assistance","Customer Support"].map((step,i)=><article key={step} className="journey-card"><img src={`${company}/images/step-${i+1}.png`} alt="" /><div><span>0{i+1}</span><h3>{step}</h3><p>Thoughtful support for every step of your real estate journey.</p></div></article>)}</div></section>
    <section className="section section-tint"><div className="wrap"><p className="eyebrow">FAQS</p><h2>Frequently Asked Questions</h2><div className="faq">{questions.map(([question,answer])=><details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></div></section>
    <footer id="contact"><div className="wrap footer-grid"><div><img className="logo" src={`${company}/logo.png`} alt="InvestoXpert"/><p>Your trusted partner for real estate guidance.</p></div><div><h3>Contact Us</h3><p>3rd Floor, Riana Aurelia, Plot 93–94,<br/>Sector 136, Noida, Uttar Pradesh 201305</p><a href="tel:+919880083870">+91 98800 83870</a><br/><a href="mailto:info@investoxpert.com">info@investoxpert.com</a></div><div><h3>Explore</h3><a href={`${company}/about-us`}>About Us</a><a href={`${company}/careers`}>Careers</a><a href={`${company}/blog`}>Blog</a></div></div><div className="wrap copyright">© InvestoXpert. All rights reserved.</div></footer>
  </main>;
}
