export default function SerpentScene() {
  const body = 'M240 74 C193 45 127 52 85 94 C44 134 43 186 75 223 C110 265 180 278 252 273 C279 271 305 267 316 274 C328 283 292 296 239 297 C163 299 101 279 77 246 C85 287 153 324 247 325 C321 325 378 303 370 270 C361 232 303 228 249 240 C180 256 116 228 102 195 C87 161 107 126 143 109 C176 94 211 102 233 116 Z'
  return <svg className="shinzo-illustration dragon-illustration" viewBox="0 0 440 350" role="img" aria-label="Original violet cyber dragon with swept horns and a coiled armored body">
    <defs>
      <linearGradient id="sd-armor" x1="0" y1="0" x2=".8" y2="1">
        <stop stopColor="#cda2ff"/><stop offset=".15" stopColor="#6733a0"/><stop offset=".34" stopColor="#45235f"/><stop offset=".58" stopColor="#100c20"/><stop offset=".8" stopColor="#46216b"/><stop offset="1" stopColor="#a34ee9"/>
      </linearGradient>
      <linearGradient id="sd-edge" x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#f1d6ff"/><stop offset=".3" stopColor="#a864ff"/><stop offset=".64" stopColor="#522094"/><stop offset="1" stopColor="#d55cff"/>
      </linearGradient>
      <linearGradient id="sd-plate" x1="0" y1="0" x2=".7" y2="1">
        <stop stopColor="#b98af8"/><stop offset=".22" stopColor="#59308b"/><stop offset=".58" stopColor="#1b102e"/><stop offset=".86" stopColor="#34204e"/><stop offset="1" stopColor="#8e43ce"/>
      </linearGradient>
      <radialGradient id="sd-aura">
        <stop stopColor="#6f26bd" stopOpacity=".35"/><stop offset=".65" stopColor="#562294" stopOpacity=".19"/><stop offset="1" stopColor="#241039" stopOpacity="0"/>
      </radialGradient>
      <pattern id="sd-scales" width="22" height="15" patternUnits="userSpaceOnUse" patternTransform="rotate(-22)">
        <path d="M-11 0 L0 8 11 0 22 8 33 0 M0 8 L11 15 22 8" fill="none" stroke="#aa71e3" strokeOpacity=".62" strokeWidth="1.4"/>
        <path d="M2 3 L7 6 M13 10 L18 13" stroke="#e0b7ff" strokeOpacity=".22" strokeWidth="1"/>
      </pattern>
      <clipPath id="sd-body-clip"><path d={body}/></clipPath>
      <filter id="sd-bloom" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="3.5"/></filter>
    </defs>
    <ellipse cx="220" cy="174" rx="209" ry="171" fill="url(#sd-aura)"/>
    <g className="sd-orbit" fill="none" stroke="#a858f3">
      <circle cx="211" cy="176" r="142" strokeOpacity=".22"/>
      <path d="M69 176 A142 142 0 0 1 181 37 M337 241 A142 142 0 0 1 259 310" strokeWidth="2" strokeOpacity=".7" strokeDasharray="27 9 4 10"/>
      <circle cx="211" cy="176" r="153" strokeOpacity=".19" strokeDasharray="3 8"/>
    </g>
    <g className="sd-energy" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M37 191 L52 177 48 162 65 150 60 136 78 120 M344 142 L359 128 352 118 374 108 369 94 399 80 M351 215 L369 204 365 193 389 181 386 168 410 155" stroke="#a541ff" strokeWidth="8" filter="url(#sd-bloom)"/>
      <path d="M37 191 L52 177 48 162 65 150 60 136 78 120 M344 142 L359 128 352 118 374 108 369 94 399 80 M351 215 L369 204 365 193 389 181 386 168 410 155" stroke="#d6a0ff" strokeWidth="1.8" strokeDasharray="42 6 12 5"/>
    </g>
    <g className="sd-dragon" strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx="218" cy="322" rx="139" ry="10" fill="#090512" opacity=".8"/>
      <g fill="url(#sd-plate)" stroke="#1b0c30" strokeWidth="2.5">
        <path d="M75 124 L58 112 91 106 104 93 84 81 121 82 140 69 126 51 161 63 179 59 167 40 204 58 220 64 206 43 242 68 240 84 153 95 Z"/>
      </g>
      <path d={body} fill="url(#sd-armor)" stroke="#130a22" strokeWidth="5"/>
      <path d={body} fill="url(#sd-scales)"/>
      <g clipPath="url(#sd-body-clip)">
        <path d="M235 100 C172 64 100 105 87 155 C72 214 137 252 210 262 C267 271 312 246 340 268 C359 283 305 312 239 311 C168 314 111 291 81 258" fill="none" stroke="#150c26" strokeWidth="19"/>
        <path d="M235 100 C172 64 100 105 87 155 C72 214 137 252 210 262 C267 271 312 246 340 268 C359 283 305 312 239 311 C168 314 111 291 81 258" fill="none" stroke="#7e43b9" strokeWidth="13"/>
        <path d="M235 100 C172 64 100 105 87 155 C72 214 137 252 210 262 C267 271 312 246 340 268 C359 283 305 312 239 311 C168 314 111 291 81 258" fill="none" stroke="#29133f" strokeWidth="13" strokeDasharray="2 9"/>
        <path d="M225 71 C163 49 100 84 74 133 C48 190 91 238 150 252" fill="none" stroke="#d9aaff" strokeWidth="3"/>
        <path d="M116 237 C177 282 253 254 297 250 M108 284 C173 318 271 323 323 300" fill="none" stroke="#b667f8" strokeWidth="2"/>
        <g fill="url(#sd-plate)" stroke="#211037" strokeWidth="2">
          <path d="M89 116 Q101 104 115 100 L103 118 91 130 80 137 Z"/>
          <path d="M108 96 Q121 82 139 78 L127 94 112 107 100 113 Z"/>
          <path d="M133 78 Q149 67 167 65 L153 79 139 89 126 93 Z"/>
          <path d="M160 65 Q176 57 194 61 L180 72 162 79 149 82 Z"/>
          <path d="M187 60 Q205 59 219 67 L206 77 190 76 178 75 Z"/>
          <path d="M75 140 L91 126 87 146 73 165 66 166 Z"/>
          <path d="M66 171 L82 150 81 173 69 192 63 190 Z"/>
          <path d="M69 195 L83 177 89 199 82 215 73 211 Z"/>
          <path d="M83 218 L93 202 104 220 101 235 90 231 Z"/>
          <path d="M108 240 L118 227 136 240 137 254 123 251 Z"/>
          <path d="M146 256 L154 242 174 251 180 265 163 263 Z"/>
        </g>
      </g>
      <g transform="translate(242 96) scale(1.34) translate(-242 -96)">
      <path d="M240 75 C226 55 206 45 186 39 C208 57 211 72 219 84 L242 96 Z" fill="url(#sd-edge)" stroke="#25103c" strokeWidth="3"/>
      <path d="M251 77 C245 53 231 35 217 22 C225 44 226 61 230 76 L248 93 Z" fill="url(#sd-plate)" stroke="#b671ff" strokeWidth="2"/>
      <path d="M265 80 Q268 56 257 40 Q256 61 246 76 Z" fill="url(#sd-edge)" stroke="#54237f" strokeWidth="2"/>
      <path d="M219 83 L199 68 208 87 194 84 209 101 201 110 228 119 246 107 Z" fill="url(#sd-plate)" stroke="#2a1343" strokeWidth="3"/>
      <path d="M214 88 Q226 70 247 70 Q270 69 285 85 L302 98 322 107 Q330 113 324 120 L308 122 286 116 Q274 123 259 126 L234 121 Q218 113 212 101 Z" fill="url(#sd-armor)" stroke="#1b0b2b" strokeWidth="4"/>
      <path d="M218 89 Q233 73 251 75 Q266 76 279 88 L260 85 242 90 226 100 Z" fill="url(#sd-edge)" stroke="#603095" strokeWidth="2"/>
      <path d="M221 96 L234 86 250 80 239 91 229 98 Z" fill="#e1c2ff" opacity=".65"/>
      <path d="M238 100 Q248 87 263 89 L280 99 Q267 109 251 108 Z" fill="#140921" stroke="#a85ef6" strokeWidth="2.5"/>
      <path d="M247 100 Q257 91 270 98 Q262 105 251 105 Z" fill="#e5a5ff"/>
      <path d="M258 94 L261 99 258 105 256 100 Z" fill="#290b44"/>
      <path d="M250 97 L254 95" stroke="#fff0ff" strokeWidth="2"/>
      <path d="M278 91 L294 98 312 108 298 106 286 102 Z" fill="url(#sd-plate)" stroke="#9b56d3" strokeWidth="1.5"/>
      <ellipse cx="313" cy="111" rx="4" ry="2" fill="#13091e"/>
      <path d="M246 115 Q265 122 283 110 Q296 119 318 120 L309 130 291 131 275 142 260 153 263 134 248 131 Z" fill="url(#sd-plate)" stroke="#1a0b28" strokeWidth="3"/>
      <path d="M270 119 Q285 113 296 120 L310 124 300 129 281 130 266 139 Z" fill="#11091c"/>
      <path d="M286 117 L283 128 293 119 M305 121 L301 130 309 123 M273 135 L277 128 279 133" fill="#ead1ff" stroke="#a76ce0" strokeWidth="1"/>
      <path d="M260 149 Q273 134 291 133" fill="none" stroke="#c080ff" strokeWidth="2"/>
      <path d="M215 103 L232 108 241 118 M222 112 L238 117 M294 100 L303 105" fill="none" stroke="#bb75f3" strokeWidth="1.5"/>
      </g>
    </g>
    <g className="sd-spark" fill="#d69aff">
      <path d="M87 83 l2 -7 2 7 7 2 -7 2 -2 7 -2 -7 -7 -2 Z M370 147 l1.5 -5 1.5 5 5 1.5 -5 1.5 -1.5 5 -1.5 -5 -5 -1.5 Z"/>
      <circle cx="117" cy="49" r="2"/><circle cx="345" cy="65" r="1.6"/><circle cx="397" cy="233" r="1.7"/>
    </g>
  </svg>
}
