import { clients, stats } from '../data/siteData'

export function StatsSection() {
  return (
    <section className="border-y border-line bg-white" data-reveal>
      <div className="mx-auto grid max-w-7xl grid-cols-2 md:grid-cols-4" data-reveal-stagger>
        {stats.map(({ value, label, accent }) => (
          <div key={label} className="border-line p-6 md:border-r md:p-8 last:border-r-0">
            <strong className={`font-serif text-4xl ${accent ? 'text-rust' : 'text-ink'}`}>{value}</strong>
            <p className="mt-1 text-sm text-copy">{label}</p>
          </div>
        ))}
      </div>
      <div className="border-t border-line bg-mist py-8 text-center">
        <p className="eyebrow">Brands & organisations we have served</p>
        <div className="mx-auto mt-6 flex max-w-6xl flex-wrap justify-center gap-x-10 gap-y-4 px-5 text-sm font-bold text-[#7b8a7e]">
          {clients.map((client) => <span key={client}>{client}</span>)}
        </div>
      </div>
    </section>
  )
}
