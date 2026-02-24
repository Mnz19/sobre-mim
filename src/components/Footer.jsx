import { Terminal } from 'lucide-react'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-primary rounded-t-4rem border-t border-ghost/5 px-8 md:px-16 py-14">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Terminal size={18} className="text-accent" />
              <span className="font-sans font-bold text-ghost text-lg tracking-tight">Thiago Menezes</span>
            </div>
            <p className="font-sans text-ghost/40 text-sm leading-relaxed max-w-xs">
              Engenheiro de Software construindo o futuro digital — uma linha de código de cada vez.
            </p>
          </div>

          {/* Nav */}
          <div>
            <p className="font-mono text-ghost/30 text-xs tracking-widest uppercase mb-4">Navegação</p>
            <ul className="space-y-2.5">
              {['Sobre', 'Experiência', 'Projetos', 'Feedbacks', 'Contato'].map(l => (
                <li key={l}>
                  <a href={`#${l.toLowerCase().replace('ê', 'e').replace('ó', 'o')}`}
                    className="font-sans text-ghost/50 text-sm hover:text-accent transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <p className="font-mono text-ghost/30 text-xs tracking-widest uppercase mb-4">Links</p>
            <ul className="space-y-2.5">
              {[
                { label: 'GitHub ↗', href: 'https://github.com' },
                { label: 'LinkedIn ↗', href: 'https://linkedin.com' },
                { label: 'Email ↗', href: 'mailto:thiago@example.com' },
              ].map(l => (
                <li key={l.label}>
                  <a href={l.href} target="_blank" rel="noreferrer"
                    className="font-sans text-ghost/50 text-sm hover:text-accent transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="/admin" className="font-mono text-ghost/20 text-xs hover:text-accent/60 transition-colors">
                  Admin
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-ghost/5 pt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="font-mono text-ghost/20 text-xs">
            © {year} Thiago Menezes. Todos os direitos reservados.
          </p>

          {/* Status indicator */}
          <div className="flex items-center gap-2">
            <div className="relative w-2 h-2">
              <span className="absolute inset-0 rounded-full bg-green-400 animate-ping opacity-70" />
              <span className="w-2 h-2 rounded-full bg-green-400 block" />
            </div>
            <span className="font-mono text-ghost/30 text-xs tracking-widest">SISTEMA OPERACIONAL</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
