import { services } from '../data/siteData'
import { SectionHeader } from '../components/ui/SectionHeader'

export function ServicesSection() {
  return (
    <section id="services" className="bg-mist py-20" data-reveal>
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeader
          eyebrow="Our services"
          title="Six specialisations. One partner."
          text="From technology to creative media, everything your brand needs to grow under one process."
        />
        <div className="service-grid mt-12 overflow-hidden rounded-[1.75rem] border border-line/80 bg-white md:grid md:grid-cols-3" data-reveal-stagger>
          {services.map(({ title, text, tags }) => (
            <article key={title} className="service-card border-b border-line p-7 md:min-h-56 md:border-b md:border-r md:p-8 [&:nth-child(3n)]:border-r-0 [&:nth-last-child(-n+3)]:md:border-b-0">
              <h3 className="text-lg font-extrabold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-copy">{text}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-[#dff1e7] px-3 py-1 text-[11px] font-semibold text-[#00735d]">{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
