const offices = [
  ["Noida HQ", "noida.jpeg", "Riana Aurelia, Plot 93–94, Sector 136, Noida"],
  ["Gurgaon", "gurgaon.jpeg", "JMD Megapolis, Sector 48, Gurugram"],
  ["Dubai", "dubai.jpg", "Conrad Business Towers, Sheikh Zayed Road, Dubai"],
  ["Mumbai (Thane West)", "mumbai.jpg", "Lodha Supremus, Kolshet Road, Thane"],
  ["Pune", "pune.jpeg", "Nyati Emporious, Baner, Pune"],
  ["Bangalore", "bangalore.jpg", "Joy Life, HRBR Layout, Bengaluru"],
  ["Hyderabad", "hydrabadCharminar.jpeg", "Manjeera Trinity Corporate, Kukatpally, Hyderabad"],
  ["Kolkata", "kolkata.jpg", "Mani Casadona, New Town, Kolkata"],
];
export default function PresenceSection() {
  return (
    <section className="section wrap">
      <p className="eyebrow">OUR PRESENCE</p>
      <div className="project-heading"><h2>Across Cities. United by Expertise.</h2><p>Our growing presence across India allows us to deliver local market insights and personalized support wherever your real estate journey takes you.</p></div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {offices.map(([city,_image,address],index) => (
          <article key={city} className="project-card">
            <div className="relative"><img src={`https://investoxpert.com/images/cities/${image}`} alt={city}/><span className="project-tag !bg-[#d52d50] !text-white">{index===0 || index>3 ? "Head Office" : "Experience Centre"}</span></div>
            <div className="project-copy"><h3>{city}</h3><p>⌖ {address}</p><p>◷ Mon – Fri, 9:30 AM – 6:30 PM</p><p><a href="tel:+919880083870">☎ +91 98800 83870</a></p><p><a href="mailto:info@investoxpert.com">✉ info@investoxpert.com</a></p><div className="flex gap-2"><a className="project-button !bg-gray-500 flex-1" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}>View On Maps</a><a className="project-button flex-1" href="#contact">Book Appointment</a></div></div>
          </article>
        ))}
      </div>
      <div className="mt-6 rounded-lg bg-gradient-to-r from-[#210810] via-[#792437] to-[#210810] text-white p-7 grid grid-cols-2 lg:grid-cols-4 gap-6">
        {["8 — Experience Centres","200+ — Investment Advisors","5,000+ — Client Meetings","Pan India Presence"].map(stat => <div key={stat} className="text-lg font-medium">{stat}</div>)}
      </div>
    </section>
  );
}
