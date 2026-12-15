import React,{useId,memo} from 'react'

function usePaint(){
  const p='di'+useId().replace(/[^a-zA-Z0-9_-]/g,'')+'-'
  return [k=>p+k,k=>`url(#${p}${k})`]
}

function Pine({x,y,s=1,night}){
  const c1=night?'#1d5549':'#2c7c48', c2=night?'#2a7558':'#45a654', c3=night?'#3a9168':'#68c963'
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cy="3" rx="9" ry="3.5" fill="#133329" opacity=".32"/>
    <rect x="-2.4" y="-6" width="4.8" height="9" rx="1.6" fill="#6f462d"/>
    <path d="M-12 -4L0 -22L12 -4Q0 0 -12 -4Z" fill={c1}/>
    <path d="M-10 -12L0 -28L10 -12Q0 -9 -10 -12Z" fill={c2}/>
    <path d="M-7.5 -20L0 -33L7.5 -20Q0 -17.5 -7.5 -20Z" fill={c3}/>
  </g>
}

function FruitTree({x,y,s=1,fruit='#ef5642',night}){
  const g1=night?'#246148':'#3b8c3b', g2=night?'#358456':'#5eb846', g3=night?'#4fa364':'#88dc5c'
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cy="3" rx="11" ry="4" fill="#163628" opacity=".3"/>
    <path d="M-3.5 2Q-2 -8 -3 -14H3Q2 -8 3.5 2Z" fill="#7c4a2b"/>
    <circle cx="-6" cy="-16" r="8.5" fill={g1}/>
    <circle cx="6.5" cy="-15.5" r="8" fill={g1}/>
    <circle cx="0" cy="-21" r="10" fill={g2}/>
    <circle cx="-3" cy="-23.5" r="5.5" fill={g3} opacity=".82"/>
    <circle cx="-5.5" cy="-16.5" r="2.1" fill={fruit}/>
    <circle cx="4.5" cy="-18.5" r="2" fill={fruit}/>
    <circle cx="1" cy="-13" r="1.9" fill={fruit}/>
  </g>
}

function MiniPalm({x,y,s=1,flip=false,night}){
  const f1=night?'#236b54':'#359a4a', f2=night?'#3f9a6d':'#6fd158'
  return <g transform={`translate(${x} ${y}) scale(${flip?-s:s} ${s})`}>
    <ellipse cy="2.5" rx="7" ry="2.6" fill="#2c2419" opacity=".25"/>
    <path d="M-3 2Q2 -12 -6 -25H-2Q5 -12 2.5 2Z" fill="#a86d3b"/>
    <path d="M-2 0Q1 -11 -5 -24Q2 -12 0 0Z" fill="#d99a56"/>
    <g transform="translate(-4 -24)">
      <path d="M0 0Q-12 -6 -16 4Q-7 0 0 0Z" fill={f1}/>
      <path d="M0 0Q-10 -12 2 -11Q-4 -5 0 0Z" fill={f2}/>
      <path d="M0 0Q10 -10 16 -1Q8 -3 0 0Z" fill={f2}/>
      <path d="M0 0Q11 0 13 9Q6 3 0 0Z" fill={f1}/>
      <path d="M0 0Q-3 8 -10 11Q-4 5 0 0Z" fill={f1}/>
      <circle cx="-1" cy="2" r="2.2" fill="#7c4b27"/>
      <circle cx="2" cy="2.4" r="2" fill="#9c6131"/>
    </g>
  </g>
}

