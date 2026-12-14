import React, {useEffect, useRef, useState} from 'react'
import {Play,Pause,Square,Heart,Stars,Sun,Moon,Globe2,Sparkles,TreePalm,Check} from 'lucide-react'
import {Glint} from './Sea'
import {breeze} from './breeze'
import {playRecord} from './music'
import {Sleeve,DiarySky} from './SquareArt'
import {Charm} from './Journey'
import {records,goods,audiences,audienceLine,audienceFor} from './squareData'

export const scopeIcons={sea:Globe2,current:Sparkles,friends:TreePalm}
export const stickers=[
  [Sun,'开心','#ffcb6e'],[Heart,'想念','#ffad9e'],[Moon,'好梦','#ccd6ff'],[Stars,'期待','#86e6d7'],
]
export function AudienceChoices({value,choose,all,threads,womenOnly}){
  return <>
    <h2 className="heading">谁可以看到？</h2>
    <p className="note my-2">{womenOnly?'仅限女士局只向范围内的女士开放。':'按发布时的岛友关系和同频度确定范围。'}</p>
    <div className="scope-menu">
      {Object.entries(audiences).map(([key,name])=>{
        const Icon=scopeIcons[key]
        return <button key={key} aria-pressed={value===key} onClick={()=>choose(key)}>
          <Icon size={21}/><span className="flex-1 text-start">{name}
            <small className="block">{audienceLine(key,audienceFor(key,all,threads,womenOnly))}</small></span>
          {value===key&&<Check size={18}/>}
        </button>
      })}
    </div>
  </>
}

// A feed has one sound source at a time, including the composer's previews.
export function usePlayer(notify,context){
  const active=useRef(null)
  const [playing,setPlaying]=useState(null)
  function stop(){
    const old=active.current
    active.current=null
    old?.dispose()
    setPlaying(null)
  }
  useEffect(()=>{
    const hide=()=>{if(document.hidden)stop()}
    document.addEventListener('visibilitychange',hide)
    return ()=>{document.removeEventListener('visibilitychange',hide);stop()}
  },[context])
  function toggle(key,start){
    const same=active.current?.key===key
    stop()
    if(same)return
    const session={key,dispose:()=>{}}
    active.current=session
    setPlaying(key)
    function end(error){
      if(active.current!==session)return
      stop()
      if(error)notify('暂时无法播放，请重试')
    }
    try{ session.dispose=start(end) }catch(error){end(error)}
  }
  return {playing,toggle,stop}
}

export function Waveform({on=false,progress=0}){
  return <span className={'wind-wave '+(on?'running':'')} aria-hidden="true">
    {breeze.levels.map((height,i)=><i key={i} className={progress>i/breeze.levels.length?'past':''}
      style={{height,animationDelay:-(i*0.13)+'s'}}/>)}
  </span>
}
function Tide(){
  return <svg className="wind-tide" viewBox="0 0 320 72" preserveAspectRatio="none" aria-hidden="true">
    {Array.from({length:11},(_,i)=><path key={i} d={`M-4 ${32+i*3.8} C68 ${62+i*2} 111 ${21+i*6} 166 ${52+i*2}
     S251 ${89-i*5} 325 ${24+i*4}`} strokeWidth=".9" stroke="#9affec" opacity={.09+i*.013} fill="none"/>)}
    <Glint x={295} y={12} r={3}/><Glint x={83} y={55} r={2}/><Glint x={119} y={9} r={1.6}/>
  </svg>
}

export function VoiceStrip({post,player}){
  const [elapsed,seek]=useState(0)
  const duration=post.duration || 15
  const running=player.playing===post.id
  const playerAudio=useRef()
  function press(){
    player.toggle(post.id,end=>{
      const audio=playerAudio.current??=new Audio(breeze.src)
      if(audio.ended||audio.currentTime>=duration-.05)audio.currentTime=0
      function finish(){
        audio.currentTime=0
        seek(0)
        end()
      }
      const timer=setInterval(()=>{
        if(audio.currentTime>=duration)finish()
        else seek(audio.currentTime)
      },80)
      audio.onended=finish
      audio.play().catch(end)
      return ()=>{clearInterval(timer);audio.onended=null;audio.pause()}
    })
  }
  return <button className="wind-strip" onClick={press} aria-label={(running?'暂停':'播放')+duration+'秒海风语音'}>
    <Tide/>
    <span className="play-disc">{running?<Pause size={18} fill="currentColor"/>:<Play size={18} fill="currentColor"/>}</span>
    <Waveform on={running} progress={elapsed/duration}/>
    <span className="tabular-nums" dir="ltr">{Math.max(1,Math.ceil(duration-elapsed))}″</span>
  </button>
}
export function VoiceBody({post,player}){
  const [full,expand]=useState(false)
  return <div className="wind-body">
    <VoiceStrip post={post} player={player}/>
    {post.own?<p className="wind-text">{post.text}</p>:<button className="wind-text text-start" onClick={()=>expand(!full)} aria-expanded={full}>
      <span>{full?'全文':'字幕'}</span>{full?breeze.text:post.text}
    </button>}
  </div>
}

export function RecordCover({post,player}){
  const running=player.playing===post.id
  if(post.type==='goods')return <span className="goods-icon"><Charm number={goods[post.variant].art}/></span>
  return <button aria-label={(running?'停止试听':'试听')+records[post.variant].title} className={'sq-record '+(running?'turning':'')}
    onClick={()=>player.toggle(post.id,end=>playRecord(post.variant,end))}>
    <svg className="sq-vinyl" viewBox="0 0 90 90" aria-hidden="true">
      <circle cx="45" cy="45" r="44" fill="#060d1b" stroke="#594452"/>
      {Array.from({length:9},(_,i)=><circle key={i} cx="45" cy="45" r={18+i*3} fill="none" stroke="#354052" strokeWidth=".8"/>)}
      <path d="M45 45L71 11A43 43 0 0 1 87 39ZM45 45L20 79A43 43 0 0 1 4 51Z" fill="#bad2ed" opacity=".22"/>
      <circle cx="45" cy="45" r="16" fill="#af6c44"/><circle cx="45" cy="45" r="10" fill="#f3ce86"/><circle cx="45" cy="45" r="3" fill="#12223a"/>
    </svg>
    <Sleeve variant={post.variant} className="sq-sleeve"/>
    <span>{running?<Square size={13} fill="currentColor"/>:<Play size={15} fill="currentColor"/>}</span>
  </button>
}

export function Sticker({index}){
  const [Icon,label,color]=stickers[index]
  return <span className="mood-stamp" style={{color}}><Icon size={14} fill={color} strokeWidth={1.5}/>{label}</span>
}

export function Journal({mood,sticker,children}){
  return <div className={'diary tide-'+mood}>
    <DiarySky mood={mood} moon={false} className="diary-sky"/>
    <svg className="journal-moon" viewBox="0 0 84 40" aria-hidden="true">
      <path d="M48 7A13 13 0 1 0 59 27A13 13 0 0 1 48 7" fill="#ffeabf"/>
      <Glint x={69} y={8} r={3}/><Glint x={17} y={19} r={4.5}/><Glint x={25} y={6} r={2}/>
    </svg>
    <Sticker index={sticker}/>
    {children}
  </div>
}
