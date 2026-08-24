import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../sections/Hero'
import DevConsoleSection from '../sections/DevConsoleSection'
import About from '../sections/About'
import Skills from '../sections/Skills'
import Projects from '../sections/Projects'
import ClientWork from '../sections/ClientWork'
import Testimonials from '../sections/Testimonials'
import Contact from '../sections/Contact'
import Footer from '../sections/Footer'

const HomePage = () => {
  return (
    <div className="text-white">
      <Navbar />
      <Hero />
      <DevConsoleSection />
      <About />
      <Skills />
      <Projects />
      <ClientWork />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  )
}

export default HomePage
