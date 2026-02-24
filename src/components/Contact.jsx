import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Send, Linkedin, Mail, MapPin } from 'lucide-react'

export default function Contact() {
  const sectionRef = useRef(null)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState(null) // null | 'sending' | 'sent' | 'error'

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.contact-left', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
        x: -40, opacity: 0, duration: 0.9, ease: 'power3.out',
      })
      gsap.from('.contact-right', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
        x: 40, opacity: 0, duration: 0.9, ease: 'power3.out', delay: 0.15,
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus('sending')
    // Mocked send — replace with real API
    setTimeout(() => {
      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
      setTimeout(() => setStatus(null), 3000)
    }, 1500)
  }

  const inputClass = `w-full bg-graphite/40 border border-ghost/10 rounded-xl px-4 py-3 font-mono text-sm text-ghost
    placeholder:text-ghost/20 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/20
    transition-all duration-200`

  return (
    <section ref={sectionRef} id="contact" className="section-pad bg-graphite/20">
      <div className="max-w-5xl mx-auto">
        <p className="font-mono text-accent text-xs tracking-widest uppercase mb-3">// Vamos conversar</p>
        <h2 className="font-sans font-bold text-ghost text-3xl md:text-5xl tracking-tight mb-14">
          Entrar em Contato
        </h2>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left — links */}
          <div className="contact-left space-y-8">
            <p className="font-sans text-ghost/50 text-sm leading-relaxed">
              Seja para discutir um projeto, uma oportunidade de colaboração ou apenas para
              trocar uma ideia sobre tecnologia — estou sempre aberto a boas conversas.
            </p>

            <div className="space-y-4">
              <a
                href="mailto:thiago@example.com"
                className="flex items-center gap-4 p-4 grad-border rounded-2xl hover:border-accent/30 transition-all duration-200 group"
              >
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                  <Mail size={18} className="text-accent" />
                </div>
                <div>
                  <p className="font-sans font-medium text-ghost text-sm group-hover:text-accent transition-colors">Email</p>
                  <p className="font-mono text-ghost/40 text-xs">thiago@example.com</p>
                </div>
              </a>

              <a
                href="https://linkedin.com/in/thiagomenezes"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 p-4 grad-border rounded-2xl hover:border-accent/30 transition-all duration-200 group"
              >
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                  <Linkedin size={18} className="text-accent" />
                </div>
                <div>
                  <p className="font-sans font-medium text-ghost text-sm group-hover:text-accent transition-colors">LinkedIn</p>
                  <p className="font-mono text-ghost/40 text-xs">/in/thiagomenezes ↗</p>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 grad-border rounded-2xl">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                  <MapPin size={18} className="text-accent" />
                </div>
                <div>
                  <p className="font-sans font-medium text-ghost text-sm">Localização</p>
                  <p className="font-mono text-ghost/40 text-xs">Brasil — Remoto disponível</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right — form */}
          <div className="contact-right">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="font-mono text-ghost/40 text-xs tracking-widest uppercase block mb-2">Nome</label>
                <input
                  type="text"
                  required
                  className={inputClass}
                  placeholder="Seu nome"
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                />
              </div>
              <div>
                <label className="font-mono text-ghost/40 text-xs tracking-widest uppercase block mb-2">Email</label>
                <input
                  type="email"
                  required
                  className={inputClass}
                  placeholder="seu@email.com"
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                />
              </div>
              <div>
                <label className="font-mono text-ghost/40 text-xs tracking-widest uppercase block mb-2">Mensagem</label>
                <textarea
                  required
                  rows={5}
                  className={inputClass + ' resize-none'}
                  placeholder="Olá Thiago, quero conversar sobre..."
                  value={form.message}
                  onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="btn-magnetic w-full py-3.5 rounded-xl bg-accent text-white font-sans font-semibold text-sm tracking-wider
                  flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <span className="btn-bg" />
                <span className="relative z-10 flex items-center gap-2">
                  {status === 'sending' ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Enviando...
                    </>
                  ) : status === 'sent' ? (
                    '✓ Mensagem enviada!'
                  ) : (
                    <><Send size={15} /> Enviar Mensagem</>
                  )}
                </span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
