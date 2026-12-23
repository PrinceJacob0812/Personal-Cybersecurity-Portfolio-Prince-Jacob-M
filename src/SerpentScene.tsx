import type { PointerEvent } from 'react'

export default function SerpentScene() {
  const move = (event: PointerEvent<SVGSVGElement>) => {
    const r = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX-r.left)/r.width
    const y = (event.clientY-r.top)/r.height
    event.currentTarget.style.setProperty('--serpent-y', `${(x-.5)*12}deg`)
    event.currentTarget.style.setProperty('--serpent-x', `${(.5-y)*9}deg`)
    event.currentTarget.style.setProperty('--serpent-dx', `${(x-.5)*6}px`)
    event.currentTarget.style.setProperty('--serpent-dy', `${(y-.5)*6}px`)
  }
  const reset = (event: PointerEvent<SVGSVGElement>) => {
    for (const key of ['--serpent-y','--serpent-x']) event.currentTarget.style.setProperty(key,'0deg')
    for (const key of ['--serpent-dx','--serpent-dy']) event.currentTarget.style.setProperty(key,'0px')
  }
  return <svg className="shinzo-illustration dragon-illustration shinzo-interactive" viewBox="0 0 440 350" role="img" aria-label="SHINZO violet cyber serpent with glowing eyes and coiled scaled body" onPointerMove={move} onPointerLeave={reset} onPointerCancel={reset}>
    <defs>
      <radialGradient id="serpent-aura"><stop stopColor="#a34cff" stopOpacity=".42"/><stop offset="1" stopColor="#160b25" stopOpacity="0"/></radialGradient>
      <linearGradient id="serpent-metal" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#e2c1ff"/><stop offset=".25" stopColor="#8042bd"/><stop offset=".58" stopColor="#171020"/><stop offset=".82" stopColor="#54247e"/><stop offset="1" stopColor="#c17aff"/></linearGradient>
      <pattern id="serpent-scales" width="18" height="14" patternUnits="userSpaceOnUse"><path d="M0 0Q9 13 18 0M-9 7Q0 20 9 7M9 7Q18 20 27 7" fill="none" stroke="#d7aaff" strokeOpacity=".55" strokeWidth="1.4"/></pattern>
      <filter id="serpent-glow" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="7"/></filter>
    </defs>
    <ellipse cx="220" cy="178" rx="205" ry="166" fill="url(#serpent-aura)"/>
    <g className="sd-orbit" fill="none" stroke="#b76bff"><circle cx="220" cy="175" r="145" strokeOpacity=".28" strokeDasharray="3 9"/><path d="M80 176A140 140 0 0 1 190 39M350 220A140 140 0 0 1 265 310" strokeWidth="2" strokeOpacity=".8"/></g>
    <g className="sd-energy" fill="none" stroke="#c18aff" strokeLinecap="round" filter="url(#serpent-glow)"><path d="M42 165l22-13-7-17 25-12M350 92l18-12-5-16 25-12M360 245l23-10-4-18 23-12" strokeWidth="5"/></g>
    <g className="sd-dragon">
      <path d="M245 93C190 48 111 71 82 126C48 191 91 257 165 267C232 277 298 240 336 270C371 299 309 325 238 318C156 310 91 277 75 226" fill="none" stroke="#100a18" strokeWidth="39" strokeLinecap="round"/>
      <path d="M245 93C190 48 111 71 82 126C48 191 91 257 165 267C232 277 298 240 336 270C371 299 309 325 238 318C156 310 91 277 75 226" fill="none" stroke="url(#serpent-metal)" strokeWidth="32" strokeLinecap="round"/>
      <path d="M245 93C190 48 111 71 82 126C48 191 91 257 165 267C232 277 298 240 336 270C371 299 309 325 238 318C156 310 91 277 75 226" fill="none" stroke="url(#serpent-scales)" strokeWidth="28" strokeLinecap="round"/>
      <path d="M245 93C190 48 111 71 82 126C48 191 91 257 165 267C232 277 298 240 336 270" fill="none" stroke="#e3c4ff" strokeOpacity=".7" strokeWidth="2.5" strokeLinecap="round"/>
      <g transform="translate(232 72)">
        <path d="M20 37Q0 12 4 -13Q24 1 33 25L48 31Q67 7 91 2Q85 30 67 44Q94 48 112 70L89 82 57 79 30 89 7 72Z" fill="url(#serpent-metal)" stroke="#21102f" strokeWidth="4"/>
        <path d="M10 34Q22 14 43 18L65 34 51 47 27 50Z" fill="#241332" stroke="#b66cff" strokeWidth="2"/>
        <path d="M18 36l16-8 12 8-15 5Z" fill="#f0c9ff" className="serpent-eye"/><path d="M48 36l15-8 12 8-14 5Z" fill="#f0c9ff" className="serpent-eye"/>
        <path d="M34 34l3 8-3 7-3-7ZM65 34l3 8-3 7-3-7Z" fill="#210d32"/>
        <path d="M29 66Q51 78 76 65L91 73 72 87 43 90 22 78Z" fill="#160c20" stroke="#a85cf1" strokeWidth="2"/>
        <path d="M39 78l7 8 6-7 7 7 7-9" fill="none" stroke="#f0d7ff" strokeWidth="2"/>
        <path d="M23 26Q8 4 13 -10M78 27Q96 5 111 9" fill="none" stroke="#d4a0ff" strokeWidth="8" strokeLinecap="round"/>
      </g>
      <path d="M87 127l-22-19 31 4M99 111l-9-28 25 22M124 94l-2-28 20 22" fill="none" stroke="#c28aff" strokeWidth="5" strokeLinecap="round"/>
    </g>
    <g className="sd-spark" fill="#e3c2ff"><path d="M77 75l3-9 3 9 9 3-9 3-3 9-3-9-9-3ZM367 150l2-6 2 6 6 2-6 2-2 6-2-6-6-2Z"/><circle cx="345" cy="65" r="2"/><circle cx="112" cy="300" r="2"/></g>
  </svg>
}