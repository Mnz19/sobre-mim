import { useState, useEffect } from 'react'
import { store, generateId } from '../store'
import { Plus, Trash2, Edit2, Save, X, ShieldCheck, Terminal, LogOut } from 'lucide-react'

// ─── Auth ───────────────────────────────────────────────────────────────────
const ADMIN_PASSWORD = 'thiago@admin'

function Login({ onLogin }) {
  const [pwd, setPwd] = useState('')
  const [error, setError] = useState('')

  const submit = (e) => {
    e.preventDefault()
    if (pwd === ADMIN_PASSWORD) {
      onLogin()
    } else {
      setError('Senha incorreta')
      setPwd('')
    }
  }

  return (
    <div className="min-h-screen bg-primary flex items-center justify-center px-6">
      <div className="w-full max-w-sm grad-border rounded-2rem p-8 space-y-6">
        <div className="flex items-center gap-3 mb-2">
          <ShieldCheck size={22} className="text-accent" />
          <span className="font-sans font-bold text-ghost text-lg">Admin</span>
        </div>
        <p className="font-mono text-ghost/40 text-xs">Acesso restrito</p>

        <form onSubmit={submit} className="space-y-4">
          <input
            type="password"
            value={pwd}
            onChange={e => { setPwd(e.target.value); setError('') }}
            placeholder="Senha"
            className="w-full bg-graphite/40 border border-ghost/10 rounded-xl px-4 py-3 font-mono text-sm text-ghost placeholder:text-ghost/20 focus:outline-none focus:border-accent/50"
          />
          {error && <p className="font-mono text-red-400 text-xs">{error}</p>}
          <button
            type="submit"
            className="btn-magnetic w-full py-3 rounded-xl bg-accent text-white font-sans font-semibold text-sm"
          >
            <span className="btn-bg" /><span className="relative z-10">Entrar</span>
          </button>
        </form>

        <p className="font-mono text-ghost/20 text-[10px] text-center">Senha demo: thiago@admin</p>
      </div>
    </div>
  )
}

// ─── Shared: Tag input ───────────────────────────────────────────────────────
function TagInput({ tags, onChange }) {
  const [input, setInput] = useState('')
  const addTag = () => {
    const t = input.trim()
    if (t && !tags.includes(t)) onChange([...tags, t])
    setInput('')
  }
  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-2">
        {tags.map(t => (
          <span key={t} className="flex items-center gap-1 font-mono text-xs px-2 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent/80">
            {t}
            <button type="button" onClick={() => onChange(tags.filter(x => x !== t))}>
              <X size={10} />
            </button>
          </span>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addTag())}
          placeholder="Add tag e pressione Enter"
          className="flex-1 bg-graphite/40 border border-ghost/10 rounded-xl px-3 py-2 font-mono text-xs text-ghost placeholder:text-ghost/20 focus:outline-none focus:border-accent/50"
        />
        <button type="button" onClick={addTag}
          className="px-3 py-2 rounded-xl bg-accent/20 text-accent font-mono text-xs border border-accent/20">
          +
        </button>
      </div>
    </div>
  )
}

