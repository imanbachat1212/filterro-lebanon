import { LanguageProvider } from './contexts/LanguageContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ProblemStatement from './components/ProblemStatement'
import Solution from './components/Solution'
import Services from './components/Services'
import WhyUs from './components/WhyUs'
import Pricing from './components/Pricing'
import FAQ from './components/FAQ'
import Testimonials from './components/Testimonials'
import ServiceAreas from './components/ServiceAreas'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

export default function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen">
        <Navbar />
        <main>
          <Hero />
          <ProblemStatement />
          <Solution />
          <Services />
          <WhyUs />
          <Pricing />
          <FAQ />
          <Testimonials />
          <ServiceAreas />
          <ContactForm />
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </LanguageProvider>
  )
}
