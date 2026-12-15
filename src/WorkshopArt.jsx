import React,{useId} from 'react'
import {CircleOff} from 'lucide-react'
import {ISLAND_ART,WEATHER_BG} from './dioramaAssets'
import {ISLAND_PRESETS,DIY_MODULES} from './islandWorkshopData'
import {PaperBoat3DIcon} from './Icons'

function useGid(tag){
  return tag+useId().replace(/[^a-zA-Z0-9_-]/g,'')
}

// Resolve which 3D diorama island visual matches the current DIY state
export function resolveWorkshopArt(diy,decor){
  const preset=ISLAND_PRESETS.find(p=>p.id===diy?.preset)
  if(preset)return preset.art
  const houseMap={
    sakura:ISLAND_ART.tea,
    glass:ISLAND_ART.observatory,
    dome:ISLAND_ART.observatory,
    cat:ISLAND_ART.cats,
    cafe:ISLAND_ART.cafe,
    cabin:ISLAND_ART.music,
    windmill:ISLAND_ART.windmill,
    surf:ISLAND_ART.surf,
    pearl:ISLAND_ART.tea,
    cloud:ISLAND_ART.cats
  }
  if(decor?.glass)return ISLAND_ART.observatory
  return houseMap[diy?.house]||ISLAND_ART.music
}

// Live 2.5D synced Island Showcase for the top of 海岛工坊
export function WorkshopIslandStage({me,decor,diy,lit,day}){
  const art=resolveWorkshopArt(diy,decor)
  const houseName=DIY_MODULES[0].items.find(i=>i.id===diy?.house)?.name||'海岛木屋'
  const towerObj=DIY_MODULES[1].items.find(i=>i.id===diy?.tower)||DIY_MODULES[1].items[0]
  const landName=DIY_MODULES[2].items.find(i=>i.id===diy?.landscape)?.name||'海岸绿坡'
  const petLabel=decor?.pet==='fox'?'耳廓狐':decor?.pet==='gull'?'水手海鸥':null
  const presetObj=ISLAND_PRESETS.find(p=>p.id===diy?.preset)
  const bg=day?WEATHER_BG.sunny:WEATHER_BG.night

  return <div className={'wk-25d-stage'+(day?' is-day':' is-night')}>
    <img src={bg} alt="" className="wk-25d-bg" draggable={false}/>
    <div className="wk-25d-isle-wrap" key={art}>
      <img src={art} alt="" className="wk-25d-isle" draggable={false}/>
      {/* Synced lighthouse rotating beacon colored by selected tower */}
      {lit&&<div className="wk-25d-beacon" style={{'--beacon':towerObj.color}}>
        <div className="di-rotator"><div className="di-searchlight"/></div>
        <div className="di-lantern-halo"/>
        <div className="di-lantern-core"/>
      </div>}
      {/* Synced Coral Reef shimmer */}
      {decor?.coral&&<div className="wk-25d-coral" aria-hidden="true"/>}
      {/* Synced Glass Conservatory sunlit dome shimmer */}
      {decor?.glass&&<div className="wk-25d-glass" aria-hidden="true"/>}
      {/* Synced Origami Paper Crane (keeps .oa-crane class for visual & test verification) */}
      {decor?.crane&&<div className="wk-25d-crane oa-crane" aria-hidden="true">
        <PaperBoat3DIcon size={44}/>
      </div>}
      {/* Synced Pet badge */}
      {petLabel&&<span className="wk-25d-pet-tag">{petLabel}</span>}
    </div>
    <div className="wk-25d-summary">
      <b>{presetObj?presetObj.name:'自定义海岛'}</b>
      <span>{houseName} · {towerObj.name} · {landName}</span>
    </div>
  </div>
}