function Cottage({x,y,s=1,roof='#d98038',roofHi='#f2aa55',night,rain,chimney=true}){
  const win=night||rain?'#ffe07d':'#5b7c94'
  const glow=night||rain
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cy="7" rx="22" ry="7" fill="#173026" opacity=".32"/>
    {/* Back & front walls */}
    <path d="M-16 -12L0 -22L16 -12V5L0 11L-16 5Z" fill="#e8d6b8"/>
    <path d="M0 -22L16 -12V5L0 11Z" fill="#cbb18e"/>
    {/* Timber framing */}
    <path d="M-16 -12V5M0 -12V11M16 -12V5M-16 -3L0 3L16 -3" stroke="#6c452b" strokeWidth="1.8" fill="none"/>
    {/* Door */}
    <path d="M-11 6V-3A3.5 3.5 0 0 1 -4 -3V8Z" fill="#7b4829"/>
    {/* Glowing windows */}
    {glow&&<circle cx="8" cy="-2" r="10" fill="#ffbe4a" opacity=".28"/>}
    <rect x="4.5" y="-5.5" width="7" height="6.5" rx="1.2" fill={win} stroke="#5d3a24" strokeWidth="1.2"/>
    <path d="M8 -5.5V1M4.5 -2.2H11.5" stroke="#5d3a24" strokeWidth=".9"/>
    {/* Chimney */}
    {chimney&&<g transform="translate(8 -23)">
      <rect x="-3" y="0" width="6" height="10" rx="1" fill="#73665d"/>
      <rect x="-4" y="-1.5" width="8" height="2.6" rx="1" fill="#594e47"/>
      <circle cx="1" cy="-5" r="2.4" fill="#ffffff" opacity={night?.32:.55}/>
      <circle cx="4" cy="-9" r="3" fill="#ffffff" opacity={night?.22:.42}/>
    </g>}
    {/* Pitched roof */}
    <path d="M-20 -10L0 -26L20 -10L16 -7L0 -20L-16 -7Z" fill={roof}/>
    <path d="M-19 -10L0 -26L0 -20L-16 -7Z" fill={roofHi}/>
    <path d="M-20 -10L0 -26L20 -10" fill="none" stroke="#fff3d2" strokeOpacity=".45" strokeWidth="1.2"/>
  </g>
}

function DioramaLighthouse({x,y,s=1,mood='#ffd275',night,rain}){
  const [lid,lpaint]=usePaint()
  const lit=night||rain
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs>
      <radialGradient id={lid('lg')}><stop stopColor="#fff8cc" stopOpacity=".85"/><stop offset=".4" stopColor={mood} stopOpacity=".42"/><stop offset="1" stopColor={mood} stopOpacity="0"/></radialGradient>
    </defs>
    <ellipse cy="5" rx="15" ry="5.5" fill="#1b2a29" opacity=".36"/>
    {/* Stone base */}
    <path d="M-12 4L-9 -8H9L12 4Q0 8 -12 4Z" fill="#a8493a"/>
    <path d="M-9 -8L-6.5 -34H6.5L9 -8Q0 -5 -9 -8Z" fill="#f7efe2"/>
    <path d="M2 -34H6.5L9 -8Q4 -6.5 1 -6.8Z" fill="#d4c7b4" opacity=".65"/>
    {/* Red stripe */}
    <path d="M-7.6 -22Q0 -20 7.6 -22L8.2 -15Q0 -13 -8.2 -15Z" fill="#d94e3b"/>
    {/* Door & porthole */}
    <path d="M-3 5V-2A3 3 0 0 1 3 -2V5Z" fill="#573126"/>
    <circle cy="-26" r="2.2" fill={lit?'#ffe58a':'#3c546b'} stroke="#664034" strokeWidth=".9"/>
    {/* Gallery & lantern */}
    <rect x="-9" y="-36" width="18" height="3.2" rx="1.4" fill="#5f3a32"/>
    <rect x="-6" y="-45" width="12" height="9" rx="2" fill={lit?'#fff3b0':'#cde6f2'} stroke="#5f3a32" strokeWidth="1.1"/>
    <path d="M-9.5 -44.5Q0 -55 9.5 -44.5Z" fill="#d94e3b"/>
    <path d="M-8 -44.5Q0 -53 2 -44.5Z" fill="#f47b60" opacity=".65"/>
    <circle cy="-53" r="1.8" fill="#ffd67a"/>
    {/* Sweeping beam — especially dramatic at night & rain */}
    <g opacity={night?.95:rain?.68:.32}>
      <path d="M-3 -41L-68 -54L-68 -26L-3 -39Z" fill={mood} opacity={night?.32:.16}/>
      <path d="M3 -41L66 -52L66 -28L3 -39Z" fill={mood} opacity={night?.22:.1}/>
      <circle cy="-41" r={night?26:16} fill={lpaint('lg')}/>
      <circle cy="-41" r="4" fill="#fffbe0"/>
    </g>
  </g>
}

