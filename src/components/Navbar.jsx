import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { Terminal } from 'lucide-react'

export default function Navbar() {
  const navRef = useRef(null)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    gsap.from(navRef.current, {
      y: -60, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.5
    })
  }, [])

  const links = [
    { label: 'Sobre', href: '#about' },
    { label: 'Experiência', href: '#experiences' },
    { label: 'Projetos', href: '#projects' },
    { label: 'Feedbacks', href: '#feedbacks' },
    { label: 'Contato', href: '#contact' },
  ]

  return (
    <nav
      ref={navRef}
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 flex items-center gap-6 px-6 py-3 rounded-full transition-all duration-500
        ${scrolled
          ? 'bg-primary/70 backdrop-blur-xl border border-accent/20 shadow-lg shadow-accent/10'
          : 'bg-transparent'
        }`}
    >
      <a href="#" className="flex items-center gap-2 font-mono text-sm text-accent font-medium tracking-wider">
        <Terminal size={16} />
        <span>TM</span>
      </a>

      <div className="hidden md:flex items-center gap-5">
        {links.map(l => (
          <a
            key={l.label}
            href={l.href}
            className="text-xs font-sans font-medium tracking-widest uppercase text-ghost/60 hover:text-ghost transition-all duration-200 hover:-translate-y-px"
          >
            {l.label}
          </a>
        ))}
      </div>

      <a
        href="#contact"
        className="btn-magnetic ml-2 px-4 py-2 rounded-full bg-accent text-white text-xs font-sans font-semibold tracking-wider uppercase"
      >
        <span className="btn-bg" />
        <span className="relative z-10">Contato</span>
      </a>
    </nav>
  )
}
