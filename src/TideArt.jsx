import React,{useId} from 'react'
import {Avatar} from './Island'

// Rounded resin, lit from the upper start corner. Gradients are local to each icon.
const tones={
 mint:['cffff3','6bffda','22d4b6','00948e','05617c'],
 blue:['cefaff','6aceff','3893ff','3052d8','233098'],
 violet:['ffe2ff','dfadff','b16af9','7846dc','56219b'],
 pearl:['ffffff','f7fbff','daeaff','a7c6fc','728cd5'],
 pink:['ffe2e3','ffabae','ff7183','ea4167','af2e58'],
 orange:['fff1ad','ffbe66','ff8348','f84a39','c82f52'],
 gold:['ffffe4','fff291','ffd453','ffa22b','e37826'],
 wood:['ffd698','f9ae66','c97742','944029','5c2934'],
 dark:['699cbb','395b83','21436b','152d58','12153e'],
}
function Spot({x,y,r=4,color='#fffceb'}){
  return <path d="M0 -1 Q.14 -.18 .86 0 Q.14 .18 0 1 Q-.14 .18 -.86 0 Q-.14 -.18 0 -1" transform={`translate(${x} ${y}) scale(${r})`} fill={color}/>
}
function Palm({p}){
  return <>
    <path d="M47 76Q48 52 33 31" fill="none" stroke={p.wood} strokeWidth="11" strokeLinecap="round"/>
    <path d="M43 69Q44 49 33 33" fill="none" stroke="#ffd98a" strokeWidth="3" opacity=".72"/>
    {[[-12,1],[34,1],[84,.8],[165,.87],[211,.76],[-59,.7]].map(([a,s],i)=>
      <path key={a} d="M0 0C4 -17 26 -16 33 1Q35 7 29 4Q18 -1 3 3Z" transform={`translate(34 33) rotate(${a}) scale(${s})`} fill={i%2?p.mint:p.leaf} />)}
    <circle cx="33" cy="35" r="5.7" fill={p.wood}/><circle cx="40" cy="37" r="5" fill={p.wood}/>
  </>
}
function Foam({p}){
  return <>
    <ellipse cx="50" cy="82" rx="47" ry="14" fill={p.blue}/>
    <ellipse cx="50" cy="78" rx="47" ry="14" fill={p.mint}/>
    <path d="M6 78Q12 69 40 68M58 88Q83 87 90 81" stroke="#d7fff8" fill="none" strokeWidth="3" strokeLinecap="round"/>
    <ellipse cx="50" cy="76" rx="38" ry="10" fill={p.wood}/>
    <path d="M12 75C13 52 80 51 88 75C82 85 19 85 12 75" fill={p.gold}/>
  </>
}
function IslandMark({p}){
  return <>
    <circle cx="73" cy="33" r="17" fill={p.gold}/>
    <Foam p={p}/>
    <path fill={p.leaf} d="M22 75C0 54 24 48 30 67C37 51 49 60 38 75M54 73C39 56 58 53 62 66C67 43 88 52 73 73Z"/>
    <Palm p={p}/>
  </>
}
function Compass({p}){
  return <g transform="rotate(9 50 50)">
    <circle cx="50" cy="54" r="43" fill={p.blue}/>
    <circle cx="49" cy="49" r="43" fill={p.pearl}/>
    <circle cx="49" cy="49" r="36" fill={p.blue}/>
    <path d="M18 46Q21 22 45 18" stroke="#cdffff" strokeWidth="4" opacity=".6" fill="none" strokeLinecap="round"/>
    <g transform="rotate(30 49 49)">
      <path d="M49 14Q51 13 53 18L65 49L49 59L33 49L45 18Q47 13 49 14" fill={p.orange}/>
      <path d="M33 49L49 43L65 49L53 80Q49 89 45 80Z" fill={p.pearl}/>
      <path d="M49 15L49 84L65 49Z" fill="#3d2150" opacity=".19"/>
      <circle cx="49" cy="49" r="7" fill="#fff"/><circle cx="49" cy="49" r="4" fill={p.dark}/>
    </g>
  </g>
}
function Fire({p}){
  return <>
    {[22,-22].map(a=><g key={a} transform={`rotate(${a} 50 78)`}>
      <rect x="10" y="70" width="80" height="17" rx="8" fill={p.wood}/>
      <ellipse cx={a>0?82:18} cy="78" rx="7" ry="8" fill={p.orange}/>
      <ellipse cx={a>0?82:18} cy="78" rx="4" ry="5" fill={p.wood}/>
    </g>)}
    <path d="M48 78C21 78 9 55 21 32Q23 28 26 32L30 38C30 20 53 17 52 6Q52 1 58 5Q77 17 70 37L77 28Q80 25 82 30C94 55 77 78 48 78" fill={p.orange}/>
    <path d="M32 48Q24 64 39 73M38 31Q40 25 49 20" fill="none" stroke="#fff7c2" strokeWidth="4" strokeLinecap="round" opacity=".78"/>
    <path d="M53 75C32 75 30 56 39 45Q42 53 46 49Q54 43 54 30Q54 27 58 30C81 53 71 75 53 75" fill={p.gold}/>
    <path d="M53 71C41 69 48 61 56 52C62 58 65 71 53 71Z" fill="#ffffdd"/>
    <Spot x={20} y={16} r={6}/><Spot x={87} y={16} r={4} color="#ffe388"/>
  </>
}
function Bubble({p,tag}){
  const body="M7 36C7 13 22 6 47 6C74 6 86 17 86 39C86 63 72 72 46 72L29 83Q24 86 24 81V69Q6 64 7 36Z"
  return <>
    <g transform="translate(99 28) scale(-.75 .8)"><path d={body} fill={tag?p.pink:p.violet}/></g>
    <g transform="rotate(-8 46 42) scale(.94)">
      <path d={body} transform="translate(2 5)" fill={tag?p.violet:p.blue}/>
      <path d={body} fill={tag?p.pearl:p.mint}/>
      <path d="M14 32Q15 15 35 13" strokeWidth="4.5" stroke="white" opacity=".75" fill="none" strokeLinecap="round"/>
      {tag?<path d="M41 21L32 57M61 21L52 57M29 32H68M25 47H64" stroke={p.violet} fill="none" strokeLinecap="round" strokeWidth="7"/>:
        [28,47,66].map(x=><circle key={x} cx={x} cy="41" r="6" fill="#fff"/>)}
    </g>
    {tag&&<Spot x={87} y={16} r={8}/>}
  </>
}
function Headset({p}){
  return <g transform="rotate(15 50 50)" strokeLinecap="round">
    <path d="M14 69V48C14 2 85 2 85 48V68" fill="none" stroke={p.dark} strokeWidth="14"/>
    <path d="M13 66V44C13 -3 84 -3 84 44V66" fill="none" stroke={p.mint} strokeWidth="14"/>
    <path d="M9 46C8 14 38 1 60 10" fill="none" stroke="#efffff" strokeWidth="3.6" opacity=".93"/>
    {[false,true].map(flip=><g key={String(flip)} transform={flip?'translate(100) scale(-1 1)':undefined}>
      <rect x="11" y="44" width="24" height="44" rx="11" fill={p.dark}/>
      <rect x="8" y="43" width="21" height="45" rx="10" fill={p.mint}/>
      <rect x="2" y="48" width="19" height="33" rx="9.5" fill={p.pearl}/>
      <path d="M7 61Q7 54 12 53" stroke="#fff" strokeWidth="3.5" fill="none"/>
      <path d="M10 38H17" stroke="#507da1" strokeWidth="3"/>
    </g>)}
    <path d="M42 52V61M50 44V69M58 50V63" stroke="white" strokeWidth="4.5"/>
  </g>
}
function Moon({p}){
  const crescent="M64 6C40 18 53 55 86 47Q93 45 90 52C73 97 10 79 15 38C18 11 43 2 64 6Z"
  return <>
    <path d={crescent} fill={p.orange} transform="translate(1 4)"/>
    <path d={crescent} fill={p.gold}/>
    <path d="M22 39Q23 17 46 12" fill="none" stroke="#fffbe3" strokeWidth="5" strokeLinecap="round"/>
    <Spot x={75} y={24} r={14}/><Spot x={89} y={9} r={5} color="#ffdf99"/>
    <rect x="9" y="72" width="66" height="20" rx="10" fill={p.pearl}/>
    <circle cx="57" cy="76" r="15" fill={p.pearl}/><circle cx="36" cy="70" r="22" fill={p.pearl}/><circle cx="16" cy="78" r="14" fill={p.pearl}/>
  </>
}
function Lamp({p}){
  return <>
    <circle cx="50" cy="18" r="13" fill="none" stroke={p.wood} strokeWidth="6"/>
    <path d="M39 15Q42 4 54 7" stroke="#ffefae" strokeWidth="2" strokeLinecap="round" fill="none"/>
    <rect x="19" y="34" width="62" height="54" rx="17" fill={p.gold}/>
    <rect x="25" y="38" width="50" height="43" rx="12" fill={p.lit}/>
    <path d="M20 37L35 24H65L80 37Z" fill={p.wood}/>
    <rect x="33" y="20" width="34" height="10" rx="5" fill={p.gold}/>
    <rect x="14" y="32" width="72" height="11" rx="5.5" fill={p.gold}/>
    <path d="M23 37H61" stroke="#fff9c4" strokeWidth="3" strokeLinecap="round"/>
    <rect x="16" y="78" width="68" height="16" rx="8" fill={p.wood}/>
    <rect x="13" y="77" width="74" height="10" rx="5" fill={p.gold}/>
    <Spot x={50} y={60} r={16}/>
    <path d="M31 51V64" stroke="white" strokeWidth="4" opacity=".86" strokeLinecap="round"/>
  </>
}
function Tent({p,standalone=true}){
  return <>
    {standalone&&<Foam p={p}/>}
    <path d="M24 30H76V75H24Z" fill={p.wood}/>
    <rect x="29" y="35" width="42" height="36" rx="5" fill={p.orange}/>
    <path d="M27 36H73V69H27Z" fill={p.lit}/>
    <path d="M18 32L38 35Q37 53 26 59Q31 64 33 74H16Q23 63 21 55Z M82 32L62 35Q63 53 74 59Q69 64 67 74H84Q77 63 79 55Z" fill={p.pearl}/>
    <path d="M12 34L45 10Q50 6 55 10L88 34Q92 39 83 40H17Q9 39 12 34Z" fill={p.mint}/>
    <path d="M50 9L66 40H34Z" fill="white" opacity=".82"/><circle cx="50" cy="9" r="5" fill={p.gold}/>
    <rect x="34" y="70" width="32" height="9" rx="4" fill={p.wood}/>
    <rect x="29" y="78" width="42" height="9" rx="4" fill={p.wood}/>
    <Spot x={50} y={54} r={9}/>
  </>
}
const artwork={island:IslandMark,compass:Compass,voice:Headset,topics:Bubble,chat:Bubble,live:Fire,journal:Moon,lantern:Lamp,tent:Tent}
const gradients={
  island:'gold blue mint wood leaf',compass:'orange pearl blue dark',voice:'mint dark pearl',
  topics:'pink violet pearl',chat:'mint blue violet',live:'wood orange gold',journal:'gold orange pearl',
  lantern:'gold lit wood',tent:'wood mint gold blue lit pearl'
}
function useMaterials(names){
  const id='tide'+useId().replaceAll(':','')
  const keys=names.split(' ')
  const p=Object.fromEntries(keys.map(k=>[k,'url(#'+id+k+')']))
  const defs=<defs>
      {keys.map(k=><radialGradient key={k} id={id+k} cx=".3" cy=".16" r=".91" fx=".26" fy=".1">
        {(tones[k]||(k==='lit'?['ffffff','fffde3','ffef83','ffc846','f59627']:['dfff8e','a4f76b','42d477','17a88a','027479'])).map((t,i)=>
          <stop key={i} offset={[0,.23,.61,.9,1][i]} stopColor={'#'+t}/>)}
      </radialGradient>)}
    </defs>
  return {id,p,defs}
}
export function TideIcon({kind,className='',...props}){
  const {p,defs}=useMaterials(gradients[kind])
  const Icon=artwork[kind]
  return <svg className={'tide-icon '+className} viewBox="0 0 100 100" aria-hidden="true" {...props}>
    {defs}
    <Icon p={p} tag={kind==='topics'}/>
  </svg>
}

