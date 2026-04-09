import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Hero from '@/components/sections/Hero'
import CitizenCounter from '@/components/sections/CitizenCounter'
import Pillars from '@/components/sections/Pillars'
import Testimonials from '@/components/sections/Testimonials'
import InfoSection from '@/components/sections/InfoSection'
import Thermometer from '@/components/sections/Thermometer'
import Roadmap from '@/components/sections/Roadmap'
import Allies from '@/components/sections/Allies'
import Support from '@/components/sections/Support'

export default function HomePage() {
  return (
    <main>
      <Header />
      <Hero />
      <CitizenCounter />
      <Pillars />
      <Testimonials />
      <InfoSection />
      <Thermometer />
      <Roadmap />
      <Allies />
      <Support />
      <Footer />
    </main>
  )
}