function Windmill({x,y,s=1,night}){
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cy="5" rx="13" ry="4.6" fill="#233122" opacity=".3"/>
    <path d="M-10 4L-6 -26H6L10 4Q0 8 -10 4Z" fill="#e9dcc4"/>
    <path d="M1 -26H6L10 4Q5 6.5 1 6.5Z" fill="#c7b59a"/>
    <path d="M-8 -25Q0 -34 8 -25Z" fill="#9c5a3c"/>
    <path d="M-2.8 5V-2A2.8 2.8 0 0 1 2.8 -2V5Z" fill="#633c26"/>
    <circle cy="-14" r="2.2" fill={night?'#ffe184':'#4c6c82'}/>
    <g transform="translate(0 -22)" className="di-blades">
      {[0,90,180,270].map(a=><g key={a} transform={`rotate(${a})`}>
        <rect x="-1" y="-22" width="2" height="22" fill="#6b4028"/>
        <rect x="1" y="-20" width="6.5" height="14" rx="1" fill="#f9eed6" stroke="#b98a5b" strokeWidth=".8"/>
      </g>)}
      <circle r="2.8" fill="#804c2e"/>
    </g>
  </g>
}

function Pier({x,y,s=1,flip=false,night,rain}){
  return <g transform={`translate(${x} ${y}) scale(${flip?-s:s} ${s})`}>
    <path d="M0 0L24 10L18 17L-6 7Z" fill="#8b5a34"/>
    <path d="M0 0L24 10L24 13L18 20L-6 10V7Z" fill="#5e3a22" opacity=".55"/>
    {[0,1,2,3,4].map(i=><path key={i} d={`M${-4+i*5.2} ${6+i*2.1}L${2+i*5.2} ${1+i*2.1}`} stroke="#d8a067" strokeWidth="2.4" strokeLinecap="round"/>)}
    {/* Bollards + lantern */}
    <rect x="19" y="2" width="3.2" height="11" rx="1.2" fill="#613c24"/>
    {(night||rain)&&<circle cx="20.6" cy="1.5" r="8" fill="#ffca57" opacity=".45"/>}
    <circle cx="20.6" cy="1.5" r="2.2" fill={night||rain?'#fff4b8':'#e8a855'}/>
    {/* Tiny moored boat */}
    <g transform="translate(27 16) rotate(-14)">
      <path d="M-11 0Q0 6 11 0L8 5Q0 8 -8 5Z" fill="#d9583e"/>
      <path d="M-9 -1Q0 3 9 -1L7 2Q0 4 -7 2Z" fill="#f7ebd5"/>
    </g>
  </g>
}

