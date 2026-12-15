import React,{memo} from 'react'
import {ISLAND_ART} from './dioramaAssets'

// Map user interest indices (0..7) to matching 3D diorama island art & theme label
// 0:音乐歌单, 1:桌游竞技, 2:占星塔罗, 3:摄影旅行, 4:猫猫萌宠, 5:书影音评, 6:咖啡美食, 7:运动户外
const INTEREST_TO_THEME=[
  {key:'music',label:'音乐灯塔',hasBeam:true},
  {key:'windmill',label:'风车旅人',hasBeam:false},
  {key:'observatory',label:'星象书房',hasBeam:true},
  {key:'surf',label:'冲浪海湾',hasBeam:false},
  {key:'cats',label:'橘猫花园',hasBeam:false},
  {key:'observatory',label:'玻璃书房',hasBeam:true},
  {key:'cafe',label:'咖啡果园',hasBeam:false},
  {key:'surf',label:'户外海湾',hasBeam:false}
]

const FALLBACK_KEYS=['music','windmill','observatory','cafe','cats','surf']

export function resolveIslandTheme(person,usedKeys){
  if(!person)return {key:'music',label:'海岛',hasBeam:true}
  if(person.id==='ludo')return {key:'ludo',label:'篝火桌游',hasBeam:false,campfire:true}
  if(person.id==='tea')return {key:'tea',label:'贝壳茶话',hasBeam:false,campfire:true}
  const likes=Array.isArray(person.interests)?person.interests:[]
  // Prefer the user's primary interest, or secondary interest if primary is already used in this viewport
  for(const idx of likes){
    const candidate=INTEREST_TO_THEME[idx]
    if(candidate&&(!usedKeys||!usedKeys.has(candidate.key)))return candidate
  }
  const primary=INTEREST_TO_THEME[likes[0]]
  if(primary)return primary
  const fb=FALLBACK_KEYS[(person.variant||0)%FALLBACK_KEYS.length]
  return {key:fb,label:'星海小岛',hasBeam:fb==='music'||fb==='observatory'}
}

export const DioramaIsland=memo(function DioramaIsland({theme,mood='#ffd275',weather='sunny',className}){
  const key=theme?.key||'music'
  const src=ISLAND_ART[key]||ISLAND_ART.music
  const night=weather==='night', rain=weather==='rain'
  return <div className={`di-wrap di-${weather} ${className||''}`} aria-hidden="true">
    <img src={src} alt="" className="di-img" draggable={false}/>
    {(night||rain)&&<div className="di-glow" style={{'--mood':mood}}/>}
    {night&&theme?.hasBeam&&<div className="di-beam" style={{'--mood':mood}}/>}
  </div>
})

export const DioramaCampfire=memo(function DioramaCampfire({tea=false,weather='sunny',className}){
  const src=tea?ISLAND_ART.tea:ISLAND_ART.ludo
  const night=weather==='night', rain=weather==='rain'
  return <div className={`di-wrap di-camp di-${weather} ${className||''}`} aria-hidden="true">
    <img src={src} alt="" className="di-img" draggable={false}/>
    {(night||rain)&&<div className="di-fire-glow" style={{'--fire':tea?'#ff8fb3':'#ff9c38'}}/>}
  </div>
})
