import {Head,HayyoPortrait} from './Hayyo'
import React, { useId } from 'react'
import './island.css'

export const skinColors = ['#FFDBBB', '#EDAD79', '#C88256', '#84462E']

// Each illustration is independent. Prefix paint servers so neighboring islands
// can keep different light, fabric and skin colors in the same document.
function usePaint() {
  const prefix = useId().replace(/[^a-zA-Z0-9_-]/g, '') + '-'
  return [key => prefix + key, key => 'url(#' + prefix + key + ')']
}

function Blend({ id, colors, horizontal }) {
  return <linearGradient id={id} x2={horizontal ? 1 : 0} y2={horizontal ? 0 : 1}>
    {colors.map((color,i) => <stop key={i} offset={i/(colors.length-1)} stopColor={color}/>)}
  </linearGradient>
}

function Halo({ id, color='#FFAA31' }) {
  return <radialGradient id={id}>
    <stop stopColor={color}/>
    <stop offset=".32" stopColor={color} stopOpacity=".52"/>
    <stop offset="1" stopColor={color} stopOpacity="0"/>
  </radialGradient>
}

function Trinket({ item, paint }) {
  if (item === 0) return <g transform="translate(72 111) rotate(14)" strokeLinejoin="round">
    <path d="M-3-16v-22l-1-2v-8h8v8l-1 2v22" fill="#4f2d2b"/>
    <path d="M-5-46H5m-10 4H5" stroke="#fff2b8" strokeWidth="1.8" strokeLinecap="round"/>
    <path d="M-8.5-4.5C-2.5-9.5-12.5-10.5-8.5-18C-5.5-23.5 5.5-23.5 8.5-18C12.5-10.5 2.5-9.5 8.5-4.5C18 3 12 14 0 14C-12 14-18 3-8.5-4.5" fill={paint('honey')}/>
    <path d="M-6-1Q-11 4-5 9" fill="none" stroke="#fff9de" strokeOpacity=".65" strokeWidth="1.4" strokeLinecap="round"/>
    <circle cy="-8" r="4.8" fill="#462522" stroke="#ffeab0" strokeWidth=".9"/>
    <path d="M-5 5H5" stroke="#5b3027" strokeWidth="2.8" strokeLinecap="round"/>
    <path d="M-1-38V5M1-38V5" stroke="#fff1d4" strokeOpacity=".8" strokeWidth=".6"/>
  </g>
  if (item === 1) return <g transform="translate(76 108)" strokeLinejoin="round">
    <path d="M-6-7C-22-15-21 2-10 4M6-5Q12-11 19-12Q13-8 10 2" fill="none" stroke={paint('brass')} strokeWidth="3.8" strokeLinecap="round"/>
    <path d="M-6-12Q-3-6-9 0Q-15 9-6 14L-9 17H9L6 14Q15 9 9 0Q3-6 6-12Z" fill={paint('brass')}/>
    <path d="M-9-12Q-8-16 0-20Q8-16 9-12Z" fill={paint('brass')}/>
    <circle cy="-21" r="2.6" fill="#fff4b8"/>
    <path d="M-4-1Q-8 2-7 6" fill="none" stroke="#fffad8" strokeOpacity=".75" strokeWidth="2" strokeLinecap="round"/>
  </g>
  if (item === 2) return <g transform="translate(74 105)">
    <path d="M0 16Q22 18 23-4Q10-6 8 7" fill={paint('fox')}/>
    <path d="M14 0Q16-6 23-5Q24 2 20 6L19 2L16 3Z" fill="#fff4d6"/>
    <ellipse cy="7" rx="9" ry="11" fill={paint('fox')}/>
    <ellipse cy="8" rx="5.5" ry="8" fill="#fff4d6"/>
    <path d="M-13-7L-12-20L-4-14Q0-16 4-14L12-20L13-7Q14 0 0 4Q-14 0-13-7" fill={paint('fox')}/>
    <path d="M-11-9V-17L-6-13M11-9V-17L6-13" fill="#8f3b32"/>
    <path d="M-13-5Q-3-7 0 0Q3-7 13-5Q12 3 0 5Q-12 3-13-5" fill="#fff7df"/>
    <path d="M-8-5Q-6-8-4-5M8-5Q6-8 4-5M-1 0H1L0 1Z" fill="none" stroke="#422529" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M-7 8v2M7 8v2M-5 16h1M5 16H4" stroke="#7c3830" strokeWidth="4.2" strokeLinecap="round"/>
  </g>
  return <g transform="translate(72 104) rotate(-18)">
    <path d="M-14-10Q-10-13-4-10H4Q13-14 16-5L19 7Q19 17 12 13L6 7H-6L-12 13Q-19 17-19 7L-16-6Z" fill="#2c3a57"/>
    <path d="M-14-10Q-10-13-4-10H4Q13-14 16-5L18 6Q18 13 13 10L6 4H-6L-13 10Q-18 13-18 6L-16-6Z" fill={paint('linen')}/>
    <path d="M-13-3h7m-3.5-3.5v7" stroke="#263852" strokeWidth="2.8" strokeLinecap="round"/>
    <circle cx="8" cy="-1" r="2.2" fill="#f06844"/><circle cx="12" cy="-5" r="2.2" fill="#179ca3"/>
    <rect x="-3" y="-7" width="6" height="3" rx="1.5" fill="#e6a656"/>
  </g>
}

