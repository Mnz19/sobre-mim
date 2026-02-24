import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ExternalLink, Github } from 'lucide-react'
import { store } from '../store'

export default function Projects() {
  const sectionRef = useRef(null)
  const [projects, setProjects] = useState([])

  useEffect(() => {
    setProjects(store.getProjects())
  }, [])

  useEffect(() => {
    if (!projects.length) return
    const cards = sectionRef.current?.querySelectorAll('.project-card')
    if (!cards?.length) return

    gsap.set(cards, { opacity: 0, y: 50 })

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 80%',
        once: true,
        onEnter: () => {
          gsap.to(cards, {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            stagger: 0.12,
          })
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [projects])

  return (
    <section ref={sectionRef} id="projects" className="section-pad bg-graphite/20">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-accent text-xs tracking-widest uppercase mb-3">// Portfólio</p>
        <h2 className="font-sans font-bold text-ghost text-3xl md:text-5xl tracking-tight mb-14">
          Projetos
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map(proj => (
            <div key={proj.id} className="project-card group relative overflow-hidden rounded-2rem grad-border hover:border-accent/30 transition-all duration-300 flex flex-col">
              {/* Image */}
              <div className="relative h-44 overflow-hidden">
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={e => { e.target.src = 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&q=80' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/30 to-transparent" />
                {proj.featured && (
                  <span className="absolute top-3 right-3 font-mono text-[10px] px-2 py-1 rounded-full bg-accent text-white">
                    Destaque
                  </span>
                )}
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col flex-1">
                <h3 className="font-sans font-bold text-ghost text-base mb-2">{proj.title}</h3>
                <p className="font-sans text-ghost/50 text-xs leading-relaxed mb-4 flex-1">
                  {proj.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {proj.tech.map(t => (
                    <span key={t} className="font-mono text-[9px] px-2 py-0.5 rounded-full bg-accent/10 text-accent/70 border border-accent/15">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <a
                    href={proj.link}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 font-mono text-xs text-ghost/40 hover:text-accent transition-colors"
                  >
                    <Github size={13} /> GitHub
                  </a>
                  <a
                    href={proj.link}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 font-mono text-xs text-ghost/40 hover:text-accent transition-colors"
                  >
                    <ExternalLink size={13} /> Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
