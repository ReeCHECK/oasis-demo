import React,{useId} from 'react'

function usePrefix(tag){
  return tag+useId().replace(/[^a-zA-Z0-9_-]/g,'')
}

export function TabIslandIcon({active,className}){
  const p=usePrefix('ti')
  return <svg className={className} viewBox="0 0 32 32" width="24" height="24" aria-hidden="true">
    <defs>
      <radialGradient id={p+'w'} cx=".45" cy=".35" r=".7">
        <stop stopColor={active?'#7af5e8':'#5bb7c4'}/><stop offset="1" stopColor={active?'#178a9c':'#234d68'}/>
      </radialGradient>
      <linearGradient id={p+'g'} x2="0" y2="1">
        <stop stopColor={active?'#8ee862':'#619c68'}/><stop offset="1" stopColor={active?'#389943':'#315f4a'}/>
      </linearGradient>
      <linearGradient id={p+'s'} x2="0" y2="1">
        <stop stopColor={active?'#ffe8ad':'#c9b798'}/><stop offset="1" stopColor={active?'#e0a55c':'#8a7860'}/>
      </linearGradient>
    </defs>
    <ellipse cx="16" cy="24.5" rx="13" ry="4.6" fill={`url(#${p}w)`} opacity={active?1:.72}/>
    <ellipse cx="16" cy="24.2" rx="11.2" ry="3.4" fill="none" stroke={active?'#c8fff7':'#8ec8d4'} strokeWidth=".9" strokeDasharray="10 4 6 3" opacity=".75"/>
    <path d="M6.5 23.2Q9 18 16 17.5Q23 18 25.5 23.2Q22 25.8 16 25.8Q10 25.8 6.5 23.2Z" fill={`url(#${p}s)`}/>
    <path d="M8.5 21.8Q10.8 15.8 16 15.4Q21.2 15.8 23.5 21.8Q19.5 23.5 16 23.5Q12.5 23.5 8.5 21.8Z" fill={`url(#${p}g)`}/>
    <path d="M13 18.8Q13.4 13.5 11.4 9.5" stroke={active?'#b9733b':'#7e5d45'} strokeWidth="2.3" strokeLinecap="round" fill="none"/>
    <path d="M11.3 9.5Q7 7.6 4.8 11.5Q8.4 10.6 11.3 9.5ZM11.3 9.5Q10.5 5.3 15.6 5.6Q13.1 7.8 11.3 9.5ZM11.3 9.5Q15.8 8.3 17.6 12.2Q14.2 11.1 11.3 9.5Z" fill={active?'#6cd65b':'#558c5f'}/>
    <path d="M19.8 19.6L20.8 10.8H23.6L24.6 19.6Z" fill={active?'#fff4dc':'#cad6e0'}/>
    <path d="M20.3 14.5H24.1L24.3 16.6H20.1Z" fill={active?'#ef6348':'#9c625b'}/>
    <path d="M19.6 10.8Q22.2 7.5 24.8 10.8Z" fill={active?'#e8563d':'#8f5752'}/>
    {active&&<circle cx="22.2" cy="11.6" r="2.6" fill="#ffe68c" opacity=".85"/>}
  </svg>
}

export function TabSquareIcon({active,className}){
  const p=usePrefix('ts')
  return <svg className={className} viewBox="0 0 32 32" width="24" height="24" aria-hidden="true">
    <defs>
      <radialGradient id={p+'b'} cx=".32" cy=".24" r=".78">
        <stop stopColor={active?'#b8fff5':'#9ec4d8'}/><stop offset=".55" stopColor={active?'#38c9c2':'#4e7a96'}/><stop offset="1" stopColor={active?'#126182':'#223c54'}/>
      </radialGradient>
    </defs>
    <circle cx="16" cy="16" r="11.2" fill={`url(#${p}b)`} stroke={active?'#d4fff8':'#8db3ca'} strokeWidth="1.2"/>
    <ellipse cx="16" cy="16" rx="14.2" ry="4.6" transform="rotate(-24 16 16)" fill="none" stroke={active?'#ffe399':'#9cb9cd'} strokeWidth="1.7" strokeLinecap="round" strokeDasharray="24 8"/>
    <path d="M16 8.5L18.4 13.8L23.5 16L18.4 18.2L16 23.5L13.6 18.2L8.5 16L13.6 13.8Z" fill={active?'#fff6d1':'#d8e7f2'}/>
    <circle cx="16" cy="16" r="2" fill={active?'#f07352':'#5b7f98'}/>
  </svg>
}

