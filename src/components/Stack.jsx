import { stack, profile } from '../data'

export default function Stack() {
  return (
    <section className="border-t border-border bg-black/40 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-[11px] tracking-wide text-muted-fg ring-1 ring-border">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              01.5 // CORE TECH ENGINE
            </p>
            <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
              Primary Stack & Production Work.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-fg">
            Flutter for mobile. Arduino, ESP32, and Python for sensors, firmware, printers, and industrial devices.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {stack.map((item) => (
            <article
              key={item.name}
              className="rounded-2xl bg-card p-4 ring-1 ring-border transition hover:ring-primary/40"
            >
              <p className="text-[10px] uppercase tracking-[0.16em] text-muted-fg">{item.label}</p>
              <h3 className="mt-3 font-display text-lg font-bold">{item.name}</h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-fg">{item.detail}</p>
            </article>
          ))}
        </div>

        <div className="mt-6 grid gap-3 rounded-2xl bg-card p-6 ring-1 ring-border sm:grid-cols-3">
          <div>
            <p className="font-display text-3xl font-extrabold text-white">{profile.years}</p>
            <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-primary">Years building</p>
            <p className="mt-1 text-xs text-muted-fg">Flutter, APIs, Python, ESP32</p>
          </div>
          <div>
            <p className="font-display text-3xl font-extrabold text-white">{profile.apps}</p>
            <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-primary">Shipped apps</p>
            <p className="mt-1 text-xs text-muted-fg">Client products, Play Store, and internal apps</p>
          </div>
          <div>
            <p className="font-display text-3xl font-extrabold text-white">{profile.systems}</p>
            <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-primary">Embedded systems</p>
            <p className="mt-1 text-xs text-muted-fg">Arduino FYP, ESP32, printers, serialization</p>
          </div>
        </div>
      </div>
    </section>
  )
}
