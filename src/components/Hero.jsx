import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ArrowDown } from 'lucide-react'

const CODE_SNIPPETS = [
  'const solution = await architect(problem)',
  'git commit -m "feat: scale to 1M users"',
  'docker compose up --scale api=10',
  'SELECT * FROM innovations WHERE impact > 9',
  'kubectl rollout status deployment/prod',
  'async function lead(team) { return await success }',
  'npm run build -- --optimization=max',
  'git push origin main # shipping again',
]

export default function Hero() {
  const heroRef = useRef(null)
  const taglineRef = useRef(null)
  const nameRef = useRef(null)
  const surname1Ref = useRef(null)
  const descRef = useRef(null)
  const ctasRef = useRef(null)
  const particlesRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hide all target elements first
      gsap.set([taglineRef.current, nameRef.current, surname1Ref.current, descRef.current, ctasRef.current], {
        opacity: 0,
        y: 50,
      })

      // Animate them in with stagger
      gsap.to([taglineRef.current, nameRef.current, surname1Ref.current, descRef.current, ctasRef.current], {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: 'power3.out',
        stagger: 0.15,
        delay: 0.3,
      })

      // Float code particles
      const particles = particlesRef.current?.querySelectorAll('.code-particle')
      if (particles) {
        particles.forEach((p, i) => {
          gsap.to(p, {
            y: `${-15 - i * 5}px`,
            x: `${Math.sin(i) * 10}px`,
            duration: 3 + i * 0.4,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
            delay: i * 0.3,
          })
        })
      }
    }, heroRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative h-[100dvh] flex items-end overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1518770660439-4636190af475?w=1600&q=80')`,
        }}
      />
      {/* Heavy gradient — more opaque */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A14] via-[#0A0A14]/85 to-[#0A0A14]/60" />
      {/* Purple glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/8 via-transparent to-transparent" />

      {/* Floating code particles */}
      <div ref={particlesRef} className="absolute inset-0 overflow-hidden pointer-events-none">
        {CODE_SNIPPETS.map((snippet, i) => (
          <div
            key={i}
            className="code-particle absolute font-mono whitespace-nowrap select-none"
            style={{
              top: `${8 + (i * 11) % 80}%`,
              left: `${3 + (i * 17) % 72}%`,
              transform: `rotate(${-6 + i * 3}deg)`,
              fontSize: `${0.5 + (i % 3) * 0.08}rem`,
              color: `rgba(123,97,255,${0.12 + (i % 4) * 0.05})`,
            }}
          >
            {snippet}
          </div>
        ))}
      </div>

      {/* Hero content */}
      <div className="relative z-10 px-8 pb-24 md:px-16 lg:px-24 max-w-5xl">
        {/* Tag */}
        <p
          ref={taglineRef}
          className="font-mono text-accent text-sm tracking-widest uppercase mb-4"
        >
          {'<'} Engenheiro de Software {'>'}
        </p>

        {/* Name */}
        <h1 className="mb-0 leading-none">
          <span
            ref={nameRef}
            className="font-sans font-bold text-5xl md:text-7xl lg:text-8xl text-ghost block tracking-tight"
          >
            Thiago
          </span>
          <span
            ref={surname1Ref}
            className="font-drama italic text-6xl md:text-8xl lg:text-[9rem] text-accent block -mt-2"
          >
            Menezes.
          </span>
        </h1>

        {/* Description */}
        <p
          ref={descRef}
          className="font-mono text-ghost/50 text-sm mt-8 mb-8 max-w-lg leading-relaxed"
        >
          $ Arquiteto de soluções digitais — transformando complexidade em elegância
          técnica, um commit de cada vez.
        </p>

        {/* CTAs */}
        <div ref={ctasRef} className="flex flex-wrap gap-4 items-center">
          <a
            href="#contact"
            className="btn-magnetic px-7 py-3.5 rounded-full bg-accent text-white font-sans font-semibold text-sm tracking-wider"
          >
            <span className="btn-bg" />
            <span className="relative z-10">Entrar em Contato</span>
          </a>
          <a
            href="https://linkedin.com/in/thiagomenezes"
            target="_blank"
            rel="noreferrer"
            className="btn-magnetic px-7 py-3.5 rounded-full border border-ghost/20 text-ghost/70 font-sans text-sm tracking-wider hover:border-accent/50"
          >
            <span className="btn-bg" />
            <span className="relative z-10">LinkedIn ↗</span>
          </a>
          <a
            href="#projects"
            className="font-mono text-xs text-ghost/40 hover:text-accent transition-colors tracking-widest uppercase flex items-center gap-2"
          >
            Ver projetos <ArrowDown size={14} />
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 right-8 flex flex-col items-center gap-2">
        <div className="w-px h-16 bg-gradient-to-b from-transparent to-accent/50" />
        <span className="font-mono text-[10px] text-ghost/30 tracking-widest">SCROLL</span>
      </div>
    </section>
  )
}
