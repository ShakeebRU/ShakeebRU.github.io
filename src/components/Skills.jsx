import { useState } from 'react'
import { skills } from '../data'

export default function Skills() {
  const [active, setActive] = useState(0)
  const domain = skills.domains[active]

  return (
    <section id="skills" className="border-t border-border py-20">
      <div className="mx-auto max-w-6xl px-6">
        <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-[11px] tracking-wide text-muted-fg ring-1 ring-border">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          03 // SKILL MATRIX
        </p>
        <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <h2 className="font-display text-3xl font-extrabold sm:text-4xl">Specialized Skill Matrix.</h2>
          <p className="max-w-sm text-sm text-muted-fg">
            Flutter, firmware, industrial protocols, and backends from both CVs — no progress bars.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
          <div className="space-y-2">
            {skills.domains.map((d, i) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setActive(i)}
                className={`block w-full rounded-2xl px-4 py-4 text-left ring-1 transition ${
                  i === active
                    ? 'bg-card ring-primary/50'
                    : 'bg-transparent ring-border hover:bg-white/5'
                }`}
              >
                <p className="text-[10px] uppercase tracking-[0.16em] text-muted-fg">Domain {d.id}</p>
                <p className="mt-1 font-display font-bold">{d.title}</p>
              </button>
            ))}
          </div>
          <div className={`grid gap-3 ${domain.items.length > 3 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'}`}>
            {domain.items.map((item) => (
              <article key={item.name} className="rounded-2xl bg-card p-5 ring-1 ring-border">
                <p className="text-[10px] uppercase tracking-[0.16em] text-primary">{item.level}</p>
                <h3 className="mt-2 font-display text-lg font-bold">{item.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-fg">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
