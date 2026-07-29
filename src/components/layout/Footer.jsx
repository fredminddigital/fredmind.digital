import { ArrowRight } from 'lucide-react'

export function Footer() {
  const handleNewsletterSubmit = (event) => event.preventDefault()

  return (
    <footer className="footer-rich bg-[#071d14] text-white" data-reveal>
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-[1.3fr_.7fr_.7fr] lg:px-8">
        <div>
          <b className="text-xl text-white">
            FRED<span className="text-mint">MIND</span> Digital
          </b>
          <p className="mt-4 max-w-sm text-sm leading-6 text-[#82988a]">
            Technology, marketing, media, AI, training and consulting delivered through one clear process.
          </p>
          <form className="newsletter" onSubmit={handleNewsletterSubmit}>
            <input aria-label="Email for updates" type="email" placeholder="Email for useful updates" required />
            <button type="submit" aria-label="Subscribe">
              <ArrowRight size={17} />
            </button>
          </form>
        </div>

        <div>
          <p className="eyebrow !text-[#66cdb0]">Explore</p>
          <div className="mt-4 grid gap-3 text-sm text-[#a5b8ad]">
            <a href="#services">Services</a>
            <a href="#pricing">Pricing</a>
            <a href="#how-it-works">Process</a>
          </div>
        </div>

        <div>
          <p className="eyebrow !text-[#66cdb0]">Contact</p>
          <div className="mt-4 grid gap-3 text-sm text-[#a5b8ad]">
            <span>Abuja, Nigeria</span>
            <a href="mailto:info@fredminddigital.com">info@fredminddigital.com</a>
            <a href="#contact">Start a project</a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-7 text-sm text-[#82988a] md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <b className="text-white">
              FRED<span className="text-mint">MIND</span> Digital Ltd
            </b>
            <p className="mt-1 text-xs">RC 1973117 · Abuja, Nigeria · © 2026</p>
          </div>
          <div className="flex gap-6">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms</a>
            <a href="#home">www.fredminddigital.com</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
