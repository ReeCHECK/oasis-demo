import React,{memo} from 'react'
import {ISLAND_ART} from './dioramaAssets'
import {lightQualities} from './data'

// Map user interest indices (0..7) to matching 3D diorama island art & lighthouse anchor position
// 0:音乐歌单, 1:桌游竞技, 2:占星塔罗, 3:摄影旅行, 4:猫猫萌宠, 5:书影音评, 6:咖啡美食, 7:运动户外
const INTEREST_TO_THEME=[
  {key:'music',label:'音乐灯塔',beaconPos:[33,24],builtInTower:true},
  {key:'windmill',label:'风车旅人',beaconPos:[76,26],builtInTower:false},
  {key:'observatory',label:'星象书房',beaconPos:[36,22],builtInTower:false},
  {key:'surf',label:'冲浪海湾',beaconPos:[76,25],builtInTower:false},
  {key:'cats',label:'橘猫花园',beaconPos:[24,28],builtInTower:false},
  {key:'observatory',label:'玻璃书房',beaconPos:[36,22],builtInTower:false},
  {key:'cafe',label:'咖啡果园',beaconPos:[78,24],builtInTower:false},
  {key:'surf',label:'户外海湾',beaconPos:[76,25],builtInTower:false}
]

const FALLBACK_KEYS=['music','windmill','observatory','cafe','cats','surf']

export function resolveIslandTheme(person,usedKeys){
  if(!person)return INTEREST_TO_THEME[0]
  if(person.id==='ludo')return {key:'ludo',label:'篝火桌游',party:true}
  if(person.id==='tea')return {key:'tea',label:'贝壳茶话',party:true}
  if(person.id==='radio')return {key:'radio',label:'电台派对',party:true}
  const likes=Array.isArray(person.interests)?person.interests:[]
  for(const idx of likes){
    const candidate=INTEREST_TO_THEME[idx]
    if(candidate&&(!usedKeys||!usedKeys.has(candidate.key)))return candidate
  }
  const primary=INTEREST_TO_THEME[likes[0]]
  if(primary)return primary
  const fb=FALLBACK_KEYS[(person.variant||0)%FALLBACK_KEYS.length]
  return INTEREST_TO_THEME.find(t=>t.key===fb)||INTEREST_TO_THEME[0]
}

// Mini coastal lighthouse turret perched on user islands that don't have a built-in lighthouse in the base sprite
function MiniBeaconTurret({color}){
  return <svg className="di-mini-tower" viewBox="0 0 36 58" aria-hidden="true">
    <ellipse cx="18" cy="52" rx="12" ry="4" fill="#102535" opacity=".42"/>
    <path d="M9 51L12.2 19H23.8L27 51Q18 54.5 9 51Z" fill="#f7efe0"/>
    <path d="M19 19H23.8L27 51Q22 52.8 19 52.8Z" fill="#d3c4ae" opacity=".6"/>
    <path d="M11.2 30Q18 32 24.8 30L25.6 38Q18 40 10.4 38Z" fill="#d95340"/>
    <path d="M15.4 52V45.5A2.6 2.6 0 0 1 20.6 45.5V52Z" fill="#5e3628"/>
    <rect x="9.5" y="16.5" width="17" height="3.2" rx="1.4" fill="#5b362e"/>
    <rect x="12.2" y="9" width="11.6" height="8" rx="1.8" fill={color} stroke="#5b362e" strokeWidth="1.2"/>
    <path d="M9 9.5Q18 0.5 27 9.5Z" fill="#d95340"/>
    <circle cx="18" cy="1.8" r="1.6" fill="#ffe49e"/>
  </svg>
}

export const DioramaIsland=memo(function DioramaIsland({theme,lightType='warm',weather='sunny',seed=0,className}){
  const key=theme?.key||'music'
  const src=ISLAND_ART[key]||ISLAND_ART.music
  const beaconColor=lightQualities[lightType]?.color||'#ffd275'
  const [bx,by]=theme?.beaconPos||[33,24]
  const delay=`-${((seed%7)*1.7).toFixed(1)}s`
  const night=weather==='night', rain=weather==='rain'
  return <div className={`di-wrap di-user di-${weather} ${className||''}`} aria-hidden="true">
    <img src={src} alt="" className="di-img" draggable={false}/>
    {(night||rain)&&<div className="di-glow" style={{'--beacon':beaconColor}}/>}
    {/* Rotating, breathing lighthouse top searchlight customized by user's lightType color */}
    <div className="di-beacon-anchor" style={{left:bx+'%',top:by+'%','--beacon':beaconColor,'--delay':delay}}>
      {!theme?.builtInTower&&<MiniBeaconTurret color={beaconColor}/>}
      <div className="di-rotator">
        <div className="di-searchlight"/>
      </div>
      <div className="di-lantern-halo"/>
      <div className="di-lantern-core"/>
    </div>
  </div>
})

export const DioramaPartyIsland=memo(function DioramaPartyIsland({kind='ludo',weather='sunny',className}){
  const src=ISLAND_ART[kind]||ISLAND_ART.ludo
  const night=weather==='night', rain=weather==='rain'
  const glowColor=kind==='tea'?'#ff8fb3':kind==='radio'?'#5fe8e0':'#ff9c38'
  return <div className={`di-wrap di-party di-party-${kind} di-${weather} ${className||''}`} aria-hidden="true">
    <img src={src} alt="" className="di-img" draggable={false}/>
    {(night||rain)&&<div className="di-fire-glow" style={{'--fire':glowColor}}/>}
  </div>
})
