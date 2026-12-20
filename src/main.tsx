import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Header from './sections/Header'
import Hero from './sections/Hero'
import Gallery from './sections/Gallery'
import About from './sections/About'
import Process from './sections/Process'
import Services from './sections/Services'
import Testimonials from './sections/Testimonials'
import Faq from './sections/Faq'
import Footer from './sections/Footer'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Header />
    <main>
      <Hero />
      <Gallery />
      <About />
      <Process />
      <Testimonials />
      <Services />
      <Faq />
    </main>
    <Footer />
  </StrictMode>,
)
