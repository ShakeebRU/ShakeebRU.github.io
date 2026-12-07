import { Cpu, Smartphone, LineChart } from 'lucide-react'
import { featured } from '../data'
import PhoneMock from './PhoneMock'

const icons = [Cpu, Smartphone, LineChart]

export default function Featured() {
  return (
    <section id="fyp" className="starfield border-t border-border py-20">
      <div className="mx-auto max-w-6xl px-6">
        <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-[11px] tracking-wide text-muted-fg ring-1 ring-border">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          00 // FLAGSHIP PROJECT
        </p>

        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="text-[10px] uppercase tracking-[0.18em] text-primary">{featured.kicker}</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl lg:text-[42px]">
              {featured.title}
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-fg">{featured.summary}</p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-fg/90">{featured.body}</p>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {featured.tags.map((t) => (
                <span key={t} className="rounded-md bg-white/5 px-2.5 py-1 text-[11px] text-muted-fg ring-1 ring-border">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl ring-1 ring-border">
            <div className="relative">
              <span className="absolute left-3 top-3 z-20 rounded-full bg-black/50 px-2 py-0.5 text-[10px] text-white ring-1 ring-white/15 backdrop-blur">
                ● {featured.tag}
              </span>
              <PhoneMock
                tone="from-cyan-300/35 via-sky-800/30 to-slate-950"
                screen="water"
                kind="dual"
                tall
              />
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-3 md:grid-cols-3">
          {featured.layers.map((layer, i) => {
            const Icon = icons[i]
            return (
              <article key={layer.title} className="rounded-2xl bg-card p-5 ring-1 ring-border">
                <Icon size={16} className="text-primary" />
                <h3 className="mt-3 font-display font-bold">{layer.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-fg">{layer.text}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
