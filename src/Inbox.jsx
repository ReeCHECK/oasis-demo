import React,{useEffect,useRef,useState} from 'react'
import {AudioLines,ArrowLeft,ChevronRight,Flame,HeartHandshake,MessageCircle,
  Moon,Play,Pause,Sailboat,ShieldCheck,History,Sunrise,Check,Wind} from 'lucide-react'
import {Avatar} from './Island'
import {Glint,Harbor,Stars} from './Sea'
import {colors} from './data'
import {voices} from './voices'
import {usePlayer} from './SquareMedia'
import {bond} from './chatData'
import {ActivityBell} from './PostContext'
import './inbox.css'

export function Portrait({person,online}){
  return <span className="port-face" style={{'--halo':colors[person.mood]}}>
    <span><Avatar look={person.look}/></span>
    {online&&<i aria-label="在线" role="img"/>}
  </span>
}

function TideLines(){
  return <svg viewBox="0 0 390 100" className="port-tide" aria-hidden="true">
    {Array.from({length:14},(_,i)=><path key={i} d={'M-10 '+(20+i*5)+' C 125 '+(100-i*4)+' 246 '+(5+i*7)+' 400 '+(10+i*3)} fill="none" stroke="#76e1db" opacity={.05+i*.005}/>)}
    <Glint x={52} y={47} r={3}/><Glint x={366} y={28} r={3} delay={-2}/>
  </svg>
}

function lastTime(messages){
  const last=messages.at(-1)?.time
  if(!last)return ''
  const date=new Date(last),now=new Date()
  const two=n=>String(n).padStart(2,'0')
  if(date.toDateString()===now.toDateString())return two(date.getHours())+':'+two(date.getMinutes())
  now.setDate(now.getDate()-1)
  return date.toDateString()===now.toDateString()?'昨天':(date.getMonth()+1)+'/'+date.getDate()
}

export function Inbox({harbor,open,openThread}){
  const {threads,incoming,archive}=harbor
  return <section className="port-page arrive">
    <header className="port-head">
      <h1 className="heading">聊天</h1>
      <ActivityBell/>
      <button onClick={()=>open('quota')} aria-label="今日放出的纸船"><Sailboat size={20}/></button>
      <button onClick={()=>open('safety')} aria-label="绿洲安全守护中心"><ShieldCheck size={21}/></button>
    </header>
    <div className="port-body">
      <button className="port-banner" onClick={()=>open('shallows')}>
        <Harbor banner/>
        <span className="port-fade"/>
        <svg viewBox="0 0 390 144" className="absolute inset-0 w-full h-full" aria-hidden="true">
          <Stars height={130} seed={245} n={55}/><Glint x={28} y={21} r={4}/><Glint x={185} y={99} r={4} delay={-1}/>
        </svg>
        <span className="relative">
          <b>浅滩停泊区<ChevronRight size={18} className="rtl:rotate-180"/></b>
          <span>待审核的陌生纸船 <span aria-hidden="true">·</span> <strong>{incoming.length}</strong></span>
        </span>
      </button>
      <div className="port-title"><h2>已登岛好友</h2><span><i/>{threads.filter(t=>t.online).length} 人在线</span></div>
      <div className="port-friends">
        {threads.map(({name,person,messages,points,online,unread,spark,litToday})=>{
          const {label,level}=bond(points)
          const Icon=[HeartHandshake,Flame,Moon][level-1]
          return <button key={name} onClick={()=>openThread(name)}>
            <Portrait {...{person,online}}/>
            <span className="flex-1 min-w-0">
              <span className="flex items-center gap-1.5 flex-wrap"><b>{name}</b>
                <span className={'port-bond bond-'+level}><Icon size={12}/>{label}</span>
                <span className={'port-spark'+(litToday?' is-lit':'')} title="每日互照灯塔火花">{litToday?'🔥':'✨'} {spark}天</span>
              </span>
              <span className="port-excerpt truncate">{messages.at(-1)?.text}</span>
            </span>
            <span className="port-stamp"><time dir="ltr">{lastTime(messages)}</time>{!!unread&&<b>{unread}</b>}</span>
          </button>
        })}
      </div>
      {!threads.length&&<div className="text-center py-7"><MessageCircle size={30} className="mx-auto mb-3 text-[var(--gold)]"/><p className="note">有纸船获准靠岸后，新朋友会出现在这里。</p></div>}
      <div className="port-history">
        <TideLines/>
        <button onClick={()=>open('archive')}><History size={15}/>漂流瓶记录{archive.length>0&&' · '+archive.length}<ChevronRight size={14} className="rtl:rotate-180"/></button>
      </div>
    </div>
  </section>
}