// Synced 2.5D headwear & outfit collar visual overlay for bust portrait in 旅人衣橱 / 精细捏脸
export function PortraitWearOverlay({look}){
  const {outfit=0,hat=3,item=0}=look||{}
  const outfitNames=['亚麻度假衬衫','宽松长袍','山系夹克','落日刺绣衫']
  const hatNames=['草帽','棒球帽','Hijab 轻纱','无头饰']
  const itemNames=['吉他','咖啡壶','小狐狸','游戏手柄']
  const collarTints=['#e8d2ad','#2fa69e','#d97c38','#d95b4e']

  return <>
    {/* Subtle synced headwear visual cue on top of portrait */}
    {hat===0&&<svg className="wk-wear-hat wk-hat-straw" viewBox="0 0 180 76" aria-hidden="true">
      <defs><linearGradient id="whS" x2="0" y2="1"><stop stopColor="#ffeab0"/><stop offset=".6" stopColor="#e2b05c"/><stop offset="1" stopColor="#a8742e"/></linearGradient></defs>
      <ellipse cx="90" cy="54" rx="84" ry="18" fill="#9c6a2a" opacity=".88"/>
      <ellipse cx="90" cy="50" rx="84" ry="17" fill="url(#whS)"/>
      <path d="M44 46Q48 10 90 10Q132 10 136 46Q90 56 44 46Z" fill="url(#whS)"/>
      <path d="M44 41Q90 50 136 41V48Q90 57 44 48Z" fill="#1e8a88"/>
    </svg>}
    {hat===1&&<svg className="wk-wear-hat wk-hat-cap" viewBox="0 0 180 74" aria-hidden="true">
      <defs><linearGradient id="whC" x2="1" y2="1"><stop stopColor="#6be6db"/><stop offset=".55" stopColor="#268d96"/><stop offset="1" stopColor="#124a63"/></linearGradient></defs>
      <path d="M42 46Q46 10 90 10Q134 10 138 46Z" fill="url(#whC)"/>
      <path d="M36 46Q90 34 148 48Q126 59 90 54Q54 54 36 46Z" fill="#165a73"/>
      <circle cx="90" cy="27" r="4.5" fill="#ffe399"/>
    </svg>}
    {hat===2&&<svg className="wk-wear-hat wk-hat-hijab" viewBox="0 0 180 120" aria-hidden="true">
      <defs><linearGradient id="whH" x2="0" y2="1"><stop stopColor="#72e0ce" stopOpacity=".88"/><stop offset="1" stopColor="#15636b" stopOpacity=".92"/></linearGradient></defs>
      <path d="M34 52Q38 4 90 4Q142 4 146 52Q148 92 128 112Q114 96 122 54Q118 22 90 22Q62 22 58 54Q66 96 52 112Q32 92 34 52Z" fill="url(#whH)"/>
    </svg>}
    {/* Synced outfit & trinket indicator pill */}
    <div className="wk-wear-pill">
      <i style={{background:collarTints[outfit]}}/>
      <span>{outfitNames[outfit]}{hat<3?` · ${hatNames[hat]}`:''} · {itemNames[item]}</span>
    </div>
  </>
}

