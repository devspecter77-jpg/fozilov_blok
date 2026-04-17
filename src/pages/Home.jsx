import React from 'react'
import Hero from '../components/Hero'
import HowItWorks from '../components/HowItWorks'
import About from '../components/About'
import Testimonials from '../components/Testimonials'
import Pricing from '../components/Pricing'
import FAQ from '../components/FAQ'
import Contact from '../components/Contact'

function Home() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <About />
      <Testimonials />
      <Pricing />
      <FAQ />
      <Contact />
    </>
  )
}

export default Home