function IslandBase({paint,night,rain,cove=false}){
  return <>
    {/* Shallow turquoise shoal + white seafoam */}
    <ellipse cx="120" cy="122" rx="114" ry="44" fill={paint('shoal')} opacity={night?.55:.78}/>
    <ellipse cx="120" cy="120" rx="103" ry="37" fill="none" stroke="#e9fffb" strokeWidth="2" strokeDasharray="36 14 18 10 8 12" opacity={night?.42:.72} className="oa-ripple"/>
    {/* Warm sandy beach */}
    <path d="M26 116Q30 92 78 83Q130 72 184 90Q216 101 212 119Q207 140 164 146Q120 153 72 144Q22 136 26 116Z" fill={paint('sand')}/>
    {/* Wet sand rim */}
    <path d="M28 122Q44 141 96 146Q156 151 198 134" fill="none" stroke="#ffffff" strokeOpacity={night?.32:.62} strokeWidth="2" strokeLinecap="round"/>
    {/* Faceted 3D coastal cliff rocks */}
    <g>
      <path d="M28 118L39 102L58 106L62 122L44 128Z" fill={paint('rock')}/>
      <path d="M39 102L58 106L50 116L33 114Z" fill="#9c9388" opacity={night?.35:.65}/>
      <path d="M178 120L190 104L207 109L209 124L192 129Z" fill={paint('rock')}/>
      <path d="M190 104L207 109L198 117L183 115Z" fill="#9c9388" opacity={night?.35:.65}/>
    </g>
    {/* Lush emerald diorama grass plateau */}
    <path d="M40 108Q45 86 92 79Q138 73 179 88Q201 97 196 113Q189 129 148 133Q102 138 64 129Q36 122 40 108Z" fill={paint('grassDark')}/>
    <path d="M44 104Q50 84 95 78Q138 73 176 87Q194 95 190 109Q182 122 146 126Q104 130 68 122Q41 116 44 104Z" fill={paint('grass')}/>
    {/* Warm sandy footpath winding across the island */}
    <path d="M72 118Q108 112 124 102Q142 93 166 104" fill="none" stroke={night?'#9b8563':'#e4c38c'} strokeWidth="7" strokeLinecap="round" opacity=".82"/>
    {cove&&<path d="M108 124Q122 114 138 122Q128 134 112 132Z" fill={night?'#1d6884':'#3bc4c4'}/>}
    {/* Rain ripples on water */}
    {rain&&<g stroke="#d5f3ff" strokeWidth="1.1" fill="none" opacity=".52">
      <ellipse cx="32" cy="144" rx="8" ry="2.6"/><ellipse cx="206" cy="140" rx="7" ry="2.2"/><ellipse cx="144" cy="156" rx="9" ry="2.8"/>
    </g>}
  </>
}

