import React, { memo, useId } from 'react'
import { colors } from './data'
import { Glint, Stars, scatter } from './Sea'
import { Island } from './Island'
import './panorama.css'

const night = {
  sky:['#0B1937','#172E54','#385985','#967493','#F59979','#FEC489'],
  sea:['#C88380','#326480','#147A83','#105064','#103248','#0B1C35'],
  light:'#FFB668', foam:'#63F9E1', dark:'#091B32',
  ridges:['#B27579','#715B79','#344562','#172E49'],
}
const morning = {
  sky:['#18557C','#3293B0','#61C7D6','#A8ECE1','#FFE6B7','#FFF3BC'],
  sea:['#FFEFA4','#5DD4C7','#2BC4BE','#188B9B','#116579','#0C384F'],
  light:'#FFF1A6', foam:'#D0FFF4', dark:'#0C3545',
  ridges:['#B2CED0','#7AABAF','#42848C','#1B5969'],
}

function Fade({ id, color, dim=.58 }) {
  return <radialGradient id={id}>
    <stop stopColor={color}/><stop offset=".3" stopColor={color} stopOpacity={dim}/>
    <stop offset="1" stopColor={color} stopOpacity="0"/>
  </radialGradient>
}

function Layers({ id, palette }) {
  return <linearGradient id={id} x2="0" y2="1">
    {palette.map((color,i)=><stop key={i} stopColor={color} offset={i/(palette.length-1)}/>)}
  </linearGradient>
}

