import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { ContactSection } from './sections/ContactSection'
import { HeroSection } from './sections/HeroSection'
import { PreFooterSection } from './sections/PreFooterSection'
import { PricingSection } from './sections/PricingSection'
import { ProcessSection } from './sections/ProcessSection'
import { ServicesSection } from './sections/ServicesSection'
import { StatsSection } from './sections/StatsSection'
import { WhyUsSection } from './sections/WhyUsSection'
import { WorkSection } from './sections/WorkSection'
import { useRevealAnimations } from './hooks/useRevealAnimations'

export default function App() {
  useRevealAnimations()

  return (
    <div className="min-h-screen bg-paper text-ink">
      <Header />
      <main>
        <HeroSection />
        <StatsSection />
        <ProcessSection />
        <ServicesSection />
        <WorkSection />
        <WhyUsSection />
        <PricingSection />
        <ContactSection />
      </main>
      <PreFooterSection />
      <Footer />
    </div>
  )
}