function Greeting({person,player}){
  const clip=voices[person.mood+(person.look.gender==='男'?4:0)]
  const playing=player.playing===person.name
  const [progress,set]=useState(0)
  function play(){
    player.toggle(person.name,end=>{
      const audio=new Audio(clip.src)
      audio.ontimeupdate=()=>set(audio.currentTime/5)
      audio.onended=()=>end()
      audio.play().catch(end)
      return ()=>{audio.ontimeupdate=null;audio.pause();set(0)}
    })
  }
  return <button className={'port-sample '+(playing?'playing':'')} onClick={play}
    aria-label={(playing?'暂停':'播放')+person.name+'的 5 秒语音'} title={clip.text}>
    {playing?<Pause size={13} fill="currentColor"/>:<Play size={13} fill="currentColor"/>}
    <span className="port-sound">{clip.levels.filter((_,i)=>i%2===0).map((h,i)=><i key={i} style={{height:h,animationDelay:-i*.13+'s',opacity:2*i/clip.levels.length<progress?1:.57}}/>)}</span>
    {5-Math.min(4,Math.floor(progress*5))}″
  </button>
}

export function Shallows({harbor,notify,close}){
  const {incoming,sameGender,decide}=harbor
  const player=usePlayer(notify,'shallows')
  const back=useRef()
  useEffect(()=>{
    back.current.focus({preventScroll:true})
    const key=e=>{if(e.key==='Escape')close()}
    window.addEventListener('keydown',key)
    return ()=>window.removeEventListener('keydown',key)
  },[])
  function respond(p,accepted){
    player.stop()
    decide(p,accepted)
    if(accepted)close()
  }
  return <section className="port-page port-shallows" role="dialog" aria-modal="true" aria-label="浅滩停泊区">
    <header className="port-head">
      <button onClick={close} ref={back} className="rtl:rotate-180" aria-label="返回聊天"><ArrowLeft size={20}/></button>
      <h1>浅滩停泊区 <span aria-live="polite">· {incoming.length}</span></h1>
    </header>
    <div className="port-body">
      <div className="port-tip"><ShieldCheck size={16}/>{sameGender?'仅显示同性纸船，婉拒不会通知对方':'同意后才能私聊，婉拒不会通知对方'}</div>
      {incoming.map(person=><article className="port-card" key={person.name} aria-label={person.name+' 的纸船'}>
        <header className="flex items-center gap-2.5">
          <Portrait person={person}/>
          <div className="flex-1 min-w-0"><b>{person.name}</b><span className="port-resonance"><AudioLines size={12}/>{person.score}% 同频</span></div>
          <Greeting {...{person,player}}/>
        </header>
        <p>{person.text}</p>
        <footer>
          <button onClick={()=>respond(person,false)}><Wind size={15}/>潮汐退散 · 礼貌婉拒</button>
          <button onClick={()=>respond(person,true)}><Check size={15}/>放下栈桥 · 请上岛</button>
        </footer>
      </article>)}
      {incoming.length===0&&<div className="port-empty"><Sunrise size={36}/><b>浅滩很安静</b><p className="note">暂时没有待审核的纸船</p><button onClick={close} className="soft-btn mt-4">回到好友列表</button></div>}
    </div>
  </section>
}

export function Archive({archive,open}){
  return <>
    <h2 className="heading">漂流瓶记录</h2>
    <p className="note mt-2 mb-4">已结束的漂流瓶可在这里回看，不会自动添加好友。</p>
    {archive.map(({name,messages},i)=><details key={i} className="port-archive">
      <summary><span>{name}</span> · {messages.length} 条消息</summary>
      {messages.map((m,j)=><p className="note" key={j}><b>{m.mine?'我':name}</b>　{m.text}</p>)}
    </details>)}
    {!archive.length&&<p className="note text-center py-6">还没有漂流瓶记录</p>}
    <button className="primary mt-5" onClick={()=>open('bottle')}><Sailboat size={18}/>打捞一只漂流瓶</button>
  </>
}
