import {quickChange,Stage,FaceKit} from './Hayyo'
import React, {useEffect, useRef, useState} from 'react'
import {ScanFace, Check, CircleOff, RotateCcw, Shirt, TreePalm, X, Lock, Sparkles, Trophy} from 'lucide-react'
import {Avatar, skinColors} from './Island'
import {Charm} from './Journey'
import {ISLAND_PRESETS, DIY_MODULES, ISLAND_TASKS, DEFAULT_DIY} from './islandWorkshopData'
import {WorkshopIslandStage, PortraitWearOverlay, StudioSouvenir, StudioOutfit, StudioHat} from './WorkshopArt'
import './workshop.css'

const islandPieces = [
  ['coral', '珊瑚礁地形'],
  ['glass', '玻璃花房凉亭'],
  ['crane', '千纸鹤纸船'],
]
const pets = [['fox', '耳廓狐'], ['gull', '水手海鸥'], ['none', '不带宠物']]
const wardrobe = [
  ['outfit', '服饰', ['亚麻度假衬衫', '宽松长袍', '山系夹克', '落日刺绣衫']],
  ['hat', '头饰', ['草帽', '棒球帽', 'Hijab 轻纱', '无头饰']],
  ['item', '破冰信物', ['吉他', '咖啡壶', '小狐狸', '游戏手柄']],
]
const shades = ['浅杏色', '暖蜜色', '小麦色', '深棕色']
const emptyIsland = {coral:false, glass:false, crane:false, pet:'none'}

