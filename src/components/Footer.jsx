import { ArrowUp } from 'lucide-react'
import { profile } from '../data'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-sky-400 text-xs font-bold text-slate-950">
            {profile.short}
          </span>
          <div>
            <p className="font-display font-bold">{profile.name}</p>
            <p className="text-xs text-muted-fg">{profile.role}</p>
          </div>
        </div>
        <p className="text-xs text-muted-fg">© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        <div className="flex items-center gap-3 text-xs text-muted-fg">
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={`https://wa.me/${profile.phoneRaw}`} target="_blank" rel="noreferrer">WhatsApp</a>
          <a href={`mailto:${profile.email}`}>Email</a>
          <a href="#top" className="grid h-8 w-8 place-items-center rounded-full bg-white/5 ring-1 ring-border" aria-label="Back to top">
            <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  )
}
