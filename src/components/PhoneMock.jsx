function MiniPhone({ className, children, tilt = '-rotate-6' }) {
  return (
    <div className={`relative h-52 w-[108px] overflow-hidden rounded-[22px] border-[3px] border-white/20 bg-slate-950 shadow-2xl ${tilt} ${className}`}>
      <div className="absolute left-1/2 top-1.5 h-1.5 w-10 -translate-x-1/2 rounded-full bg-black/60" />
      <div className="h-full pt-5">{children}</div>
    </div>
  )
}

function MiniDesktop({ children }) {
  return (
    <div className="relative h-44 w-[88%] overflow-hidden rounded-xl border border-white/20 bg-slate-950 shadow-2xl">
      <div className="flex items-center gap-1 border-b border-white/10 bg-white/5 px-2 py-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-red-400/80" />
        <span className="h-1.5 w-1.5 rounded-full bg-amber-400/80" />
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
        <span className="ml-2 text-[7px] text-white/40">host.py</span>
      </div>
      <div className="p-2">{children}</div>
    </div>
  )
}

function MiniBoard({ children, className = 'w-[70%]' }) {
  return (
    <div className={`relative h-44 overflow-hidden rounded-lg border-2 border-emerald-500/40 bg-[#0b1a14] shadow-2xl ${className}`}>
      <div className="absolute left-2 top-2 h-4 w-4 rounded-sm bg-slate-700 ring-1 ring-white/20" />
      <div className="absolute right-3 top-3 flex gap-1">
        <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
        <span className="h-2 w-2 rounded-full bg-amber-400/80" />
      </div>
      <div className="pt-10">{children}</div>
    </div>
  )
}

const screens = {
  education: [
    ['Daily Verses', 'Lectures · Tests · Attendance'],
    ['Course: Flutter 101', '12 lectures'],
    ['Quiz · Chapter 4', 'Due today'],
  ],
  vpn: [
    ['VPN Max', 'Protected'],
    ['United States', 'Connected'],
    ['Latency 42ms', 'Secure tunnel'],
  ],
  orders: [
    ['Prism OT', 'Floor · Live'],
    ['Cart · 6 items', 'Pending sync'],
    ['SKU 8821', 'In stock'],
  ],
  inventory: [
    ['Malik Impex', 'Stock'],
    ['Cartons 1,240', 'Updated'],
    ['Weekly report', 'Export CSV'],
  ],
  story: [
    ['Story Plannet', 'New tale'],
    ['Hero + forest', 'Generating…'],
    ['ChatGPT', 'Ready'],
  ],
  media: [
    ['View 4 You', 'Channel'],
    ['+128 subs', 'Today'],
    ['YouTube API', 'Synced'],
  ],
  ml: [
    ['Detect', 'Image ready'],
    ['Flask API', 'Inference'],
    ['Result', 'Returned'],
  ],
  shifts: [
    ['TaxiShift', 'Today'],
    ['08:00 – 16:00', 'On duty'],
    ['Report', '12 trips'],
  ],
  loan: [
    ['Apna Loan', 'Apply'],
    ['Application', 'In review'],
    ['Status', 'Pending'],
  ],
  industrial: [
    ['SerialEx', 'Line 1 · Live'],
    ['Print-read', 'OK'],
    ['TCP 9100', 'Connected'],
  ],
  firmware: [
    ['ESP32 GPIO', 'LG18 beam'],
    ['Pass 184ms', 'Count 42'],
    ['Serial', 'Stable'],
  ],
  water: [
    ['Smart Water', 'Live'],
    ['Sensors OK', 'Arduino'],
    ['Forecast', 'Next days'],
  ],
  waterBoard: [
    ['Arduino', 'Sampling'],
    ['Circuits', 'ADC live'],
    ['Firebase', 'Push'],
  ],
  printer: [
    ['Famjet M5', 'Ethernet'],
    ['192.168.1.50', 'Ready'],
    ['Payload', 'Variable'],
  ],
  label: [
    ['GS1 Label', 'Host'],
    ['QR + Data Matrix', 'Match'],
    ['Bluetooth / wired', 'Send'],
  ],
}

export default function PhoneMock({ tone, screen, kind = 'phone', tall = false }) {
  const rows = screens[screen] || screens.orders
  const boardRows = screens.waterBoard
  return (
    <div className={`relative flex items-end justify-center overflow-hidden bg-gradient-to-br ${tone} px-4 pb-3 pt-6 ${tall ? 'h-64' : 'h-56'}`}>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,white_0%,transparent_28%)] opacity-20" />
      {kind === 'desktop' && (
        <MiniDesktop>
          <PhoneUI rows={rows} />
        </MiniDesktop>
      )}
      {kind === 'device' && (
        <MiniBoard>
          <PhoneUI rows={rows} />
        </MiniBoard>
      )}
      {kind === 'dual' && (
        <div className="flex w-full items-end justify-center gap-3">
          <MiniBoard className="w-[46%]">
            <PhoneUI rows={boardRows} />
          </MiniBoard>
          <MiniPhone className="z-10" tilt="rotate-3">
            <PhoneUI rows={rows} />
          </MiniPhone>
        </div>
      )}
      {kind === 'phone' && (
        <>
          <MiniPhone className="absolute left-[12%] top-8 z-0 opacity-80" tilt="-rotate-12">
            <PhoneUI rows={rows} dim />
          </MiniPhone>
          <MiniPhone className="absolute right-[12%] top-8 z-0 opacity-80" tilt="rotate-12">
            <PhoneUI rows={rows.slice().reverse()} dim />
          </MiniPhone>
          <MiniPhone className="z-10" tilt="rotate-0">
            <PhoneUI rows={rows} />
          </MiniPhone>
        </>
      )}
    </div>
  )
}

function PhoneUI({ rows, dim }) {
  return (
    <div className={`space-y-1.5 px-2 ${dim ? 'opacity-70' : ''}`}>
      {rows.map(([title, sub], i) => (
        <div
          key={title}
          className={`rounded-lg px-2 py-1.5 ${i === 0 ? 'bg-white/15' : 'bg-white/8'}`}
        >
          <p className="truncate text-[8px] font-semibold text-white">{title}</p>
          <p className="truncate text-[7px] text-white/60">{sub}</p>
        </div>
      ))}
    </div>
  )
}