function Souvenir({kind}) {
  if (kind === 'none') return <CircleOff className="wk-empty" aria-hidden="true" strokeWidth={1.2}/>
  const gid = 'sv-' + kind
  return <svg viewBox="0 0 100 82" aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
    <defs>
      <radialGradient id={gid+'-glow'} cx="50%" cy="48%" r="48%">
        <stop offset="0%" stopColor="#7ff3e0" stopOpacity=".24"/>
        <stop offset="100%" stopColor="#0f2544" stopOpacity="0"/>
      </radialGradient>
      <linearGradient id={gid+'-coral'} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ffb7a5"/><stop offset="50%" stopColor="#ff6870"/><stop offset="100%" stopColor="#b9324e"/>
      </linearGradient>
      <linearGradient id={gid+'-glass'} x1="15%" y1="0%" x2="85%" y2="100%">
        <stop offset="0%" stopColor="#dcfffb" stopOpacity=".86"/><stop offset="55%" stopColor="#4ec4c8" stopOpacity=".74"/><stop offset="100%" stopColor="#1b5d82" stopOpacity=".9"/>
      </linearGradient>
      <linearGradient id={gid+'-gold'} x1="15%" y1="0%" x2="85%" y2="100%">
        <stop offset="0%" stopColor="#fff7d2"/><stop offset="55%" stopColor="#ffd17a"/><stop offset="100%" stopColor="#c47434"/>
      </linearGradient>
      <linearGradient id={gid+'-fox'} x1="15%" y1="0%" x2="85%" y2="100%">
        <stop offset="0%" stopColor="#ffc57a"/><stop offset="50%" stopColor="#ff8838"/><stop offset="100%" stopColor="#c24924"/>
      </linearGradient>
    </defs>
    <circle cx="50" cy="40" r="38" fill={`url(#${gid}-glow)`}/>
    <ellipse cx="50" cy="72.5" rx="37" ry="5.5" fill="#041527" opacity=".52"/>
    {kind === 'coral' && <>
      <path d="M7 69L23 55L42 60L54 53L68 56L80 51L93 70Q54 80 7 69" fill="#3b7f88"/>
      <path d="M8 69L28 61L38 68L49 62L60 69L79 57L93 70Q56 79 8 69" fill="#1e4b73"/>
      <g stroke={`url(#${gid}-coral)`} strokeWidth="7.2" fill="none">
        <path d="M46 67Q53 53 45 42Q33 30 43 11M47 48Q25 49 26 31L27 24M38 37L34 22L27 17M46 42Q57 44 60 31L59 11M51 59Q71 58 72 45L70 33M60 26Q71 26 73 17"/>
      </g>
      <path d="M46 65Q51 52 44 41Q34 26 43 11M32 43Q23 36 26 24M34 22L27 16M57 36L59 10M67 52Q73 45 70 33M67 24L73 17" fill="none" stroke="#ffd2b0" strokeOpacity=".78" strokeWidth="2.4"/>
      {[[19,67,-18,21],[26,72,4,18],[34,70,21,23],[69,70,-15,11],[76,69,11,23],[81,71,34,18]].map(([x,y,rot,size])=><g key={x} transform={`translate(${x} ${y}) rotate(${rot})`}>
        <rect x="-5" y={-size} width="10" height={size+2} rx="5" fill="#7d53b2"/>
        <ellipse cy={-size+2} rx="4" ry="2.8" fill="#46326d" stroke="#d9b4ff" strokeOpacity=".65" strokeWidth="1.4"/>
      </g>)}
      <path d="M16 70Q35 73 62 70M35 75H74" stroke="#7cf2e8" strokeOpacity=".78" strokeWidth="2" fill="none"/>
    </>}
    {kind === 'glass' && <>
      <path d="M15 65V40A35 32 0 0 1 85 40V65Z" fill={`url(#${gid}-glass)`} stroke="#ffe6b2" strokeOpacity=".75" strokeWidth="2.2"/>
      <path d="M18 61V38H83V63Z" fill="#235c7a" opacity=".78"/>
      <path d="M19 36Q22 15 49 10H55L29 36ZM19 55L31 40H36L19 60ZM61 64L79 42V47L66 64Z" fill="#e2ffff" opacity=".5"/>
      <path d="M32 65V37Q36 12 50 8Q64 12 68 37V65M50 10V37M16 37H84" fill="none" stroke="#ffe5ad" strokeOpacity=".82" strokeWidth="2.2"/>
      <path d="M39 64V49A11 11 0 0 1 61 49V64Z" fill="#1e3c56"/>
      <circle cx="50" cy="51" r="10" fill="#ffba52" opacity=".36"/>
      <path d="M50 39V46" stroke="#ffcf73" strokeWidth="2"/>
      <rect x="46" y="46" width="8" height="10" rx="4" fill="#fffcd2"/>
      <path d="M11 65H90L94 71H6Z" fill={`url(#${gid}-gold)`}/>
      {[0,1].map(i=><g key={i} transform={i?'translate(100) scale(-1 1)':undefined}>
        <path d="M22 62Q1 60 5 47Q14 49 22 62Q11 35 22 36Q30 44 22 62Q29 42 38 48Q36 59 22 62" fill="#6ae0a4"/>
        <path d="M14 60H30L28 69H16Z" fill="#ea7751"/>
        <path d="M14 61H30" stroke="#ffe09e" strokeWidth="2.6"/>
      </g>)}
    </>}
    {kind === 'crane' && <>
      <ellipse cx="50" cy="65" rx="44" ry="8.5" fill="#46dbd3" opacity=".36"/>
      <path d="M5 65H25M25 73H68M35 77H57M61 71H88" stroke="#aefdf2" strokeOpacity=".7" strokeWidth="1.5"/>
      <path d="M8 39L18 22L42 48L32 54L18 29Z" fill="#f3c572"/>
      <path d="M8 39L18 22L18 29ZM18 22L45 52L37 57Z" fill="#fff3d2"/>
      <path d="M41 57L42 5L63 48L92 24L68 64Z" fill={`url(#${gid}-gold)`}/>
      <path d="M41 57L42 5L53 48L63 48L92 24L68 64Z" fill="#d88b3d" opacity=".88"/>
      <path d="M29 48L79 12L61 51L68 64L40 64Z" fill="#ffefc7"/>
      <path d="M79 12L41 63L29 48Z" fill="#fffbe4"/>
      <path d="M40 64L61 51L68 64Z" fill="#eba44f"/>
      <path d="M22 1L24 9L31 11L24 13L22 21L20 13L13 11L20 9ZM83 46L85 52L91 54L85 56L83 62L81 56L75 54L81 52Z" fill="#ffe694"/>
    </>}
    {kind === 'fox' && <>
      <path d="M56 71Q74 70 78 54Q83 39 94 40Q102 79 56 71Z" fill="#df6b26"/>
      <path d="M77 56Q82 37 95 39L95 55L90 53L89 59L83 54Z" fill="#fff4d4"/>
      <path d="M28 71Q23 52 38 44H53Q72 54 65 71Z" fill={`url(#${gid}-fox)`}/>
      <path d="M34 71Q30 50 45 50Q59 49 57 71" fill="#fff2ca"/>
      <path d="M29 49Q45 60 61 49" stroke="#42e3ce" fill="none" strokeWidth="6"/>
      <path d="M15 30Q8 16 11 5Q21 4 34 18Q45 15 56 18Q69 4 80 5Q83 16 75 30C88 61 3 61 15 30" fill={`url(#${gid}-fox)`}/>
      <path d="M15 10L29 21L19 28ZM75 10L61 21L71 28Z" fill="#aa4436"/>
      <path d="M14 36Q32 31 45 45Q58 31 77 36C74 59 17 59 14 36" fill="#fff6dd"/>
      <path d="M25 35Q29 28 33 35M57 35Q61 28 65 35M43 41L45 42L47 41" fill="none" stroke="#5c2a2f" strokeWidth="3.2"/>
      <circle cx="45" cy="57" r="4.2" fill={`url(#${gid}-gold)`}/>
      <path d="M31 70H36M55 70H60" stroke="#9e492a" strokeWidth="6"/>
    </>}
    {kind === 'gull' && <>
      <path d="M44 58L41 72H33M59 59L62 72H54" fill="none" stroke="#ffad4f" strokeWidth="4"/>
      <path d="M35 44C12 4 78 2 66 41Q72 55 90 52Q69 76 40 62Q22 54 35 44" fill="#fffdf0"/>
      <path d="M56 43Q69 43 73 53L89 49Q80 69 57 60C48 57 47 44 56 43" fill="#9bc0cc"/>
      <path d="M73 58L90 49L81 62Z" fill="#364b64"/>
      <path d="M59 48Q61 54 74 54" stroke="#d8f6f4" strokeWidth="2" fill="none"/>
      <circle cx="41" cy="31" r="3.5" fill="#212942"/><circle cx="42" cy="30" r="1.1" fill="white"/>
      <path d="M32 31L12 36L31 40L37 36Z" fill={`url(#${gid}-gold)`}/>
      <path d="M32 40Q49 46 68 38L69 44L62 46L80 45L77 52L64 48L74 55L67 59L58 47Q43 50 32 46Z" fill="#ec5b47"/>
      <g transform="rotate(8 51 18)">
        <path d="M31 18L25 10Q53-3 75 10L69 21" fill="#3a8ebd"/>
        <path d="M31 18Q48 13 68 18V23Q50 19 31 23Z" fill="#173560"/>
        <path d="M30 12Q50 6 70 12" stroke="#fff4cc" strokeWidth="2" fill="none"/>
        <circle cx="50" cy="15" r="4" fill={`url(#${gid}-gold)`}/>
      </g>
    </>}
  </svg>
}