export const DioramaIsland=memo(function DioramaIsland({variant=0,mood='#ffd275',weather='sunny',className}){
  const [id,paint]=usePaint()
  const v=variant%6
  const night=weather==='night', rain=weather==='rain'
  return <svg className={className} viewBox="0 0 240 175" aria-hidden="true">
    <defs>
      <radialGradient id={id('shoal')} cx=".5" cy=".5" r=".52">
        <stop stopColor={night?'#237896':rain?'#3b8f9c':'#58e0d8'}/>
        <stop offset=".68" stopColor={night?'#154c6e':rain?'#2b6e82':'#28b0c4'} stopOpacity=".7"/>
        <stop offset="1" stopColor="#124e6e" stopOpacity="0"/>
      </radialGradient>
      <linearGradient id={id('sand')} x2="0" y2="1">
        <stop stopColor={night?'#8f806d':rain?'#c2b192':'#f8dfa8'}/>
        <stop offset="1" stopColor={night?'#5d534a':rain?'#93836b':'#d9ad68'}/>
      </linearGradient>
      <linearGradient id={id('grass')} x2="0" y2="1">
        <stop stopColor={night?'#3d7d59':rain?'#599c52':'#89d655'}/>
        <stop offset="1" stopColor={night?'#21523f':rain?'#3b783e':'#4fa33c'}/>
      </linearGradient>
      <linearGradient id={id('grassDark')} x2="0" y2="1">
        <stop stopColor={night?'#1a4235':rain?'#306335':'#3e8633'}/>
        <stop offset="1" stopColor={night?'#112e28':rain?'#244b2b':'#2d6828'}/>
      </linearGradient>
      <linearGradient id={id('rock')} x2="0" y2="1">
        <stop stopColor={night?'#56606b':rain?'#727980':'#8b8074'}/>
        <stop offset="1" stopColor={night?'#2b3440':rain?'#484f57':'#595047'}/>
      </linearGradient>
    </defs>

    <IslandBase paint={paint} night={night} rain={rain} cove={v===2}/>

    {v===0&&<>
      <Pine x={98} y={84} s={.86} night={night}/>
      <MiniPalm x={176} y={96} s={.92} night={night}/>
      <Cottage x={132} y={94} s={1.04} roof="#c76e32" roofHi="#e89a4d" night={night} rain={rain}/>
      <DioramaLighthouse x={74} y={108} s={1.06} mood={mood} night={night} rain={rain}/>
      <FruitTree x={112} y={114} s={.86} fruit="#ef5540" night={night}/>
      <Pier x={165} y={114} s={.95} night={night} rain={rain}/>
      <MiniPalm x={92} y={134} s={.88} flip night={night}/>
    </>}

    {v===1&&<>
      <Pine x={74} y={92} s={.82} night={night}/>
      {/* Golden wheat / garden patch */}
      <g transform="translate(88 108)">
        <path d="M-24 4L0 -6L26 4L2 14Z" fill={night?'#8f7b3b':'#e6bf52'} stroke="#8b6232" strokeWidth="1.2"/>
        <path d="M-16 4L2 -3M-8 7L10 0M0 10L18 3" stroke={night?'#6b5928':'#c59632'} strokeWidth="1.2"/>
      </g>
      <Windmill x={78} y={95} s={1.06} night={night}/>
      <Cottage x={146} y={96} s={.96} roof="#4e7fa6" roofHi="#78add4" night={night} rain={rain}/>
      <FruitTree x={122} y={110} s={.9} fruit="#f59a38" night={night}/>
      <MiniPalm x={176} y={114} s={.95} night={night}/>
      <Pier x={156} y={120} s={.88} night={night} rain={rain}/>
    </>}

    {v===2&&<>
      <Pine x={114} y={82} s={.9} night={night}/>
      <Cottage x={90} y={94} s={.95} roof="#cf6a42" roofHi="#ed9365" night={night} rain={rain}/>
      <Cottage x={148} y={98} s={.9} roof="#6b5244" roofHi="#96745e" night={night} rain={rain}/>
      {/* Arched wooden bridge */}
      <path d="M110 124Q122 114 136 123" fill="none" stroke="#8a522c" strokeWidth="6" strokeLinecap="round"/>
      <path d="M110 123Q122 113 136 122" fill="none" stroke="#c9884c" strokeWidth="3.2" strokeLinecap="round"/>
      <MiniPalm x={66} y={114} s={.92} flip night={night}/>
      <FruitTree x={174} y={108} s={.82} fruit="#ef5540" night={night}/>
      {/* Beach umbrella */}
      <g transform="translate(164 128)">
        <path d="M0 0V-11" stroke="#7d5336" strokeWidth="1.6"/>
        <path d="M-10 -9Q0 -18 10 -9Z" fill="#46a8dc"/>
        <path d="M-4 -9Q0 -17 4 -9Z" fill="#fff7e2"/>
      </g>
    </>}

    {v===3&&<>
      <MiniPalm x={66} y={96} s={.88} flip night={night}/>
      <Pine x={148} y={84} s={.88} night={night}/>
      <Cottage x={106} y={94} s={.98} roof="#b84e44" roofHi="#df7968" night={night} rain={rain}/>
      <DioramaLighthouse x={164} y={104} s={1.04} mood={mood} night={night} rain={rain}/>
      <FruitTree x={74} y={114} s={.84} fruit="#ffad42" night={night}/>
      {/* Cozy campfire ring */}
      <g transform="translate(128 118)">
        <ellipse rx="10" ry="4" fill="#5e3727" opacity=".45"/>
        <circle cy="-3" r={night?16:9} fill="#ff9f38" opacity={night?.42:.2}/>
        <path d="M-4 0Q-6 -7 0 -11Q6 -7 4 0Z" fill="#ff7c2e"/>
        <path d="M-2 0Q-3 -5 0 -8Q3 -5 2 0Z" fill="#ffe97a"/>
      </g>
      <Pier x={156} y={122} s={.86} night={night} rain={rain}/>
    </>}

    {v===4&&<>
      <MiniPalm x={74} y={94} s={.92} flip night={night}/>
      <MiniPalm x={168} y={92} s={.9} night={night}/>
      {/* Colorful camping tents */}
      <g transform="translate(94 102)">
        <path d="M-14 4L0 -14L14 4Z" fill="#e86e7a"/>
        <path d="M0 -14L14 4H2Z" fill="#c44d5b"/>
        <path d="M-4 4L0 -6L4 4Z" fill={night?'#ffdc7a':'#422a33'}/>
      </g>
      <g transform="translate(132 98)">
        <path d="M-13 4L0 -12L13 4Z" fill="#f0b643"/>
        <path d="M0 -12L13 4H2Z" fill="#cf9129"/>
        <path d="M-3.5 4L0 -5L3.5 4Z" fill={night?'#ffe38a':'#4a3520'}/>
      </g>
      <Cottage x={160} y={104} s={.82} roof="#489186" roofHi="#6cc2b4" night={night} rain={rain}/>
      <FruitTree x={68} y={114} s={.8} fruit="#f4725a" night={night}/>
      <Pier x={118} y={122} s={.96} night={night} rain={rain}/>
    </>}

    {v===5&&<>
      <Pine x={76} y={90} s={.85} night={night}/>
      <MiniPalm x={170} y={96} s={.9} night={night}/>
      {/* Sunlit botanical glasshouse */}
      <g transform="translate(116 98)">
        <ellipse cy="6" rx="26" ry="8" fill="#1b3a34" opacity=".32"/>
        <path d="M-22 4V-12Q-18 -27 0 -29Q18 -27 22 -12V4Q0 10 -22 4Z" fill={night?'#3d95a6':'#7de8e0'} fillOpacity=".82" stroke="#e9c87c" strokeWidth="2"/>
        <path d="M-22 -11Q0 -5 22 -11M0 -29V7M-11 -24V6M11 -24V6" stroke="#f7df99" strokeWidth="1.3" fill="none"/>
        {(night||rain)&&<circle cy="-8" r="16" fill="#ffe082" opacity=".32"/>}
      </g>
      <DioramaLighthouse x={164} y={108} s={.9} mood={mood} night={night} rain={rain}/>
      <FruitTree x={74} y={116} s={.86} fruit="#ff9d42" night={night}/>
      <Pier x={148} y={122} s={.88} night={night} rain={rain}/>
    </>}
  </svg>
})

