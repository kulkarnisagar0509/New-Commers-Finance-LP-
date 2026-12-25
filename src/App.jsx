import { useEffect } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import TrustSection from './components/TrustSection.jsx'
import About from './components/About.jsx'
import PlatformEcosystem from './components/PlatformEcosystem.jsx'
import HowItWorks from './components/HowItWorks.jsx'
import Features from './components/Features.jsx'
import Security from './components/Security.jsx'
import DashboardShowcase from './components/DashboardShowcase.jsx'
import WhyNewcomer from './components/WhyNewcomer.jsx'
import Testimonials from './components/Testimonials.jsx'
import FinalCTA from './components/FinalCTA.jsx'
import Footer from './components/Footer.jsx'
import { initRevealAnimations, refreshScroll } from './lib/motion.js'

export default function App() {
  useEffect(() => {
    const cleanup = initRevealAnimations()
    // refresh after fonts / 3D / layout settle
    const t1 = setTimeout(refreshScroll, 400)
    const t2 = setTimeout(refreshScroll, 1400)
    if (document.fonts) document.fonts.ready.then(refreshScroll)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      cleanup()
    }
  }, [])

  return (
    <div className="relative min-h-screen bg-mist">
      <Navbar />
      <main>
        <Hero />
        <TrustSection />
        <About />
        <PlatformEcosystem />
        <HowItWorks />
        <Features />
        <Security />
        <DashboardShowcase />
        <WhyNewcomer />
        <Testimonials />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}