function Outfit({index}) {
  const robe = index === 1, jacket = index === 2, oid = 'of-' + index
  return <svg viewBox="0 0 80 80" aria-hidden="true" strokeLinejoin="round">
    <defs>
      <linearGradient id={oid+'-main'} x1="15%" y1="0%" x2="85%" y2="100%">
        {index===0 && <><stop offset="0%" stopColor="#ffecc9"/><stop offset="100%" stopColor="#d9aa6e"/></>}
        {index===1 && <><stop offset="0%" stopColor="#6be0d5"/><stop offset="100%" stopColor="#125d62"/></>}
        {index===2 && <><stop offset="0%" stopColor="#ffb766"/><stop offset="100%" stopColor="#c7591d"/></>}
        {index===3 && <><stop offset="0%" stopColor="#ffa899"/><stop offset="100%" stopColor="#cc4844"/></>}
      </linearGradient>
    </defs>
    <ellipse cx="40" cy="72" rx="22" ry="4" fill="#051427" opacity=".42"/>
    <path d={robe ? 'M31 8L16 14L3 45L17 50L25 32L17 72Q40 77 63 72L55 32L63 50L77 45L64 14L49 8Z'
      : 'M31 10L16 15L3 44L17 50L23 36L21 69Q40 73 59 69L57 36L63 50L77 44L64 15L49 10Z'} fill={`url(#${oid}-main)`}/>
    <path d="M17 48L23 33V60ZM63 48L57 33V60Z" fill="#0d1e30" opacity=".24"/>
    <path d="M5 42L18 47M62 47L75 42M40 17V69" stroke={jacket ? '#254a5d' : '#ffebbb'} strokeOpacity=".85" strokeWidth="2.8" strokeLinecap="round"/>
    {index===0 && <>
      <path d="M30 9L40 19L50 9L57 13L50 27L40 21L30 27L23 13Z" fill="#fff5d8"/>
      <path d="M40 20V71M27 34H36V45L31 48L27 45Z" fill="#fff4d5" stroke="#d29c62" strokeOpacity=".6" strokeWidth="1.2"/>
      {[32,44,56].map(y=><circle key={y} cx="42" cy={y} r="2.1" fill="#a87041"/>)}
    </>}
    {robe && <path d="M27 11L40 26L53 11M31 9L40 19L49 9M19 64Q40 69 61 64M19 69Q40 74 61 69M36 40L40 31L44 40L40 49Z" fill="none" stroke="#ffd89c" strokeWidth="2.4" strokeLinecap="round"/>}
    {jacket && <>
      <path d="M22 23H58V41L40 35L22 41Z" fill="#ffc45c"/>
      <path d="M21 11Q40 2 59 11L55 21L40 30L25 21Z" fill="#2f5266"/>
      <path d="M40 26V69M22 67H58M34 47L27 54M46 47L53 54" stroke="#284258" strokeWidth="2.8" strokeLinecap="round"/>
      <path d="M24 35L29 26L34 35Z" fill="#fff4de"/>
    </>}
    {index===3 && <>
      <path d="M25 13L40 24L55 13L49 26L40 30L31 26Z" fill="#178b8c" stroke="#fff6db" strokeOpacity=".75" strokeWidth="1.6"/>
      <path d="M22 63Q40 67 58 63M28 55Q28 43 33 39M25 39Q30 35 33 39Q38 35 39 43M52 38L54 43L58 45L54 47L52 53L50 47L46 45L50 43Z" fill="none" stroke="#ffed8a" strokeWidth="2" strokeLinecap="round"/>
      <path d="M9 36L19 40M61 40L71 36M23 58Q40 62 57 58" fill="none" stroke="#fff3b5" strokeWidth="2" strokeDasharray="2 2"/>
    </>}
  </svg>
}