export function TabPublishIcon({className}){
  const p=usePrefix('tp')
  return <svg className={className} viewBox="0 0 44 44" width="34" height="34" aria-hidden="true">
    <defs>
      <linearGradient id={p+'c'} x2="0" y2="1">
        <stop stopColor="#fff8d6"/><stop offset=".5" stopColor="#ffd17a"/><stop offset="1" stopColor="#ee7f46"/>
      </linearGradient>
    </defs>
    <path d="M16 12C16 7 28 7 28 12" fill="none" stroke="#18434a" strokeWidth="2.4" strokeLinecap="round"/>
    <rect x="12" y="12" width="20" height="4" rx="2" fill="#1b4d54"/>
    <path d="M13 16H31Q36 24 31 32H13Q8 24 13 16Z" fill={`url(#${p}c)`} stroke="#19464d" strokeWidth="1.8" strokeLinejoin="round"/>
    <rect x="13.5" y="32" width="17" height="3.8" rx="1.9" fill="#1b4d54"/>
    <path d="M22 19.5V28.5M17.5 24H26.5" stroke="#11363d" strokeWidth="2.8" strokeLinecap="round"/>
  </svg>
}

export function TabChatIcon({active,className}){
  const p=usePrefix('tc')
  return <svg className={className} viewBox="0 0 32 32" width="24" height="24" aria-hidden="true">
    <defs>
      <linearGradient id={p+'m'} x1=".15" y1=".1" x2=".9" y2=".95">
        <stop stopColor={active?'#9ff8ea':'#8fb5ca'}/><stop offset=".55" stopColor={active?'#3ac5bc':'#527c96'}/><stop offset="1" stopColor={active?'#1a7c96':'#2c4b64'}/>
      </linearGradient>
    </defs>
    <path d="M6 14.5C6 9 10.6 5.5 16.5 5.5C22.6 5.5 27 9.1 27 14.5C27 19.8 22.6 23.4 16.5 23.4C14.7 23.4 13 23 11.5 22.3L6.6 25.2L8 20.3C6.7 18.7 6 16.7 6 14.5Z" fill={`url(#${p}m)`} stroke={active?'#d9fff8':'#98b9ce'} strokeWidth="1.15" strokeLinejoin="round"/>
    <path d="M11.5 14.2L16.5 10.8L21.6 14.2L16.5 16.5Z" fill={active?'#fff4cc':'#dbe8f2'}/>
    <path d="M12.3 15.2L16.5 17.4L20.8 15.2L19.4 18.3H13.7Z" fill={active?'#ffd280':'#aec5d6'}/>
  </svg>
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

export function TabPartyIcon({active,className}){
  const p=usePrefix('tpt')
  return <svg className={className} viewBox="0 0 32 32" width="24" height="24" aria-hidden="true">
    <defs>
      <radialGradient id={p+'fl'} cx=".45" cy=".35" r=".7">
        <stop stopColor={active?'#fff7a8':'#dbe6ee'}/><stop offset=".5" stopColor={active?'#ffa63d':'#8fa8ba'}/><stop offset="1" stopColor={active?'#e84f35':'#4e6a7e'}/>
      </radialGradient>
      <linearGradient id={p+'lg'} x2="1" y2="1">
        <stop stopColor={active?'#c47c45':'#6f8494'}/><stop offset="1" stopColor={active?'#6e3b22':'#3b5060'}/>
      </linearGradient>
    </defs>
    {active&&<ellipse cx="16" cy="22" rx="12" ry="5" fill="#ff9e3d" opacity=".28"/>}
    <path d="M7 24.5L25 20.5M7 20.5L25 24.5" stroke={`url(#${p}lg)`} strokeWidth="3.4" strokeLinecap="round"/>
    <path d="M16 5.5C21.5 10.2 24.2 15.2 22.8 19.6C21.5 23.2 18.8 24.6 16 24.6C13.2 24.6 10.5 23.2 9.2 19.6C7.8 15.2 10.5 10.2 16 5.5Z" fill={`url(#${p}fl)`}/>
    <path d="M16 11.8C18.6 14.6 19.6 17.5 18.8 20.2C18.2 21.8 17.1 22.6 16 22.6C14.9 22.6 13.8 21.8 13.2 20.2C12.4 17.5 13.4 14.6 16 11.8Z" fill={active?'#fff7bd':'#e4eef5'}/>
    <circle cx="9" cy="11" r="1.3" fill={active?'#ffe48f':'#8faab8'}/>
    <circle cx="23.5" cy="9.5" r="1.1" fill={active?'#8af7e8':'#8faab8'}/>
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

