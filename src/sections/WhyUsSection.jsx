import { benefits } from '../data/siteData'
import { SectionHeader } from '../components/ui/SectionHeader'

export function WhyUsSection() {
  return (
    <section id="why-us" className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-24" data-reveal>
      <SectionHeader
        eyebrow="Why choose us"
        title="Built for a fast, clear start."
        text="Trusted across tech, education, finance, ecommerce, real estate, and government sectors."
      />
      <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4" data-reveal-stagger>
        {benefits.map(({ title, text }) => (
          <article key={title} className="why-card rounded-[1.5rem] border border-line/80 bg-white p-7">
            <h3 className="font-extrabold">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-copy">{text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