function Hat({index}) {
  if(index===3) return <CircleOff className="wk-empty" aria-hidden="true" strokeWidth={1.3}/>
  const hid = 'ht-' + index
  return <svg viewBox="0 0 80 80" aria-hidden="true" strokeLinejoin="round">
    <defs>
      <linearGradient id={hid+'-main'} x1="15%" y1="0%" x2="85%" y2="100%">
        {index===0 && <><stop offset="0%" stopColor="#fff1b8"/><stop offset="55%" stopColor="#f5be5f"/><stop offset="100%" stopColor="#be7c31"/></>}
        {index===1 && <><stop offset="0%" stopColor="#85f7ec"/><stop offset="55%" stopColor="#2ea6ab"/><stop offset="100%" stopColor="#125573"/></>}
        {index===2 && <><stop offset="0%" stopColor="#8ef3de"/><stop offset="55%" stopColor="#3ba099"/><stop offset="100%" stopColor="#14585c"/></>}
      </linearGradient>
    </defs>
    {index===0 ? <g transform="rotate(-8 40 42)">
      <ellipse cx="40" cy="48.5" rx="38" ry="11" fill="#bd8034"/>
      <ellipse cx="40" cy="45" rx="38" ry="11" fill="#ffe7a3"/>
      <path d="M18 43Q19 18 32 17H48Q61 18 62 43Q40 51 18 43" fill={`url(#${hid}-main)`}/>
      <path d="M22 27Q40 34 58 27M21 32Q40 39 59 32M25 23Q40 29 55 23" fill="none" stroke="#b3722b" strokeOpacity=".7" strokeDasharray="3 2" strokeWidth="1.4"/>
      <path d="M18 37Q40 44 62 37V44Q40 52 18 44Z" fill="#1e8e85"/>
      <circle cx="55" cy="43" r="5" fill="#ff9d3b" stroke="#fff6cf" strokeOpacity=".8" strokeWidth="1.6"/>
    </g> : index===1 ? <>
      <path d="M10 51Q9 19 37 16Q64 13 65 48Z" fill={`url(#${hid}-main)`}/>
      <path d="M37 17Q23 24 27 45M37 17Q49 18 48 44" stroke="#185b75" strokeOpacity=".65" fill="none" strokeWidth="2"/>
      <path d="M10 50Q39 36 62 42L78 54Q78 63 58 58Q38 48 10 53Z" fill="#135d76"/>
      <path d="M34 24L37 29L43 31L37 33L34 38L31 33L25 31L31 29Z" fill="#ffe8a8"/>
    </> : <>
      <path fillRule="evenodd" d="M40 6Q67 6 66 43Q65 54 75 64Q40 83 5 64Q15 56 14 43Q13 6 40 6M40 20Q24 27 24 40C24 64 56 64 56 40Q56 27 40 20Z" fill={`url(#${hid}-main)`}/>
      <path d="M20 27Q40-2 61 27M15 53Q31 68 59 58M20 67Q50 70 65 51" fill="none" stroke="#c3fff3" strokeOpacity=".82" strokeWidth="2.4" strokeLinecap="round"/>
      <circle cx="61" cy="59" r="4" fill="#ffd985"/>
    </>}
  </svg>
}

