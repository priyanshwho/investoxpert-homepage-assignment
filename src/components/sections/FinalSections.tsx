export function ConnectionSection() {
  return (
    <section className="section bg-[#eaeaea]">
      <div className="wrap grid grid-cols-1 md:grid-cols-[1.55fr_1fr] gap-8 items-center">
        <div>
          <h2 className="!text-4xl md:!text-5xl font-medium">Your Dream Home Is Just One Connection Away</h2>
          <p className="my-6 leading-relaxed text-[#444]">
            A personalized experience, expert guidance, and the right opportunities, all connected to help you invest with confidence.
          </p>
          <a className="primary-button inline-button" href="#contact">
            Connect With Us Now →
          </a>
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
        <p className="eyebrow flex items-center gap-2">
          <span className="inline-block w-6 h-px bg-[#d52d50]" aria-hidden="true" />
          FREQUENTLY ASKED QUESTIONS
        </p>
        <h2 className="text-3xl md:text-4xl font-bold">
          Every Great Investment Starts With <span className="text-[#d52d50]">A Conversation</span>
        </h2>
        <p className="my-6 text-gray-600 text-sm leading-relaxed">
          Whether you’re buying your first home or expanding your portfolio, connect with our advisors to discover opportunities aligned with your goals.
        </p>
        <div className="flex flex-wrap gap-3">
          <a className="primary-button inline-button !inline-flex items-center gap-2 text-xs uppercase tracking-wider" href="#contact">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <rect x="3" y="5" width="18" height="16" rx="2" />
              <path d="M16 3v4M8 3v4M3 10h18" />
            </svg>
            Schedule a Free Consultation →
          </a>
          <a className="primary-button inline-button !bg-[#7c7e83] hover:!bg-[#636569] !inline-flex items-center gap-2 text-xs uppercase tracking-wider" href="tel:+919880083870">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.7a2 2 0 0 1-.4 2.1L8 9.9a16 16 0 0 0 6 6l1.4-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.5 2.7.6a2 2 0 0 1 1.8 2.1Z" />
            </svg>
            Talk to an Investment Advisor
          </a>
        </div>
      </div>
      <img className="w-full h-full object-cover min-h-60" src="/images/banner-2.jpg" alt="Clients consulting with a real estate advisor" />
    </section>
  );
}