function Tower({p,light}){
  return <g>
    <g className="tide-rays" fill={p.ray}>
      <path d="M-9 -6L-151 -38V30L-9 6Z"/><path d="M9 -6L151 -38V30L9 6Z"/>
    </g>
    <ellipse cy="92" rx="35" ry="10" fill={p.dark}/>
    <path d="M-30 86L-17 10H17L30 86Q0 96 -30 86" fill={p.stone}/>
    <path d="M-26 66L-23 48Q0 55 23 48L26 66Q0 73 -26 66M-20 32L-17 15H17L20 32Q0 38 -20 32" fill={p.stripe}/>
    <path d="M-8 90V77A8 8 0 0 1 8 77V90Z" fill={p.dark}/>
    <circle cy="46" r="6" fill={p.dark}/><circle cy="46" r="3" fill={p.lit}/>
    <rect x="-19" y="-14" width="38" height="28" rx="6" fill={p.dark}/>
    <rect x="-14" y="-13" width="28" height="25" rx="5" fill={light}/>
    <path d="M0 -31V-42" stroke="#ffeea2" strokeWidth="3"/>
    <circle cy="-42" r="5" fill={p.gold}/>
    <path d="M-23 -15A23 19 0 0 1 23 -15" fill={p.orange}/>
    <path d="M-16 -22Q-12 -28 -6 -29" fill="none" stroke="#ffebc3" strokeWidth="3" strokeLinecap="round"/>
    <rect x="-26" y="-17" width="52" height="7" rx="3.5" fill={p.stripe}/>
    <rect x="-25" y="10" width="50" height="8" rx="4" fill={p.dark}/>
    <circle r="31" fill={p.glow} className="glow-breathe"/>
    <circle r="7" fill="#fffef1"/>
  </g>
}

