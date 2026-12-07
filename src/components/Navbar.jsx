import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { profile } from '../data'

const links = [
  ['FYP', '#fyp'],
  ['Projects', '#projects'],
  ['Embedded', '#embedded'],
  ['About', '#about'],
  ['Experience', '#experience'],
  ['Skills', '#skills'],
  ['Contact', '#contact'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-4">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
        <a href="#top" className="flex items-center gap-2 rounded-full bg-card/80 px-2 py-1.5 pr-3 ring-1 ring-border backdrop-blur-xl">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-primary text-[11px] font-bold text-white">
            {profile.short}
          </span>
          <span className="leading-tight">
            <span className="block text-[13px] font-semibold">Shakeeb Raza</span>
            <span className="block text-[10px] text-muted-fg">{profile.navRole}</span>
          </span>
        </a>

        <nav className="hidden items-center gap-0.5 rounded-full bg-card/80 px-1.5 py-1.5 ring-1 ring-border backdrop-blur-xl lg:flex">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="rounded-full px-2.5 py-1.5 text-[12px] text-muted-fg transition hover:bg-white/5 hover:text-fg"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <span className="hidden items-center gap-1.5 rounded-full bg-card/80 px-3 py-2 text-[12px] text-muted-fg ring-1 ring-border backdrop-blur-xl xl:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Available
          </span>
          <a
            href={`https://wa.me/${profile.phoneRaw}`}
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-full bg-card/80 px-3 py-2 text-[12px] text-muted-fg ring-1 ring-border backdrop-blur-xl xl:inline"
          >
            WhatsApp
          </a>
          <a
            href="#contact"
            className="rounded-full bg-primary px-4 py-2 text-[13px] font-medium text-white shadow-[0_0_24px_hsl(217_91%_60%/0.35)]"
          >
            Let's Talk →
          </a>
          <button
            type="button"
            className="grid h-9 w-9 place-items-center rounded-full bg-card/80 ring-1 ring-border lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="mx-auto mt-2 flex max-w-6xl flex-col gap-1 rounded-2xl bg-card/95 p-3 ring-1 ring-border backdrop-blur-xl lg:hidden">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="rounded-xl px-3 py-2 text-sm text-muted-fg hover:bg-white/5 hover:text-fg"
            >
              {label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
