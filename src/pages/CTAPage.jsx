import Navbar from '../components/Navbar'
import SectionNav from '../components/layout/SectionNav'
import CTA from '../components/CTA'
import Footer from '../components/sections/Footer'

export default function CTAPage() {
  return (
    <>
      <Navbar />
      <SectionNav />

      <main>
        <CTA />
      </main>

      <Footer />
    </>
  )
}
