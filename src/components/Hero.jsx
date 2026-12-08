import { MapPin, ArrowRight } from 'lucide-react'
import { profile } from '../data'

const lines = [
  { prompt: true, text: 'whoami' },
  { dim: true, text: 'Senior Flutter & Embedded Software Developer' },
  { prompt: true, text: 'ls ~/stack' },
  { text: 'flutter  dart  arduino  esp32  python  firebase  dotnet' },
  { prompt: true, text: 'cat flagship.md' },
  { accent: true, text: 'Smart Water Quality — sensors · Flutter · Firebase · ML' },
  { prompt: true, text: 'git log --oneline | wc -l' },
  { text: `${profile.apps} shipped apps  ·  ${profile.years} years` },
  { prompt: true, text: 'ready --to-ship' },
]

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid min-h-[92vh] max-w-6xl items-center gap-12 px-6 pb-20 pt-28 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="kicker">
            <span className="kicker-dot" />
            software · firmware · shipping
          </p>
          <h1 className="mt-6 font-display text-[40px] font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-[58px]">
            <span className="text-gradient">Flutter apps</span>
            <span className="mt-1 block text-slate-300">& embedded systems</span>
            <span className="hero-title-accent mt-1 block">built to ship.</span>
          </h1>
          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-muted-fg">
            Senior developer in Lahore. I take products from sensor wiring and ESP32
            firmware to production Flutter apps, .NET APIs, and industrial Python hosts.
            Flagship: Smart Water Quality — Arduino circuits, Firebase, and ML forecasts.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#fyp"
              className="inline-flex items-center gap-2 rounded-full bg-sky-400 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_0_28px_rgb(56_189_248/0.45)]"
            >
              View flagship FYP <ArrowRight size={16} />
            </a>
            <a
              href="#projects"
              className="rounded-full bg-white/5 px-5 py-2.5 text-sm font-medium text-fg ring-1 ring-white/15 hover:bg-white/10"
            >
              All work
            </a>
            <a
              href="#contact"
              className="rounded-full bg-white/5 px-5 py-2.5 text-sm font-medium text-fg ring-1 ring-white/15 hover:bg-white/10"
            >
              Contact
            </a>
          </div>
          <div className="mt-10 flex flex-wrap gap-6 text-sm">
            <div>
              <p className="font-display text-2xl font-bold text-white">{profile.years}</p>
              <p className="font-mono text-[11px] text-sky-300">years</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-white">{profile.apps}</p>
              <p className="font-mono text-[11px] text-sky-300">apps shipped</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-white">{profile.systems}</p>
              <p className="font-mono text-[11px] text-emerald-300">embedded systems</p>
            </div>
            <div className="hidden items-center gap-2 sm:flex">
              <MapPin size={14} className="text-muted-fg" />
              <span className="text-muted-fg">{profile.location}</span>
            </div>
          </div>
        </div>

        <div className="card-surface overflow-hidden rounded-2xl">
          <div className="flex items-center gap-2 border-b border-white/10 bg-white/5 px-4 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            <p className="ml-2 font-mono text-[11px] text-slate-400">shakeeb@lahore — zsh</p>
          </div>
          <div className="space-y-2 p-5 font-mono text-[12px] leading-relaxed sm:text-[13px]">
            {lines.map((line, i) => (
              <p key={i} className={line.accent ? 'text-emerald-300' : line.dim ? 'text-sky-200' : 'text-slate-300'}>
                {line.prompt && <span className="text-sky-400">~/dev $ </span>}
                {line.text}
                {i === lines.length - 1 && <span className="cursor-blink" />}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
