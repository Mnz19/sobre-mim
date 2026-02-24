import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import About from './components/About'
import Experiences from './components/Experiences'
import Projects from './components/Projects'
import Feedbacks from './components/Feedbacks'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Admin from './components/Admin'
import CursorGlow from './components/CursorGlow'

gsap.registerPlugin(ScrollTrigger)

function Home() {
  return (
    <main className="bg-primary text-ghost min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Features />
      <Experiences />
      <Projects />
      <Feedbacks />
      <Contact />
      <Footer />
    </main>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <CursorGlow />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin/*" element={<Admin />} />
      </Routes>
    </BrowserRouter>
  )
}
