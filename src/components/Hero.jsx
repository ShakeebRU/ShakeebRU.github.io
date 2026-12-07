import { MapPin } from 'lucide-react'
import { profile } from '../data'

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden starfield hero-glow">
      <div className="mx-auto flex min-h-[92vh] max-w-6xl flex-col justify-center px-6 pb-24 pt-28">
        <div className="max-w-3xl">
          <h1 className="font-display text-[40px] font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-[56px]">
            Flutter Apps
            <span className="mt-1 block text-slate-400">& Embedded Software</span>
            <span className="mt-1 block text-slate-400">That Have To Ship.</span>
          </h1>
          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-muted-fg">
            Senior Developer in Lahore. Flagship work: a Smart Water Quality FYP — Arduino
            sensor circuits, a Flutter + Firebase live app, and machine learning that
            forecasts quality for upcoming days. I also ship Android/iOS Flutter apps,
            ESP32 firmware, and industrial Python printers.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#fyp"
              className="rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-white shadow-[0_0_24px_hsl(217_91%_60%/0.35)]"
            >
              Smart Water Quality FYP →
            </a>
            <a
              href="#projects"
              className="rounded-full bg-white/5 px-5 py-2.5 text-sm font-medium text-fg ring-1 ring-border hover:bg-white/10"
            >
              All Work →
            </a>
            <a
              href="#contact"
              className="rounded-full bg-white/5 px-5 py-2.5 text-sm font-medium text-fg ring-1 ring-border hover:bg-white/10"
            >
              Get In Touch →
            </a>
          </div>
        </div>

        <aside className="absolute right-8 top-36 hidden w-64 rounded-2xl bg-card/80 p-4 ring-1 ring-border backdrop-blur-xl lg:block">
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-full bg-primary text-sm font-bold">
              {profile.short}
            </div>
            <div>
              <p className="text-sm font-semibold">{profile.name}</p>
              <p className="flex items-center gap-1 text-xs text-muted-fg">
                <MapPin size={12} /> {profile.location}
              </p>
            </div>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-muted-fg">{profile.role}</p>
          <p className="mt-3 border-t border-border pt-3 text-[11px] text-muted-fg">
            {profile.years} years · {profile.apps} apps · Arduino FYP · ESP32
          </p>
        </aside>
      </div>
    </section>
  )
}
