import { Check, Clock3, Mail, MapPin } from 'lucide-react'
import { contactHighlights } from '../data/siteData'
import { ContactForm } from '../components/forms/ContactForm'

export function ContactSection() {
  return (
    <section id="contact" className="contact-section relative overflow-hidden bg-evergreen py-20 text-white lg:py-24" data-reveal>
      <div className="contact-glow" />
      <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#19583e] bg-[#0d3b2a] px-3 py-2 text-xs font-bold text-[#63e0ba]">
            <b className="grid h-5 w-5 place-items-center rounded-full bg-mint text-white">1</b>
            Step 01 of Onboarding
          </span>
          <h2 className="mt-6 font-serif text-4xl font-bold md:text-5xl">Tell us about your project<span className="text-rust">.</span></h2>
          <p className="mt-4 max-w-lg leading-7 text-[#8cd2b7]">This starts the process. We&apos;ll reply within 4 business hours and book your free discovery call.</p>

          <div className="mt-8 space-y-4 text-sm text-[#67e1bc]">
            <p className="flex items-center gap-3"><span className="iconbox"><Mail size={17} /></span>info@fredminddigital.com</p>
            <p className="flex items-center gap-3"><span className="iconbox"><Clock3 size={17} /></span>www.fredminddigital.com</p>
            <p className="flex items-center gap-3"><span className="iconbox"><MapPin size={17} /></span>Abuja, Nigeria · RC 1973117</p>
          </div>

          <div className="mt-8 border-t border-[#2b4e3d] pt-6 text-sm text-[#83c9ae]">
            {contactHighlights.map((highlight) => (
              <p key={highlight} className="mt-2 flex gap-2"><Check size={17} className="text-mint" />{highlight}</p>
            ))}
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  )
}
