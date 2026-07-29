import { ArrowRight } from 'lucide-react'

export function PreFooterSection() {
  return (
    <section className="prefooter-cta" data-reveal>
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="prefooter-inner">
          <div>
            <span className="eyebrow text-mint">Ready when you are</span>
            <h2 className="font-serif">One team. One clear next step.</h2>
            <p>Tell us the outcome you want and we will map the fastest sensible path to it.</p>
          </div>
          <a href="#contact" className="btn-light">Start your project <ArrowRight size={18} /></a>
        </div>
      </div>
    </section>
  )
}
