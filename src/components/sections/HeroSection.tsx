import PropertySearch from "../PropertySearch";
import { company } from "../../data/homepage";

export default function HeroSection() {
  return (
    <section className="hero relative overflow-hidden" aria-label="Find a property">
      <header className="header wrap"><a href="/" aria-label="InvestoXpert home"><img className="logo" src={`${company}/logo.png`} alt="InvestoXpert" /></a><a className="contact-pill" href="#contact">Contact Us</a></header>
      <div className="hero-inner wrap"><div className="hero-copy"><p className="hero-kicker">TRUSTED BY 10,000+ PROPERTY BUYERS</p><h1>India’s<br /><small><em>#1</em> Real Estate Partner</small></h1><p>We don’t just help you find a property. From identifying high-potential opportunities to supporting you beyond the purchase, InvestoXpert brings the expertise needed to help you invest with confidence all across India.</p></div><PropertySearch /></div>
    </section>
  );
}
