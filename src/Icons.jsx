import React,{useId} from 'react'

function usePrefix(tag){
  return tag+useId().replace(/[^a-zA-Z0-9_-]/g,'')
}

export function MiniLighthouseIcon({lit=true,size=20}){
  const p=usePrefix('ml')
  return <svg viewBox="0 0 28 28" width={size} height={size} aria-hidden="true">
    <defs>
      <radialGradient id={p+'g'}><stop stopColor="#ffe88c"/><stop offset="1" stopColor="#ffaa38" stopOpacity="0"/></radialGradient>
    </defs>
    {lit&&<circle cx="14" cy="9" r="10" fill={`url(#${p}g)`}/>}
    <path d="M9.5 24L11 11.5H17L18.5 24Q14 25.5 9.5 24Z" fill={lit?'#fff5e2':'#9cb3c7'}/>
    <path d="M10.4 16.5H17.6L17.9 19.5H10.1Z" fill={lit?'#eb5c43':'#5e768c'}/>
    <rect x="11.4" y="6.8" width="5.2" height="4.6" rx="1.2" fill={lit?'#ffdf78':'#2c4560'}/>
    <path d="M9.6 7.2Q14 2.4 18.4 7.2Z" fill={lit?'#e8563d':'#526b82'}/>
    <path d="M9.5 11.4H18.5" stroke="#4f2d2a" strokeWidth="1.4" strokeLinecap="round"/>
  </svg>
}

export function Compass3DIcon({size=26}){
  const p=usePrefix('cp')
  return <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true">
    <defs>
      <radialGradient id={p+'r'} cx=".32" cy=".24" r=".8">
        <stop stopColor="#fff3c4"/><stop offset=".55" stopColor="#f5b856"/><stop offset="1" stopColor="#b56228"/>
      </radialGradient>
      <radialGradient id={p+'f'} cx=".38" cy=".3" r=".75">
        <stop stopColor="#26647a"/><stop offset="1" stopColor="#0d2a42"/>
      </radialGradient>
    </defs>
    <circle cx="16" cy="16" r="13.2" fill={`url(#${p}r)`}/>
    <circle cx="16" cy="16" r="10.4" fill={`url(#${p}f)`} stroke="#ffe7a8" strokeWidth=".9"/>
    <path d="M16 7.8L18.7 16L16 14.5L13.3 16Z" fill="#ff6b4e"/>
    <path d="M16 24.2L18.7 16L16 17.5L13.3 16Z" fill="#e6f7f5"/>
    <circle cx="16" cy="16" r="2.1" fill="#ffe699"/>
  </svg>
}

export function WeatherBadgeIcon({mode='sunny',size=16}){
  const p=usePrefix('wb')
  if(mode==='sunny') return <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
    <defs><radialGradient id={p+'s'} cx=".35" cy=".3"><stop stopColor="#fff9cc"/><stop offset=".65" stopColor="#ffc94d"/><stop offset="1" stopColor="#f0892c"/></radialGradient></defs>
    <g stroke="#ffe07d" strokeWidth="2" strokeLinecap="round">
      <path d="M12 2.5V4.8M12 19.2V21.5M2.5 12H4.8M19.2 12H21.5M5.3 5.3L6.9 6.9M17.1 17.1L18.7 18.7M18.7 5.3L17.1 6.9M6.9 17.1L5.3 18.7"/>
    </g>
    <circle cx="12" cy="12" r="5.6" fill={`url(#${p}s)`}/>
  </svg>
  if(mode==='rain') return <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
    <defs><linearGradient id={p+'c'} x2="0" y2="1"><stop stopColor="#e5f0f8"/><stop offset="1" stopColor="#89a8bf"/></linearGradient></defs>
    <path d="M6.5 14.5H17.8A3.8 3.8 0 0 0 18.2 7A5.2 5.2 0 0 0 8.2 5.8A3.8 3.8 0 0 0 6.5 14.5Z" fill={`url(#${p}c)`}/>
    <path d="M8.5 17L7.3 20.5M12.5 17L11.3 20.5M16.5 17L15.3 20.5" stroke="#7fe3ff" strokeWidth="1.9" strokeLinecap="round"/>
  </svg>
  return <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
    <defs><radialGradient id={p+'m'} cx=".3" cy=".25"><stop stopColor="#fffce0"/><stop offset=".7" stopColor="#ffd97d"/><stop offset="1" stopColor="#e69d45"/></radialGradient></defs>
    <path d="M16.5 14.6A6.8 6.8 0 0 1 9.4 5.4A7.4 7.4 0 1 0 18.6 15A6.7 6.7 0 0 1 16.5 14.6Z" fill={`url(#${p}m)`}/>
    <circle cx="17.5" cy="6.2" r="1.2" fill="#fff7c2"/><circle cx="20" cy="9.5" r=".8" fill="#b8eaff"/>
  </svg>
}

export function PaperBoat3DIcon({size=42,sent=false,className}){
  const p=usePrefix('pb')
  return <svg className={`paper-boat-3d${sent?' is-sent':''} ${className||''}`} viewBox="0 0 64 52" width={size} height={Math.round(size*52/64)} aria-hidden="true">
    <defs>
      <radialGradient id={p+'w'} cx=".5" cy=".5" r=".5">
        <stop stopColor="#6cf2e4" stopOpacity=".5"/><stop offset="1" stopColor="#1b8096" stopOpacity="0"/>
      </radialGradient>
      <linearGradient id={p+'sailL'} x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#fffef5"/><stop offset=".6" stopColor="#ffeab8"/><stop offset="1" stopColor="#e8b86b"/>
      </linearGradient>
      <linearGradient id={p+'sailR'} x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#ffe8ad"/><stop offset=".65" stopColor="#e5a753"/><stop offset="1" stopColor="#b57130"/>
      </linearGradient>
      <linearGradient id={p+'hullL'} x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#fff7df"/><stop offset=".55" stopColor="#f5cb82"/><stop offset="1" stopColor="#d48e44"/>
      </linearGradient>
      <linearGradient id={p+'hullR'} x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#e09f4c"/><stop offset="1" stopColor="#9c5b24"/>
      </linearGradient>
    </defs>
    {/* Water shadow & ripple */}
    <ellipse cx="32" cy="43" rx="25" ry="6.5" fill={`url(#${p}w)`}/>
    <path d="M12 43.5Q32 48 52 43.5" stroke="#a6fff4" strokeOpacity=".55" strokeWidth="1.4" strokeLinecap="round" fill="none"/>
    {/* Back hull cavity */}
    <path d="M11 29L32 23L53 29L32 35Z" fill="#a86a2f"/>
    {/* Center origami sail */}
    <path d="M32 6L18 31L32 34Z" fill={`url(#${p}sailL)`}/>
    <path d="M32 6L46 31L32 34Z" fill={`url(#${p}sailR)`}/>
    {/* Front folded origami hull */}
    <path d="M6 27L32 33L25 42L14 40Z" fill={`url(#${p}hullL)`}/>
    <path d="M58 27L32 33L39 42L50 40Z" fill={`url(#${p}hullR)`}/>
    <path d="M14 40L32 33L50 40Q32 44 14 40Z" fill="#c9863e"/>
    {/* Crisp origami fold specular edges */}
    <path d="M32 6V34M6 27L32 33L58 27" stroke="#fffdf4" strokeOpacity=".82" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    {!sent&&<path d="M47 11L48.3 14.2L51.5 15.5L48.3 16.8L47 20L45.7 16.8L42.5 15.5L45.7 14.2Z" fill="#fff6bd"/>}
  </svg>
}

