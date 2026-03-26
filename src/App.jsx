import React from 'react'
import { ThemeProvider } from './ThemeProvider'
import Navbar from './components/Navbar'
import AnnouncementBar from './components/AnnouncementBar'
import Hero from './components/Hero'
import Courses from './components/Courses'
import Values from './components/Values'
import Hackathons from './components/Hackathons'
import Workshops from './components/Workshops'
import About from './components/About'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import Footer from './components/Footer'

export default function App() {
  return (
    <ThemeProvider>
      <div style={{ width: '100%', overflowX: 'hidden' }}>
        <Navbar />
        <Hero />
        <AnnouncementBar />
        <Courses />
        <Workshops />
        <Values />
        <Hackathons />
        <About />
        <Testimonials />
        <FAQ />
        <Footer />
      </div>
    </ThemeProvider>
  )
}
