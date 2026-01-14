import Navbar from '../components/Navbar'
import SectionNav from '../components/layout/SectionNav'
import FAQ from '../components/FAQ'
import Footer from '../components/sections/Footer'

export default function FAQPage() {
  return (
    <>
      <Navbar />
      <SectionNav />

      <main>
        <FAQ />
      </main>

      <Footer />
    </>
  )
}
