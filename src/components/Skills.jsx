import { useState } from 'react'
import { skills } from '../data'

export default function Skills() {
  const [active, setActive] = useState(0)
  const domain = skills.domains[active]

  return (
    <section id="skills" className="border-t border-white/10 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <p className="kicker mb-3">
          <span className="kicker-dot" />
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
                    ? 'card-surface ring-sky-400/40'
                    : 'bg-transparent ring-white/10 hover:bg-white/5'
                }`}
              >
                <p className="text-[10px] uppercase tracking-[0.16em] text-muted-fg">Domain {d.id}</p>
                <p className="mt-1 font-display font-bold">{d.title}</p>
              </button>
            ))}
          </div>
          <div className={`grid gap-3 ${domain.items.length > 3 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'}`}>
            {domain.items.map((item) => (
              <article key={item.name} className="card-surface rounded-2xl p-5">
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
