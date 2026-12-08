const stars = [
  [8, 12], [14, 44], [18, 78], [22, 22], [27, 61], [31, 9], [36, 48],
  [41, 86], [46, 18], [52, 55], [57, 33], [61, 72], [66, 11], [71, 41],
  [76, 88], [81, 26], [86, 64], [91, 15], [6, 92], [12, 67], [24, 38],
  [33, 94], [48, 7], [63, 51], [78, 4], [88, 46], [93, 81], [16, 29],
  [39, 69], [54, 91], [69, 23], [84, 57], [4, 51], [29, 14], [44, 36],
  [59, 6], [74, 73], [97, 31], [11, 83], [37, 3], [72, 96], [19, 58],
]

export default function Background() {
  return (
    <div className="site-bg" aria-hidden>
      <div className="site-bg__orb site-bg__orb--a" />
      <div className="site-bg__orb site-bg__orb--b" />
      <div className="site-bg__orb site-bg__orb--c" />
      <div className="site-bg__grid" />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        {stars.map(([x, y], i) => (
          <circle
            key={`${x}-${y}`}
            cx={x}
            cy={y}
            r={i % 7 === 0 ? 0.28 : 0.16}
            fill={i % 5 === 0 ? '#7dd3fc' : i % 4 === 0 ? '#6ee7b7' : '#fff'}
            opacity={i % 3 === 0 ? 0.9 : 0.45}
          />
        ))}
      </svg>
      <svg className="absolute -right-10 top-24 hidden h-[420px] w-[420px] opacity-40 lg:block" viewBox="0 0 400 400" fill="none">
        <path d="M40 80h90v40h70M200 120v80h90M40 220h120v70h80" stroke="#38bdf8" strokeWidth="1.2" opacity="0.45" />
        <path d="M290 80h70v160M160 310h180" stroke="#34d399" strokeWidth="1.2" opacity="0.35" />
        <circle cx="130" cy="80" r="5" stroke="#7dd3fc" />
        <circle cx="200" cy="120" r="5" stroke="#6ee7b7" />
        <circle cx="290" cy="200" r="5" stroke="#7dd3fc" />
        <circle cx="160" cy="310" r="5" stroke="#6ee7b7" />
        <rect x="248" y="188" width="18" height="24" rx="2" stroke="#38bdf8" opacity="0.7" />
      </svg>
      <div className="site-bg__noise" />
    </div>
  )
}