function Tile({name, active, choose, children}) {
  return <button className="wk-tile" aria-label={name} aria-pressed={active} onClick={choose}>
    {children}
    <span>{name}</span>
    {active && <i><Check size={12} strokeWidth={3} aria-hidden="true"/></i>}
  </button>
}

function Scenery({decor, change, diy, changeDiy, notify}) {
  const [filter,setFilter]=useState('all')
  const [showTasks,setShowTasks]=useState(false)
  const claimed=Array.isArray(diy.claimed)?diy.claimed:[]
  const level=1+Math.min(3,claimed.length)
  const xp=claimed.length*65
  const filteredPresets=ISLAND_PRESETS.filter(p=>filter==='all'||p.style===filter)

  function isUnlocked(taskId){
    return !taskId||claimed.includes(taskId)
  }

  function applyPreset(p){
    if(p.unlock&&!isUnlocked(p.unlock.taskId)){
      setShowTasks(true)
      notify(`完成任务「${p.unlock.label}」即可免费领取「${p.name}」`)
      return
    }
    changeDiy({...diy,preset:p.id,...p.parts})
    change(p.decor)
    notify(`已套用预设「${p.name}」，可继续拆分 DIY 内部元素`)
  }

  function pickPart(slot,item){
    if(item.unlock&&!isUnlocked(item.unlock)){
      setShowTasks(true)
      notify(`完成升级任务即可解锁「${item.name}」`)
      return
    }
    changeDiy({...diy,preset:'custom',[slot]:item.id})
    if(slot==='house')change({glass:item.id==='glass'||item.id==='dome'})
    if(slot==='landscape')change({coral:item.id==='coral'})
  }

  function claimTask(task){
    if(claimed.includes(task.id))return
    const next=[...claimed,task.id]
    changeDiy({...diy,claimed:next})
    notify(`任务完成！${task.reward}`)
  }

  return <div className="wk-scenery">
    {/* Island Owner Level & Task Rewards Strip */}
    <div className="wk-level-card">
      <div className="wk-level-top">
        <div className="wk-level-badge"><Trophy size={14}/><span>岛主 Lv.{level}</span><small>{xp} EXP · 已解锁 {6+claimed.length}/10 套</small></div>
        <button type="button" className="wk-task-toggle" onClick={()=>setShowTasks(v=>!v)}>
          <Sparkles size={13}/>{showTasks?'收起任务':'升级领装扮'}
        </button>
      </div>
      <div className="wk-xp-bar"><i style={{width:`${Math.min(100,25+claimed.length*25)}%`}}/></div>
      {showTasks&&<div className="wk-tasks">
        {ISLAND_TASKS.map(t=>{
          const done=claimed.includes(t.id)
          return <div key={t.id} className={'wk-task-row'+(done?' done':'')}>
            <div className="min-w-0 flex-1">
              <b>{t.title}</b>
              <small>{t.reward}</small>
            </div>
            <button type="button" disabled={done} onClick={()=>claimTask(t)}>
              {done?'已领取':'领取装扮'}
            </button>
          </div>
        })}
      </div>}
    </div>

    {/* 10 Complete Island Presets (7 Female + 3 Male) */}
    <section>
      <h3>10 套海岛预设<small>7 套偏女性向 · 3 套偏男性向</small></h3>
      <div className="wk-preset-tabs" role="group" aria-label="海岛预设风格筛选">
        {[['all','全部 (10)'],['female','偏女性向 (7)'],['male','偏男性向 (3)']].map(([k,label])=>
          <button key={k} type="button" aria-pressed={filter===k} onClick={()=>setFilter(k)}>{label}</button>
        )}
      </div>
      <div className="wk-presets">
        {filteredPresets.map(p=>{
          const locked=!!(p.unlock&&!isUnlocked(p.unlock.taskId))
          const active=diy.preset===p.id
          return <button key={p.id} type="button" className={`wk-preset${active?' is-active':''}${locked?' is-locked':''}`}
            aria-pressed={active} onClick={()=>applyPreset(p)}>
            <div className="wk-preset-img">
              <img src={p.art} alt="" draggable={false}/>
              <span className={'wk-style-pill '+p.style}>{p.style==='female'?'女性向':'男性向'}</span>
              {locked&&<span className="wk-lock-tag"><Lock size={11}/>{p.unlock.label}</span>}
              {active&&!locked&&<i className="wk-preset-ok"><Check size={12} strokeWidth={3}/></i>}
            </div>
            <b>{p.name}</b>
            <small>{p.desc}</small>
          </button>
        })}
      </div>
    </section>

    {/* Modular DIY Parts split from the 10 presets */}
    {DIY_MODULES.map(group=><section key={group.slot}>
      <h3>{group.title}<small>{group.sub}</small></h3>
      <div className="wk-diy-row">
        {group.items.map(item=>{
          const locked=!!(item.unlock&&!isUnlocked(item.unlock))
          const active=diy[group.slot]===item.id
          return <button key={item.id} type="button" className={`wk-diy-chip${locked?' is-locked':''}`}
            aria-pressed={active} onClick={()=>pickPart(group.slot,item)}>
            <span className="wk-swatch" style={{background:item.color}}/>
            <span>{item.name}</span>
            {locked&&<Lock size={11} className="opacity-75"/>}
          </button>
        })}
      </div>
    </section>)}

    {/* Classic Quick Decor & Pets (kept intact for instant toggle & compatibility) */}
    {[islandPieces, pets].map((choices,i) => <section key={i}>
      <h3>{i ? '岛上宠物' : '海岛装饰'}<small>{i ? '免费试养' : '免费试用 · 可多选'}</small></h3>
      <div className="wk-grid">
        {choices.map(([key,name]) => <Tile key={key} name={name}
          active={i ? decor.pet === key : decor[key]}
          choose={() => change(i ? {pet:key} : {[key]:!decor[key]})}>
          <StudioSouvenir kind={key}/>
        </Tile>)}
      </div>
    </section>)}
  </div>
}