export const DioramaCampfire=memo(function DioramaCampfire({tea=false,weather='sunny',className}){
  const [id,paint]=usePaint()
  const night=weather==='night', rain=weather==='rain'
  return <svg className={className} viewBox="0 0 220 160" aria-hidden="true">
    <defs>
      <radialGradient id={id('sh')} cx=".5" cy=".5" r=".52">
        <stop stopColor={night?'#237896':rain?'#3b8f9c':'#58e0d8'}/>
        <stop offset=".7" stopColor={night?'#144a6b':rain?'#2b6e82':'#28b0c4'} stopOpacity=".65"/>
        <stop offset="1" stopColor="#124e6e" stopOpacity="0"/>
      </radialGradient>
      <linearGradient id={id('sd')} x2="0" y2="1">
        <stop stopColor={night?'#8f806d':rain?'#c2b192':'#f8dfa8'}/><stop offset="1" stopColor={night?'#5d534a':rain?'#93836b':'#d9ad68'}/>
      </linearGradient>
      <linearGradient id={id('gr')} x2="0" y2="1">
        <stop stopColor={night?'#3d7d59':rain?'#599c52':'#89d655'}/><stop offset="1" stopColor={night?'#21523f':rain?'#3b783e':'#4fa33c'}/>
      </linearGradient>
      <radialGradient id={id('fg')}>
        <stop stopColor="#fff2a6" stopOpacity={night?'.72':'.45'}/>
        <stop offset=".45" stopColor={tea?'#ff80a8':'#ff9933'} stopOpacity={night?'.42':'.22'}/>
        <stop offset="1" stopColor={tea?'#ff80a8':'#ff9933'} stopOpacity="0"/>
      </radialGradient>
    </defs>
    <ellipse cx="110" cy="112" rx="102" ry="38" fill={paint('sh')} opacity={night?.58:.78}/>
    <ellipse cx="110" cy="110" rx="92" ry="32" fill="none" stroke="#e9fffb" strokeWidth="1.8" strokeDasharray="30 14 14 10" opacity={night?.4:.7}/>
    <path d="M28 106Q32 85 76 78Q120 70 168 85Q194 94 190 110Q184 128 144 134Q104 140 62 132Q24 124 28 106Z" fill={paint('sd')}/>
    <path d="M44 98Q50 82 90 77Q130 73 164 86Q178 93 174 106Q166 118 132 121Q92 125 60 117Q40 110 44 98Z" fill={paint('gr')}/>
    <MiniPalm x={56} y={96} s={.86} flip night={night}/>
    <MiniPalm x={164} y={96} s={.84} night={night}/>
    {/* Pitched tents */}
    <g transform="translate(76 92)">
      <path d="M-13 4L0 -13L13 4Z" fill={tea?'#f28da8':'#5cb8d4'}/>
      <path d="M0 -13L13 4H2Z" fill={tea?'#cf6382':'#3d8ca8'}/>
      <path d="M-3.5 4L0 -5L3.5 4Z" fill={night?'#ffe184':'#3a2c38'}/>
    </g>
    <g transform="translate(144 92)">
      <path d="M-12 4L0 -12L12 4Z" fill={tea?'#f7c56a':'#e88b48'}/>
      <path d="M0 -12L12 4H2Z" fill={tea?'#d49b3d':'#bf672a'}/>
    </g>
    {/* String lights */}
    <path d="M58 68Q110 92 162 68" fill="none" stroke="#996846" strokeWidth="1.3"/>
    {[[74,75],[92,80],[110,82],[128,80],[146,75]].map(([lx,ly],i)=><g key={lx}>
      <circle cx={lx} cy={ly+2} r={night?7:4.5} fill={paint('fg')}/>
      <circle cx={lx} cy={ly+2} r="2.2" fill={tea&&i%2?'#ffc2d4':'#fff6bd'}/>
    </g>)}
    {/* Roaring campfire */}
    <g transform="translate(110 107)">
      <ellipse rx="24" ry="8" fill="#5e3222" opacity=".38"/>
      <circle cy="-8" r={night?44:32} fill={paint('fg')} className="oa-shine"/>
      <path d="M-13 0L13 8M13 0L-13 8" stroke="#633522" strokeWidth="5.2" strokeLinecap="round"/>
      <path className="oa-flame" d="M-12 2Q-18 -8 -10 -20Q-10 -12 -4 -14C-4 -26 8 -26 2 -39C16 -29 9 -16 14 -13Q19 -17 16 -24C26 -9 18 4 9 6Q-4 10 -12 2Z" fill="#ff732c"/>
      <path className="oa-flame" style={{animationDelay:'-.34s'}} d="M-7 2Q-11 -4 -6 -11Q-5 -5 -1 -7Q4 -17 2 -25C12 -16 5 -4 11 -8Q14 0 7 5Q-2 9 -7 2Z" fill="#ffe966"/>
      <path className="oa-flame" d="M-3 3Q-4 -1 1 -6L2 -11Q9 -1 3 4Z" fill="#ffffd6"/>
    </g>
    {tea&&<g transform="translate(160 116)">
      {[0,72,144,216,288].map(a=><ellipse key={a} cy="-5" rx="4" ry="5" fill="#ffc4d4" transform={`rotate(${a})`}/>)}
      <circle r="3.4" fill="#ff9a52"/>
    </g>}
  </svg>
})