export function Avatar({look={},className,full=false,large=false}){
  const [id,paint]=usePaint()
  if(!full)return <HayyoPortrait {...{look,large,className}}/>
  const {outfit=0,item=0,gender='女'}=look
  const linen=['#c8aa8d','#f7ebd6','#fff8ea','#b79c86']
  const cloth=[linen,['#3b4b69','#6d809c','#8da0be','#2d3a54'],['#164d56','#359690','#59c4b3','#14454f'],['#85353a','#d66650','#fc9872','#7e3034']][outfit]
  return <svg className={className} viewBox="-50 0 200 407" aria-hidden="true">
    <defs>
      <Blend id={id('cloth')} colors={cloth} horizontal/>
      <Blend id={id('linen')} colors={linen} horizontal/>
      <Blend id={id('pants')} colors={['#152136','#395168','#283d54','#132032']} horizontal/>
      <Blend id={id('honey')} colors={['#ffe08e','#f09641','#b55529']}/>
      <Blend id={id('brass')} colors={['#b55a2e','#fff9c4','#f8ae3b','#964120','#ffcf57']} horizontal/>
      <Blend id={id('fox')} colors={['#ffd06e','#f67336','#b53d22']}/>
      <linearGradient id={id('limbShade')} x2="0" y2="1"><stop stopColor="#ffffff" stopOpacity=".14"/><stop offset="1" stopColor="#091326" stopOpacity=".24"/></linearGradient>
    </defs>
    {[0,1].map(i=><g key={i} transform={i?'translate(100) scale(-1 1)':undefined}>
      <path d="M5 192L56 198L37 377Q17 382 0 376L2 289L-4 237Z" fill={paint('pants')}/>
      <path d="M8 226L7 314L17 375L1 373Z" fill="#091426" opacity=".22"/>
      <path d="M0 371Q18 370 35 373V397Q6 404-22 399Q-24 388-7 383Z" fill={paint('linen')}/>
      <path d="M-21 395Q7 399 35 393" stroke="#998272" strokeWidth="3.2" fill="none" strokeLinecap="round"/>
      <path d="M-5 384L10 384M-1 379H15" stroke="#ab9484" strokeWidth="2.4" strokeLinecap="round"/>
      <path d="M-24 213Q-30 245-21 258Q-17 262-12 258L-13 241L-8 247L-8 213" fill={paint('skin')}/>
      <path d="M-24 213Q-30 245-21 258Q-17 262-12 258L-13 241L-8 247L-8 213" fill={paint('limbShade')}/>
    </g>)}
    <g transform={gender==='男'?'translate(-5) scale(1.1 1)':undefined}>
      <path d="M30 82L-5 92Q-18 98-21 124L-31 218Q-17 224-3 221L6 154L1 210Q55 224 103 209L97 153L105 221Q119 224 132 218L119 115Q118 95 102 91L67 82L51 96Z" fill={paint('cloth')}/>
      <path d="M30 82L-5 92Q-18 98-21 124L-31 218Q-17 224-3 221L6 154L1 210Q55 224 103 209L97 153L105 221Q119 224 132 218L119 115Q118 95 102 91L67 82L51 96Z" fill={paint('limbShade')}/>
      <path d="M7 154L1 193L14 182L3 200L0 216L-5 216L0 169L-4 113ZM97 123L93 187L79 195L96 193L95 210L104 208Z" fill="#0d1a2e" opacity=".18"/>
      {outfit===1&&<path d="M4 155L-15 349Q64 367 118 346L96 154" fill={paint('cloth')}/>}
      <path d="M51 96L51 208" stroke={cloth[0]} strokeOpacity=".55" strokeWidth="1.8"/>
      <path d="M36 78Q26 84 18 91L27 110Q36 102 42 97L51 111ZM63 78Q73 83 81 89L74 110Q65 102 58 97L51 111Z" fill={cloth[2]}/>
      {[120,140,160,180,200].map(y=><circle key={y} cx="47" cy={y} r="2.2" fill="#704a3c" opacity=".82"/>)}
      {outfit===2&&<path d="M-18 115L48 143L114 116L117 132L49 159L-20 134Z" fill="#173348"/>}
      {outfit===3&&<path d="M10 115L20 125L30 115L40 125M63 123L73 113L83 123L93 113M-28 201L-5 206M105 206L129 201M4 198H100" fill="none" stroke="#ffdb8e" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round"/>}
    </g>
    <Head {...{look,id,paint}}/>
    <g transform={item===0?'translate(-62 -41) scale(2.4)':'translate(-28 22) scale(1.82)'}><Trinket item={item} paint={paint}/></g>
    <path d="M126 218Q129 230 119 243L108 246L102 240L111 232L105 228L118 218Z" fill={paint('skin')}/>
  </svg>
}

function Palm({ x, y, size=1, mirrored=false }) {
  return <g transform={`translate(${x} ${y}) scale(${mirrored ? -size : size} ${size})`}>
    <path d="M-8 0Q-2-32-20-66H-15Q5-37 7 0Z" fill="#764236"/>
    <path d="M-6-1Q-1-38-18-66Q2-38 1-3Z" fill="#D99445"/>
    <path d="M-5-9L5-12M-6-19L3-22M-6-30L0-33M-9-40L-4-42M-13-50L-8-52" stroke="#6A432B" strokeWidth="2"/>
    <g transform="translate(-17 -63)">
      {[[13,.9],[-26,.92],[152,.86],[196,1],[62,.8],[112,.9],[-66,.75]].map(([angle,s],i) => <g key={angle} transform={`rotate(${angle}) scale(${s} ${i===2||i===3 ? -s : s})`}>
        <path d="M-3 2Q12-20 38 8L30 4L26 0L27 4L20 1L16-4L17 1L12 0L9-4L9 0Z" fill={['#168579','#3CB59A','#196760','#25968C','#10625B','#148077','#3DB995'][i]}/>
        <path d="M-2 1Q14-14 38 8Q16-8-2 1" fill="#8AE3A6" opacity=".82"/>
      </g>)}
      <path d="M-2 0Q-4 14 7 26L7 20L5 15L9 18Q10 5-2 0" fill="#1C7867"/>
      <ellipse cx="-4" cy="5" rx="3.2" ry="4.5" fill="#633D2B"/>
      <ellipse cx="1" cy="6" rx="3.6" ry="4.6" fill="#AB692A"/>
      <circle cx="3" cy="3" r="2.4" fill="#EAAC45"/>
    </g>
  </g>
}

function Thicket({ x, y, s=1 }) {
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0Q-20 3-24-6Q-17-10-11-7Q-18-16-14-22Q-8-21-7-17Q-7-26-1-29Q5-24 4-17Q9-24 16-20Q17-15 11-9Q16-15 23-12Q21 2 0 0" fill="#0E5052"/>
    <path d="M-17-2Q-20-9-26-10Q-16-14-10-8Q-14-18-6-19Q1-15-1-6Q5-18 13-17Q14-7 6-5Q17-10 21-6Q14 3-4 1" fill="#22957D"/>
    <path d="M-11-2Q-13-9-21-10Q-14-12-9-7M-3-5Q-9-16-6-19Q1-15-3-5M2-4Q4-15 13-17Q6-9 2-4" fill="#73D495"/>
    <path d="M-4-5l-6-4 4-1 1-5 3 4 5-1-3 5Z" fill="#FF8461"/>
    <circle cy="-6" cx="-4" r="2.3" fill="#FFD57B"/>
    <circle cy="-4" cx="11" r="2.8" fill="#FFAC57"/>
    <circle cy="-2" cx="7" r="1.7" fill="#FFC572"/>
  </g>
}

function SceneDefs({ id, mood, roof, lit }) {
  return <defs>
    <Halo id={id('surf')} color="#20F5DF"/>
    <Halo id={id('light')} color={mood}/>
    <Halo id={id('sun')} color="#FFD26C"/>
    <Blend id={id('shore')} colors={['#89F0D7','#5CEBDC','#1EB0B8','#075675']}/>
    <Blend id={id('sand')} colors={lit ? ['#B67D5C','#F5C97B','#FFF0BA','#F7D799'] : ['#5B718A','#86A4B5','#CEDAD2','#69808E']}/>
    <Blend id={id('roof')} colors={roof} horizontal/>
    <Blend id={id('canvas')} colors={lit ? ['#B88161','#FFEAC0','#FFFFEE','#F4C085'] : ['#5C7088','#A6B8C4','#E4E9DF','#7C90A4']} horizontal/>
    <Blend id={id('wood')} colors={['#9D5433','#6E342A','#B67844']}/>
    <Blend id={id('hearth')} colors={lit ? ['#5C2237','#E66D2E','#FFD85B','#FFF4B4'] : ['#1B2D45','#213754','#2E5E72','#427684']}/>
    <Blend id={id('flame')} colors={['#FFE875','#FF9C28','#FC4E2D']}/>
    <Blend id={id('rock')} colors={['#768E96','#495870','#233046']}/>
    <linearGradient id={id('lhTower')} x1="0" y1="0" x2="1" y2="0">
      <stop stopColor="#857882"/><stop offset=".35" stopColor="#FFF5DD"/><stop offset=".68" stopColor="#FFD9A6"/><stop offset="1" stopColor="#B06F50"/>
    </linearGradient>
    <linearGradient id={id('lhStripe')} x1="0" y1="0" x2="1" y2="0">
      <stop stopColor="#8E3D3E"/><stop offset=".38" stopColor="#FF8660"/><stop offset=".75" stopColor="#E45E46"/><stop offset="1" stopColor="#87383B"/>
    </linearGradient>
  </defs>
}

function Atoll({ paint }) {
  return <>
    <ellipse cx="120" cy="115" rx="121" ry="50" fill={paint('surf')} opacity=".58"/>
    <ellipse cx="120" cy="114" rx="113" ry="39" stroke="#96FFF0" strokeWidth="1.5" strokeDasharray="42 20 22 8 4 10" fill="none" className="oa-ripple"/>
    <ellipse cx="120" cy="113" rx="105" ry="36" stroke="#7AECEB" strokeWidth="2.2" strokeDasharray="84 4 38 8 20 2 2 8" fill={paint('shore')}/>
    <path d="M25 108Q29 94 57 89Q106 68 167 85C190 86 218 97 217 111Q220 130 171 136Q143 147 94 140Q18 135 25 108" fill="#CAFFDC" opacity=".9"/>
    <path d="M29 106Q34 89 77 85Q125 68 178 89Q213 95 212 110Q205 128 170 132Q144 143 94 136Q19 131 29 106" fill={paint('sand')}/>
    <path d="M18 108Q20 127 67 136M174 136Q204 133 217 115M86 140Q94 142 109 142" fill="none" stroke="#F6FFF3" strokeWidth="1.6" strokeLinecap="round" opacity=".88"/>
    <path d="M3 118h9m-3 5h14m-1 7h19m22 15h21m99-4h19m14-17h13m-11-23h10M35 136h16" stroke="#72F2E4" strokeWidth="1.5" strokeLinecap="round" opacity=".78"/>
    <path d="M47 125l7 1m10 1l12 2m91 1l7-1m14-21l12 1m-130 10h8m15 14l15 1m52-11h10" fill="none" stroke="#A96542" strokeOpacity=".4" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="3 4 1 3"/>
    <g fill={paint('rock')}>
      <path d="M25 118Q28 106 39 104Q49 103 54 114Q49 123 34 124Z"/>
      <path d="M41 125Q45 115 51 114Q59 116 64 126Q58 130 53 130Z"/>
      <path d="M184 120Q187 104 199 101Q210 102 216 117Q209 125 192 125Z"/>
      <path d="M177 126Q181 117 188 118Q195 121 197 128Q191 131 186 130Z"/>
    </g>
    <path d="M26 116Q30 107 44 104L37 110ZM42 124Q46 116 54 115L49 120ZM185 118Q189 105 204 101L196 110ZM178 125Q182 118 192 119L186 121Z" fill="#A5CEC0" opacity=".78"/>
    <path d="M62 120l2-5 2 4 5-1-3 4 3 3-5-1-3 4v-5l-5-1Z" fill="#FF8959"/>
  </>
}

function Cabana({ paint, lit, style }) {
  return <g>
    <ellipse cx="114" cy="110" rx="64" ry="12" fill="#5A2828" opacity=".26"/>
    <path d="M70 102L147 96L163 102V109L129 117L70 110Z" fill="#5B302B"/>
    <path d="M70 102L104 93L146 93L163 102L129 110Z" fill="#F1AE5A"/>
    <path d="M72 64L103 43L157 64V101L130 108L72 102Z" fill={paint('hearth')}/>
    <path d="M73 65L95 63V95L73 100ZM157 65L139 63V98L157 101Z" fill="#552B31" opacity=".42"/>
    <path d="M74 62V107M98 58V96M137 56V97M157 57V108" fill="none" stroke={paint('wood')} strokeWidth="4.8" strokeLinecap="round"/>
    <rect x="88" y="92" width="56" height="10" rx="5" fill="#FFD382"/>
    <path d="M92 91L93 85L106 86L107 95ZM136 94L129 85L138 82L143 91Z" fill="#E67D59"/>
    <path d="M104 92L111 81L122 90L118 96ZM128 94L132 87L124 81L116 95Z" fill={paint('roof')}/>
    <g fill={paint('canvas')}>
      <path d="M65 56Q69 78 78 85Q65 95 65 110Q76 111 84 106Q85 92 82 84Q96 71 97 56Z"/>
      <path d="M131 55Q135 74 148 84Q141 96 145 110Q152 113 167 107Q162 92 154 84Q166 72 165 56Z"/>
    </g>
    <path d="M79 85Q85 76 87 59M81 85Q76 98 76 108M152 85Q146 76 142 58M151 85Q151 98 155 109" fill="none" stroke="#C48C6C" strokeWidth="1.8" opacity=".52"/>
    <path d="M75 84L84 86M146 86L156 84" stroke="#BF7135" strokeWidth="3.6" strokeLinecap="round"/>
    <path d="M63 56Q114 72 167 56L170 61Q114 75 60 61Z" fill="#622E2A"/>
    {style === 0 && <>
      <path d="M57 59Q91 47 115 19Q133 44 173 59Q106 75 57 59" fill={paint('roof')}/>
      <path d="M62 58Q98 44 115 19Q136 48 161 55Q120 53 108 57Q82 58 62 58" fill="#FFF9C4" opacity=".28"/>
      <path d="M73 62Q106 44 115 19Q109 46 91 65M139 65Q121 46 115 19Q130 46 156 62" fill={paint('canvas')}/>
    </>}
    {style === 1 && <>
      <path d="M60 60Q62 37 88 32Q108 28 115 15Q121 27 146 34Q172 44 171 60Q115 76 60 60" fill={paint('roof')}/>
      <path d="M78 64Q75 44 93 35Q109 28 115 15Q114 37 102 43Q96 49 96 66M136 66Q136 49 128 43Q118 36 115 15Q120 28 137 35Q158 45 154 64" fill={paint('canvas')}/>
    </>}
    {style === 2 && <>
      <path d="M56 59L83 29H138L173 60Q132 68 56 59" fill={paint('roof')}/>
      <path d="M86 28L146 29L176 59L119 65Z" fill={paint('canvas')}/>
      <path d="M98 29L131 64L140 63L109 29ZM120 29L152 62L162 61L130 29Z" fill={paint('roof')}/>
      <path d="M60 60L85 30L119 65M83 28L147 28" fill="none" stroke="#80412A" strokeWidth="3.6" strokeLinecap="round"/>
    </>}
    {style !== 2 && <circle cx="115" cy="18" r="4" fill="#FFE08F"/>}
    <path d="M59 58Q111 73 172 58" fill="none" stroke={paint('canvas')} strokeWidth="3.2" strokeLinecap="round"/>
    <path d="M73 62Q111 91 159 62" fill="none" stroke="#754732" strokeWidth="1.3"/>
    {lit && <g className="oa-shine">
      <circle cx="115" cy="88" r="50" fill={paint('sun')} opacity=".68"/>
      {[[81,67],[91,72],[102,75],[115,76],[127,76],[139,73],[151,67]].map(([x,y]) => <g key={x}>
        <circle cx={x} cy={y} r="8" fill={paint('sun')}/>
        <circle cx={x} cy={y} r="2.3" fill="#FFFBB0"/>
      </g>)}
    </g>}
  </g>
}

function Lighthouse({ lit, paint, mood }) {
  return <g transform="translate(183 34)">
    <ellipse cy="70" rx="26" ry="6.5" fill="#5B2E2B" opacity=".3"/>
    <path d="M-14 68L-9 16H9L15 68Q0 74-14 68" fill={lit ? paint('lhTower') : paint('canvas')}/>
    <path d="M-10 26Q0 29 10 26L11 36Q0 40-11 36ZM-12 48Q0 52 12 48L13 58Q0 62-13 58Z" fill={lit ? paint('lhStripe') : '#3D526D'}/>
    <path d="M-3 71V65A3 3 0 0 1 3 65V71Z" fill="#4E272E"/>
    <path d="M-12 17H12V21H-12Z" fill="#512E3A"/>
    <rect x="-9" y="0" width="18" height="17" rx="3" fill={lit ? mood : '#172E54'}/>
    <path d="M-13 0Q0-13 13 0Z" fill={lit ? paint('lhStripe') : '#385670'}/>
    <path d="M-11 0Q0-11 3 0Z" fill="#FFF3B8" opacity=".38"/>
    <path d="M0-11V-17" stroke="#83563A" strokeWidth="1.8"/>
    <circle cy="-17" r="2.4" fill="#FFD170"/>
    <path d="M-13 1H13M-13 16H13" stroke="#5E3331" strokeWidth="2.4" strokeLinecap="round"/>
    <circle cy="43" r="3.2" fill="#324057"/>
    <g className="oa-lamp" opacity={lit ? 1 : 0}>
      <path d="M-4 5L-55-10L-55 8L-4 10ZM4 4L51-13V9L4 12Z" fill={mood} opacity=".15"/>
      <circle cy="8" r="31" fill={paint('light')} className="oa-shine"/>
      <circle cy="8" r="13" fill={mood} opacity=".45"/>
      <circle cy="8" r="6" fill="#FFFFE2"/>
      <circle cy="43" r="2.2" fill="#FFE280"/>
    </g>
  </g>
}

function Jetty({ lit, paint }) {
  return <g className={'oa-jetty' + (lit ? '' : ' is-raised')}>
    <path d="M110 127L139 124L170 151V156L139 168L132 164Z" fill="#432B31"/>
    <path d="M109 128L139 122L170 150L134 162Z" fill={paint('wood')}/>
    {[0,1,2,3,4,5,6,7].map(i => <g key={i} transform={`translate(${109+3.5*i} ${125+4.7*i}) rotate(${-10-i})`}>
      <path d={`M0 0H${31+i}l2.5 4H2Z`} fill={i%2 === 1 ? '#C87B45' : '#E19451'}/>
      <path d={`M0 0H${31+i}`} stroke="#FFE8A6" strokeWidth="1" opacity=".82"/>
    </g>)}
    {[[109,132],[139,124],[134,165],[170,154]].map(([x,y]) => <g key={x} transform={`translate(${x} ${y})`}>
      <rect x="-3" y="-12" width="6" height="14" rx="2.5" fill="#56332D"/>
      <path d="M-3-7H3M-3-5H3" stroke="#C1834E" strokeWidth="1.2"/>
      <ellipse cy="-12" rx="3.5" ry="1.8" fill="#FFD496"/>
      {y > 145 && <>
        <path d="M-3-12V-19L0-21L3-19V-12" fill="#FCA232"/>
        <circle cy="-16" r="13" fill={paint('sun')}/>
        <rect x="-1.7" y="-18" width="3.4" height="5" rx="1.2" fill="#FFFAC8"/>
      </>}
    </g>)}
  </g>
}

function Glasshouse({ paint, id, lit }) {
  return <g>
    <defs>
      <Blend id={id('pane')} colors={lit ? ['#2F7894','#80F6EB','#358CAC','#59D7D2','#FECE87'] : ['#245468','#4884AA','#204564','#315573','#57A4B4']}/>
      <Blend id={id('frame')} colors={lit ? ['#FFFEDB','#FAC677','#FFFAA5','#DE8F56'] : ['#B2D9E2','#78A0BD','#A6CAD6','#4B6C8E']}/>
    </defs>
    <ellipse cx="112" cy="108" rx="74" ry="12" fill="#492B46" opacity=".26"/>
    <path d="M46 97H178V109Q111 120 46 109Z" fill={paint('wood')}/>
    <path d="M48 103V58Q53 21 110 16Q165 18 176 58V102Q112 114 48 103Z" fill={paint('pane')} stroke="#21465E" strokeWidth="4"/>
    <g fill="none" stroke={paint('frame')} strokeWidth="2.7" strokeLinejoin="round">
      <path d="M48 103V58Q53 21 110 16Q165 18 176 58V102Q112 114 48 103ZM48 58Q111 69 176 58M48 78Q111 90 176 78"/>
      <path d="M66 105V61Q71 28 110 16Q152 28 156 61V105M86 107V63Q85 28 110 16Q134 29 134 63V107"/>
      <path d="M60 34Q114 46 163 34M109 17V102"/>
    </g>
    <path d="M50 59Q112 69 175 58M49 102Q112 114 175 101" stroke="#FEFDD7" strokeWidth="1.4" fill="none"/>
    <path d="M53 54L64 37L72 39L60 55ZM53 65V73L61 65ZM68 76L77 67H83L68 84ZM138 43L146 42L153 57L147 58ZM159 68L164 62H171L159 77ZM159 81L173 66V71L162 80Z" fill="#F1FFFF" opacity=".75" className="oa-shine"/>
    <path d="M74 107Q72 89 80 88Q81 98 75 107Q65 101 64 94Q75 97 74 107M151 106Q135 95 143 89Q152 96 151 106Q155 90 162 92Q162 102 151 106" fill="#156863"/>
    <path d="M44 59L45 55M179 59L178 55M110 17V7" stroke={paint('frame')} strokeWidth="3.5" strokeLinecap="round"/>
    {lit && <g className="oa-shine">
      {[[57,57],[76,60],[144,60],[165,57]].map(([x,y])=><g key={x} transform={`translate(${x} ${y})`}>
        <path d="M0 3V11" stroke="#825238" strokeWidth="1.1"/>
        <circle cy="15" r="16" fill={paint('sun')}/>
        <path d="M-3 12L0 9L3 12V18H-3Z" fill="#F59E46" stroke="#FDD9A1"/>
        <path d="M0 14V17" stroke="#FFFEC0" strokeWidth="2.5"/>
      </g>)}
    </g>}
  </g>
}

function Reef({ paint, id }) {
  return <>
    <defs>
      <Blend id={id('reef')} colors={['#FFE3B2','#FF9363','#F74869','#9B3862']}/>
      <Blend id={id('sponge')} colors={['#FFB4EB','#D878CD','#7254AE']}/>
    </defs>
    {[[25,128,1],[211,132,-1]].map(([x,y,dir])=>
      <g key={x} transform={`translate(${x} ${y}) scale(${dir} 1)`}>
        <ellipse rx="23" ry="6" fill={paint('surf')}/>
        <path d="M-17 0Q-21-9-10-10Q-5-22 6-12Q19-16 21-4Q17 3 2 2Z" fill={paint('rock')}/>
        <g fill="none" stroke={paint('reef')} strokeLinecap="round" strokeLinejoin="round">
          <path d="M2-5L-4-18L-3-35M-4-14L-14-22L-15-29M-4-21L6-28L6-38M-2-28L-8-32L-9-40M3-5L9-17L16-20L18-30M9-17L9-24" strokeWidth="4.5"/>
          <path d="M-4-16L-17-11L-20-17M-14-22L-19-24M6-28L13-33M17-25L22-28M-9-35L-14-36" strokeWidth="3.4"/>
        </g>
        <path d="M-2-27V-34M-8-33L-9-37M6-32V-37M17-24L18-28" stroke="#FFEAC1" strokeWidth="1.5" strokeLinecap="round"/>
        {[[1,-10,3.6],[10,-13,4.2],[17,-7,3.2],[-7,-8,3.2]].map(([cx,cy,r])=>
          <g key={cx}>
            <rect x={cx-r} y={cy} width={r*2} height={-cy+1} rx={r*.8} fill={paint('sponge')}/>
            <ellipse cx={cx} cy={cy} rx={r} ry={r*.52} fill="#653362" stroke="#FFD6E2" strokeWidth="1.4"/>
          </g>)}
        <g fill="#FFF4C6">
          <circle cx="-15" cy="-3" r="2.5"/><circle cx="-10" cy="-2" r="1.4"/>
          <circle cx="-17" cy="-32" r="1.5" className="oa-spark"/>
          <circle cx="10" cy="-36" r="1.2" className="oa-spark" style={{animationDelay:'-1s'}}/>
        </g>
        <path d="M-20 3Q2 8 19 4M9 8L17 7" stroke="#D5FFE9" strokeWidth="1.7" fill="none" strokeLinecap="round"/>
      </g>)}
  </>
}

function PaperCrane({ paint }) {
  return <g transform="translate(72 158)">
    <ellipse cy="4" rx="33" ry="7" fill={paint('sun')} opacity=".76" className="oa-shine"/>
    <path d="M-30 0Q-16 11 21 4M22 3L29 0M-18 7L-7 9" stroke="#CCFFEC" fill="none" strokeWidth="1.5" strokeLinecap="round"/>
    <g className="oa-crane">
      <path d="M-25-12L-9-9L-6-20L4-9L23-19L14-6L19-7L10 1L-4 3Z" fill="#EE873D" stroke="#FFCC73" strokeWidth=".9" strokeLinejoin="round"/>
      <path d="M-25-12L-6-7L-4 3ZM-6-20L6-10L2-4ZM6-4L23-19L14-6Z" fill="#FFF8D2"/>
      <path d="M3-5L15-23L20-22L25-17L17-19L10 1Z" fill="#FFE0A1"/>
      <path d="M10 1L17-19L15-23L14-16Z" fill="#FFB353"/>
      <path d="M-4 3L-15-23L10 1Z" fill="#FFFAC9"/>
      <path d="M-15-23L-6-7L-4 3Z" fill="#F5A740"/>
      <path d="M10 1L-4 3L-18-4Z" fill="#FFD675"/>
      <path d="M-20-19L-19-15L-15-14L-19-13L-20-9L-21-13L-25-14L-21-15Z" className="oa-shine" fill="#FFFFD5"/>
    </g>
  </g>
}

function Companion({ pet, id, paint }) {
  const fox = pet==='fox'
  return <g transform="translate(73 130)">
    <defs>
      <Blend id={id('fur')} colors={fox ? ['#FFF4BC','#FFB95A','#E26B3A'] : ['#FFFFFF','#F4FAFF','#9BC0DA']}/>
    </defs>
    <ellipse rx="20" ry="4.7" fill="#5E2922" opacity=".28"/>
    {fox ? <>
      <path className="oa-tail" d="M-6-3Q-25 0-24-22Q-16-22-9-15Q-11-9-6-9" fill={paint('fur')}/>
      <path className="oa-tail" d="M-24-22Q-20-24-14-19L-17-18L-14-15L-20-15L-19-10Q-24-14-24-22" fill="#FFF9DC"/>
      <ellipse cy="-10" rx="10" ry="12" fill={paint('fur')}/>
      <ellipse cy="-9" rx="6" ry="7" fill="#FFF8DE"/>
      <path d="M-7-1H-4M4-1H7" stroke="#6C3332" strokeWidth="4" strokeLinecap="round"/>
      <g className="oa-pet-face">
        <path d="M-13-25Q-20-32-16-43Q-10-42-5-34Q0-35 6-34Q13-43 17-43Q19-32 14-26Q19-11 1-11Q-17-11-13-25" fill={paint('fur')}/>
        <path d="M-13-29L-15-39L-7-33ZM14-29L15-39L8-33Z" fill="#C45C46"/>
        <path d="M-13-22Q-3-23 1-17Q6-23 15-22Q14-11 1-11Q-12-11-13-22" fill="#FFF8E2"/>
        <g className="oa-eyes" fill="#361E22">
          <ellipse cx="-5" cy="-24" rx="2" ry="2.4"/><ellipse cx="8" cy="-24" rx="2" ry="2.4"/>
          <path d="M-6-25H-5M7-25H8" stroke="white" strokeWidth="1.4" strokeLinecap="round"/>
        </g>
        <path d="M-1-19H4L1-16Z" fill="#512A21"/>
        <path d="M-2-15Q1-13 4-15" stroke="#823D2D" strokeLinecap="round" fill="none"/>
      </g>
    </> : <>
      <path d="M0-8V-1H6M7-9V-2H12" stroke="#B25A24" strokeWidth="2.4" fill="none" strokeLinecap="round"/>
      <path d="M-8-11L-22-13L-16-9L-21-9L-7-6" fill="#273954"/>
      <path d="M16-17Q18-6 6-5Q-8-3-17-17Q-3-16-1-23Q7-34 16-17" fill={paint('fur')}/>
      <path className="oa-tail" d="M4-19Q3-8-9-9Q-16-11-19-18Q-6-16-4-20Z" fill="#7CA8CA"/>
      <g className="oa-pet-face">
        <circle cx="8" cy="-25" r="10.4" fill="#FFFDF4"/>
        <path d="M16-26Q24-26 25-20L17-21Z" fill="#FFB23D"/>
        <circle className="oa-eyes" cx="11" cy="-26" r="2.2" fill="#221F2B"/>
        <circle cx="10.5" cy="-27" r=".7" fill="white"/>
        <ellipse cx="6" cy="-22" rx="3" ry="1.6" fill="#FFB9A8"/>
        <path d="M0-31Q2-40 12-37L18-32L9-32Q5-34 0-31" fill="#1F6682"/>
        <path d="M12-33L21-32" stroke="#FFF4C2" strokeWidth="2.4" strokeLinecap="round"/>
      </g>
    </>}
    <path d={fox ? 'M-6-12Q0-9 7-12' : 'M1-18Q7-14 15-16'} fill="none" stroke={fox ? '#26858B' : '#E2593A'} strokeWidth="3.4" strokeLinecap="round"/>
    <circle cy={fox ? -9 : -14} cx={fox ? 1 : 10} r="2.1" fill="#FFF5A6"/>
  </g>
}

const roofColors = [
  ['#AD5138','#FFBD50','#EF7F37','#FFAA47','#993648'],
  ['#175D63','#62E0B7','#29A397','#56C8BC','#194F65'],
  ['#88384B','#E37965','#FFB28B','#F87355','#97365A'],
  ['#3B4377','#9882DE','#B7ACF6','#6762B3','#3A4166'],
  ['#395458','#A1C05C','#D7E576','#8BA859','#1B6460'],
  ['#854534','#F9AE38','#FFDA79','#D98A3F','#8B432B'],
]

export function Island({ look, lit=true, docked=lit, mood='#F2C97D', variant=0, className, decor }) {
  const [id, paint] = usePaint()
  const v = variant%6
  const frame={x:v%2?75:86,y:21,width:76,height:116}
  return <svg className={className} viewBox="0 0 240 175" aria-hidden="true">
    <SceneDefs id={id} mood={mood} roof={lit ? roofColors[v] : ['#355573','#67879C','#3E566C']} lit={lit}/>
    <g transform={v%2 ? 'translate(240) scale(-1 1)' : undefined}>
      <Atoll paint={paint}/>
      <Thicket x={88} y={94}/>
      <Thicket x={165} y={94} s={1.2}/>
      <Palm x={64} y={100} size={v===2 ? .85 : 1.05}/>
      {v%3 !== 1 && <Palm x={v===3 ? 180 : 55} y={101} size={.67} mirrored/>}
      {decor?.glass ? <Glasshouse id={id} paint={paint} lit={lit}/> : <Cabana paint={paint} lit={lit} style={v%3}/>}
      <Lighthouse lit={lit} paint={paint} mood={mood}/>
      <Thicket x={49} y={110} s={.88}/>
      <Thicket x={193} y={114} s={.79}/>
      <Thicket x={63} y={116} s={.55}/>
      {decor?.coral && <Reef paint={paint} id={id}/>}
      <Jetty lit={docked} paint={paint}/>
      {decor?.crane && <PaperCrane paint={paint}/>}
    </g>
    {look && <>
      <ellipse cx={frame.x+frame.width/2} cy="133" rx={frame.width*.34} ry="5.2" fill="#3B1D24" opacity=".32"/>
      <svg className="oa-islander" {...frame} viewBox="0 0 100 144">
        <Avatar full look={look}/>
      </svg>
    </>}
    {(decor?.pet==='fox' || decor?.pet==='gull') && <g transform={v%2 ? 'translate(240) scale(-1 1)' : undefined}>
      <Companion id={id} paint={paint} pet={decor.pet}/>
    </g>}
  </svg>
}

export function Bonfire({ className, tea=false }) {
  const [id, paint] = usePaint()
  return <svg className={className} viewBox="0 0 140 104" aria-hidden="true">
    <SceneDefs id={id} mood={tea ? '#FF779D' : '#FF6719'} roof={roofColors[tea ? 2 : 0]} lit/>
    <g transform="translate(0 5) scale(.58 .62)"><Atoll paint={paint}/></g>
    <Palm x={31} y={66} size={.57}/>
    <Thicket x={27} y={70} s={.55}/>
    <Thicket x={109} y={63} s={.67}/>
    <path d="M104 65L114 24" stroke="#693932" strokeWidth="3.8" strokeLinecap="round"/>
    <path d="M23 30Q67 64 114 24" fill="none" stroke={tea ? '#F6A6A1' : '#CC8C5C'} strokeWidth="1.5"/>
    {[[33,37],[43,41],[55,44],[80,44],[92,40],[104,33],[114,25]].map(([x,y],i) => <g key={x}>
      <path d={`M${x} ${y}v4`} stroke="#694133" strokeWidth="1.3"/>
      <circle cx={x} cy={y+5} r="11" fill={paint(tea ? 'light' : 'sun')}/>
      <circle cx={x} cy={y+5} r={tea ? 3.7 : 2.5} fill={tea && i%2 ? '#FF9EAE' : '#FFE389'}/>
      <circle cx={x} cy={y+5} r="1.4" fill="#FFFFCC"/>
    </g>)}
    {[0,1].map(i => <g key={i} transform={i ? 'translate(140) scale(-1 1)' : undefined}>
      <path d="M34 64L45 64L52 80L42 83L34 80Z" fill="#72382A"/>
      <path d="M29 61L39 58L53 77L40 81Z" fill={paint('roof')}/>
      <path d="M30 63L41 59M33 67L44 63M39 78L51 73" stroke="#FFF6CE" strokeWidth="1.8"/>
      <ellipse cx="46" cy="80" rx="6.6" ry="4.9" fill="#BF7442"/>
    </g>)}
    <ellipse cx="70" cy="76" rx="31" ry="10" fill="#89382E" opacity=".55"/>
    <circle cx="70" cy="55" r="50" fill={paint('light')} className="oa-shine"/>
    <ellipse cx="70" cy="74" rx="27" ry="9" fill={paint('sun')}/>
    <path d="M55 71L85 81M85 71L55 81" stroke="#562836" strokeWidth="8" strokeLinecap="round"/>
    <path d="M55 69L85 79M85 69L55 79" stroke="#B34824" strokeWidth="3" strokeLinecap="round"/>
    <circle cx="55" cy="81" r="3.7" fill="#F5A747"/>
    <circle cx="85" cy="81" r="3.7" fill="#E2A654"/>
    <path className="oa-flame" d="M55 69Q46 60 54 43Q54 52 60 51C60 35 76 36 67 15C86 27 76 44 82 48Q88 44 85 36C100 54 90 71 79 74Q63 80 55 69" fill={paint('flame')}/>
    <path className="oa-flame" style={{animationDelay:'-.34s'}} d="M60 69Q55 62 61 54Q61 61 65 59Q73 46 70 35C83 47 74 62 81 57L84 53Q87 64 79 71Q68 79 60 69" fill="#FFF165"/>
    <path className="oa-flame" d="M65 71Q63 67 69 61L71 54Q81 67 74 72Z" fill="#FFFFD4"/>
    {[[60,38],[76,31],[90,50],[53,54],[80,43]].map(([x,y],i) => <circle key={x} cx={x} cy={y} r={i%2 ? 1.5 : 2} className="oa-spark" style={{animationDelay:`-${.44*i}s`}} fill="#FFDF71"/>)}
    {tea && <g transform="translate(113 74)">
      {[0,72,144,216,288].map(angle => <ellipse key={angle} cy="-6" rx="5" ry="6" fill="#FFC6C6" transform={`rotate(${angle})`}/>)}
      <circle r="4.2" fill="#FF9A4F"/>
      <circle r="2" fill="#FFF29B"/>
    </g>}
  </svg>
}
