import { services, profile } from '../data'

export default function Services() {
  return (
    <section id="services" className="border-t border-white/10 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <p className="kicker mb-3">
          <span className="kicker-dot" />
          05 // ENGINEERING SERVICES
        </p>
        <h2 className="font-display text-3xl font-extrabold sm:text-4xl">What I can take on.</h2>
        <p className="mt-3 max-w-lg text-sm text-muted-fg">
          Flutter apps, Arduino/ESP32 firmware, IoT + Firebase systems, and industrial Python printer software.
        </p>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {services.map((s) => (
            <article key={s.title} className="card-surface card-hover flex flex-col rounded-2xl p-6">
              <h3 className="font-display text-xl font-bold">{s.title}</h3>
              <p className="mt-1 text-sm text-primary">{s.kicker}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-fg">{s.text}</p>
              <p className="mt-4 text-[10px] uppercase tracking-[0.16em] text-muted-fg">Key deliverables</p>
              <ul className="mt-2 space-y-1.5 text-sm text-muted-fg">
                {s.items.map((item) => (
                  <li key={item}>· {item}</li>
                ))}
              </ul>
              <a
                href={`https://wa.me/${profile.phoneRaw}?text=${encodeURIComponent(`Hi Shakeeb, I want to discuss: ${s.title}`)}`}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex w-fit rounded-full bg-white/5 px-4 py-2 text-sm ring-1 ring-border hover:bg-white/10"
              >
                Discuss this work →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