// Upgraded 2.5D semi-realistic studio item art for 海岛装饰 & 岛上宠物
export function StudioSouvenir({kind}){
  const g=useGid('ss')
  if(kind==='none')return <CircleOff className="wk-empty" aria-hidden="true" strokeWidth={1.3}/>
  if(kind==='glass')return <div className="wk-25d-thumb"><img src={ISLAND_ART.observatory} alt="" draggable={false}/></div>
  if(kind==='coral')return <div className="wk-25d-thumb"><img src={ISLAND_ART.tea} alt="" draggable={false}/></div>
  if(kind==='crane')return <div className="wk-25d-thumb"><PaperBoat3DIcon size={58}/></div>
  return <svg viewBox="0 0 96 80" aria-hidden="true" className="wk-25d-svg">
    <defs>
      <radialGradient id={g+'ped'} cx=".5" cy=".5" r=".5"><stop stopColor="#5ce6d8" stopOpacity=".35"/><stop offset="1" stopColor="#0a2033" stopOpacity="0"/></radialGradient>
      <linearGradient id={g+'fur'} x1=".15" y1="0" x2=".85" y2="1"><stop stopColor="#ffe1a3"/><stop offset=".48" stopColor="#ef8e42"/><stop offset="1" stopColor="#a64322"/></linearGradient>
      <linearGradient id={g+'wing'} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#ffffff"/><stop offset=".6" stopColor="#dcebf2"/><stop offset="1" stopColor="#8ca8ba"/></linearGradient>
    </defs>
    <ellipse cx="48" cy="70" rx="34" ry="8" fill={`url(#${g}ped)`}/>
    <ellipse cx="48" cy="70" rx="22" ry="4.2" fill="#041524" opacity=".5"/>
    {kind==='fox'&&<g>
      <path d="M56 66Q76 66 80 48Q84 36 90 40Q92 70 56 66Z" fill={`url(#${g}fur)`}/>
      <path d="M78 48Q83 36 90 40L88 52L82 51Z" fill="#fff6de"/>
      <ellipse cx="46" cy="56" rx="17" ry="14" fill={`url(#${g}fur)`}/>
      <ellipse cx="46" cy="59" rx="10" ry="9" fill="#fff4d6"/>
      <path d="M22 30L14 9Q26 8 36 22Q46 18 56 22Q66 8 78 9L70 30Q74 48 46 49Q18 48 22 30Z" fill={`url(#${g}fur)`}/>
      <path d="M20 13L31 23L24 29ZM72 13L61 23L68 29Z" fill="#a8493b"/>
      <path d="M24 35Q36 32 46 41Q56 32 68 35Q64 49 46 49Q28 49 24 35Z" fill="#fff7e2"/>
      <circle cx="35" cy="34" r="2.7" fill="#2d1a1e"/><circle cx="57" cy="34" r="2.7" fill="#2d1a1e"/>
      <circle cx="34.2" cy="33.1" r=".9" fill="#fff"/><circle cx="56.2" cy="33.1" r=".9" fill="#fff"/>
      <path d="M43 40H49L46 43Z" fill="#472320"/>
      <path d="M32 48Q46 56 60 48" stroke="#3ed6c8" strokeWidth="4.5" strokeLinecap="round" fill="none"/>
      <circle cx="46" cy="53" r="3.4" fill="#ffe184"/>
    </g>}
    {kind==='gull'&&<g>
      <path d="M43 58L40 69H34M56 58L59 69H53" stroke="#e89a3c" strokeWidth="3.2" strokeLinecap="round" fill="none"/>
      <path d="M28 46C24 22 66 18 68 44Q78 49 85 46Q72 67 44 61Q26 57 28 46Z" fill={`url(#${g}wing)`}/>
      <path d="M52 43Q67 42 74 50L84 46Q74 62 54 57Z" fill="#7c9db0"/>
      <circle cx="39" cy="33" r="2.8" fill="#1e2a38"/><circle cx="38.2" cy="32.2" r=".9" fill="#fff"/>
      <path d="M30 34L14 38L30 41Z" fill="#f2b249"/>
      <path d="M32 43Q48 48 64 42L66 47Q48 53 31 47Z" fill="#e05642"/>
      <path d="M29 22Q48 12 67 22L64 28Q48 23 32 28Z" fill="#296e94"/>
      <path d="M32 25Q48 20 64 25" stroke="#fff2c2" strokeWidth="2" fill="none"/>
      <circle cx="48" cy="21" r="2.8" fill="#ffd978"/>
    </g>}
  </svg>
}

