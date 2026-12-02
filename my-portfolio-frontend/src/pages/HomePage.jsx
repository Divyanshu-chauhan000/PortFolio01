import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../sections/Hero'
import About from '../sections/About'
import Experience from '../sections/Experience'
import Skills from '../sections/Skills'
import Projects from '../sections/Projects'
import ClientWork from '../sections/ClientWork'
import Contact from '../sections/Contact'
import Footer from '../sections/Footer'

const HomePage = () => {
  return (
    <div className="text-white">
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <ClientWork />
      <Skills />
      <Contact />
      <Footer />
    </div>
  )
}

export default HomePage
