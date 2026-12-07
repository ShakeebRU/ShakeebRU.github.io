import { hardware } from '../data'

export default function Embedded() {
  return (
    <section id="embedded" className="border-t border-border bg-black/40 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-[11px] tracking-wide text-muted-fg ring-1 ring-border">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          02.5 // HARDWARE & INDUSTRIAL
        </p>
        <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
            Embedded software that talks to real devices.
          </h2>
          <p className="max-w-sm text-sm leading-relaxed text-muted-fg">
            From the Smart Water Quality FYP — Arduino, sensors, circuits — to ESP32 firmware and industrial printers.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {hardware.map((item) => (
            <article key={item.name} className="rounded-2xl bg-card p-5 ring-1 ring-border">
              <h3 className="font-display font-bold">{item.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-fg">{item.text}</p>
            </article>
          ))}
        </div>

        <div className="mt-6 grid gap-3 md:grid-cols-3">
          <article className="rounded-2xl bg-card p-5 ring-1 ring-primary/40 md:col-span-3 lg:col-span-1">
            <p className="text-[10px] uppercase tracking-[0.16em] text-primary">Flagship FYP</p>
            <h3 className="mt-2 font-display text-lg font-bold">Smart Water Quality</h3>
            <p className="mt-2 text-sm text-muted-fg">
              Multiple sensors and circuits on Arduino, Flutter + Firebase live monitoring, and ML forecasts for upcoming days.
            </p>
            <a href="#fyp" className="mt-3 inline-block text-xs text-primary">
              Open flagship →
            </a>
          </article>
          <article className="rounded-2xl bg-card p-5 ring-1 ring-border">
            <p className="text-[10px] uppercase tracking-[0.16em] text-primary">Firmware</p>
            <h3 className="mt-2 font-display text-lg font-bold">ESP32 pass-time</h3>
            <p className="mt-2 text-sm text-muted-fg">
              LG18 photoelectric sensor, GPIO HIGH/LOW detect, debounce, object count, duration in ms over serial.
            </p>
          </article>
          <article className="rounded-2xl bg-card p-5 ring-1 ring-border">
            <p className="text-[10px] uppercase tracking-[0.16em] text-primary">Industrial host</p>
            <h3 className="mt-2 font-display text-lg font-bold">SerialEx + Famjet M5</h3>
            <p className="mt-2 text-sm text-muted-fg">
              Python/PySide6 desktops for serialization, packing, print-read, Ethernet printers, SQL Server, CSV reports.
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}
