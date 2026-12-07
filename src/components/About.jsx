import { education } from '../data'

const focus = [
  {
    title: 'Smart Water Quality FYP',
    text: 'Arduino sensor circuits, Flutter + Firebase live monitoring, and ML forecasts for upcoming days.',
  },
  {
    title: 'Production Flutter',
    text: 'Android and iOS apps with GetX/Provider, REST, Firebase, and Play Store releases.',
  },
  {
    title: 'Embedded firmware',
    text: 'Arduino/ESP32, GPIO, photoelectric sensors, debounce, pass-time, and serial reporting.',
  },
  {
    title: 'Industrial host software',
    text: 'Python/PySide6 for printers, serialization, Ethernet/TCP-IP, GS1, QR, Data Matrix.',
  },
]

export default function About() {
  return (
    <section id="about" className="border-t border-border bg-black/30 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-[11px] tracking-wide text-muted-fg ring-1 ring-border">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          01 // ENGINEERING & CV
        </p>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
              One engineer for mobile apps and the hardware they talk to.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-muted-fg">
              I am a Senior Flutter and Embedded Software Developer in Lahore. My flagship
              capstone is Smart Water Quality Monitoring: multiple sensors and circuits on
              Arduino, a Flutter app on Firebase for live readings, and machine learning
              that forecasts water quality for the next days.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-fg">
              Professionally I have shipped 50+ Flutter apps over 4+ years for QuesTech,
              TechnoSofts, and Cofcode — including Daily Verses and VPN Max on Google Play —
              plus ESP32 firmware and Python printer software (SerialEx, Famjet M5).
            </p>
            <div className="mt-8 rounded-2xl bg-card p-5 ring-1 ring-border">
              <p className="text-[10px] uppercase tracking-[0.16em] text-primary">Education</p>
              <h3 className="mt-2 font-display text-lg font-bold">{education.degree}</h3>
              <p className="text-sm text-muted-fg">{education.school}</p>
              <p className="mt-1 text-xs text-muted-fg">
                {education.dates} · {education.extra}
              </p>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {focus.map((item) => (
              <article key={item.title} className="rounded-2xl bg-card p-5 ring-1 ring-border">
                <h3 className="font-display font-bold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-fg">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