// ─── Projects Admin ──────────────────────────────────────────────────────────
function ProjectsAdmin() {
  const [items, setItems] = useState([])
  const [editing, setEditing] = useState(null)
  const blank = { title: '', description: '', tech: [], link: '', image: '', featured: false }

  useEffect(() => setItems(store.getProjects()), [])

  const save = () => {
    const next = editing.id
      ? items.map(i => i.id === editing.id ? editing : i)
      : [...items, { ...editing, id: generateId() }]
    setItems(next); store.saveProjects(next); setEditing(null)
  }
  const del = (id) => {
    const next = items.filter(i => i.id !== id)
    setItems(next); store.saveProjects(next)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-sans font-bold text-ghost">Projetos</h3>
        <button onClick={() => setEditing({ ...blank })}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-accent text-white font-mono text-xs">
          <Plus size={14} /> Novo
        </button>
      </div>

      {editing && (
        <div className="grad-border rounded-2rem p-6 space-y-4">
          <h4 className="font-mono text-accent text-xs uppercase tracking-widest">{editing.id ? 'Editar' : 'Novo'} Projeto</h4>
          {[['Título', 'title', 'text'], ['Link GitHub', 'link', 'url'], ['URL da Imagem', 'image', 'url']].map(([label, key, type]) => (
            <div key={key}>
              <label className="font-mono text-ghost/40 text-xs block mb-1">{label}</label>
              <input type={type} value={editing[key]} onChange={e => setEditing(p => ({ ...p, [key]: e.target.value }))}
                className="w-full bg-graphite/40 border border-ghost/10 rounded-xl px-3 py-2 font-mono text-xs text-ghost focus:outline-none focus:border-accent/50" />
            </div>
          ))}
          <div>
            <label className="font-mono text-ghost/40 text-xs block mb-1">Descrição</label>
            <textarea rows={3} value={editing.description} onChange={e => setEditing(p => ({ ...p, description: e.target.value }))}
              className="w-full bg-graphite/40 border border-ghost/10 rounded-xl px-3 py-2 font-mono text-xs text-ghost focus:outline-none focus:border-accent/50 resize-none" />
          </div>
          <div>
            <label className="font-mono text-ghost/40 text-xs block mb-1">Tech Stack</label>
            <TagInput tags={editing.tech} onChange={t => setEditing(p => ({ ...p, tech: t }))} />
          </div>
          <div className="flex items-center gap-2">
            <input type="checkbox" id="feat" checked={editing.featured} onChange={e => setEditing(p => ({ ...p, featured: e.target.checked }))}
              className="accent-accent" />
            <label htmlFor="feat" className="font-mono text-ghost/50 text-xs">Projeto em Destaque</label>
          </div>
          <div className="flex gap-3">
            <button onClick={save} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-accent text-white font-mono text-xs">
              <Save size={13} /> Salvar
            </button>
            <button onClick={() => setEditing(null)} className="flex items-center gap-2 px-4 py-2 rounded-xl border border-ghost/10 text-ghost/50 font-mono text-xs">
              <X size={13} /> Cancelar
            </button>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {items.map(item => (
          <div key={item.id} className="grad-border rounded-2xl p-4 flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="font-sans font-semibold text-ghost text-sm truncate">{item.title}</p>
                {item.featured && <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-accent/20 text-accent">Destaque</span>}
              </div>
              <p className="font-mono text-ghost/30 text-xs mt-1 line-clamp-1">{item.description}</p>
              <div className="flex flex-wrap gap-1 mt-2">
                {item.tech.map(t => <span key={t} className="font-mono text-[9px] px-1.5 py-0.5 rounded-md bg-accent/10 text-accent/60">{t}</span>)}
              </div>
            </div>
            <div className="flex gap-2 shrink-0">
              <button onClick={() => setEditing({ ...item })} className="p-2 rounded-lg border border-ghost/10 text-ghost/40 hover:text-accent hover:border-accent/30 transition-colors">
                <Edit2 size={14} />
              </button>
              <button onClick={() => del(item.id)} className="p-2 rounded-lg border border-ghost/10 text-ghost/40 hover:text-red-400 hover:border-red-400/30 transition-colors">
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Experiences Admin ───────────────────────────────────────────────────────
function ExperiencesAdmin() {
  const [items, setItems] = useState([])
  const [editing, setEditing] = useState(null)
  const blank = { company: '', role: '', period: '', description: '', tech: [], current: false }

  useEffect(() => setItems(store.getExperiences()), [])

  const save = () => {
    const next = editing.id
      ? items.map(i => i.id === editing.id ? editing : i)
      : [...items, { ...editing, id: generateId() }]
    setItems(next); store.saveExperiences(next); setEditing(null)
  }
  const del = (id) => {
    const next = items.filter(i => i.id !== id)
    setItems(next); store.saveExperiences(next)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-sans font-bold text-ghost">Experiências</h3>
        <button onClick={() => setEditing({ ...blank })}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-accent text-white font-mono text-xs">
          <Plus size={14} /> Nova
        </button>
      </div>

      {editing && (
        <div className="grad-border rounded-2rem p-6 space-y-4">
          <h4 className="font-mono text-accent text-xs uppercase tracking-widest">{editing.id ? 'Editar' : 'Nova'} Experiência</h4>
          {[['Empresa', 'company'], ['Cargo', 'role'], ['Período (ex: 2023 — Presente)', 'period']].map(([label, key]) => (
            <div key={key}>
              <label className="font-mono text-ghost/40 text-xs block mb-1">{label}</label>
              <input type="text" value={editing[key]} onChange={e => setEditing(p => ({ ...p, [key]: e.target.value }))}
                className="w-full bg-graphite/40 border border-ghost/10 rounded-xl px-3 py-2 font-mono text-xs text-ghost focus:outline-none focus:border-accent/50" />
            </div>
          ))}
          <div>
            <label className="font-mono text-ghost/40 text-xs block mb-1">Descrição</label>
            <textarea rows={3} value={editing.description} onChange={e => setEditing(p => ({ ...p, description: e.target.value }))}
              className="w-full bg-graphite/40 border border-ghost/10 rounded-xl px-3 py-2 font-mono text-xs text-ghost focus:outline-none focus:border-accent/50 resize-none" />
          </div>
          <div>
            <label className="font-mono text-ghost/40 text-xs block mb-1">Tech</label>
            <TagInput tags={editing.tech} onChange={t => setEditing(p => ({ ...p, tech: t }))} />
          </div>
          <div className="flex items-center gap-2">
            <input type="checkbox" id="curr" checked={editing.current} onChange={e => setEditing(p => ({ ...p, current: e.target.checked }))}
              className="accent-accent" />
            <label htmlFor="curr" className="font-mono text-ghost/50 text-xs">Emprego Atual</label>
          </div>
          <div className="flex gap-3">
            <button onClick={save} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-accent text-white font-mono text-xs">
              <Save size={13} /> Salvar
            </button>
            <button onClick={() => setEditing(null)} className="flex items-center gap-2 px-4 py-2 rounded-xl border border-ghost/10 text-ghost/50 font-mono text-xs">
              <X size={13} /> Cancelar
            </button>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {items.map(item => (
          <div key={item.id} className="grad-border rounded-2xl p-4 flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <p className="font-sans font-semibold text-ghost text-sm">{item.role}</p>
                {item.current && <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-green-400/20 text-green-400">Atual</span>}
              </div>
              <p className="font-mono text-accent text-xs mt-0.5">{item.company}</p>
              <p className="font-mono text-ghost/30 text-xs mt-0.5">{item.period}</p>
            </div>
            <div className="flex gap-2 shrink-0">
              <button onClick={() => setEditing({ ...item })} className="p-2 rounded-lg border border-ghost/10 text-ghost/40 hover:text-accent hover:border-accent/30 transition-colors">
                <Edit2 size={14} />
              </button>
              <button onClick={() => del(item.id)} className="p-2 rounded-lg border border-ghost/10 text-ghost/40 hover:text-red-400 hover:border-red-400/30 transition-colors">
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Feedbacks Admin ─────────────────────────────────────────────────────────
function FeedbacksAdmin() {
  const [items, setItems] = useState([])
  const [editing, setEditing] = useState(null)
  const blank = { name: '', role: '', avatar: '', text: '', rating: 5 }

  useEffect(() => setItems(store.getFeedbacks()), [])

  const save = () => {
    const next = editing.id
      ? items.map(i => i.id === editing.id ? editing : i)
      : [...items, { ...editing, id: generateId() }]
    setItems(next); store.saveFeedbacks(next); setEditing(null)
  }
  const del = (id) => {
    const next = items.filter(i => i.id !== id)
    setItems(next); store.saveFeedbacks(next)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-sans font-bold text-ghost">Feedbacks</h3>
        <button onClick={() => setEditing({ ...blank })}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-accent text-white font-mono text-xs">
          <Plus size={14} /> Novo
        </button>
      </div>

      {editing && (
        <div className="grad-border rounded-2rem p-6 space-y-4">
          <h4 className="font-mono text-accent text-xs uppercase tracking-widest">{editing.id ? 'Editar' : 'Novo'} Feedback</h4>
          {[['Nome', 'name'], ['Cargo/Empresa', 'role'], ['Iniciais (Avatar, ex: AL)', 'avatar']].map(([label, key]) => (
            <div key={key}>
              <label className="font-mono text-ghost/40 text-xs block mb-1">{label}</label>
              <input type="text" value={editing[key]} onChange={e => setEditing(p => ({ ...p, [key]: e.target.value }))}
                className="w-full bg-graphite/40 border border-ghost/10 rounded-xl px-3 py-2 font-mono text-xs text-ghost focus:outline-none focus:border-accent/50" />
            </div>
          ))}
          <div>
            <label className="font-mono text-ghost/40 text-xs block mb-1">Depoimento</label>
            <textarea rows={4} value={editing.text} onChange={e => setEditing(p => ({ ...p, text: e.target.value }))}
              className="w-full bg-graphite/40 border border-ghost/10 rounded-xl px-3 py-2 font-mono text-xs text-ghost focus:outline-none focus:border-accent/50 resize-none" />
          </div>
          <div>
            <label className="font-mono text-ghost/40 text-xs block mb-1">Rating (1-5)</label>
            <input type="number" min={1} max={5} value={editing.rating} onChange={e => setEditing(p => ({ ...p, rating: Number(e.target.value) }))}
              className="w-24 bg-graphite/40 border border-ghost/10 rounded-xl px-3 py-2 font-mono text-xs text-ghost focus:outline-none focus:border-accent/50" />
          </div>
          <div className="flex gap-3">
            <button onClick={save} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-accent text-white font-mono text-xs">
              <Save size={13} /> Salvar
            </button>
            <button onClick={() => setEditing(null)} className="flex items-center gap-2 px-4 py-2 rounded-xl border border-ghost/10 text-ghost/50 font-mono text-xs">
              <X size={13} /> Cancelar
            </button>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {items.map(item => (
          <div key={item.id} className="grad-border rounded-2xl p-4 flex items-start justify-between gap-4">
            <div className="flex-1">
              <p className="font-sans font-semibold text-ghost text-sm">{item.name}</p>
              <p className="font-mono text-ghost/40 text-xs mt-0.5">{item.role}</p>
              <p className="font-sans text-ghost/50 text-xs mt-2 line-clamp-2">"{item.text}"</p>
            </div>
            <div className="flex gap-2 shrink-0">
              <button onClick={() => setEditing({ ...item })} className="p-2 rounded-lg border border-ghost/10 text-ghost/40 hover:text-accent hover:border-accent/30 transition-colors">
                <Edit2 size={14} />
              </button>
              <button onClick={() => del(item.id)} className="p-2 rounded-lg border border-ghost/10 text-ghost/40 hover:text-red-400 hover:border-red-400/30 transition-colors">
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Admin Shell ─────────────────────────────────────────────────────────────
const TABS = [
  { id: 'projects', label: 'Projetos' },
  { id: 'experiences', label: 'Experiências' },
  { id: 'feedbacks', label: 'Feedbacks' },
]

export default function Admin() {
  const [authed, setAuthed] = useState(() => sessionStorage.getItem('tm_admin') === '1')
  const [tab, setTab] = useState('projects')

  const login = () => { sessionStorage.setItem('tm_admin', '1'); setAuthed(true) }
  const logout = () => { sessionStorage.removeItem('tm_admin'); setAuthed(false) }

  if (!authed) return <Login onLogin={login} />

  return (
    <div className="min-h-screen bg-primary text-ghost">
      {/* Admin topbar */}
      <div className="sticky top-0 z-50 bg-graphite/80 backdrop-blur-xl border-b border-ghost/5 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Terminal size={18} className="text-accent" />
          <span className="font-sans font-bold text-ghost">Admin Panel</span>
          <span className="font-mono text-ghost/30 text-xs">// Thiago Menezes</span>
        </div>
        <div className="flex items-center gap-4">
          <a href="/" className="font-mono text-ghost/40 text-xs hover:text-accent transition-colors">← Ver site</a>
          <button onClick={logout} className="flex items-center gap-1.5 font-mono text-xs text-ghost/40 hover:text-red-400 transition-colors">
            <LogOut size={14} /> Sair
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-10">
        {/* Tab navigation */}
        <div className="flex gap-2 mb-8 p-1 bg-graphite/40 rounded-2xl w-fit">
          {TABS.map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-5 py-2 rounded-xl font-mono text-xs transition-all duration-200
                ${tab === t.id ? 'bg-accent text-white' : 'text-ghost/50 hover:text-ghost'}`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        {tab === 'projects' && <ProjectsAdmin />}
        {tab === 'experiences' && <ExperiencesAdmin />}
        {tab === 'feedbacks' && <FeedbacksAdmin />}
      </div>
    </div>
  )
}
