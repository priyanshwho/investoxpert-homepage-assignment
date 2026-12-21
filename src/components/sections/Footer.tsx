import { company } from "../../data/homepage";

export default function Footer() {
  return (
    <footer id="contact" className="!bg-black text-white py-16">
      <div className="wrap grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.5fr_1.3fr_0.8fr_0.8fr] gap-10">
        <div>
          <img className="logo" src={`${company}/logo.png`} alt="InvestoXpert" />
          <p className="text-xs text-[#bbb] leading-relaxed mt-4 max-w-xs">
            InvestoXpert is one of the fastest growing companies in real estate arena offering comprehensive real estate solutions to fulfill myriad requirements of customers.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-semibold mb-4">Contact Us</h3>
          <p className="text-xs text-[#bbb] leading-relaxed">
            C-67, 2nd Floor, Sector 63, Noida, Uttar Pradesh 201301(U.P)
          </p>
          <p className="text-xs text-[#bbb] mt-3">
            CALL US: <a href="tel:+919880083870" className="hover:text-white">9880083870</a>
          </p>
          <p className="text-xs text-[#bbb] mt-2">
            MAIL US: <a href="mailto:info@investoxpert.com" className="hover:text-white">info@investoxpert.com</a>
          </p>
        </div>
        <div>
          <h3 className="text-sm font-semibold mb-4">Contact Us</h3>
          <ul className="space-y-2 text-xs text-[#bbb]">
            <li><a href="/" className="hover:text-white">Home</a></li>
            <li><a href={`${company}/careers`} className="hover:text-white">Careers</a></li>
            <li><a href={`${company}/about-us`} className="hover:text-white">About Us</a></li>
            <li><a href="#contact" className="hover:text-white">Contact Us</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold mb-4">Resources</h3>
          <ul className="space-y-2 text-xs text-[#bbb]">
            <li><a href={`${company}/privacy-policy`} className="hover:text-white">Privacy Policy</a></li>
            <li><a href={`${company}/blog`} className="hover:text-white">Blog</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
