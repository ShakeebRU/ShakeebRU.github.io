import { useMemo, useState } from 'react'
import { ExternalLink } from 'lucide-react'
import { categories, projects } from '../data'
import PhoneMock from './PhoneMock'

const PAGE = 6

export default function Projects() {
  const [cat, setCat] = useState('All')
  const [page, setPage] = useState(0)

  const filtered = useMemo(
    () =>
      cat === 'All'
        ? projects
        : projects.filter((p) => (p.categories || [p.category]).includes(cat)),
    [cat],
  )
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE))
  const slice = filtered.slice(page * PAGE, page * PAGE + PAGE)

  function pick(next) {
    setCat(next)
    setPage(0)
  }

  return (
    <section id="projects" className="starfield border-t border-border py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-[11px] tracking-wide text-muted-fg ring-1 ring-border">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              02 // FEATURED PRODUCT SHOWCASE
            </p>
            <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
              Shipped Applications & Products.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-fg">
            Led by the Smart Water Quality FYP, then Flutter apps, ESP32 firmware, and industrial Python systems.
          </p>
        </div>

        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => pick(c)}
              className={`rounded-full px-3 py-1.5 text-[12px] ${
                cat === c
                  ? 'bg-primary text-white'
                  : 'bg-white/5 text-muted-fg ring-1 ring-border hover:bg-white/10'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {slice.map((p) => (
            <article
              key={p.title}
              className={`overflow-hidden rounded-2xl bg-card ring-1 ${
                p.featured ? 'ring-primary/50 md:col-span-2 xl:col-span-2' : 'ring-border'
              }`}
            >
              <div className="relative">
                <span className="absolute left-3 top-3 z-20 rounded-full bg-black/50 px-2 py-0.5 text-[10px] text-white ring-1 ring-white/15 backdrop-blur">
                  ● {p.tag}
                </span>
                <PhoneMock tone={p.tone} screen={p.screen} kind={p.kind} tall={p.featured} />
              </div>
              <div className="p-5">
                <p className="text-[10px] uppercase tracking-[0.16em] text-primary">{p.category}</p>
                <h3 className="mt-1 font-display text-xl font-bold">{p.title}</h3>
                <p className={`mt-2 text-sm text-muted-fg ${p.featured ? '' : 'line-clamp-2'}`}>{p.summary}</p>
                <p className={`mt-2 text-xs leading-relaxed text-muted-fg/80 ${p.featured ? '' : 'line-clamp-2'}`}>{p.body}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span key={t} className="rounded-md bg-white/5 px-2 py-0.5 text-[10px] text-muted-fg ring-1 ring-border">
                      {t}
                    </span>
                  ))}
                </div>
                {p.play && (
                  <a
                    href={p.play}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1.5 text-[12px] font-medium text-white"
                  >
                    Google Play <ExternalLink size={12} />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-between text-sm text-muted-fg">
          <p>
            Showing {filtered.length === 0 ? 0 : page * PAGE + 1} – {Math.min(filtered.length, page * PAGE + PAGE)} of {filtered.length} projects
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={page === 0}
              onClick={() => setPage((n) => Math.max(0, n - 1))}
              className="rounded-full px-3 py-1 ring-1 ring-border disabled:opacity-30"
            >
              Prev
            </button>
            <button
              type="button"
              disabled={page >= pages - 1}
              onClick={() => setPage((n) => Math.min(pages - 1, n + 1))}
              className="rounded-full px-3 py-1 ring-1 ring-border disabled:opacity-30"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
