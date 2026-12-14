import React, { useId } from 'react'
import { Glint, scatter } from './Sea'
import { Bonfire } from './Island'

function usePalette() {
  const prefix = 'sq' + useId().replaceAll(':','') + '-'
  return [name => prefix + name, name => 'url(#' + prefix + name + ')']
}

function Color({ id, stops, across=false }) {
  return <linearGradient id={id} x2={across ? 1 : 0} y2={across ? 0 : 1}>
    {stops.map((color, i) => <stop key={i} offset={i/(stops.length-1)} stopColor={color}/>)}
  </linearGradient>
}

function Light({ id, color }) {
  return <radialGradient id={id}>
    <stop stopColor={color}/><stop offset=".4" stopColor={color} stopOpacity=".48"/>
    <stop offset="1" stopColor={color} stopOpacity="0"/>
  </radialGradient>
}

function Palm({ x, y, size=1, angle=0, fill }) {
  return <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${size})`} fill={fill}>
    <path d="M-3 0Q-1-19 10-38Q2-18 2 0Z"/>
    <g transform="translate(9 -36)">
      {[[1,-32,.95],[1,5,1.18],[1,47,.81],[-1,-44,.72],[-1,-8,1.08],[-1,21,.83],[-1,62,.86]].map(([dir,a,s],i)=>
        <path key={i} transform={`scale(${dir*s} ${s}) rotate(${a})`} d="M-1 0Q10-13 22 3L17 0L16-2L16 0L12-1L10-4L10-1L5-2L4-3L4-1L0 1Z"/>
      )}
      <circle r="2.1"/>
    </g>
  </g>
}

const sleevePalettes = [
  ['#923545','#EF7052','#FFBA72','#FFEEAB','#FFCE7F','#ED714F','#7D3442','#3D263F'],
  ['#071F40','#14697C','#6CDED4','#ECFFDC','#6DDBCC','#137189','#0E3558','#091C37'],
  ['#372C70','#A768BB','#FDA6AD','#FFF5C9','#FFC1CA','#975DB2','#483771','#281C46'],
]

export function Sleeve({ variant=0, className }) {
  const [id, fill] = usePalette()
  const [high, low, horizon, sun, foam, bay, ridge, ink] = sleevePalettes[variant]
  const x = [58,38,48][variant], y = [39,22,37][variant]
  return <svg viewBox="0 0 90 90" className={className} aria-hidden="true">
    <defs>
      <Color id={id('sky')} stops={[high, low, horizon]}/>
      <Color id={id('water')} stops={[foam, bay, ridge]}/>
      <Light id={id('sun')} color={sun}/>
    </defs>
    <rect width="90" height="55" fill={fill('sky')}/>
    <circle cx={x} cy={y} r="34" fill={fill('sun')} opacity=".68"/>
    {scatter(25,911,(r,i)=><circle key={i} cx={r()*90} cy={r()*32} r={.19+r()*.45} fill={sun} opacity={.35+r()*.6}/>)}
    <Glint x={65} y={9} r={2.1}/><Glint x={24} y={17} r={1.9}/>
    {variant===1
      ? <path d="M40 12A10.5 10.5 0 1 0 48 27A9.7 9.7 0 0 1 40 12" fill={sun}/>
      : <circle cx={x} cy={y} r={variant===0 ? 15 : 10} fill={sun}/>}
    <path d="M2 31L38 28L30 30H47ZM58 21L74 19H90V21ZM29 36L55 35H65L56 36H40Z" fill={sun} opacity=".49"/>
    <path d="M0 29L13 34L19 32L28 38L31 37L45 46L56 45L73 37L77 39L90 33V54H0Z" fill={low} opacity=".75"/>
    <path d={variant === 2
      ? 'M0 32L6 30L14 36L27 23L37 39L42 38L52 46L68 25L77 36L85 29L90 31V54H0Z'
      : 'M0 37L12 39L28 47L40 48L48 52L57 50L68 49L81 42L90 40V54H0Z'}
      fill={ridge} opacity=".88"/>
    {variant===2 && <path d="M10 39L27 23L24 31L23 29L17 38L17 34ZM55 42L68 25L67 34L65 32ZM77 36L85 29L84 34Z" fill={horizon}/>}
    <rect y="53" width="90" height="37" fill={fill('water')}/>
    <ellipse cx={x} cy="56" rx="24" ry="19" fill={fill('sun')} opacity=".64"/>
    {scatter(39,13,(r,i)=>{
      const t=r()
      return <path key={i} d={`M${x-4+(r()-.5)*(12+t*28)} ${53+t*30}h${1+r()*11}`} stroke={sun} opacity={.8-t*.56} strokeWidth={.3+r()*.76} strokeLinecap="round"/>
    })}
    <path d="M0 40L8 45L19 47L25 52L40 54L0 55ZM90 43Q78 46 74 49L64 53L90 54Z" fill={ink}/>
    <path d="M0 61H14M2 66H19M76 58H90M61 69H82M78 75H89M9 73H32" stroke={foam} strokeWidth="1.2" strokeDasharray="9 2 1 1" opacity=".82"/>
    <path d="M0 77Q20 77 34 85Q60 88 90 72V90H0Z" fill={ink}/>
    {variant===1 ? <>
      <path d="M2 90L39 59H52L69 90" fill={ink}/>
      {[0,1,2,3,4,5].map(i=>{
        const t=(i/6)**1.65
        return <g key={i} transform={`translate(${39-t*37} ${59+t*31})`}>
          <path d={`M0 0H${13+t*54}`} stroke={bay} strokeWidth={.64+t}/>
          {i%2===0 && <path d={`M0 3v${-8-t*9}m${13+t*54} 0v${8+t*9}`} fill="none" stroke={ink} strokeWidth={1.6+t*2.5}/>}
        </g>
      })}
      <Palm x={76} y={80} size={1.36} angle={-26} fill={ink}/>
      <circle cx="24" cy="63" r="9" fill={fill('sun')}/><rect x="23" y="61" width="2" height="4" rx=".6" fill={sun}/>
    </> : <>
      <Palm x={6} y={81} size={variant===0 ? 1.56 : .71} fill={ink}/>
      <Palm x={15} y={81} size={variant===0 ? .82 : .46} angle={11} fill={ink}/>
      <Palm x={89} y={78} size={variant===0 ? .65 : 1.1} angle={-28} fill={ink}/>
      <path d="M34 18Q40 17 41 21Q43 16 48 16Q44 18 41 23Q38 19 34 18M47 12Q51 12 52 14Q54 11 58 11Q55 12 52 16Q50 13 47 12" fill={ink}/>
    </>}
  </svg>
}

const diaryPalettes = [
  ['#2C2233','#673B34','#BD6B31','#FFC572','#64373F','#241D31'],
  ['#092538','#0D494E','#138486','#78DDC4','#17485D','#082435'],
  ['#11182E','#1A2C53','#35579B','#8FB7EE','#29385E','#0D1A37'],
  ['#321E38','#743945','#CF6354','#FFB491','#66314A','#301B39'],
]

export function DiarySky({ mood=0, className, moon=true }) {
  const [id, fill] = usePalette()
  const [high, middle, low, glow, ridge, dark] = diaryPalettes[mood]
  return <svg className={className} viewBox="0 0 320 138" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <Color id={id('sky')} stops={[high,middle,low]}/>
      <Color id={id('water')} stops={[ridge,dark]}/>
      <Light id={id('horizon')} color={glow}/>
      <Light id={id('gold')} color="#FFC86D"/>
      <linearGradient id={id('shade')}><stop stopColor={high} stopOpacity=".8"/><stop offset=".59" stopColor={high} stopOpacity=".37"/><stop offset="1" stopColor={high} stopOpacity="0"/></linearGradient>
    </defs>
    <rect width="320" height="115" fill={fill('sky')}/>
    <ellipse cx="267" cy="111" rx="151" ry="80" fill={fill('horizon')}/>
    <path d="M187 72L234 67L226 69L261 67L211 72ZM251 57L284 53L279 55L320 51V55ZM70 82L124 81L148 77L139 80L169 80Z" fill={glow} opacity=".15"/>
    {moon&&<>
    <circle cx="277" cy="31" r="32" fill={fill('horizon')} opacity=".28"/>
    <path d="M280 18A13.5 13.5 0 1 0 289 39A13 13 0 0 1 280 18" fill="#FFEABF"/>
    </>}
    {scatter(66,29,(r,i)=><circle key={i} cx={r()*320} cy={r()*85} r={.22+r()**3*.8} fill={i%3 ? '#FFF1CA' : glow} opacity={.18+r()*.6}/>)}
    <Glint x={240} y={30} r={3.8}/><Glint x={304} y={18} r={2.2}/><Glint x={258} y={53} r={2.3}/>
    <path d="M0 96L23 100L48 96L82 104L102 99L119 104L153 103L182 107L219 100L227 101L248 95L269 99L300 84L320 83V116H0Z" fill={ridge} opacity=".54"/>
    <path d="M0 89L14 95L24 94L63 105L108 108L129 111L167 107L194 110L216 108L251 105L274 97L292 96L320 87V116H0Z" fill={ridge}/>
    <rect y="114" width="320" height="24" fill={fill('water')}/>
    <ellipse cx="221" cy="114" rx="104" ry="20" fill={fill('horizon')} opacity=".48"/>
    <path d="M0 91L25 100L42 101L63 110L93 111L116 115L0 119ZM320 99L305 96L280 100L274 105L253 106L237 112L200 115L320 119Z" fill={dark}/>
    <rect width="320" height="138" fill={fill('shade')}/>
    <Palm x={294} y={109} size={.98} angle={-31} fill={dark}/>
    <Palm x={304} y={107} size={.65} angle={-23} fill={dark}/>
    <Palm x={244} y={113} size={.47} angle={-22} fill={dark}/>
    <Palm x={61} y={110} size={.34} fill={dark}/>
    <Palm x={53} y={109} size={.48} angle={-20} fill={dark}/>
    {[[263,112,.98],[239,114,.45],[312,109,.8],[78,112,.58]].map(([x,y,s])=>
      <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
        <path d="M-13-10Q-5-13 0-19Q5-13 13-10L10-10V1H-10V-10Z" fill={dark}/>
        <rect x="-7" y="-9" width="14" height="7" fill="#FFB650"/>
        <path d="M-6-9H-2L-5-5L-4-2H-6M6-9H2L5-5L4-2H6" fill="#FFF1B4"/>
        <path d="M0-9V0M-13-10H13" stroke={dark} strokeWidth="1.6"/>
        <circle cy="-6" r="15" fill={fill('gold')} opacity=".59"/>
      </g>)}
    {scatter(32,221,(r,i)=>{
      const x=i%2 ? 231+r()*89 : r()*98, y=113-r()*4
      return <g key={i}><circle cx={x} cy={y} r={2+r()*5} fill={fill('gold')} opacity=".64"/><circle cx={x} cy={y} r={.36+r()*.8} fill="#FFE8A1"/></g>
    })}
    {scatter(44,38,(r,i)=>{
      const x= i%3 ? 179+r()*128 : 20+r()*116
      return <path key={i} d={`M${x} ${116+r()*21}h${1+r()*14}`} stroke={i%3===0 ? '#FFCD7B' : glow} strokeWidth={.4+r()*.82} opacity={.1+r()*.46} strokeLinecap="round"/>
    })}
  </svg>
}

function Microphone({ fill }) {
  return <>
    <ellipse cx="56" cy="83.5" rx="28" ry="5" fill="#07172b" opacity=".62"/>
    <rect x="52" y="58" width="8" height="23" rx="3" fill={fill('gold')}/>
    <path d="M36 81Q36 75.5 56 75.5T76 81V84.5Q59 90.5 36 84.5Z" fill={fill('gold')}/>
    <ellipse cx="56" cy="80" rx="19" ry="4.2" fill={fill('teal')}/>
    <ellipse cx="56" cy="78" rx="7" ry="2.2" fill={fill('gold')}/>
    <g transform="rotate(12 56 37)">
      <rect x="37" y="8" width="38" height="50" rx="19" fill={fill('teal')} stroke="#d9fff6" strokeOpacity=".45" strokeWidth="1.1"/>
      <path d="M40 30Q40 13 55 11Q43 15 40 30" fill="white" opacity=".75"/>
      <rect x="51" y="14" width="10" height="39" rx="5" fill={fill('gold')}/>
      {[21,27,33,39,45].map((y,i) => <path key={y} d={`M${i===0||i===4 ? 43 : 40} ${y}H49M63 ${y}H${i===0||i===4 ? 69 : 72}`} stroke="#0a3b45" strokeOpacity=".82" strokeWidth="3.1" strokeLinecap="round"/>)}
      <rect x="53" y="24" width="6" height="18" rx="3" fill="#0b5561" opacity=".88"/>
      <path d="M56 27L57 32L59 33L57 34L56 39L55 34L53 33L55 32Z" fill="#FFFFD3"/>
    </g>
    <path d="M32 35V42A24 24 0 0 0 80 42V35" fill="none" stroke={fill('gold')} strokeWidth="5.4" strokeLinecap="round"/>
    <path d="M30 35V42A26 26 0 0 0 82 42V35" fill="none" stroke="#FFDF96" strokeOpacity=".55" strokeWidth=".8"/>
    {[32,80].map(x=><g key={x}>
      <circle cx={x} cy="35" r="5" fill={fill('gold')}/>
      <circle cx={x} cy="35" r="2.3" fill="#9e5128"/>
      <circle cx={x-1.2} cy="33.5" r="1.2" fill="#fff7d4" opacity=".7"/>
    </g>)}
    <path d="M21 29Q16 36 21 43M14 24Q6 36 14 48M91 29Q96 36 91 43M98 24Q106 36 98 48" stroke="#7cf6e5" strokeOpacity=".85" strokeWidth="2.6" strokeLinecap="round" fill="none"/>
    {[[22,58,5.5],[33,14,3.2],[85,65,4.1],[96,56,2.5]].map(([x,y,r])=><g key={x}>
      <circle cx={x} cy={y} r={r} fill={fill('teal')}/>
      <circle cx={x-r*.3} cy={y-r*.35} r={r*.3} fill="white" opacity=".9"/>
    </g>)}
  </>
}

function Journal({ fill }) {
  return <>
    <ellipse cx="48" cy="83" rx="33" ry="4.5" fill="#07172b" opacity=".52"/>
    <g transform="rotate(-9 51 50)">
      <path d="M25 16H80A9 9 0 0 1 89 25L88 29H33Z" fill="#a86231"/>
      <path d="M24 16H81C66 21 86 58 73 75Q71 81 65 81H12Q25 80 19 43Q12 16 24 16" fill={fill('parchment')} stroke="#fff4d1" strokeOpacity=".5" strokeWidth="1.2"/>
      <path d="M32 24H67M28 30H58M26 57H49M26 63H42" stroke="#c28046" strokeOpacity=".75" strokeWidth="1.6" strokeLinecap="round"/>
      <path d="M24 45Q31 37 36 44Q41 53 47 45Q51 41 55 44M27 48Q33 45 36 49Q42 55 50 49" stroke="#cf743d" strokeOpacity=".85" strokeWidth="1.6" fill="none" strokeLinecap="round"/>
      <circle cx="43" cy="39" r="4.8" fill="#f79140"/>
      <path d="M10 69H59Q57 79 65 81H15Q8 81 10 69" fill={fill('roll')} stroke="#fff1cb" strokeOpacity=".5" strokeWidth="1"/>
      <path d="M35 69L34 86L40 81L45 87L46 69" fill="#c7442d"/>
      <circle cx="40" cy="67" r="8.3" fill="#dc552b"/>
      <circle cx="40" cy="67" r="5.5" fill="#f57f42"/>
      <path d="M40 62L41 66L45 67L41 68L40 72L39 68L35 67L39 66Z" fill="#fff2b5"/>
    </g>
    <path d="M53 65Q61 55 65 42L64 34L68 39C68 28 77 19 83 18L82 24Q88 14 103 7Q102 29 97 35L89 37L96 38Q91 49 82 53L76 52L80 55Q69 61 61 61Z" fill={fill('quill')} stroke="#d9fff5" strokeOpacity=".45" strokeWidth="1"/>
    <path d="M59 61Q76 44 102 8Q93 24 82 45L77 51L80 55Q69 61 59 61" fill="#0a6376" opacity=".62"/>
    <path d="M54 66Q84 38 99 13M67 53L69 42M71 50L82 45M78 41L80 30M87 30L95 25" fill="none" stroke="#e4ffea" strokeOpacity=".88" strokeWidth="1.8" strokeLinecap="round"/>
    <path d="M48 71L53 61L58 65Z" fill={fill('gold')}/>
  </>
}

function Vinyl({ fill }) {
  return <g transform="rotate(-11 56 47)">
    <ellipse cx="47" cy="83" rx="34" ry="4.5" fill="#061222" opacity=".56"/>
    <circle cx="72" cy="50" r="33" fill="#0b1328" stroke="#98a2c4" strokeOpacity=".45" strokeWidth="1.1"/>
    {[14,17,19,22,26,28,30].map(r=><circle key={r} cx="72" cy="50" r={r} fill="none" stroke="#364666" strokeWidth=".85"/>)}
    <path d="M72 50L86 21Q97 27 101 37ZM72 50L82 80Q92 77 97 69Z" fill="#b7d8ff" opacity=".26"/>
    <circle cx="72" cy="50" r="12" fill={fill('roll')}/>
    <circle cx="72" cy="50" r="9" fill="#eb6442"/>
    <circle cx="72" cy="50" r="3.1" fill="#17203d"/>
    <rect x="11" y="17" width="63" height="67" rx="5" fill="#070d1b" opacity=".52"/>
    <rect x="6" y="13" width="65" height="66" rx="4" fill="#ffe2a8" stroke="#f0ab73" strokeOpacity=".6"/>
    <svg x="8" y="15" width="61" height="61" viewBox="0 0 90 90"><Sleeve variant={0}/></svg>
    <path d="M9 15L68 16M10 16V76" fill="none" stroke="#fffedd" strokeLinecap="round" opacity=".55"/>
    <path d="M87 29V14L100 12V25M87 20L100 18" stroke={fill('gold')} strokeWidth="2.8" strokeLinejoin="round" fill="none"/>
    <ellipse cx="83.5" cy="29" rx="4.8" ry="3.5" fill={fill('gold')}/>
    <ellipse cx="96.5" cy="25" rx="4.8" ry="3.5" fill={fill('gold')}/>
  </g>
}

const sparkles = {
  voice: [[18,17,4],[83,15,6],[30,73,3]],
  journal: [[13,23,5],[60,8,3],[94,60,5]],
  music: [[19,13,5],[99,68,3.5],[78,77,2]],
  camp: [[38,13,4],[92,15,3.5],[10,50,2]],
}

export function CreationArt({ type='voice', className }) {
  const [id, fill] = usePalette()
  return <svg viewBox="0 0 112 94" className={className} aria-hidden="true">
    <defs>
      <Color id={id('gold')} across stops={['#AF562C','#FFCC72','#FFF2AA','#D78039','#FFCD68','#984122']}/>
      <Color id={id('teal')} across stops={['#146A77','#85F2DB','#43D9CA','#1EADA9','#0D5A73']}/>
      <Color id={id('roll')} stops={['#F9AA4F','#FFF0B4','#CF7432']}/>
      <Color id={id('parchment')} stops={['#FFDC93','#FFF5CE','#FFDA95','#EDAA65']}/>
      <Color id={id('quill')} stops={['#CCFFF4','#56E4CE','#159EA2','#134E65']}/>
      <Light id={id('halo')} color={type==='voice' ? '#25F4DA' : '#FFA03C'}/>
    </defs>
    <ellipse cx="56" cy="47" rx="56" ry="47" fill={fill('halo')} opacity=".31"/>
    {type==='voice' && <Microphone fill={fill}/>}
    {type==='journal' && <Journal fill={fill}/>}
    {type==='music' && <Vinyl fill={fill}/>}
    {type==='camp' && <svg x="-8" y="0" width="128" height="95" viewBox="0 0 140 104"><Bonfire/></svg>}
    {sparkles[type].map(([x,y,r])=><Glint key={x} x={x} y={y} r={r} delay={-x/20}/>)}
  </svg>
}
