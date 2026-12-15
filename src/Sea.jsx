import React, {memo, useId} from 'react'
import {TideIcon} from './TideArt'

export function scatter(n, seed, draw) {
  let s=seed
  const rand=()=> (s=s*16807%2147483647)/2147483647
  return Array.from({length:n},(_,i)=>draw(rand,i))
}

export function Glint({x=0,y=0,r=5,color='#fff5cd',delay=0}) {
  return <g transform={`translate(${x} ${y}) scale(${r/6})`} fill={color}>
    <path d="M0 -8 Q.5 -.6 5 0 Q.5 .5 0 8 Q-.5 .6 -5 0 Q-.5 -.6 0 -8Z" className="glint" style={{animationDelay:delay+'s'}}/>
  </g>
}

export const Stars=memo(function Stars({height=355,seed=6,n=165}) {
  return <g>{scatter(n,seed,(r,i)=>{
    let x=r()*390,y=r()*height,size=.22+r()**4*1.1
    return <circle key={i} cx={x} cy={y} r={size} opacity={.22+r()*.78} fill={i%5===0?'#ffda93':'#d3ebff'} className={i%6===0?'twinkle':''} style={{animationDelay:-r()*5+'s'}}/>
  })}</g>
})

export function Wordmark(){
  return <svg className="wordmark" viewBox="0 0 220 106" aria-label="Oasis" role="img">
    <defs>
      <linearGradient id="letters" x2="0" y2="1"><stop stopColor="#ffffec"/><stop offset=".67" stopColor="#fff2c4"/><stop offset="1" stopColor="#ffd08c"/></linearGradient>
    </defs>
    <g fill="url(#letters)" transform="translate(0 1) skewX(-6)">
      <path fillRule="evenodd" d="M66 16C41 9 10 42 17 69C21 84 36 89 51 80C73 68 89 31 72 19C70 18 68 17 66 16ZM66 20C77 26 65 63 46 76C37 82 29 82 28 71C25 51 48 14 66 20Z"/>
      <path d="M59 40C73 44 85 36 87 26C88 16 79 11 68 11C53 11 38 17 26 28C48 13 79 7 81 23C82 31 73 41 59 39Z"/>
      <path fillRule="evenodd" d="M104 48Q102 40 92 43C77 48 65 69 72 78Q80 87 96 66C89 88 107 82 120 63L119 60C107 74 98 83 103 68L114 44Q109 42 106 44ZM102 50C99 59 87 74 81 75C76 74 87 53 97 47Q102 44 102 50Z"/>
      <path id="letterS" d="M113 68C120 60 126 47 130 40C135 32 144 36 138 44Q136 47 133 48C133 57 146 66 134 76Q144 72 153 59L154 62C147 75 134 82 123 81C116 81 111 76 113 69Q115 65 118 67C115 70 117 77 122 77C132 76 127 60 129 50L115 71Z"/>
      <path d="M155 45Q160 42 165 45L154 70C149 84 165 69 172 58L173 62C158 86 139 88 144 70Z"/>
      <use href="#letterS" x="52"/>
      <path d="M42 96C94 78 154 95 190 87C150 101 99 84 42 96"/>
    </g>
    <Glint x={163} y={32} r={8}/><Glint x={176} y={19} r={3}/><Glint x={12} y={51} r={4}/><Glint x={202} y={71} r={4}/>
  </svg>
}

function Palm({x,y,s=1,lean=0,color='#102440'}) {
  return <g transform={`translate(${x} ${y}) rotate(${lean}) scale(${s})`} fill={color}>
    <path d="M-6 3 Q8 -49 -3 -99 Q14 -60 5 3Z"/>
    <g transform="translate(-2 -95)">
      {[[1,-39,.76],[1,-6,1.02],[1,24,.89],[1,59,.66],[-1,-51,.6],[-1,-19,.96],[-1,10,.91],[-1,44,.78]].map(([dir,rot,size],i)=>
        <g key={i} transform={`scale(${dir*size} ${size}) rotate(${rot})`}>
          <path d="M-2 1Q12 -19 36 -16L32 -13L39 -15Q58 -12 71 6L57 -1L54 -8L54 -2L47 -5L43 -11L43 -6L33 -7L31 -12L30 -7L24 -6L21 -10L21 -5L14 -3L12 -6L11 -2L7 1L5 -2L4 3Z"/>
          <path d="M-1 -1Q29 -27 63 -3Q31 -24 -1 -1" fill="#375376" opacity=".67"/>
        </g>)}
    </g>
    <circle cy="-94" r="6"/>
  </g>
}

