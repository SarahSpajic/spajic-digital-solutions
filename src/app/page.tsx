'use client'

import { motion } from 'framer-motion'
import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import Services from '@/components/Services'
import About from '@/components/About'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      {/* Background layers */}
      <div className="fixed inset-0 bg-hero-pattern" />
      <div className="fixed inset-0 bg-geometric" />
      <div className="fixed inset-0 grain" />
      
      {/* Content */}
      <div className="relative z-10">
        <Navigation />
        <Hero />
        <Services />
        <About />
        <Contact />
        <Footer />
      </div>
    </main>
  )
}

