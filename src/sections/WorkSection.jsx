import { ArrowRight } from 'lucide-react'
import { projects } from '../data/siteData'
import { SectionHeader } from '../components/ui/SectionHeader'

function ProjectMockup() {
  return (
    <div className="project-mockup" aria-hidden="true">
      <div className="mockup-top"><i /><i /><i /></div>
      <div className="mockup-hero" />
      <div className="mockup-grid"><i /><i /><i /></div>
    </div>
  )
}

export function WorkSection() {
  return (
    <section id="work" className="portfolio-section relative overflow-hidden py-20 lg:py-24" data-reveal>
      <div className="brand-rings" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Selected work"
            title="Proof, not promises."
            text="A few examples of how strategy, design, technology, and growth work together in one focused engagement."
          />
          <a href="#contact" className="text-link inline-flex items-center gap-2 font-bold text-[#65e0b8]">
            Discuss a similar project <ArrowRight size={16} />
          </a>
        </div>
        <div className="mt-12 grid gap-5 lg:grid-cols-12" data-reveal-stagger>
          {projects.map((project, index) => (
            <article
              key={project.title}
              className={`project-card ${project.className} ${index === 0 ? 'lg:col-span-7' : 'lg:col-span-5'} ${index === 2 ? 'lg:col-span-12' : ''}`}
            >
              <div className="project-content">
                <span className="eyebrow">{project.sector}</span>
                <h3>{project.title}</h3>
                <p>{project.text}</p>
                <div className="project-result">
                  <strong>{project.stat}<small>{project.unit}</small></strong>
                  <span>{project.result}</span>
                </div>
              </div>
              <ProjectMockup />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