export function Lagoon({look,light='#6af6dd',variant=0,className}){
  const {id,p,defs}=useMaterials('dark mint gold blue orange wood leaf lit pearl pink violet')
  const finishes={...p,ray:'url(#'+id+'ray)',stone:'url(#'+id+'wall)',stripe:'url(#'+id+'stripe)',glow:'url(#'+id+'glow)'}
  const roof=[p.orange,p.mint,p.violet,p.blue][variant]||p.mint
  return <svg className={className} viewBox="0 0 340 210" aria-hidden="true">
    {defs}
    <defs>
      <linearGradient id={id+'ray'} gradientUnits="userSpaceOnUse" x1="-151" x2="151">
        <stop stopColor={light} stopOpacity="0"/><stop offset=".5" stopColor={light}/><stop offset="1" stopColor={light} stopOpacity="0"/>
      </linearGradient>
      <linearGradient id={id+'wall'}>
        <stop stopColor="#b0cdff"/><stop offset=".24" stopColor="#fffdf4"/><stop offset=".49" stopColor="#fff5d9"/><stop offset="1" stopColor="#8a9bc4"/>
      </linearGradient>
      <linearGradient id={id+'stripe'}>
        <stop stopColor="#ee4937"/><stop offset=".23" stopColor="#ff9270"/><stop offset=".52" stopColor="#ff5d43"/><stop offset="1" stopColor="#9e2e44"/>
      </linearGradient>
      <radialGradient id={id+'glow'}><stop stopColor="white"/><stop offset=".35" stopColor={light}/><stop offset="1" stopColor={light} stopOpacity="0"/></radialGradient>
    </defs>
    <ellipse cx="170" cy="166" rx="162" ry="39" fill={finishes.glow} opacity=".33"/>
    <ellipse cx="170" cy="167" rx="144" ry="31" stroke={light} strokeWidth="1.5" fill="none" opacity=".53"/>
    <ellipse cx="170" cy="166" rx="124" ry="30" fill={p.blue}/>
    <ellipse cx="170" cy="161" rx="124" ry="28" fill={p.mint}/>
    <ellipse cx="170" cy="158" rx="113" ry="25" fill="#e7ffec"/>
    <ellipse cx="170" cy="155" rx="108" ry="25" fill={p.wood}/>
    <ellipse cx="170" cy="150" rx="108" ry="25" fill={p.gold}/>
    <g transform={look?'translate(302 48) scale(-1.43 1.43)':'translate(73 64) scale(1.1)'}><Palm p={p}/></g>
    {look&&<g transform="translate(90 45) scale(1.6 1.22)">
      <Tent standalone={false} p={{...p,mint:roof}}/>
    </g>}
    <g transform={look?'translate(91 73) scale(.81)':'translate(170 55)'}><Tower p={finishes} light={light}/></g>
    {[0,1].map(i=><g key={i} transform={i?'translate(340 0) scale(-1 1)':undefined}>
      <ellipse cx="91" cy="151" rx="25" ry="8" fill="#704229" opacity=".28"/>
      {[[-54,1],[-18,.86],[25,.65]].map(([angle,s],n)=><ellipse key={angle} transform={`translate(87 150) rotate(${angle}) scale(${s})`} cy="-17" rx="8" ry="22" fill={n===1?p.leaf:p.mint}/>)}
      <ellipse cx="76" cy="152" rx="10" ry="7" fill={p.dark}/>
      <ellipse cx="89" cy="155" rx="8" ry="6" fill={p.pearl}/>
      <path d="M50 178Q70 185 105 187M37 149L54 145" fill="none" stroke="#b6fffb" strokeWidth="2" strokeLinecap="round"/>
    </g>)}
    {look&&<>
      {[0,1,2,3].map(i=><rect key={i} x={149-2*i} y={171+i*7} width={42+i*4} height="8" rx="3" fill={p.wood}/>)}
      <ellipse cx="170" cy="167" rx="26" ry="4.5" fill="#5a3417" opacity=".36"/>
      <svg x="126" y="0" width="88" height="170" viewBox="0 0 88 170"><Avatar full look={look}/></svg>
    </>}
    <Spot x={54} y={48} r={6}/><Spot x={277} y={78} r={4}/><Spot x={293} y={137} r={5}/><Spot x={111} y={181} r={5}/>
  </svg>
}
