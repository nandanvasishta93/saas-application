import Navbar from '../components/Navbar'
import SectionNav from '../components/layout/SectionNav'
import Pricing from '../components/Pricing'
import Footer from '../components/sections/Footer'

export default function PricingPage() {
  return (
    <>
      <Navbar />
      <SectionNav />

      <main>
        <Pricing />
      </main>

      <Footer />
    </>
  )
}
