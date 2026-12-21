export function ConnectionSection() {
  return (
    <section className="section bg-[#eaeaea]">
      <div className="wrap grid grid-cols-1 md:grid-cols-[1.55fr_1fr] gap-8 items-center">
        <div>
          <h2 className="!text-4xl md:!text-5xl font-medium">Your Dream Home Is Just One Connection Away</h2>
          <p className="my-6 leading-relaxed">A personalized experience, expert guidance, and the right opportunities, all connected to help you invest with confidence.</p>
          <a className="primary-button inline-button" href="#contact">Connect With Us Now →</a>
        </div>
        <img className="w-full object-contain" src="/images/banner-1.png" alt="Family imagining their future home" />
      </div>
    </section>
  );
}
export function ConversationSection() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 items-stretch">
      <div className="p-8 md:p-16 flex flex-col justify-center">
        <p className="eyebrow">FREQUENTLY ASKED QUESTIONS</p>
        <h2 className="text-3xl md:text-4xl font-bold">Every Great Investment Starts With <span className="text-[#d52d50]">A Conversation</span></h2>
        <p className="my-6 text-gray-600">Whether you’re buying your first home or expanding your portfolio, connect with our advisors to discover opportunities aligned with your goals.</p>
        <div className="flex flex-wrap gap-3"><a className="primary-button inline-button" href="#contact">Schedule a Free Consultation →</a><a className="primary-button inline-button !bg-gray-500" href="tel:+919880083870">Talk to an Investment Advisor</a></div>
      </div>
      <img className="w-full h-full object-cover min-h-60" src="/images/banner-2.jpg" alt="Clients consulting with a real estate advisor"/>
    </section>
  );
}