function Closet({look, change}) {
  return <div className="wk-closet">
    <div className="wk-character">
      <div role="group" aria-label="形象">
        <b>形象</b>
        {['女','男'].map(gender => <button key={gender} aria-pressed={look.gender===gender} onClick={()=>change({gender})}>{gender}</button>)}
      </div>
      <div role="group" aria-label="肤色">
        <b>肤色</b>
        {skinColors.map((color, skin) => <button key={color} aria-label={shades[skin]} onClick={()=>change({skin})} aria-pressed={look.skin===skin}>
          <span style={{background:color}}>{look.skin===skin && <Check size={15} color={skin<2?'#743b29':'#fff6dd'} strokeWidth={3}/>}</span>
        </button>)}
      </div>
    </div>
    <section>
      <h3>面容与发型</h3>
      <div className="wk-looks">{['自然','柔和','棱角'].map((name,style)=><button key={name} aria-pressed={(look.style??0)===style} onClick={()=>change({style})}><Avatar look={quickChange(look,{style})}/>{name}</button>)}</div>
    </section>
    {wardrobe.map(([key,label,options]) => <section key={key}>
      <h3>{label}{key==='outfit' && <small>落日刺绣衫 · 免费试穿</small>}</h3>
      <div className="wk-grid">
        {options.map((name, index) => <Tile key={name} name={name} active={look[key]===index} choose={()=>change({[key]:index})}>
          {key==='outfit' ? <StudioOutfit index={index}/> : key==='hat' ? <StudioHat index={index}/> : <Charm number={8+index}/>}
        </Tile>)}
      </div>
    </section>)}
  </div>
}

