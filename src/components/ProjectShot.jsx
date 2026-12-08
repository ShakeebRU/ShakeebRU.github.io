import PhoneMock from './PhoneMock'

export default function ProjectShot({ project }) {
  const images = project.images || []
  if (!images.length) {
    return <PhoneMock tone={project.tone} screen={project.screen} kind={project.kind} tall={project.featured} />
  }

  const src = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
  const tall = project.featured

  return (
    <div
      className={`relative flex items-end justify-center overflow-hidden bg-gradient-to-br ${project.tone || 'from-slate-700/40 to-slate-950'} px-4 pb-3 pt-6 ${tall ? 'h-64' : 'h-56'}`}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,white_0%,transparent_28%)] opacity-15" />
      {images[1] && (
        <PhoneFrame className="absolute left-[16%] top-8 z-0 -rotate-12 opacity-75" src={src(images[1])} />
      )}
      <PhoneFrame className="z-10 rotate-2" src={src(images[0])} />
    </div>
  )
}

function PhoneFrame({ src, className = '', dim }) {
  return (
    <div
      className={`relative h-52 w-[108px] overflow-hidden rounded-[22px] border-[3px] border-white/25 bg-slate-950 shadow-2xl ${className} ${dim ? 'opacity-80' : ''}`}
    >
      <div className="absolute left-1/2 top-1.5 z-10 h-1.5 w-10 -translate-x-1/2 rounded-full bg-black/70" />
      <img src={src} alt="" className="h-full w-full object-cover object-top" />
    </div>
  )
}
