import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Star } from 'lucide-react'
import { store } from '../store'

export default function Feedbacks() {
  const sectionRef = useRef(null)
  const [feedbacks, setFeedbacks] = useState([])
  const [active, setActive] = useState(0)

  useEffect(() => {
    setFeedbacks(store.getFeedbacks())
  }, [])

  useEffect(() => {
    if (!feedbacks.length) return
    const header = sectionRef.current?.querySelector('.feedback-header')
    const cards = sectionRef.current?.querySelectorAll('.feedback-card')
    if (header) gsap.set(header, { opacity: 0, y: 30 })
    if (cards?.length) gsap.set(cards, { opacity: 0, y: 50 })
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 80%',
        once: true,
        onEnter: () => {
          if (header) gsap.to(header, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' })
          if (cards?.length) gsap.to(cards, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.12, delay: 0.15 })
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [feedbacks])

  // Auto-rotate active
  useEffect(() => {
    if (!feedbacks.length) return
    const interval = setInterval(() => {
      setActive(a => (a + 1) % feedbacks.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [feedbacks])

  return (
    <section ref={sectionRef} id="feedbacks" className="section-pad bg-primary">
      <div className="max-w-5xl mx-auto">
        <div className="feedback-header mb-14">
          <p className="font-mono text-accent text-xs tracking-widest uppercase mb-3">// Recomendações</p>
          <h2 className="font-sans font-bold text-ghost text-3xl md:text-5xl tracking-tight">
            O que dizem sobre mim
          </h2>
        </div>

        {/* Active featured card */}
        {feedbacks.length > 0 && (
          <div className="mb-8 relative overflow-hidden rounded-3rem p-8 md:p-12"
            style={{
              background: 'linear-gradient(135deg, rgba(123,97,255,0.08), rgba(10,10,20,0.9))',
              border: '1px solid rgba(123,97,255,0.2)',
            }}
          >
            <div className="absolute top-6 right-8 flex gap-1">
              {[...Array(feedbacks[active]?.rating)].map((_, i) => (
                <Star key={i} size={14} className="text-accent fill-accent" />
              ))}
            </div>
            <div className="font-drama italic text-2xl md:text-3xl text-ghost/90 leading-relaxed mb-8 max-w-3xl">
              "{feedbacks[active]?.text}"
            </div>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center font-mono text-accent text-sm font-medium">
                {feedbacks[active]?.avatar}
              </div>
              <div>
                <p className="font-sans font-semibold text-ghost text-sm">{feedbacks[active]?.name}</p>
                <p className="font-mono text-ghost/40 text-xs">{feedbacks[active]?.role}</p>
              </div>
            </div>

            {/* Dot navigation */}
            <div className="flex gap-2 mt-6">
              {feedbacks.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`h-1 rounded-full transition-all duration-300 ${i === active ? 'w-8 bg-accent' : 'w-2 bg-ghost/20'}`}
                />
              ))}
            </div>
          </div>
        )}

        {/* All cards mini */}
        <div className="grid md:grid-cols-3 gap-4">
          {feedbacks.map((fb, i) => (
            <div
              key={fb.id}
              className={`feedback-card cursor-pointer grad-border rounded-2rem p-5 transition-all duration-300
                ${i === active ? 'border-accent/40' : 'hover:border-accent/20'}`}
              onClick={() => setActive(i)}
            >
              <div className="flex gap-1 mb-3">
                {[...Array(fb.rating)].map((_, j) => (
                  <Star key={j} size={10} className="text-accent fill-accent" />
                ))}
              </div>
              <p className="font-sans text-ghost/60 text-xs leading-relaxed mb-4 line-clamp-3">
                "{fb.text}"
              </p>
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center font-mono text-accent text-xs">
                  {fb.avatar}
                </div>
                <div>
                  <p className="font-sans font-medium text-ghost/70 text-xs">{fb.name}</p>
                  <p className="font-mono text-ghost/30 text-[10px]">{fb.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
