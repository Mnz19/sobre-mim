import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { store } from '../store'

export default function Experiences() {
  const sectionRef = useRef(null)
  const [experiences, setExperiences] = useState([])

  useEffect(() => {
    setExperiences(store.getExperiences())
  }, [])

  useEffect(() => {
    if (!experiences.length) return
    const items = sectionRef.current?.querySelectorAll('.exp-item')
    if (!items?.length) return
    gsap.set(items, { opacity: 0, x: -40 })
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 80%',
        once: true,
        onEnter: () => gsap.to(items, { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out', stagger: 0.15 }),
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [experiences])

  return (
    <section ref={sectionRef} id="experiences" className="section-pad bg-primary">
      <div className="max-w-4xl mx-auto">
        <p className="font-mono text-accent text-xs tracking-widest uppercase mb-3">// Trajetória</p>
        <h2 className="font-sans font-bold text-ghost text-3xl md:text-5xl tracking-tight mb-14">
          Experiências
        </h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-accent via-accent/30 to-transparent ml-[6px]" />

          <div className="space-y-10 pl-10">
            {experiences.map((exp, i) => (
              <div key={exp.id} className="exp-item relative">
                {/* Timeline dot */}
                <div className={`absolute -left-10 top-1.5 w-3.5 h-3.5 rounded-full border-2 transition-all
                  ${exp.current
                    ? 'bg-accent border-accent shadow-lg shadow-accent/50 animate-pulse'
                    : 'bg-primary border-accent/40'
                  }`}
                />

                <div className="grad-border rounded-2rem p-6 hover:border-accent/30 transition-colors duration-300">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                    <div>
                      <h3 className="font-sans font-bold text-ghost text-lg">{exp.role}</h3>
                      <p className="font-mono text-accent text-sm mt-0.5">{exp.company}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1.5">
                      <span className="font-mono text-ghost/40 text-xs">{exp.period}</span>
                      {exp.current && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-accent/10 border border-accent/20">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse block" />
                          <span className="font-mono text-accent text-[10px]">Atual</span>
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="font-sans text-ghost/50 text-sm leading-relaxed mb-4">
                    {exp.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map(t => (
                      <span
                        key={t}
                        className="font-mono text-[10px] px-2.5 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent/70"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
