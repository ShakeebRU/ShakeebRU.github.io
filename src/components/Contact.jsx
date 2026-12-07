import { useState } from 'react'
import { Copy, Check, Mail } from 'lucide-react'
import { profile } from '../data'

function CopyRow({ label, value, href }) {
  const [copied, setCopied] = useState(false)
  async function copy() {
    await navigator.clipboard.writeText(value)
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl bg-card p-4 ring-1 ring-border">
      <a href={href} className="min-w-0">
        <p className="text-[11px] text-muted-fg">{label}</p>
        <p className="truncate font-display text-lg font-bold">{value}</p>
      </a>
      <button type="button" onClick={copy} className="rounded-full bg-white/5 p-2 ring-1 ring-border" aria-label={`Copy ${label}`}>
        {copied ? <Check size={14} /> : <Copy size={14} />}
      </button>
    </div>
  )
}

export default function Contact() {
  const [sent, setSent] = useState(false)

  function submit(e) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = data.get('name')
    const email = data.get('email')
    const type = data.get('type')
    const message = data.get('message')
    const body = `Name: ${name}\nEmail: ${email}\nType: ${type}\n\n${message}`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`Portfolio inquiry — ${type}`)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <section id="contact" className="border-t border-border bg-black/40 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-[11px] tracking-wide text-muted-fg ring-1 ring-border">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          07 // START A CONVERSATION
        </p>
        <h2 className="font-display text-3xl font-extrabold sm:text-4xl">Let's build something that ships.</h2>
        <p className="mt-3 max-w-lg text-sm text-muted-fg">
          Available for Flutter apps, Arduino/ESP32 firmware, IoT + Firebase systems, industrial printer software, and .NET / SQL Server integration.
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-3">
            <CopyRow label="Direct Email" value={profile.email} href={`mailto:${profile.email}`} />
            <CopyRow label="Phone / WhatsApp" value={profile.phone} href={`https://wa.me/${profile.phoneRaw}`} />
            <div className="flex gap-2 pt-2">
              <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-card px-4 py-2 text-sm ring-1 ring-border">
                GitHub
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-card px-4 py-2 text-sm ring-1 ring-border">
                LinkedIn
              </a>
            </div>
          </div>

          <form onSubmit={submit} className="space-y-4 rounded-2xl bg-card p-6 ring-1 ring-border">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm">
                <span className="text-muted-fg">Your Name *</span>
                <input required name="name" placeholder="e.g. Alex Morgan" className="mt-1 w-full rounded-xl bg-black/30 px-3 py-2.5 outline-none ring-1 ring-border focus:ring-primary" />
              </label>
              <label className="block text-sm">
                <span className="text-muted-fg">Email Address *</span>
                <input required type="email" name="email" placeholder="alex@company.com" className="mt-1 w-full rounded-xl bg-black/30 px-3 py-2.5 outline-none ring-1 ring-border focus:ring-primary" />
              </label>
            </div>
            <label className="block text-sm">
              <span className="text-muted-fg">Project Type</span>
              <select name="type" className="mt-1 w-full rounded-xl bg-black/30 px-3 py-2.5 outline-none ring-1 ring-border focus:ring-primary">
                <option>New Mobile App (Flutter)</option>
                <option>IoT / Arduino + Flutter + Firebase</option>
                <option>API / backend integration</option>
                <option>ESP32 / embedded firmware</option>
                <option>Industrial printer / serialization</option>
              </select>
            </label>
            <label className="block text-sm">
              <span className="text-muted-fg">Project Details *</span>
              <textarea required name="message" rows={5} placeholder="Tell me about the app, APIs, and timeline..." className="mt-1 w-full resize-y rounded-xl bg-black/30 px-3 py-2.5 outline-none ring-1 ring-border focus:ring-primary" />
            </label>
            <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-white">
              <Mail size={14} /> {sent ? 'Opening email…' : 'Send Message Inquiry'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
