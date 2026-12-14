import React,{useId} from 'react'

const colors={
  workshop:['#efffff','#92fff1','#45d9c4','#1676a2'],
  atoll:['#fff8ff','#efbbff','#af84ff','#6752dd'],
  gifts:['#fff7d9','#ffbc93','#ff7b86','#d74069'],
  safety:['#f4ffff','#94e9ff','#63b9ff','#3a67cd']
}

export function ProfileIcon({type}){
  const prefix='personal'+useId().replaceAll(':','')
  const [light,high,base,dark]=colors[type]
  const body='url(#'+prefix+')', edge='url(#'+prefix+'rim)'
  return <svg viewBox="0 0 64 64" aria-hidden="true" fill={body} strokeLinecap="round" strokeLinejoin="round">
    <defs>
      <radialGradient id={prefix} cx=".25" cy=".09" r=".96">
        <stop stopColor={light}/><stop offset=".32" stopColor={high}/><stop offset=".75" stopColor={base}/><stop offset="1" stopColor={dark}/>
      </radialGradient>
      <linearGradient id={prefix+'rim'} x2=".87" y2="1"><stop stopColor={light}/><stop offset=".55" stopColor={high}/><stop offset="1" stopColor={base}/></linearGradient>
    </defs>
    {type==='workshop'&&<g transform="rotate(-10 32 32)">
      <path d="M22 11Q31 14 42 11L46 27H19Z" fill={dark}/>
      <path d="M24 10C26 21 38 21 40 10L48 13L59 24Q61 27 58 30L52 35L47 32V50Q47 55 42 55H22Q17 55 17 50V32L12 35L5 29Q3 27 5 24L15 13Z" stroke={edge} strokeWidth="1.6"/>
      <path d="M21 12C25 25 39 25 43 12" stroke={light} strokeWidth="2" fill="none"/>
      <path d="M32 25Q33 34 41 35Q33 36 32 45Q31 36 23 35Q31 34 32 25" fill="#fff"/>
      <path d="M18 30V47M46 29L46 41" stroke={dark} opacity=".44" fill="none" strokeWidth="2"/>
    </g>}
    {type==='atoll'&&<g transform="rotate(-26 32 32)">
      <ellipse cx="32" cy="34" rx="29" ry="9" stroke={dark} strokeWidth="3" fill="none"/>
      <circle cx="32" cy="32" r="21" stroke={edge} strokeWidth="1.4"/>
      <path d="M3 34a29 9 0 0 0 58 0" fill="none" stroke={light} strokeWidth="3.8"/>
      <circle cx="12" cy="40" r="6" fill={edge}/><circle cx="55" cy="16" r="4" fill={high}/>
      <path d="M22 19Q29 13 38 16" fill="none" stroke="white" strokeWidth="2.5"/>
    </g>}
    {type==='gifts'&&<g transform="rotate(9 32 32)">
      <path d="M32 23C10 21 13 0 25 9Q31 14 32 23C54 21 51 0 39 9Q33 14 32 23Z" stroke={edge} fill="none" strokeWidth="5"/>
      <rect x="11" y="26" width="42" height="30" rx="7" stroke={edge}/>
      <path d="M12 29H52V38L12 35Z" fill={dark} opacity=".56"/>
      <rect x="7" y="19" width="50" height="14" rx="5" stroke={edge}/>
      <path d="M27 19H37V56H27Z" fill="#fff0be"/>
      <path d="M27 33H37V36H27" fill={base}/>
    </g>}
    {type==='safety'&&<g transform="rotate(8 32 32)">
      <path d="M9 19Q9 15 14 14Q24 12 32 6Q42 12 51 14Q55 15 55 19C54 41 46 51 32 58C16 51 10 42 9 19" stroke={edge} strokeWidth="2"/>
      <path d="M32 11Q38 16 50 19Q50 42 32 53" fill={dark} opacity=".24"/>
      <path d="M21 31L29 39L44 23" fill="none" stroke="white" strokeWidth="5.5"/>
      <path d="M13 24L14 18L25 14" stroke="#ffffffd6" strokeWidth="2" fill="none"/>
    </g>}
  </svg>
}
