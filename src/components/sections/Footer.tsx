import { company } from "../../data/homepage";

export default function Footer() {
  return (
    <footer id="contact"><div className="wrap footer-grid"><div><img className="logo" src={`${company}/logo.png`} alt="InvestoXpert"/><p>Your trusted partner for real estate guidance.</p></div><div><h3>Contact Us</h3><p>3rd Floor, Riana Aurelia, Plot 93–94,<br/>Sector 136, Noida, Uttar Pradesh 201305</p><a href="tel:+919880083870">+91 98800 83870</a><br/><a href="mailto:info@investoxpert.com">info@investoxpert.com</a></div><div><h3>Explore</h3><a href={`${company}/about-us`}>About Us</a><a href={`${company}/careers`}>Careers</a><a href={`${company}/blog`}>Blog</a></div></div><div className="wrap copyright">© InvestoXpert. All rights reserved.</div></footer>
  );
}