export function Workshop({startFace=false, me, lit, day, close, save, notify}) {
  const [look,setLook] = useState(me.look)
  const [decor,setDecor] = useState(()=>({...emptyIsland, ...me.decor}))
  const [diy,setDiy] = useState(()=>({...DEFAULT_DIY, ...(me.islandDiy||{})}))
  const [full,zoom]=useState(false)
  const [mode,setMode]=useState(startFace?'face':'island')
  const [closeup,setZoom]=useState(false)
  const closet=mode==='closet', face=mode==='face'
  const panel = useRef(null)
  const initial = {...emptyIsland, ...me.decor}
  const initialDiy = {...DEFAULT_DIY, ...(me.islandDiy||{})}
  const diyModified = JSON.stringify(diy) !== JSON.stringify(initialDiy)
  const modified = Object.keys(look).some(key=>look[key]!==me.look[key]) ||
    Object.keys(decor).some(key=>decor[key]!==initial[key]) || diyModified
  function reset() {
    setLook(me.look)
    setDecor(initial)
    setDiy(initialDiy)
    notify('已恢复打开工坊时的装扮')
  }
  useEffect(()=>{
    const previous = document.activeElement
    panel.current.focus({preventScroll:true})
    return ()=>previous?.focus({preventScroll:true})
  },[])
  useEffect(()=>{
    const onKey = e=>{ if(e.key==='Escape') close() }
    window.addEventListener('keydown',onKey)
    return ()=>window.removeEventListener('keydown',onKey)
  },[close])

  return <section ref={panel} tabIndex={-1} aria-label="海岛工坊与衣橱" aria-modal="true" role="dialog" className="wk-shop">
    <div className={'wk-scene'+(closet?' wk-zoom':'')}>
      {face?<>
        <Stage look={look} change={setLook} zoom={closeup} setZoom={setZoom}/>
        {!closeup&&<PortraitWearOverlay look={look}/>}
      </>:<WorkshopIslandStage me={me} decor={decor} diy={diy} lit={lit} day={day}/>}
      {closet && <div className={'wk-figure '+(full?'':'wk-bust')}>
        <Avatar large full={full} look={look}/>
        {!full&&<PortraitWearOverlay look={look}/>}
        <button onClick={()=>zoom(!full)}>{full?'看五官':'看全身'}</button>
      </div>}
    </div>
    <header>
      <button className="circle-btn" aria-label="取消装扮" onClick={close}><X size={18}/></button>
      <h2 className={face&&closeup?'hy-close-title':undefined}>装扮工坊</h2>
      <button className="wk-reset" onClick={reset} disabled={!modified}><RotateCcw size={14}/>重置</button>
    </header>
    <div className="wk-drawer">
      <div className="wk-tabs" role="group" aria-label="装扮类型">
        <button aria-pressed={face} onClick={()=>setMode('face')}><ScanFace size={18}/>精细捏脸</button>
        <button aria-pressed={mode==='island'} onClick={()=>setMode('island')}><TreePalm size={18}/>海岛工坊</button>
        <button aria-pressed={closet} onClick={()=>setMode('closet')}><Shirt size={18}/>旅人衣橱</button>
      </div>
      <div className="wk-scroll" key={mode}>
        {face?<FaceKit look={look} change={setLook} setZoom={setZoom}/>:closet ? <Closet look={look} change={delta=>{zoom(delta.outfit!=null||delta.item!=null);setLook(old=>quickChange(old,delta))}}/> :
          <Scenery decor={decor} change={delta=>setDecor(old=>({...old,...delta}))} diy={diy} changeDiy={setDiy} notify={notify}/>}
      </div>
      <footer><button className="primary" onClick={()=>save(diyModified?{look,decor,islandDiy:diy}:{look,decor})}>保存装扮<Check size={18} strokeWidth={2.3}/></button></footer>
    </div>
  </section>
}
