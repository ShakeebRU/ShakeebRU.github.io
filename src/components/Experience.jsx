import { experience } from '../data'

export default function Experience() {
  return (
    <section id="experience" className="border-t border-border bg-black/30 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-[11px] tracking-wide text-muted-fg ring-1 ring-border">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          04 // CAREER TRACK RECORD
        </p>
        <h2 className="font-display text-3xl font-extrabold sm:text-4xl">Professional Experience.</h2>
        <p className="mt-3 max-w-lg text-sm text-muted-fg">
          4+ years. 50+ Flutter apps, Play Store releases, .NET/SQL Server, and embedded Python / ESP32.
        </p>

        <ol className="mt-10 space-y-6">
          {experience.map((job) => (
            <li key={job.company} className="rounded-2xl bg-card p-6 ring-1 ring-border">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs text-muted-fg">
                    {job.dates} · {job.place}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold">{job.role}</h3>
                  <p className="text-sm text-primary">{job.company}</p>
                </div>
                <span className="rounded-full bg-white/5 px-3 py-1 text-[11px] text-muted-fg ring-1 ring-border">
                  {job.type}
                </span>
              </div>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted-fg">
                {job.points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                    {point}
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {job.tags.map((tag) => (
                  <span key={tag} className="rounded-md bg-white/5 px-2 py-0.5 text-[10px] text-muted-fg ring-1 ring-border">
                    {tag}
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
