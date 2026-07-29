import { ArrowRight } from 'lucide-react'

export function HeroSection() {
  return (
    <section id="home" className="hero-section relative overflow-hidden" data-reveal>
      <div className="hero-orb hero-orb-one" />
      <div className="hero-orb hero-orb-two" />
      <div className="hero-animate relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 lg:grid-cols-[1.08fr_.92fr] lg:px-8 lg:py-28">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-2 text-xs font-bold">
            <i className="status-dot h-2 w-2 rounded-full bg-mint" />
            Africa&apos;s Digital Transformation Partner
          </span>
          <h1 className="mt-8 max-w-4xl font-serif text-5xl font-bold leading-[1.05] md:text-7xl">
            Tell us your goal.
            <br />
            We start work <em className="font-normal text-[#0b7a62]">this week.</em>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-7 text-copy">
            Fredmind Digital handles tech, marketing, media, AI, training, and consulting for African businesses through one clear process, not a maze of meetings.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#contact" className="btn-primary">
              Start Onboarding <ArrowRight size={17} />
            </a>
            <a href="#how-it-works" className="btn-secondary">See the 4 step process</a>
          </div>
          <p className="mt-4 text-sm text-copy">
            <b className="text-ink">No sales run around.</b> Book a call, get a proposal in 48 hours, sign, and we&apos;re building.
          </p>
        </div>

        <div className="hero-visual hidden lg:block">
          <div className="hero-panel">
            <div className="hero-panel-top">
              <span className="hero-panel-dot" />
              <span>Project command centre</span>
              <b>LIVE</b>
            </div>
            <div className="hero-metric">
              <small>Kickoff readiness</small>
              <strong>92%</strong>
              <div><i /></div>
            </div>
            <div className="hero-card-row">
              <div><small>Response</small><b>&lt; 4 hrs</b></div>
              <div><small>Proposal</small><b>48 hrs</b></div>
            </div>
            <div className="hero-task">
              <span>01</span>
              <div><b>Discovery complete</b><small>Goals, budget and timeline aligned</small></div>
              <i>✓</i>
            </div>
            <div className="hero-task">
              <span>02</span>
              <div><b>Proposal prepared</b><small>Scope, timeline and investment</small></div>
              <i>✓</i>
            </div>
            <div className="hero-task current">
              <span>03</span>
              <div><b>Build begins</b><small>Your dedicated team gets to work</small></div>
              <i>→</i>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
