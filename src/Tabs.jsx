import React from 'react'
import {TreePalm,Orbit,MessageCircle,UserRound,Sailboat,Plus} from 'lucide-react'
import {Avatar} from './Island'
import {colors,moods} from './data'
import './tabs.css'

const tabs=[[TreePalm,'海岛'],[Orbit,'广场'],[Plus,'发布'],[MessageCircle,'聊天'],[UserRound,'ME']]
export function Tabbar({me,tab,choose,guide,unread}){
  return <nav className="tabbar" aria-label="主导航" inert={guide?'':undefined}>
    {tabs.map(([Icon,label],i)=><button key={label} aria-current={i===tab?'page':undefined} onClick={()=>choose(i)}>
      {i===2?<span className="publish-mark"><svg viewBox="0 0 44 48" width="36" height="39" aria-hidden="true">
        <path d="M17 10C13 0 31 0 27 10M13 10H31M13 39H31M16 43H28M13 14H31Q43 24 31 35H13Q1 24 13 14Z" stroke="currentColor" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M22 18V31M15.5 24.5H28.5" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round"/>
      </svg></span>:i===4?<span className="nav-face"><Avatar look={me.look}/></span>:<Icon size={23} strokeWidth={1.7}/>}
      {i===3&&unread&&<i className="tab-unread" aria-hidden="true"/>}
      <span>{label}</span></button>)}
  </nav>
}
export function ChooseMood({me,open,change}){
  return <><h2 className="heading mb-5">灯塔心情色</h2><div className="filter-choices mood-grid">{moods.map((m,i)=><button key={m} aria-pressed={me.mood===i} onClick={()=>change(i)}><i style={{color:colors[i]}} className="gem"/>{m}</button>)}</div>
    {open&&<button className="soft-btn w-full mt-4" onClick={()=>open('beacon')}>进入灯塔中枢 · 状态 / 暗号 / 频谱测试</button>}
  </>
}

export function BoatLog({log,boats}){
  return <><h2 className="heading">顺风纸船</h2>
    <p className="note mt-2">每天可放出 5 只纸船，次日零点补满。</p>
    <div className="my-6 flex justify-evenly">{[1,2,3,4,5].map(n=><Sailboat size={35} strokeWidth={1.55} key={n} color={n<=boats?'var(--gold)':'#45627c'}/>)}</div>
    <h3 className="text-sm mb-3">今天已送出 {5-boats} 只</h3>
    {!log.length&&<p className="note">点开海图上的邻岛，从一件摆件聊起吧。</p>}
    <div className="space-y-3">{log.map(({name,text,src},i)=><div key={i} className="flex gap-3">
      <Sailboat size={17} className="text-[var(--gold)] flex-none mt-0.5"/>
      <div className="min-w-0 flex-1"><b className="text-sm">{name}</b><p className="note mt-1">{text}</p>
        {src&&<audio controls preload="none" className="w-full h-9 mt-2" src={src}/>}</div></div>)}</div>
  </>
}