function Glow({x,y,s=1}){
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r="11" fill="url(#amberLight)"/><circle r="1.65" fill="#ffeb9e"/>
    <circle r=".8" fill="white"/>
  </g>
}

function Cabin({x,y,s=1}){
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-22" y="-24" width="44" height="22" fill="url(#cabinGlow)"/>
    <path d="M-23 -22L-10 -22L-19 -9L-13 -3H-23M21 -21H15L18 -9L13 -3H21" fill="#ffdfad"/>
    <path d="M-23 -22H23V-18H-23ZM-25 -22V0H-22V-22ZM24 -22V0H21V-22ZM0 -22V0H-2V-22ZM-27 -2H27V1H-27Z" fill="#4b3641"/>
    <path d="M-32 -20Q-12 -29 0 -43Q14 -27 32 -20L13 -22L16 -20L-9 -21Z" fill="#112c47"/>
    <path d="M0 -43Q-2 -34 17 -22L9 -22ZM-1 -42L-19 -22L-25 -22Z" fill="#345364"/>
    <path d="M-32 -20L-9 -21L16 -20L12 -22L32 -20" stroke="#faaf69" fill="none"/>
    <Glow x={-20} y={-17} s={1.4}/><Glow x={18} y={-17} s={1.4}/>
  </g>
}

function Shore(){
  return <>
    <path d="M0 347Q34 316 72 342L99 334L112 337L123 333C165 329 166 359 191 353Q233 345 238 349Q272 328 311 340Q361 315 390 324V374H0Z" fill="#9f7c94" opacity=".72"/>
    <path d="M0 341Q33 313 86 351C108 350 131 335 152 354Q166 354 186 366Q227 364 267 349L282 353Q321 319 390 330V378H0Z" fill="#515578"/>
    <path d="M0 355Q60 346 86 358C118 358 135 361 162 368L254 367Q294 353 300 356Q325 334 341 341L390 318V373H0Z" fill="#2b4565"/>
    <path d="M0 369H390V844H0Z" fill="url(#sea)"/>
    <ellipse cx="199" cy="370" rx="190" ry="81" fill="url(#sunRoad)"/>
    <path d="M126 369H263" stroke="#ffd798" strokeWidth="1.4" opacity=".7"/>
    <g fill="#142d48">
      <path d="M0 322L12 328L25 325L45 346L60 344L80 362Q135 361 153 371L0 382Z"/>
      <path d="M235 372Q267 364 278 368Q294 360 310 362Q321 349 331 353L353 338L390 331V377Z"/>
    </g>
    <g fill="#ffe1a0">{scatter(72,41,(r,i)=><circle key={i} cx={i%2?110+r()*57:244+r()*51} cy={365+r()*4} r={.15+r()*.7}/>)}</g>
    <Palm x={112} y={368} s={.23} lean={-13}/><Palm x={104} y={368} s={.3} lean={8}/>
    <Palm x={264} y={371} s={.25} lean={-15}/>
    <Cabin x={87} y={370} s={.58}/><Cabin x={121} y={370} s={.31}/><Cabin x={277} y={370} s={.37}/>
    <Cabin x={333} y={371} s={.95}/>
    <g transform="translate(298 364)">
      <path d="M-5 0L-3 -28H3L5 0Z" fill="#ffe6bd"/><path d="M0 0V-26H3L5 0" fill="#926e72"/>
      <path d="M-6 -27V-29H6V-27ZM-5 -36L0 -42L5 -36ZM-4 -19L4 -22L4 -17L-4 -14" fill="#2b324e"/>
      <path d="M-3 -36V-29H3V-36Z" fill="#fff8bd"/>
      <path d="M0 -33L-119 -21L-116 -7Z" fill="url(#beam)"/><Glow x={0} y={-33} s={2.4}/>
    </g>
    <Palm x={365} y={365} s={.57} lean={-12}/><Palm x={382} y={365} s={.9} lean={-3}/>
    <Palm x={4} y={367} s={.89} lean={12}/><Palm x={40} y={366} s={.52} lean={18}/>
    <path d="M0 332L22 347L32 348L42 358L71 366L91 371L132 373L146 374Q60 375 52 388L0 396ZM390 344L374 344L362 358L344 361L335 370H295L257 374L329 378L375 393L390 393Z" fill="#0c233c"/>
    <path d="M0 345Q37 385 85 352Q120 375 141 365M329 348Q360 365 390 340" fill="none" stroke="#503c47" strokeWidth=".85"/>
    {scatter(13,22,(_,i)=> <Glow key={i} x={i*7} y={345+80*(i/12)-73*(i/12)**2} s={i%3?.72:1.15}/>)}
    {scatter(9,15,(_,i)=> <Glow key={i} x={329+i*7.5} y={348+34*i/8-42*(i/8)**2} s={i%2?.8:1}/>)}
    {[6,23,45,58,88,98,125,141,270,276,298,315,331,348,360,376,389].map((x,i)=><Glow key={x} x={x} y={370-i%4*2} s={i%2?1.55:.8}/>)}
    <path d="M0 397Q69 377 111 378L92 381L140 378L65 385L66 387L0 402ZM390 392Q337 379 299 379L324 382L316 383L390 397" fill="#70e9de" opacity=".59"/>
  </>
}

function SeaReflections(){
  return <>
    <g strokeLinecap="round" fill="none">
      {scatter(47,288,(r,i)=>{
        let x=r()*440-50,y=418+r()*134
        return <path key={i} d={`M${x} ${y} q18 -5 31 -.5t38 .3`} stroke={i%2?'#b1fff2':'#072b52'} strokeWidth={.7+r()*1.9} opacity={r()*.25}/>
      })}
    </g>
    <g fill="#ffcb85">{scatter(340,8,(r,i)=>{
      const target=[18,46,87,115,165,185,202,211,253,295,323,361,384][i%13]
      let z=r()**2,y=374+z*88, x=target+(r()-.5)*(17+24*z)
      return <ellipse key={i} cx={x} cy={y} rx={.4+r()*(4+6*z)} ry={.3+r()*.49} opacity={r()*(1-z)*.9}/>
    })}</g>
    <ellipse cx="191" cy="491" rx="268" ry="81" fill="url(#foam)"/>
    <g fill="none" strokeLinecap="round">{scatter(200,67,(r,i)=>{
      const z=r(), y=376+z**1.8*265,x=r()*420-34,w=r()*(7+z*43)
      return <path key={i} d={`M${x} ${y} q${w*.4} ${r()*4-2} ${w} -.2`} stroke={i%3?'#b3fff0':'#02173a'} opacity={r()*.39} strokeWidth={.45+r()*1.3}/>
    })}</g>
    {[0,1,2].map(i=><g key={i} transform={['translate(0 455)','translate(390 498) scale(-1 1)','translate(0 557)'][i]}>
      <path d="M-10 2Q25 -2 44 4T112 8L76 13L87 14L59 13L37 8L51 12L-10 7Z" fill="#39f5e6" opacity=".35"/>
      <path d="M-10 3Q12 -2 32 5T103 10M33 10L73 16M97 10L135 6" stroke="#85fff4" strokeWidth=".9" fill="none" opacity=".68"/>
    </g>)}
    <g>{scatter(285,8,(r,i)=> {
      const x=r()*390,y=399+r()*229, s=r()**4*2+.24
      return <circle key={i} cx={x} cy={y} r={s} fill={i%4===1?'#ffdc8b':'#88fff4'} opacity={.25+r()*.7} className={i%4===0?'twinkle':''}/>
    })}</g>
    <ellipse cx="192" cy="505" rx="107" ry="55" fill="url(#amberLight)" opacity=".65"/>
    <g className="shimmer">{scatter(59,404,(r,i)=>{
      let z=r(),y=504+z*98
      return <ellipse key={i} cx={193+(r()-.5)*(58+z*65)} cy={y} rx={1+r()*17} ry={r()*1.65} fill={i%2?'#ffb640':'#ffecc0'} opacity={r()*(1-z)*1.15}/>
    })}</g>
  </>
}

export function Lantern({className='', ...props}) {
  const id=useId().replaceAll(':','')
  return <svg viewBox="0 0 72 112" className={className} fill="none" aria-hidden="true" {...props}>
    <defs>
      <linearGradient id={id+'brass'}><stop stopColor="#503037"/><stop offset=".16" stopColor="#c37a30"/><stop offset=".29" stopColor="#ffdd85"/><stop offset=".48" stopColor="#bd6934"/><stop offset=".78" stopColor="#753833"/><stop offset=".91" stopColor="#d58a3f"/><stop offset="1" stopColor="#542432"/></linearGradient>
      <radialGradient id={id+'fire'} r=".63"><stop stopColor="#fff"/><stop offset=".39" stopColor="#fffed0"/><stop offset=".65" stopColor="#ffd552"/><stop offset="1" stopColor="#ff7212"/></radialGradient>
    </defs>
    <g stroke="#683733" strokeWidth="3"><ellipse cx="36" cy="12" rx="9" ry="10"/></g>
    <ellipse cx="36" cy="12" rx="9" ry="10" stroke="#ffdf92"/>
    <g stroke="#653124" fill={`url(#${id}brass)`}>
      <path d="M30 23L32 17H40L42 23L48 25L51 33L63 40V45H9V40L21 33L24 25Z"/>
      <path d="M20 33H52M11 40H61M25 25H47" stroke="#ffe0a0"/>
      <path d="M9 86L14 44H58L63 86L58 93H14Z" fill={`url(#${id}fire)`}/>
      <path d="M12 43L8 88H13L16 43ZM56 43L59 88H64L60 43ZM22 44L20 90H23L25 55Q25 49 36 46Q47 49 47 55L49 90H52L50 44Z"/>
      <path d="M8 86H64V91L59 95L64 100V105Q36 111 8 105V100L13 95L8 91Z"/>
      <path d="M9 89Q36 92 63 89M10 101Q36 105 62 101M14 95H58" stroke="#ffdb89"/>
    </g>
    <g fill="#fff6ab">{Array.from({length:7},(_,i)=><path key={i} d={`M${24+4*i} 29l1.5 -2l1.5 2l-1.5 2Z`}/>)}</g>
    <path d="M36 54Q37 61 41 68Q45 83 36 84Q23 82 36 54" fill="#ffffeb"/>
  </svg>
}

function PaperBoat(){
  return <g className="boat-rock">
    <ellipse cx="193" cy="443" rx="112" ry="110" fill="url(#amberLight)" className="glow-breathe"/>
    <path d="M89 453L192 436L300 446L235 484L153 484Z" fill="#c87149"/>
    <path d="M108 458L172 453L207 408L230 458L270 462L203 477L157 475Z" fill="#ffe5a5"/>
    <path d="M207 408L213 462L251 463Z" fill="#f1a85b"/>
    <g transform="translate(135 362) rotate(-7 50 92)">
      <TideIcon kind="lantern" width="109" height="109"/>
      <circle cx="54" cy="65" r="45" fill="url(#hot)" className="glow-breathe"/>
    </g>
    <path d="M88 452L201 474L302 445L236 493L150 496Z" fill="url(#foldA)"/>
    <path d="M88 452L150 496L206 474Z" fill="url(#foldB)"/>
    <path d="M105 459L150 496L163 491Z" fill="#ffb959" opacity=".23"/>
    <path d="M233 488L300 446L236 493L200 494Z" fill="#fffada" opacity=".6"/>
    <path d="M302 445L209 485L150 496L206 474Z" fill="url(#foldA)"/>
    <path d="M89 452L206 474L302 445M206 474L150 496" fill="none" stroke="#fff7cc" strokeWidth="1.45" strokeLinejoin="round"/>
    <path d="M150 496L236 493L248 485" fill="none" stroke="#ffab4e" strokeWidth="1.2"/>
    <g strokeLinecap="round" fill="none">
      <path d="M94 491Q123 499 195 496T284 487M116 499L147 501M234 498Q251 497 272 491" stroke="#78fff1" strokeWidth="1.4"/>
      <path d="M129 494L156 496L217 494M167 499H228M238 493L259 489" stroke="#fff7ce" strokeWidth="2"/>
    </g>
  </g>
}

export const Harbor = memo(function Harbor({banner=false}){
  return <svg className="absolute inset-0 h-full w-full pointer-events-none" viewBox={banner?"-338 237 728 311":"0 0 390 844"} preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <linearGradient id="sky" x2="0" y2="1">
        <stop stopColor="#09162f"/><stop offset=".44" stopColor="#193561"/><stop offset=".71" stopColor="#37588a"/><stop offset=".88" stopColor="#a97687"/><stop offset="1" stopColor="#ffb577"/>
      </linearGradient>
      <linearGradient id="sea" x2="0" y2="1">
        <stop stopColor="#477999"/><stop offset=".075" stopColor="#134e68"/><stop offset=".18" stopColor="#16868b"/><stop offset=".28" stopColor="#0a5366"/><stop offset=".46" stopColor="#0c2543"/><stop offset=".7" stopColor="#0e2039"/><stop offset="1" stopColor="#09172c"/>
      </linearGradient>
      <radialGradient id="dusk"><stop stopColor="#ffde9e"/><stop offset=".41" stopColor="#ff9c76" stopOpacity=".66"/><stop offset="1" stopColor="#c76795" stopOpacity="0"/></radialGradient>
      <radialGradient id="amberLight"><stop stopColor="#ffe07a"/><stop offset=".23" stopColor="#ffb12e" stopOpacity=".69"/><stop offset=".52" stopColor="#ff9125" stopOpacity=".31"/><stop offset="1" stopColor="#ff771d" stopOpacity="0"/></radialGradient>
      <radialGradient id="hot"><stop stopColor="#fffcec" stopOpacity=".85"/><stop offset=".41" stopColor="#ffe544" stopOpacity=".48"/><stop offset="1" stopColor="#ff9900" stopOpacity="0"/></radialGradient>
      <radialGradient id="foam"><stop stopColor="#4bffee"/><stop offset=".6" stopColor="#11e3d6" stopOpacity=".56"/><stop offset="1" stopColor="#00deff" stopOpacity="0"/></radialGradient>
      <radialGradient id="sunRoad"><stop stopColor="#ffe085"/><stop offset=".55" stopColor="#ff9372" stopOpacity=".57"/><stop offset="1" stopColor="#ffb467" stopOpacity="0"/></radialGradient>
      <radialGradient id="moon"><stop stopColor="#fff4bd" stopOpacity=".57"/><stop offset=".37" stopColor="#fff7cb" stopOpacity=".14"/><stop offset="1" stopColor="#ffffc5" stopOpacity="0"/></radialGradient>
      <linearGradient id="cabinGlow" x2="0" y2="1"><stop stopColor="#f08b43"/><stop offset=".56" stopColor="#ffca71"/><stop offset="1" stopColor="#9c4b31"/></linearGradient>
      <linearGradient id="beam"><stop stopColor="#ffdb82" stopOpacity="0"/><stop offset="1" stopColor="#ffffcc" stopOpacity=".6"/></linearGradient>
      <linearGradient id="foldA" x2=".94" y2=".36"><stop stopColor="#bc6633"/><stop offset=".63" stopColor="#ffc574"/><stop offset=".98" stopColor="#fffdd3"/></linearGradient>
      <linearGradient id="foldB" x2=".7" y2=".3"><stop stopColor="#ffedb4"/><stop offset="1" stopColor="#fffae1"/></linearGradient>
      <linearGradient id="haze" x2="0" y2="1"><stop stopColor="#081c34" stopOpacity="0"/><stop offset=".34" stopColor="#0d213c" stopOpacity=".9"/><stop offset="1" stopColor="#09172c"/></linearGradient>
    </defs>
    <rect width="390" height="372" fill="url(#sky)"/>
    <ellipse cx="194" cy="364" rx="228" ry="101" fill="url(#dusk)"/>
    <Stars height={330} n={220}/>
    <g opacity=".7">{scatter(265,95,(r,i)=>{
      const x=r()*390,y=243-.6*x+(r()+r()-1)*91
      return <circle key={i} cx={x} cy={y} r={r()**2*.72} fill="#d9e4ff"/>
    })}</g>
    <path d="M0 243Q30 249 60 270L37 265L91 283L0 266ZM390 259L339 276L360 273L311 282L390 274Z" fill="#b4b2df" opacity=".15"/>
    <g fill="#ffcaa7" opacity=".54">
      <path d="M0 277L118 312L86 306L113 315L0 293ZM0 300Q61 305 143 330L95 321L122 333L0 305ZM390 291L348 300L363 300L280 321L390 305ZM390 310L299 324L252 336L354 322Z"/>
      <path d="M78 295L169 319L112 306ZM162 327L226 332L189 331ZM0 319L166 350L96 340Z"/>
    </g>
    <circle cx="269" cy="286" r="58" fill="url(#moon)"/>
    <path d="M271 267A20 20 0 1 0 287 295A19 19 0 0 1 271 267Z" fill="#fff5bf"/>
    <g transform="translate(70 118) rotate(-35)"><path d="M0 0L84 -1L0 1Z" fill="url(#beam)" transform="translate(84) scale(-1 1)"/><circle r="1.25" fill="#ffffe3"/></g>
    <g className="shoot"><path d="M260 151L367 79L262 152Z" fill="url(#beam)" transform="rotate(180 313.5 115.5)"/><circle cx="260" cy="151" r="1.3" fill="#fffce0"/></g>
    <Shore/>
    <SeaReflections/>
    <g transform="translate(0 13)"><PaperBoat/></g>
    {[[29,149,5],[79,95,4],[280,105,6],[313,204,4],[363,137,3],[40,231,3.5],[123,284,5],[241,269,3],[288,405,5],[127,421,6],[60,462,4],[312,493,6],[153,531,5],[49,567,4],[348,542,4],[249,552,3]].map(([x,y,r],i)=><Glint key={i} x={x} y={y} r={r} delay={-i*1.8}/>)}
    {scatter(30,91,(r,i)=><g key={i} className="mote" style={{animationDelay:-r()*8+'s'}}><Glow x={105+r()*176} y={403+r()*84} s={r()*.77}/></g>)}
    <rect y="523" width="390" height="321" fill="url(#haze)"/>
    <g opacity=".54">{scatter(54,61,(r,i)=><circle key={i} cx={i%2===0?r()*89:300+r()*90} cy={555+r()*295} r={r()**3*1.1} fill="#64dedb"/>)}</g>
  </svg>
})

export const Night=memo(function Night(){
  return <svg className="absolute inset-0 h-full w-full pointer-events-none" viewBox="0 0 390 844" preserveAspectRatio="none" aria-hidden="true">
    <Stars height={555} n={147} seed={344}/><Glint x={56} y={129} r={4}/><Glint x={318} y={219} r={3}/><Glint x={243} y={83} r={3}/>
  </svg>
})
