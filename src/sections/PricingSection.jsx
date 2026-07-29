import { useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { pricingPackages } from '../data/siteData'
import { SectionHeader } from '../components/ui/SectionHeader'

export function PricingSection() {
  const [billing, setBilling] = useState('project')

  return (
    <section id="pricing" className="section-gradient py-20 lg:py-24" data-reveal>
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Pricing"
            title="Clear packages. No hidden fees."
            text="Every engagement is scoped to your goal, so treat these as starting points. Your exact price arrives in a custom proposal within 48 hours, always in writing before you commit."
          />
          <div className="billing-toggle" role="group" aria-label="Pricing view">
            <button type="button" onClick={() => setBilling('project')} className={billing === 'project' ? 'active' : ''}>Project</button>
            <button type="button" onClick={() => setBilling('monthly')} className={billing === 'monthly' ? 'active' : ''}>Monthly</button>
          </div>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3" data-reveal-stagger>
          {pricingPackages.map((pricingPackage) => {
            const price = billing === 'monthly' ? pricingPackage.monthlyPrice : pricingPackage.projectPrice
            return (
              <article
                key={pricingPackage.name}
                className={`pricing-card relative rounded-[1.75rem] border p-8 ${pricingPackage.featured ? 'border-evergreen bg-evergreen text-white' : 'border-line bg-white'}`}
              >
                {pricingPackage.featured ? (
                  <span className="pricing-popular absolute -top-3 right-6 rounded-full bg-rust px-4 py-1 text-[11px] font-bold text-white">MOST POPULAR</span>
                ) : null}
                <p className={`eyebrow ${pricingPackage.featured ? 'text-mint' : ''}`}>{pricingPackage.name}</p>
                <h3 className="mt-4 font-serif text-4xl font-bold">{price}<sup className="text-base">+</sup></h3>
                <p className={`mt-1 text-xs ${pricingPackage.featured ? 'text-[#7dd5b8]' : 'text-copy'}`}>{pricingPackage.note}</p>
                <p className={`mt-5 min-h-14 text-sm leading-6 ${pricingPackage.featured ? 'text-[#d9efe6]' : 'text-copy'}`}>{pricingPackage.description}</p>
                <hr className={`my-6 ${pricingPackage.featured ? 'border-[#2a4c3b]' : 'border-line'}`} />
                <ul className="space-y-3 text-sm">
                  {pricingPackage.items.map((item) => (
                    <li key={item} className="flex gap-3"><Check size={17} className="mt-0.5 shrink-0 text-mint" /><span>{item}</span></li>
                  ))}
                </ul>
                <a href="#contact" className={`mt-8 flex w-full items-center justify-center rounded-xl px-5 py-3 text-sm font-bold ${pricingPackage.featured ? 'bg-mint text-white' : 'bg-mist text-ink'}`}>
                  {pricingPackage.cta} <ArrowRight size={16} />
                </a>
              </article>
            )
          })}
        </div>

        <div className="mt-9 flex flex-col gap-4 rounded-2xl border border-[#d3e8df] bg-[#f0f8f4] p-6 text-sm md:flex-row md:items-center md:justify-between">
          <p><b>10% discount</b> for verified startups and nonprofits. All packages include a free 20 minute discovery call before anything is signed. No card required.</p>
          <a className="font-bold text-[#006d57]" href="#contact">Get my custom quote →</a>
        </div>
      </div>
    </section>
  )
}
