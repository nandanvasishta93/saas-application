import Navbar from '../components/Navbar'
import SectionNav from '../components/layout/SectionNav'

import Hero from '../components/sections/Hero'
import FeatureBoxes from '../components/sections/FeatureBoxes'
import OrbitSection from '../components/sections/OrbitSection'
import CompaniesSection from '../components/sections/CompaniesSection'
import TrialCTA from '../components/sections/TrialCTA'
import ContactSection from '../components/sections/ContactSection'
import Footer from '../components/sections/Footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <SectionNav />

      <Hero />

      <FeatureBoxes />
      <OrbitSection />
      <CompaniesSection />
      <TrialCTA />
      <ContactSection />
      <Footer />
    </>
  )
}
