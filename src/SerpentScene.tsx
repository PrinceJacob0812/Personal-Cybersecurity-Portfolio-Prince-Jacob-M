export default function SerpentScene() {
  const neck = 'M218 91 C184 112 137 132 133 177 C128 219 182 250 261 297 L289 272 C225 238 174 203 177 178 C180 150 229 134 257 108 Z'
  const back = 'M79 218 C100 195 160 190 225 192 C299 193 356 211 369 237 C389 274 340 306 247 311 C164 315 86 297 65 264 C54 247 63 229 79 218 Z M111 235 C102 247 137 265 201 272 C272 280 333 266 337 247 C342 229 285 215 220 213 C165 211 123 220 111 235 Z'
  const front = 'M66 246 C91 270 155 286 231 282 C307 278 349 257 368 232 C380 251 365 279 342 294 C307 318 249 327 182 321 C120 316 77 299 65 277 C58 265 60 255 66 246 Z'
  const hood = 'M213 83 C192 63 170 63 149 78 C127 94 115 121 109 147 C102 171 115 196 139 209 C137 185 149 163 169 148 C189 131 217 120 240 105 C232 97 223 89 213 83 Z'
  const head = 'M202 89 C211 76 228 65 247 64 C266 64 279 76 290 82 L316 91 Q324 95 319 103 Q315 110 300 111 L278 113 C263 121 247 125 231 120 L212 111 Q200 103 202 89 Z'
  return <svg className="shinzo-illustration" viewBox="0 0 440 350" role="img" aria-label="Illustrated black cobra with a flared violet hood, coiled scales and flickering purple lightning">
    <defs>
      <linearGradient id="sz-body" x1="0" y1="0" x2=".7" y2="1">
        <stop stopColor="#d6a4ff"/><stop offset=".12" stopColor="#7131b4"/><stop offset=".35" stopColor="#241238"/><stop offset=".62" stopColor="#100c1b"/><stop offset=".86" stopColor="#482468"/><stop offset="1" stopColor="#a251e2"/>
      </linearGradient>
      <linearGradient id="sz-hood" x1="0" y1="0" x2="1" y2=".8">
        <stop stopColor="#6a2ca5"/><stop offset=".22" stopColor="#301348"/><stop offset=".52" stopColor="#100d1c"/><stop offset=".8" stopColor="#49206e"/><stop offset="1" stopColor="#b66cf4"/>
      </linearGradient>
      <linearGradient id="sz-head" x1=".15" y1="0" x2=".6" y2="1">
        <stop stopColor="#e3bbff"/><stop offset=".17" stopColor="#8744c6"/><stop offset=".37" stopColor="#2d1645"/><stop offset=".72" stopColor="#120e1c"/><stop offset="1" stopColor="#63318e"/>
      </linearGradient>
      <linearGradient id="sz-belly" x1="0" y1="0" x2="1" y2=".7">
        <stop stopColor="#c487ff"/><stop offset=".3" stopColor="#7137a9"/><stop offset=".7" stopColor="#39204f"/><stop offset="1" stopColor="#a45ee7"/>
      </linearGradient>
      <radialGradient id="sz-aura">
        <stop stopColor="#7432c6" stopOpacity=".36"/><stop offset=".68" stopColor="#55208e" stopOpacity=".16"/><stop offset="1" stopColor="#25123d" stopOpacity="0"/>
      </radialGradient>
      <pattern id="sz-scales" width="17" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(-12)">
        <path d="M-8.5 0 Q-4 6 0 6 Q4 6 8.5 0 Q13 6 17 6 Q21 6 25.5 0 M0 6 Q4 12 8.5 12 Q13 12 17 6" fill="none" stroke="#bf80ff" strokeOpacity=".43" strokeWidth="1.15"/>
        <path d="M1 2 L4 4 M10 8 L13 10" stroke="#e9c7ff" strokeOpacity=".25" strokeWidth="1"/>
      </pattern>
      <clipPath id="sz-neck-clip"><path d={neck}/></clipPath>
      <clipPath id="sz-hood-clip"><path d={hood}/></clipPath>
      <filter id="sz-glow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="3"/></filter>
    </defs>
    <ellipse cx="220" cy="177" rx="206" ry="170" fill="url(#sz-aura)"/>
    <g className="sz-halo" fill="none" stroke="#a854f5">
      <ellipse cx="218" cy="192" rx="173" ry="122" strokeOpacity=".22" strokeWidth="1"/>
      <path d="M48 208 A173 122 0 0 1 177 72 M283 306 A173 122 0 0 0 388 214" strokeOpacity=".58" strokeWidth="2" strokeDasharray="22 10 3 12"/>
    </g>
    <g className="sz-electric" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M44 176 L65 164 59 151 85 141 79 127 107 114 M322 140 L344 127 337 115 364 102 358 89 390 75 M330 206 L351 194 347 183 377 173 370 161 396 151" stroke="#aa48ff" strokeWidth="7" filter="url(#sz-glow)"/>
      <path d="M44 176 L65 164 59 151 85 141 79 127 107 114 M322 140 L344 127 337 115 364 102 358 89 390 75 M330 206 L351 194 347 183 377 173 370 161 396 151" stroke="#d9a0ff" strokeWidth="1.8" strokeDasharray="45 8 12 5"/>
    </g>
    <ellipse cx="219" cy="316" rx="145" ry="13" fill="#090611" opacity=".75"/>
    <g className="sz-creature" strokeLinejoin="round" strokeLinecap="round">
      <path d={back} fill="url(#sz-body)" fillRule="evenodd" stroke="#10091c" strokeWidth="5"/>
      <path d={back} fill="url(#sz-scales)" fillRule="evenodd" opacity=".8"/>
      <path d="M79 225 C116 192 270 187 336 219" fill="none" stroke="#c082ff" strokeWidth="2" opacity=".75"/>
      <path d="M329 238 C350 222 362 208 355 194 C376 210 368 229 354 247 L337 259 Z" fill="url(#sz-body)" stroke="#190d28" strokeWidth="3"/>
      <path d="M337 239 Q365 215 355 198" fill="none" stroke="#c486ff" strokeWidth="2"/>
      <path d={hood} fill="url(#sz-hood)" stroke="#11091c" strokeWidth="5"/>
      <g clipPath="url(#sz-hood)" fill="none">
        <path d="M139 205 Q108 139 150 83 M143 198 Q119 126 165 73 M150 183 Q134 110 181 70 M158 167 Q150 100 195 75 M171 150 Q171 96 206 80 M185 136 Q190 96 218 85 M202 124 Q209 102 230 93" stroke="#120d23" strokeWidth="8"/>
        <path d="M139 205 Q108 139 150 83 M143 198 Q119 126 165 73 M150 183 Q134 110 181 70 M158 167 Q150 100 195 75 M171 150 Q171 96 206 80 M185 136 Q190 96 218 85 M202 124 Q209 102 230 93" stroke="#9b54d6" strokeWidth="2.8"/>
        <path d="M114 145 Q133 87 162 77 M120 157 Q137 102 170 84" stroke="#e3abff" strokeWidth="1.5" opacity=".8"/>
      </g>
      <path d={hood} fill="none" stroke="#b767f0" strokeWidth="2.3"/>
      <path d={neck} fill="url(#sz-body)" stroke="#110a20" strokeWidth="5"/>
      <path d={neck} fill="url(#sz-scales)" opacity=".87"/>
      <g clipPath="url(#sz-neck-clip)">
        <path d="M247 105 C212 133 163 148 159 180 C154 212 210 246 277 282" fill="none" stroke="#160e25" strokeWidth="22"/>
        <path d="M247 105 C212 133 163 148 159 180 C154 212 210 246 277 282" fill="none" stroke="url(#sz-belly)" strokeWidth="17"/>
        <path d="M247 105 C212 133 163 148 159 180 C154 212 210 246 277 282" fill="none" stroke="#251331" strokeWidth="17" strokeDasharray="1.8 7"/>
      </g>
      <path d="M216 96 C181 117 141 140 138 176 C135 195 147 212 168 225" fill="none" stroke="#c07fff" strokeWidth="2.3" opacity=".85"/>
      <path d={front} fill="url(#sz-body)" stroke="#120b21" strokeWidth="5"/>
      <path d={front} fill="url(#sz-scales)" opacity=".95"/>
      <path d="M67 247 C99 276 163 288 231 283 C303 279 348 258 366 235" fill="none" stroke="#d39aff" strokeWidth="2.5"/>
      <path d="M83 289 Q162 329 283 311" fill="none" stroke="#7837ae" strokeWidth="2"/>
      <g className="sz-tongue">
        <path d="M308 101 Q329 101 344 94 Q352 91 360 94 M343 95 Q350 102 360 103" fill="none" stroke="#d46dff" strokeWidth="2.5"/>
      </g>
      <path d={head} fill="url(#sz-head)" stroke="#140b20" strokeWidth="4"/>
      <path d="M206 88 Q222 69 247 68 Q265 69 279 81 L259 79 238 84 222 96 Z" fill="#7136a1" stroke="#b87cf1" strokeWidth="1.6"/>
      <path d="M213 88 L227 79 240 77 231 86 219 93 Z M239 75 L251 70 263 74 255 78 Z" fill="#bc83ed" opacity=".65"/>
      <path d="M237 94 Q248 80 264 82 L278 91 Q265 102 247 100 Z" fill="#160b25" stroke="#a963e9" strokeWidth="2"/>
      <path d="M245 94 Q255 84 268 89 Q261 98 250 98 Z" fill="#df9bff"/>
      <path d="M257 87 L260 92 257 98 255 93 Z" fill="#230d34"/>
      <path d="M249 90 L253 88" stroke="#fff0ff" strokeWidth="2"/>
      <path d="M279 87 L292 91 308 96 295 97 283 93 Z" fill="#7a3ca3" stroke="#a05cd3" strokeWidth="1"/>
      <ellipse cx="306" cy="95" rx="3.4" ry="1.9" fill="#160c22"/>
      <path d="M232 109 Q249 116 270 107 Q288 103 315 103" fill="none" stroke="#0e0818" strokeWidth="3"/>
      <path d="M240 113 Q259 119 279 111 L300 109" fill="none" stroke="#a75dd6" strokeWidth="1.6"/>
      <path d="M287 106 L284 114 291 106" fill="#e2b8ff" stroke="#3e2357" strokeWidth="1"/>
    </g>
    <g className="sz-sparks" fill="#dfafff">
      <path d="M93 103 l2 -6 2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 Z M359 133 l1.5 -5 1.5 5 5 1.5 -5 1.5 -1.5 5 -1.5 -5 -5 -1.5 Z"/>
      <circle cx="116" cy="82" r="1.8"/><circle cx="331" cy="66" r="1.6"/><circle cx="383" cy="209" r="1.4"/>
    </g>
  </svg>
}
