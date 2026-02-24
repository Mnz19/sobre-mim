import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const TECH_STACK = [
  { name: 'Node.js', level: 95 },
  { name: 'React', level: 90 },
  { name: 'Python', level: 85 },
  { name: 'Go', level: 75 },
  { name: 'PostgreSQL', level: 88 },
  { name: 'Docker/K8s', level: 82 },
  { name: 'AWS', level: 80 },
  { name: 'TypeScript', level: 90 },
]

export default function About() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const left = sectionRef.current?.querySelector('.about-left')
    const right = sectionRef.current?.querySelector('.about-right')
    const bars = sectionRef.current?.querySelectorAll('.skill-bar-fill')
    if (left) gsap.set(left, { opacity: 0, x: -50 })
    if (right) gsap.set(right, { opacity: 0, x: 50 })
    if (bars?.length) gsap.set(bars, { scaleX: 0, transformOrigin: 'left' })

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 80%',
        once: true,
        onEnter: () => {
          if (left) gsap.to(left, { opacity: 1, x: 0, duration: 1, ease: 'power3.out' })
          if (right) gsap.to(right, { opacity: 1, x: 0, duration: 1, ease: 'power3.out', delay: 0.15 })
          if (bars?.length) gsap.to(bars, { scaleX: 1, duration: 1, ease: 'power3.out', stagger: 0.07, delay: 0.4 })
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="about" className="section-pad bg-graphite/30">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-accent text-xs tracking-widest uppercase mb-3">// Sobre mim</p>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left — bio */}
          <div className="about-left space-y-6">
            <h2 className="font-sans font-bold text-ghost text-3xl md:text-4xl tracking-tight leading-tight">
              Construindo o futuro
              <span className="font-drama italic text-accent block">digital.</span>
            </h2>

            <div className="space-y-4">
              <p className="font-sans text-ghost/60 text-sm leading-relaxed">
                Sou engenheiro de software apaixonado por resolver problemas complexos com
                soluções elegantes. Com anos de experiência em arquitetura de sistemas
                distribuídos, acredito que um bom código é aquele que qualquer engenheiro
                consegue entender — não apenas o autor.
              </p>
              <p className="font-sans text-ghost/60 text-sm leading-relaxed">
                Trabalho com times ágeis de alta performance, equilibrando velocidade de
                entrega com qualidade técnica. Liderança, para mim, é sobre amplificar as
                capacidades do time — não apenas entregar features.
              </p>
            </div>

            <div className="flex gap-4 pt-2">
              <div className="grad-border rounded-2xl p-4 flex-1 text-center">
                <div className="font-sans font-bold text-accent text-2xl">5+</div>
                <div className="font-mono text-ghost/40 text-xs mt-1">Anos de XP</div>
              </div>
              <div className="grad-border rounded-2xl p-4 flex-1 text-center">
                <div className="font-sans font-bold text-accent text-2xl">20+</div>
                <div className="font-mono text-ghost/40 text-xs mt-1">Projetos</div>
              </div>
              <div className="grad-border rounded-2xl p-4 flex-1 text-center">
                <div className="font-sans font-bold text-accent text-2xl">∞</div>
                <div className="font-mono text-ghost/40 text-xs mt-1">Commits</div>
              </div>
            </div>
          </div>

          {/* Right — skills */}
          <div className="about-right">
            <p className="font-mono text-ghost/40 text-xs tracking-widest uppercase mb-6">Tech Stack</p>
            <div className="skills-grid space-y-4">
              {TECH_STACK.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-1.5">
                    <span className="font-mono text-ghost/70 text-xs">{skill.name}</span>
                    <span className="font-mono text-accent text-xs">{skill.level}%</span>
                  </div>
                  <div className="h-px bg-ghost/10 rounded-full overflow-hidden">
                    <div
                      className="skill-bar-fill h-full bg-gradient-to-r from-accent to-accent/50 rounded-full"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Philosophy manifesto */}
        <div
          className="mt-20 relative rounded-3rem overflow-hidden p-10 md:p-16"
          style={{
            background: 'linear-gradient(135deg, #0A0A14, #18181B)',
            border: '1px solid rgba(123,97,255,0.15)',
          }}
        >
          <div
            className="absolute inset-0 opacity-10 bg-cover bg-center"
            style={{ backgroundImage: `url('https://images.unsplash.com/photo-1477346611705-65d1883cee1e?w=1200&q=80')` }}
          />
          <div className="relative z-10 max-w-3xl">
            <p className="font-sans text-ghost/50 text-sm mb-6 tracking-wide">
              A maioria da engenharia foca em: entregar rápido, cortar corners, pagar débito técnico depois.
            </p>
            <p className="font-drama italic text-3xl md:text-5xl text-ghost leading-tight">
              Eu foco em construir sistemas que
              <span className="text-accent"> sobrevivem ao crescimento</span>
              {' '}da empresa.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
