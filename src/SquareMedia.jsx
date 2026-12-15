import React, {useEffect, useRef, useState} from 'react'
import {Lock,Play,Pause,Square,Heart,Stars,Sun,Moon,Globe2,Sparkles,TreePalm,Check} from 'lucide-react'
import {Glint} from './Sea'
import {breeze} from './breeze'
import {playRecord} from './music'
import {Sleeve,DiarySky} from './SquareArt'
import {Charm} from './Journey'
import {records,goods,audiences,audienceLine,audienceFor} from './squareData'
import {REAL_PHOTOS} from './realMediaAssets'

export const scopeIcons={private:Lock,sea:Globe2,current:Sparkles,friends:TreePalm}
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
export function VoiceBody({post,player,children}){
  const [full,expand]=useState(false)
  return <div className="wind-body">
    <VoiceStrip post={post} player={player}/>
    {post.own?children:<button className="wind-text text-start" onClick={()=>expand(!full)} aria-expanded={full}>
      <span>{full?'全文':'字幕'}</span>{full?breeze.text:post.text}
    </button>}
  </div>
}

const ALBUM_COVERS=[REAL_PHOTOS.album_sunset,REAL_PHOTOS.album_night,REAL_PHOTOS.album_breeze]

function Goods3DArt({variant=0}){
  const gid='g3d-'+variant
  return <div className="goods-3d-pedestal" aria-hidden="true">
    <svg viewBox="0 0 92 92" className="goods-3d-svg">
      <defs>
        <radialGradient id={gid+'s'} cx=".5" cy=".5" r=".5"><stop stopColor="#6ef0dc" stopOpacity=".45"/><stop offset="1" stopColor="#0c263b" stopOpacity="0"/></radialGradient>
        <linearGradient id={gid+'brass'} x1=".12" y1=".05" x2=".88" y2=".95"><stop stopColor="#fff7d2"/><stop offset=".32" stopColor="#ffd278"/><stop offset=".7" stopColor="#d98a38"/><stop offset="1" stopColor="#7a3e16"/></linearGradient>
        <linearGradient id={gid+'wood'} x1=".1" y1="0" x2=".9" y2="1"><stop stopColor="#ffe4a8"/><stop offset=".45" stopColor="#d9843b"/><stop offset="1" stopColor="#78371c"/></linearGradient>
        <linearGradient id={gid+'glass'} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#e8ffff"/><stop offset=".5" stopColor="#5fe3d8"/><stop offset="1" stopColor="#1b6f8a"/></linearGradient>
      </defs>
      <ellipse cx="46" cy="78" rx="34" ry="9" fill={`url(#${gid}s)`}/>
      <ellipse cx="46" cy="78" rx="22" ry="4.5" fill="#031322" opacity=".55"/>
      {variant===0&&<g>
        {/* 3D Brass Arabian Dallah Coffee Pot */}
        <path d="M29 45C13 38 14 27 25 32Q29 34 32 39" fill="none" stroke={`url(#${gid}brass)`} strokeWidth="5.2" strokeLinecap="round"/>
        <path d="M58 40Q74 36 74 52Q74 66 56 66" fill="none" stroke={`url(#${gid}brass)`} strokeWidth="4.6" strokeLinecap="round"/>
        <path d="M36 32Q46 37 56 32Q61 48 63 60Q65 73 46 74Q27 73 29 60Q31 48 36 32Z" fill={`url(#${gid}brass)`}/>
        <path d="M35 32Q46 21 57 32Z" fill={`url(#${gid}brass)`}/>
        <circle cx="46" cy="19" r="4.2" fill="#fff4bd"/>
        <path d="M36 52Q34 62 39 68" stroke="#fffbe0" strokeOpacity=".78" strokeWidth="2.4" strokeLinecap="round" fill="none"/>
        <rect x="33" y="72" width="26" height="5" rx="2.5" fill="#8f4c1f"/>
      </g>}
      {variant===1&&<g transform="rotate(-18 46 46)">
        {/* 3D Acoustic Wood Guitar */}
        <rect x="42" y="10" width="8" height="34" rx="2" fill="#5e3322"/>
        <rect x="39" y="8" width="14" height="8" rx="2.5" fill="#82482c"/>
        <path d="M35 44Q23 49 27 60Q20 71 33 78Q46 83 59 78Q72 71 65 60Q69 49 57 44Q46 40 35 44Z" fill={`url(#${gid}wood)`}/>
        <circle cx="46" cy="54" r="6.5" fill="#3a1f18" stroke="#ffe5a3" strokeWidth="1.6"/>
        <rect x="38" y="66" width="16" height="4" rx="2" fill="#4f281c"/>
        <path d="M44 16V66M48 16V66" stroke="#fff4d6" strokeOpacity=".75" strokeWidth=".9"/>
      </g>}
      {variant>=2&&<g>
        {/* 3D Glass Shell Wind Chime / Lantern */}
        <path d="M24 26Q46 16 68 26" stroke="#ffe5a3" strokeWidth="3.5" strokeLinecap="round" fill="none"/>
        {[32,46,60].map((x,i)=><g key={x}>
          <path d={`M${x} 24V${46+i*5}`} stroke="#b8f5ec" strokeWidth="1.4"/>
          <ellipse cx={x} cy={52+i*5} rx="6.5" ry="9" fill={`url(#${gid}glass)`} stroke="#e0fffb" strokeWidth="1.2"/>
        </g>)}
      </g>}
    </svg>
  </div>
}

export function RecordCover({post,player}){
  const running=player.playing===post.id
  if(post.type==='goods')return <Goods3DArt variant={post.variant}/>
  const cover=ALBUM_COVERS[post.variant%ALBUM_COVERS.length]
  return <button aria-label={(running?'停止试听':'试听')+records[post.variant].title} className={'sq-record sq-record-3d '+(running?'turning':'')}
    onClick={()=>player.toggle(post.id,end=>playRecord(post.variant,end))}>
    <svg className="sq-vinyl" viewBox="0 0 90 90" aria-hidden="true">
      <circle cx="45" cy="45" r="44" fill="#081322" stroke="#6ee8dc55" strokeWidth="1.4"/>
      {Array.from({length:9},(_,i)=><circle key={i} cx="45" cy="45" r={18+i*3} fill="none" stroke="#36536b" strokeWidth=".8"/>)}
      <path d="M45 45L71 11A43 43 0 0 1 87 39ZM45 45L20 79A43 43 0 0 1 4 51Z" fill="#b8f5ff" opacity=".24"/>
      <circle cx="45" cy="45" r="15" fill="#e69249"/><circle cx="45" cy="45" r="9" fill="#ffe6a3"/><circle cx="45" cy="45" r="3" fill="#0d2238"/>
    </svg>
    <img src={cover} alt="" className="sq-sleeve real-album-cover" draggable={false}/>
    <span className="sq-play-orb">{running?<Square size={12} fill="currentColor"/>:<Play size={14} fill="currentColor"/>}</span>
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
