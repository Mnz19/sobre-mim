import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Card 1 — Diagnostic Shuffler
function ShufflerCard() {
  const [items, setItems] = useState([
    { label: 'Microsserviços Escaláveis', icon: '⬡' },
    { label: 'APIs de Alta Performance', icon: '◈' },
    { label: 'Infraestrutura Cloud-Native', icon: '◎' },
  ])

  useEffect(() => {
    const interval = setInterval(() => {
      setItems(prev => {
        const next = [...prev]
        next.unshift(next.pop())
        return next
      })
    }, 2800)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="grad-border rounded-2rem p-6 h-full flex flex-col gap-4 min-h-[280px]">
      <div className="flex items-center gap-2 mb-2">
        <span className="font-mono text-accent text-xs tracking-widest uppercase">Arquitetura</span>
        <span className="w-2 h-2 rounded-full bg-accent/50 block" />
      </div>
      <h3 className="font-sans font-bold text-ghost text-lg">Soluções Inovadoras</h3>
      <p className="font-mono text-ghost/40 text-xs">Componentes fundamentais da arquitetura</p>

      <div className="relative flex-1 overflow-hidden mt-2">
        {items.map((item, i) => (
          <div
            key={item.label}
            className="absolute w-full transition-all"
            style={{
              top: `${i * 56}px`,
              opacity: 1 - i * 0.28,
              transform: `scale(${1 - i * 0.04})`,
              transition: 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
              transformOrigin: 'top center',
              zIndex: 3 - i,
            }}
          >
            <div className="flex items-center gap-3 p-3 rounded-xl bg-graphite/50 border border-accent/10">
              <span className="text-accent text-lg font-mono">{item.icon}</span>
              <span className="text-sm font-sans text-ghost/80">{item.label}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// Card 2 — Telemetry Typewriter
function TypewriterCard() {
  const [text, setText] = useState('')
  const [lineIdx, setLineIdx] = useState(0)

  const lines = [
    '> Colaborando com equipes ágeis...',
    '> Pull request aprovado ✓',
    '> Code review concluído — 3 insights',
    '> Daily sync com stakeholders...',
    '> Sprint velocity: 94 story points',
    '> Team happiness: ████████ 98%',
    '> Deploy realizado em produção ✓',
  ]

  useEffect(() => {
    let charIdx = 0
    const line = lines[lineIdx % lines.length]
    const interval = setInterval(() => {
      charIdx++
      setText(line.slice(0, charIdx))
      if (charIdx >= line.length) {
        clearInterval(interval)
        setTimeout(() => {
          setText('')
          setLineIdx(i => i + 1)
        }, 1200)
      }
    }, 40)
    return () => clearInterval(interval)
  }, [lineIdx])

  return (
    <div className="grad-border rounded-2rem p-6 h-full flex flex-col gap-4 min-h-[280px]">
      <div className="flex items-center justify-between mb-2">
        <span className="font-mono text-accent text-xs tracking-widest uppercase">Trabalho em Equipe</span>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse block" />
          <span className="font-mono text-xs text-ghost/40">Live Feed</span>
        </div>
      </div>
      <h3 className="font-sans font-bold text-ghost text-lg">Colaboração & Sinergia</h3>
      <p className="font-mono text-ghost/40 text-xs">Comunicação e entrega em equipe</p>

      <div className="flex-1 mt-2 bg-graphite/60 rounded-xl p-4 font-mono text-xs border border-accent/10 overflow-hidden">
        <div className="text-accent/70 mb-2 text-[10px] tracking-widest">TEAM_CHANNEL://thiago_menezes</div>
        <div className="text-green-400/90">
          {text}
          <span className="cursor-blink text-accent ml-0.5">█</span>
        </div>
      </div>
    </div>
  )
}

// Card 3 — Protocol Scheduler
function SchedulerCard() {
  const days = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S']
  const [activeDay, setActiveDay] = useState(null)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const cursorRef = useRef(null)

  useEffect(() => {
    let timeout
    const cycle = () => {
      const day = Math.floor(Math.random() * 5) + 1
      setActiveDay(null)
      setSaving(false)
      setSaved(false)

      timeout = setTimeout(() => {
        setActiveDay(day)
        timeout = setTimeout(() => {
          setSaving(true)
          timeout = setTimeout(() => {
            setSaved(true)
            timeout = setTimeout(() => {
              setSaved(false)
              setSaving(false)
              setActiveDay(null)
              timeout = setTimeout(cycle, 800)
            }, 1000)
          }, 800)
        }, 1000)
      }, 600)
    }
    cycle()
    return () => clearTimeout(timeout)
  }, [])

  return (
    <div className="grad-border rounded-2rem p-6 h-full flex flex-col gap-4 min-h-[280px]">
      <div className="flex items-center gap-2 mb-2">
        <span className="font-mono text-accent text-xs tracking-widest uppercase">Liderança</span>
        <span className="w-2 h-2 rounded-full bg-accent/50 block" />
      </div>
      <h3 className="font-sans font-bold text-ghost text-lg">Gestão & Execução</h3>
      <p className="font-mono text-ghost/40 text-xs">Planejamento semanal de sprint</p>

      <div className="flex-1 flex flex-col gap-3 mt-2">
        <div className="grid grid-cols-7 gap-1">
          {days.map((d, i) => (
            <div
              key={i}
              className={`aspect-square flex items-center justify-center rounded-lg text-xs font-mono transition-all duration-300
                ${activeDay === i
                  ? 'bg-accent text-white scale-110 shadow-lg shadow-accent/40'
                  : 'bg-graphite/40 text-ghost/30 border border-ghost/5'
                }`}
            >
              {d}
            </div>
          ))}
        </div>

        <button
          className={`w-full py-2.5 rounded-xl font-mono text-xs transition-all duration-300 border
            ${saving
              ? saved
                ? 'bg-green-400/20 border-green-400/40 text-green-400'
                : 'bg-accent/20 border-accent/40 text-accent scale-95'
              : 'bg-graphite/40 border-ghost/10 text-ghost/30'
            }`}
        >
          {saved ? '✓ Sprint salvo' : saving ? 'Salvando...' : 'Salvar Sprint'}
        </button>

        <div className="flex items-center justify-between">
          <span className="font-mono text-ghost/30 text-xs">Velocity</span>
          <div className="flex gap-1">
            {[...Array(8)].map((_, i) => (
              <div key={i} className={`w-2 h-${2 + (i % 3)} rounded-sm ${i < 6 ? 'bg-accent' : 'bg-graphite/40'}`} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Features() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const cards = sectionRef.current?.querySelectorAll('.feature-card')
    if (!cards?.length) return
    gsap.set(cards, { opacity: 0, y: 60 })
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 80%',
        once: true,
        onEnter: () => gsap.to(cards, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.15 }),
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="features" className="section-pad bg-primary">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <p className="font-mono text-accent text-xs tracking-widest uppercase mb-3">// Diferenciais</p>
          <h2 className="font-sans font-bold text-ghost text-3xl md:text-5xl tracking-tight">
            O que me define
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          <div className="feature-card"><ShufflerCard /></div>
          <div className="feature-card"><TypewriterCard /></div>
          <div className="feature-card"><SchedulerCard /></div>
        </div>
      </div>
    </section>
  )
}