function Silhouette({ x, y, angle=0, size, color }) {
  return <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${size})`} fill={color}>
    <path d="M-3 2Q-8-31 5-53Q-4-28 3 2Z"/>
    <g transform="translate(4 -50)">
      {[[1,-52,.69],[1,-20,1],[1,14,.95],[1,49,.83],[-1,-38,.92],[-1,-5,1.1],[-1,29,.77],[-1,68,.57]].map(([dir,a,s],i)=>
        <path key={i} transform={`scale(${dir*s} ${s}) rotate(${a})`} d="M-2 1Q18-18 36 5L31 2L28-2L28 1L23-1L22-5L21-2L16-3L14-6L14-3L8-2L6-4L6-1L-1 2Z"/>
      )}
      <circle r="3"/>
    </g>
  </g>
}

function Horizon({ day, fill, tint }) {
  const [h1,h2,h3,h4]=tint.ridges
  return <>
    <path d="M0 108L34 105L51 118L67 119L109 141L140 134L193 152L244 147L278 132L295 137L330 118L345 121L377 101L390 103V161H0Z" fill={h1} opacity=".62"/>
    <path d="M0 126L24 132L54 127L83 137L100 136L118 147L153 151L230 156L257 149L288 147L322 132L337 135L367 121L390 127V161H0Z" fill={h2}/>
    <path d="M0 118L7 121L18 120L45 134L68 135L87 146L101 144L126 153L149 155L166 160L268 158L292 151L315 148L336 137L365 132L390 121V161H0Z" fill={h3}/>
    <path d="M0 144L31 143L43 150L64 150L89 157L127 160H0ZM390 139L362 141L344 151L316 152L289 160H390Z" fill={h4}/>
    <Silhouette x={10} y={152} size={1} angle={8} color={h4}/>
    <Silhouette x={29} y={152} size={.53} angle={-14} color={h4}/>
    <Silhouette x={76} y={157} size={.38} angle={7} color={h4}/>
    <Silhouette x={329} y={157} size={.54} angle={-23} color={h4}/>
    <Silhouette x={380} y={149} size={.94} angle={-13} color={h4}/>
    <Silhouette x={390} y={151} size={1.24} angle={3} color={h4}/>
    {[[48,155,.77],[67,157,.48],[351,157,.88],[371,153,.52]].map(([x,y,s])=>
      <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
        <path d="M-19-14Q-6-16 0-27Q8-17 19-14L14-13V0H-14V-13Z" fill={h4}/>
        <path d="M-11-12H11V-1H-11Z" fill={day ? '#D19566' : '#FFD26A'}/>
        <path d="M-11-12H-4L-9-6L-6-1H-11ZM11-12H5L8-6L6-1H11Z" fill="#FFECCA"/>
        <path d="M0-13V0" stroke={h4} strokeWidth="2"/>
        <path d="M-18-14H18" stroke={day ? '#CDA477' : '#E6814A'} strokeWidth="1.2"/>
        {!day && <ellipse cy="-7" rx="24" ry="16" fill={fill('gold')} opacity=".63"/>}
      </g>)}
    <path d="M0 151L18 149L59 155L78 155L89 159L123 161L0 165ZM390 141L373 151L332 157L316 157L301 161L390 166Z" fill={tint.dark}/>
    {!day && scatter(28,91,(r,i)=>{
      const x=i%2 ? r()*79 : 326+r()*64
      const y=157-r()*3-(Math.abs(x-195)-120)*.069
      return <g key={i} transform={`translate(${x} ${y})`}>
        <circle r={r()*6+2} fill={fill('gold')}/>
        <circle r={.55+r()*.76} fill="#FFF1B0"/>
      </g>
    })}
  </>
}

function Water({ day, fill, tint }) {
  return <>
    <rect y="160" width="390" height="160" fill={fill('water')}/>
    <ellipse cx="262" cy="162" rx="170" ry="41" fill={fill('dawn')} opacity=".49"/>
    <ellipse cx="195" cy="224" rx="209" ry="74" fill={fill('surf')} opacity=".8"/>
    <ellipse cx="195" cy="238" rx="169" ry="39" fill="#09233E" opacity=".51"/>
    <ellipse cx="194" cy="224" rx="157" ry="46" fill="none" stroke={tint.foam} strokeWidth="1.6" strokeDasharray="31 66 71 26 16 12 38 28 9 4" className="oa-ripple"/>
    <ellipse cx="193" cy="227" rx="171" ry="53" fill="none" stroke={tint.foam} strokeWidth="1.2" strokeDasharray="21 53 82 26 11 24 7 18" className="oa-ripple" style={{animationDelay:'-1.7s'}}/>
    {[23,48,344,366].map((x,i)=><g key={x} transform={`translate(${x} 161)`}><g className="oa-tide" style={{animationDelay:(-.7*i)+'s'}}>
      <ellipse cy="6" rx="18" ry="40" fill={fill('gold')} opacity={day ? .24 : .46}/>
      {scatter(12,x,(r,j)=><path key={j} d={`M${r()*10-9} ${j*2.8}h${r()*11+2}`} stroke={day?'#FFFACE':'#FFCA7E'} strokeLinecap="round" strokeWidth={.9+r()*.96} opacity={.9-j*.068}/>)}
    </g></g>)}
    {scatter(140,124,(r,i)=>{
      const x=r()*390, t=r()
      return <path key={i} d={`M${x} ${166+t*134}h${r()*(8+t*22)+1}`} stroke={i%4 ? tint.foam : tint.dark} strokeWidth={.52+r()*.83+t*.8} strokeLinecap="round" opacity={.11+r()*.4}/>
    })}
    {[[12,200],[41,222],[69,254],[112,270],[309,249],[340,238],[378,202],[353,190],[266,265]].map(([x,y],i)=>
      <g key={x}>
        <circle cx={x} cy={y} r={i%2 ? 9 : 6} fill={fill('surf')} opacity=".5"/>
        <Glint x={x} y={y} r={i%2 ? 2.7 : 4} color="#F3FFF4" delay={-i*.42}/>
      </g>)}
  </>
}

const Cove = memo(function Cove({ day }) {
  const prefix = 'cove'+useId().replaceAll(':','')
  const id = name=>prefix+name, fill = name=>'url(#'+id(name)+')'
  const tint=day ? morning : night
  return <svg viewBox="0 0 390 320" preserveAspectRatio="none">
    <defs>
      <Layers id={id('sky')} palette={tint.sky}/>
      <Layers id={id('water')} palette={tint.sea}/>
      <Fade id={id('dawn')} color={tint.light}/>
      <Fade id={id('gold')} color="#FFB743"/>
      <Fade id={id('surf')} color={tint.foam}/>
      <Fade id={id('moon')} color="#FFFFDC"/>
      <linearGradient id={id('edges')} x2="0" y2="1">
        <stop stopColor="#071729" stopOpacity={day ? '.48' : '.35'}/>
        <stop offset=".26" stopColor="#071729" stopOpacity="0"/>
        <stop offset=".76" stopColor="#091B31" stopOpacity="0"/>
        <stop offset="1" stopColor="#091B31" stopOpacity={day ? '.79' : '.99'}/>
      </linearGradient>
    </defs>
    <rect width="390" height="161" fill={fill('sky')}/>
    <ellipse cx="283" cy="153" rx="238" ry="92" fill={fill('dawn')} opacity=".72"/>
    <path d="M0 99L91 89L65 96L152 92L63 101ZM216 100L272 97L281 93L340 90L306 95L390 92V96ZM40 116L102 111L86 116L125 115L76 120Z" fill={day ? '#FFFBE4' : '#FFC8BF'} opacity={day ? .58 : .21}/>
    {!day && <>
      <Stars height={132} n={72} seed={124}/>
      <Glint x={93} y={71} r={3.6}/><Glint x={258} y={63} r={4.2} delay={-1.2}/>
      <Glint x={345} y={52} r={2.1}/><Glint x={36} y={87} r={2.9}/>
      <path d="M141 28L69 67L125 35Z" fill="#FFEBC3" opacity=".47"/>
      <circle cx="69" cy="67" r="1.7" fill="#FFF7DA"/>
    </>}
    <circle cx="306" cy="81" r="42" fill={fill('moon')} opacity={day ? .9 : .36}/>
    {day ? <circle cx="306" cy="81" r="17" fill="#FFFBE0"/> :
      <path d="M309 65A16.5 16.5 0 1 0 322 88A15.6 15.6 0 0 1 309 65" fill="#FFF0BD"/>}
    <path d="M41 82Q51 82 54 88Q56 82 65 80Q57 84 54 92Q49 85 41 82M68 74Q73 74 76 77Q79 73 84 73Q79 75 76 80Q72 76 68 74" fill={day?'#176285':'#223553'}/>
    <Water fill={fill} tint={tint} day={day}/>
    <Horizon fill={fill} tint={tint} day={day}/>
    <path d="M0 270L24 270L37 277L78 286L117 320H0ZM390 265L374 271L345 274L319 282L290 320H390Z" fill={tint.dark} opacity=".81"/>
    {[false,true].map(mirror=><g key={String(mirror)} transform={mirror?'translate(390 6) scale(-1 1)':undefined}>
      <path d="M-3 285V238Q12 241 15 262Q19 238 37 232Q35 260 24 268Q34 257 57 261Q48 275 30 280Z" fill={day?'#146563':'#123B4C'}/>
      <path d="M-3 290V248Q9 249 12 268Q17 255 31 252Q29 266 21 273Q42 264 69 271Q54 285 42 285Q63 278 87 295L110 320H0Z" fill={tint.dark}/>
      <path d="M0 256L11 274L4 268M12 275L26 259L15 274M29 276L54 273L35 278" fill={day?'#4EAD81':'#2B6364'}/>
    </g>)}
    <rect width="390" height="320" fill={fill('edges')}/>
  </svg>
})

// The backdrop can stretch to fill a different aspect ratio. The island has
// a separate SVG viewport so it keeps its proportions in the editor and ME.
export function Panorama({ me, lit=true, day=false, className='' }) {
  return <svg className={'oa-panorama '+className} width="100%" height="100%" aria-hidden="true">
    <Cove day={day}/>
    <svg x="11%" y="22%" width="78%" height="67%" viewBox="0 0 240 175">
      <Island look={me.look} variant={me.social} mood={colors[me.mood]} lit={lit} decor={me.decor}/>
    </svg>
  </svg>
}