// Upgraded 2.5D semi-realistic coastal wardrobe & headwear icons
export function StudioOutfit({index}){
  const g=useGid('so')
  const palettes=[
    ['#fff6e3','#e6cfa4','#b89664','#7d5f3a'],
    ['#8ff2e4','#34ada6','#166f75','#0c4650'],
    ['#ffd48a','#e68d3b','#a84e1d','#592712'],
    ['#ffb89e','#e0634e','#9e3236','#5c1a24']
  ][index]||['#fff6e3','#e6cfa4','#b89664','#7d5f3a']
  return <svg viewBox="0 0 80 80" aria-hidden="true" className="wk-25d-svg">
    <defs>
      <linearGradient id={g+'m'} x1=".18" y1=".05" x2=".85" y2=".95">
        <stop stopColor={palettes[0]}/><stop offset=".45" stopColor={palettes[1]}/><stop offset=".85" stopColor={palettes[2]}/><stop offset="1" stopColor={palettes[3]}/>
      </linearGradient>
    </defs>
    <ellipse cx="40" cy="72" rx="24" ry="4.5" fill="#041524" opacity=".48"/>
    <path d={index===1?'M30 10L15 16L4 44L17 49L24 33L18 70Q40 76 62 70L56 33L63 49L76 44L65 16L50 10Q40 16 30 10Z':'M30 11L15 17L4 44L17 49L23 35L21 68Q40 73 59 68L57 35L63 49L76 44L65 17L50 11Q40 17 30 11Z'} fill={`url(#${g}m)`}/>
    {/* 2.5D fabric fold shadows & specular collar */}
    <path d="M23 35L21 67L27 68L27 38ZM57 35L59 67L53 68L53 38Z" fill="#081a2b" opacity=".2"/>
    <path d="M30 11L40 22L50 11" fill="none" stroke="#fff7df" strokeOpacity=".85" strokeWidth="2.4" strokeLinecap="round"/>
    <path d="M40 22V68" stroke={palettes[3]} strokeOpacity=".55" strokeWidth="1.6"/>
    {index===0&&[32,44,56].map(y=><circle key={y} cx="42.5" cy={y} r="1.8" fill="#8f663c"/>)}
    {index===1&&<path d="M21 63Q40 68 59 63M35 37L40 29L45 37L40 45Z" fill="none" stroke="#ffe199" strokeWidth="2"/>}
    {index===2&&<path d="M22 25H58V40L40 35L22 40Z" fill="#234860" opacity=".82"/>}
    {index===3&&<path d="M23 58Q40 63 57 58M25 22L40 31L55 22" fill="none" stroke="#ffe599" strokeWidth="2.2" strokeDasharray="3 2"/>}
  </svg>
}

export function StudioHat({index}){
  const g=useGid('sh')
  if(index===3)return <CircleOff className="wk-empty" aria-hidden="true" strokeWidth={1.3}/>
  return <svg viewBox="0 0 80 80" aria-hidden="true" className="wk-25d-svg">
    <defs>
      <linearGradient id={g+'s'} x1=".15" y1="0" x2=".85" y2="1"><stop stopColor="#fff3c4"/><stop offset=".55" stopColor="#e5b35d"/><stop offset="1" stopColor="#9e6b29"/></linearGradient>
      <linearGradient id={g+'c'} x1=".15" y1="0" x2=".85" y2="1"><stop stopColor="#8ef7ec"/><stop offset=".55" stopColor="#2ca3a8"/><stop offset="1" stopColor="#124f68"/></linearGradient>
    </defs>
    <ellipse cx="40" cy="64" rx="26" ry="5" fill="#041524" opacity=".45"/>
    {index===0&&<g transform="rotate(-6 40 42)">
      <ellipse cx="40" cy="50" rx="35" ry="10.5" fill="#9c6a2a"/>
      <ellipse cx="40" cy="47" rx="35" ry="10.5" fill={`url(#${g}s)`}/>
      <path d="M20 45Q22 20 40 20Q58 20 60 45Q40 53 20 45Z" fill={`url(#${g}s)`}/>
      <path d="M20 39Q40 46 60 39V45Q40 52 20 45Z" fill="#1d8a86"/>
      <circle cx="53" cy="44" r="3.5" fill="#ffae4a"/>
    </g>}
    {index===1&&<g>
      <path d="M14 50Q15 20 40 19Q64 19 64 49Z" fill={`url(#${g}c)`}/>
      <path d="M14 49Q40 38 62 44L75 54Q74 62 56 57Q38 49 14 52Z" fill="#145670"/>
      <path d="M36 27L38 31L42 32.5L38 34L36 38L34 34L30 32.5L34 31Z" fill="#ffe79e"/>
    </g>}
    {index===2&&<g>
      <path fillRule="evenodd" d="M40 10Q65 10 64 43Q64 54 72 62Q40 78 8 62Q16 54 16 43Q15 10 40 10ZM40 22Q26 28 26 40C26 60 54 60 54 40Q54 28 40 22Z" fill={`url(#${g}c)`}/>
      <path d="M22 28Q40 6 58 28M16 55Q40 68 64 55" fill="none" stroke="#c8fff5" strokeOpacity=".72" strokeWidth="2" strokeLinecap="round"/>
      <circle cx="58" cy="56" r="3.4" fill="#ffe28c"/>
    </g>}
  </svg>
}
