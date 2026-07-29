import { ArrowRight } from 'lucide-react'
import { onboardingSteps } from '../data/siteData'
import { SectionHeader } from '../components/ui/SectionHeader'

export function ProcessSection() {
  return (
    <section id="how-it-works" className="section-soft" data-reveal>
      <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
        <SectionHeader
          eyebrow="How onboarding works"
          title="Four steps. No maze."
          text="This is the entire path from first message to your project being live. Nothing hidden, nothing skipped."
        />
        <div className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-7" data-reveal-stagger>
          <div className="absolute left-8 right-8 top-6 hidden border-t-2 border-dashed border-line md:block" />
          {onboardingSteps.map(({ number, label, title, text }, index) => (
            <article key={number} className="relative">
              <div className={`grid h-12 w-12 place-items-center rounded-full font-mono text-white ${index === 0 ? 'bg-rust' : index === 3 ? 'bg-[#087965]' : 'bg-ink'}`}>
                {number}
              </div>
              <span className="mt-6 inline-block rounded-full bg-[#ddf2e8] px-3 py-1 font-mono text-xs text-[#006d57]">{label}</span>
              <h3 className="mt-3 text-lg font-extrabold">{title}</h3>
              <p className="mt-2 leading-6 text-copy">{text}</p>
            </article>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <a className="btn-primary" href="#contact">Start Step 01 Book Your Call <ArrowRight size={17} /></a>
          <p className="text-sm text-copy">First consultation is <b className="text-ink">completely free.</b></p>
        </div>
      </div>
    </section>
  )
}
