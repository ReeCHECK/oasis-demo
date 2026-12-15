import React, { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft, BadgeHelp, BookOpen, Camera, Cat, ChevronRight, Coffee,
  Dices, Flame, Gamepad2, Guitar, Headphones, LogOut, Mic, MicOff,
  Mountain, Music2, PawPrint, PhoneOff, Play, Plus, RefreshCw, RotateCcw,
  Sailboat, Send, Shell, ShieldCheck, Sparkles, Square, Stars, Waves
} from 'lucide-react'
import { Avatar, Bonfire } from './Island'
import { voices } from './voices'
import { dockModes, explainResonance, lightQualities, lighthouseSpec, moods, colors as lanterns, salvageCreatures } from './data'
import './social.css'

const interests = [
  [Music2, '音乐歌单'], [Dices, 'Ludo 游戏'], [Stars, '占星心理'], [Camera, '摄影旅行'],
  [Cat, '猫猫萌宠'], [BookOpen, '电影书屋'], [Coffee, '咖啡美食'], [Mountain, '运动户外']
]
const trinkets = [
  [Guitar, '木吉他', '如果只弹一首歌给这片海，你会选哪首？'],
  [Coffee, '阿拉伯咖啡壶', '这把咖啡壶里，有没有藏着你的独家配方？'],
  [PawPrint, '小狐狸', '岛上的小狐狸好可爱，它叫什么名字呀？'],
  [Gamepad2, '游戏手柄', '看到你的手柄了！最近最喜欢哪款游戏？']
]
const intro = p => voices[p.mood + (p.look.gender === '男' ? 4 : 0)]

function Waveform({ levels, playing, elapsed = 0 }) {
  return <span aria-hidden="true" className={'os-wave' + (playing ? ' os-active' : '')}>
    {levels.map((h, i) => <i key={i} className={i / levels.length < elapsed / 5 ? 'os-played' : ''}
      style={{ height:h, animationDelay: -i * .135 + 's' }} />)}
  </span>
}

function VoiceCard({clip, disabled, notify}) {
  const audio = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  useEffect(() => {
    const a = audio.current
    if (disabled) a.pause()
    return () => a.pause()
  }, [disabled])
  function toggle() {
    const a = audio.current
    if (!a.paused) a.pause()
    else a.play().catch(e => {
      if (e.name !== 'AbortError') notify('当前浏览器无法播放这张名片')
    })
  }
  return <button disabled={disabled} className="os-voicecard" onClick={toggle}
    aria-label={(playing ? '暂停' : '播放') + ' 5 秒声音名片'} title={clip.text}>
    <audio preload="metadata" ref={audio} src={clip.src} onPlaying={() => setPlaying(true)}
      onPause={() => setPlaying(false)} onTimeUpdate={e => setElapsed(e.currentTarget.currentTime)}
      onEnded={() => setElapsed(0)} />
    <span className="os-play">{playing ? <Square fill="currentColor" size={13}/> : <Play fill="currentColor" size={15}/>}</span>
    声音名片
    <Waveform playing={playing} elapsed={elapsed} levels={clip.levels} />
    <span className="tabular-nums">{Math.max(1,5-Math.floor(elapsed))}″</span>
  </button>
}

function releaseStream(stream) {
  stream?.getTracks().forEach(t => t.stop())
}

// A late microphone permission grant must never start recording on another sheet.
function useGreeting() {
  const [state, setState] = useState({phase: 'idle'})
  const session = useRef(null)
  function release() {
    const s = session.current
    session.current = null
    if (!s) return
    clearInterval(s.clock)
    clearTimeout(s.timeout)
    if (s.rec?.state === 'recording') s.rec.stop()
    releaseStream(s.stream)
    if (s.src) URL.revokeObjectURL(s.src)
  }
  useEffect(() => release, [])
  function reset() {
    release()
    setState({phase:'idle'})
  }
  async function record() {
    release()
    const s = session.current = {}
    setState({phase:'asking'})
    function error() {
      if (session.current !== s) return
      release()
      setState({phase:'error'})
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({audio:true})
      if (session.current !== s) return releaseStream(stream)
      s.stream = stream
      const rec = s.rec = new MediaRecorder(stream)
      const chunks = []
      rec.ondataavailable = e => { if (e.data.size) chunks.push(e.data) }
      rec.onerror = error
      rec.onstop = () => {
        if (session.current !== s) return
        clearInterval(s.clock)
        clearTimeout(s.timeout)
        releaseStream(stream)
        if (!chunks.length) return error()
        const blob = new Blob(chunks, {type:rec.mimeType || chunks[0].type})
        s.src = URL.createObjectURL(blob)
        setState({phase:'ready',blob,src:s.src})
      }
      rec.start()
      const started = performance.now()
      setState({phase:'recording',left:5})
      s.clock = setInterval(() => setState({phase:'recording',left:Math.max(1,Math.ceil(5-(performance.now()-started)/1000))}), 250)
      s.timeout = setTimeout(() => {
        if (rec.state === 'recording') rec.stop()
        releaseStream(stream)
      }, 5000)
    } catch { error() }
  }
  function sample() {
    release()
    const src = voices[8].src
    const bytes = Uint8Array.from(atob(src.split(',')[1]), c => c.charCodeAt(0))
    setState({phase:'ready',demo:true,src,blob:new Blob([bytes],{type:'audio/mpeg'})})
  }
  return { ...state, record, reset, sample }
}

function Recording({take}) {
  const [playing, setPlaying] = useState(false)
  const audio = useRef(null)
  useEffect(() => {
    const a = audio.current
    return () => a?.pause()
  }, [take.src])
  if (take.phase === 'asking' || take.phase === 'recording') return <>
    <span role="status" className="inline-flex gap-2 items-center">
      <Mic size={16} color="#ff9c78" />
      {take.phase === 'asking' ? '请允许使用麦克风' : '录音中 · 还剩 ' + take.left + ' 秒'}
    </span>
    <button className="os-secondary" onClick={take.reset}>取消录音</button>
  </>
  if (take.phase === 'error') return <div className="text-center w-full">
    <p className="text-xs mb-2" role="status">麦克风不可用，可开启权限后重试</p>
    <div className="flex gap-2 justify-center">
      <button className="os-secondary" onClick={take.record}>重试</button>
      <button className="os-secondary" onClick={take.sample}>使用示例语音</button>
    </div>
  </div>
  if (take.phase === 'ready') return <>
    <audio ref={audio} src={take.src} onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)} />
    <button className="os-secondary flex-1" onClick={() => {
      if (playing) audio.current.pause()
      else audio.current.play().catch(() => setPlaying(false))
    }}>
      {playing ? <Square size={14}/> : <Play size={14}/>}
      {playing ? '暂停' : '试听'}{take.demo ? '示例' : '录音'} · 5″
    </button>
    <button className="os-secondary" onClick={take.record}><RotateCcw size={14}/>重录</button>
  </>
  return <button className="os-secondary w-full" onClick={take.record}><Mic size={16}/>开始录音 · 5 秒</button>
}

function Hanging({person}) {
  return <div className="os-hanging">
    <Avatar look={person.look} className="os-portrait"/>
  </div>
}

function Neighbor({me,person,boats,sendBoat,notify}) {
  const [mode,setMode] = useState(0)
  const take = useGreeting()
  const [Item, itemName, question] = trinkets[person.look.item]
  const invitation = '想邀请你来一局 3 分钟的 Ludo，有空吗？'
  const options = [[BadgeHelp,'问问摆件'],[Mic,'录制 5 秒语音'],[Dices,'Ludo 邀请']]
  function choose(i) {
    if (i===mode) return
    take.reset()
    setMode(i)
    if (i===1) take.record()
  }
  const reasons = explainResonance(me, person)
  const dockTag = dockModes.find(d => d.id === (person.dockMode || 'open'))?.name || '全亮 · 欢迎靠岸'
  const message = [question, take.demo ? '5 秒示例语音' : '5 秒语音', invitation][mode]
  return <>
    <div className="os-neighbor">
      <Hanging person={person}/>
      <div className="flex-1 min-w-0">
        <div className="os-matchscore"><Waves size={15}/>{person.score}% 同频</div>
        <h2 className="os-title truncate">{person.name}</h2>
        <p className="os-note">{person.persona}</p>
        <div className="flex items-center gap-2 mt-2 text-xs"><i className="os-mood" style={{color:lanterns[person.mood]}}/>{moods[person.mood]}</div>
      </div>
    </div>
    <div className="os-tags">
      {person.interests.map(i=>{
        const [Icon,label] = interests[i]
        const common = me.interests.includes(i)
        return <span key={i} className={common?'os-shared':''}><Icon size={13}/>{label}{common && <span className="sr-only">共同兴趣</span>}</span>
      })}
    </div>
    <VoiceCard clip={intro(person)} disabled={mode===1} notify={notify}/>
    <div className="os-beacon-card">
      <div className="os-beacon-head">
        <span className="inline-flex items-center gap-1.5"><Sparkles size={13}/>{lightQualities[person.lightType||'pulse'].short}灯塔 · 照亮 {person.rangeNm||30} 海里 · {person.channelHz||'528.0 Hz'}</span>
        {person.trusted && <span className="text-[var(--mint)] inline-flex items-center gap-1"><ShieldCheck size={12}/>守灯认证</span>}
      </div>
      {person.signal && <p className="os-beacon-signal">“{person.signal}”{person.morse && <span className="os-morse" dir="ltr"> · {person.morse}</span>}</p>}
      <div className="os-beacon-reasons">
        {reasons.map(r => <span key={r.tag} title={r.detail}>{r.tag}</span>)}
      </div>
    </div>
    <div className="os-object">
      <span>岛上摆件</span><Item size={17}/>{itemName}
    </div>
    <div className="flex justify-between items-center mt-3 mb-3">
      <h3 className="font-semibold text-base">礼貌靠岸</h3>
      <span className="os-note flex gap-1 items-center"><Sailboat size={14}/>今日还剩 {boats}/5</span>
    </div>
    {boats>0 ? <>
      <div className="os-modes">
        {options.map(([Icon,label],i) => <button key={label} onClick={() => choose(i)} aria-pressed={mode===i}>
          <Icon size={21} strokeWidth={1.75}/>{label}
          {i===2 && <span className="sr-only">3 分钟</span>}
        </button>)}
      </div>
      <div className="os-preview">
        {mode===1 ? <Recording take={take}/> : <p>“{message}”</p>}
      </div>
      <button className="primary" disabled={mode===1 && !take.blob} onClick={() => sendBoat(message, mode===1 ? take.blob : undefined)}>
        <Sailboat size={18}/>发送{['提问','语音','邀请'][mode]} · 1 只纸船
      </button>
    </> : <p className="os-preview">今天的纸船都出海啦，明天再来打招呼吧。</p>}
  </>
}

function MatchIcon({name}) {
  const uid = name;
  return <svg className="os-matchicon" viewBox="0 0 74 74" aria-hidden="true">
    <defs>
      <radialGradient id={`mi-bg-${uid}`} cx="35%" cy="30%" r="68%">
        <stop offset="0%" stopColor="#7cf5df" stopOpacity=".24"/>
        <stop offset="70%" stopColor="#26648b" stopOpacity=".12"/>
        <stop offset="100%" stopColor="#0f1e3a" stopOpacity="0"/>
      </radialGradient>
      <linearGradient id={`mi-mint-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#b8fff0"/>
        <stop offset="45%" stopColor="#4edac3"/>
        <stop offset="100%" stopColor="#0f7c7f"/>
      </linearGradient>
      <linearGradient id={`mi-gold-${uid}`} x1="15%" y1="5%" x2="85%" y2="95%">
        <stop offset="0%" stopColor="#fff4be"/>
        <stop offset="50%" stopColor="#ffd07b"/>
        <stop offset="100%" stopColor="#c47436"/>
      </linearGradient>
      <linearGradient id={`mi-glass-${uid}`} x1="10%" y1="0%" x2="90%" y2="100%">
        <stop offset="0%" stopColor="#c9f3ff" stopOpacity=".75"/>
        <stop offset="55%" stopColor="#4396b8" stopOpacity=".58"/>
        <stop offset="100%" stopColor="#164769" stopOpacity=".85"/>
      </linearGradient>
      <linearGradient id={`mi-coral-${uid}`} x1="10%" y1="0%" x2="90%" y2="100%">
        <stop offset="0%" stopColor="#ffc5ab"/>
        <stop offset="50%" stopColor="#ff7e6b"/>
        <stop offset="100%" stopColor="#b13939"/>
      </linearGradient>
    </defs>
    <circle cx="37" cy="37" r="32" fill={`url(#mi-bg-${uid})`}/>
    <path d="M12 12l1.5 5.2L19 18.7l-5.5 1.5L12 25.5l-1.5-5.3L5 18.7l5.5-1.5ZM61 40l1.4 4.2L66.8 45.6l-4.4 1.4L61 51.3l-1.4-4.3-4.4-1.4 4.4-1.4Z" fill="#ffeaa7" opacity=".9"/>
    <circle cx="53" cy="10" r="1.8" fill="#aef7ea" opacity=".85"/>
    <ellipse cx="37" cy="61.5" rx="19" ry="3.2" fill="#071326" opacity=".52"/>
    {name==='voice' ? <g strokeLinecap="round">
      <path d="M37 44v13M27 58h20" stroke={`url(#mi-gold-${uid})`} fill="none" strokeWidth="4.2"/>
      <ellipse cx="37" cy="58" rx="11" ry="2.6" fill={`url(#mi-gold-${uid})`}/>
      <path d="M22 33a15 15 0 0 0 30 0" stroke={`url(#mi-gold-${uid})`} fill="none" strokeWidth="3.8"/>
      <rect x="26" y="11" width="22" height="33" rx="11" fill={`url(#mi-mint-${uid})`}/>
      <path d="M30 24c0-7 3-10 7-11-2 2-3 6-3 12 0 5 1 9 3 12-4-1-7-5-7-13Z" fill="#e9fffb" opacity=".55"/>
      <rect x="34" y="14" width="6" height="27" rx="3" fill="#0d4e5a" opacity=".48"/>
      {[21,27,33].map(y => <path key={y} d={`M28 ${y}h5m8 0h5`} stroke="#0b4652" strokeWidth="2.1" opacity=".78"/>)}
      <path d="M16 23q-4.5 5 0 10m42-10q4.5 5 0 10m4.5-14q7 9 0 18" fill="none" stroke="#8ff8e7" strokeWidth="1.9" opacity=".82"/>
    </g> : name==='quickLudo' ? <g>
      {[0,1].map(i=><g key={i} transform={i ? 'translate(13 33) rotate(-17)' : 'translate(38 11) rotate(15)'}>
        <rect x="0" y="3.5" width="27" height="26.5" rx="7" fill={i?'#a37a4e':'#8a2a23'} opacity=".9"/>
        <rect width="27" height="25.5" rx="7" fill={i?`url(#mi-gold-${uid})`:`url(#mi-coral-${uid})`}/>
        <path d="M4 4.5c4-2.5 15-2.5 19 0" fill="none" stroke="#fff" strokeOpacity=".58" strokeWidth="2" strokeLinecap="round"/>
        {(i ? [[7,7],[20,7],[7,18.5],[20,18.5],[13.5,12.8]] : [[7,18.5],[13.5,12.8],[20,7]]).map(([x,y])=><circle key={x+'-'+y} cx={x} cy={y} r="2.6" fill={i?'#9e3b2d':'#fff7dc'}/>)}
      </g>)}
    </g> : <g transform="translate(37 37) rotate(28)">
      <path d="M-6-27H6L5-16H-5Z" fill={`url(#mi-gold-${uid})`}/>
      <path d="M-6-19H6V-11Q15-6 15 0V18Q15 24 8 24H-8Q-15 24-15 18V0Q-15-6-6-11Z" fill={`url(#mi-glass-${uid})`}/>
      <path d="M-12 6Q-5 2 2 6T12 5V17Q12 21 7 21H-7Q-12 21-12 17Z" fill={`url(#mi-mint-${uid})`} opacity=".9"/>
      <g transform="rotate(-15)">
        <rect x="-5.5" y="-6" width="11" height="20" rx="2.5" fill={`url(#mi-gold-${uid})`}/>
        <rect x="-5.5" y="-6" width="4.5" height="20" rx="2" fill="#fff7da" opacity=".7"/>
        <path d="M-5.5 3.5H5.5" stroke="#d95c48" strokeWidth="2"/>
      </g>
      <path d="M-9-19H9" stroke="#e4fbff" strokeWidth="3.2" strokeLinecap="round" opacity=".88"/>
      <path d="M-9 -4c0 6 0 12 1 17" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" opacity=".55" fill="none"/>
    </g>}
  </svg>
}

const modes = [
  ['voice','3 分钟海风语音速配','听听彼此的声音，随时可以离开'],
  ['quickLudo','篝火 Ludo 拼桌匹配','直接入座，和三位旅人组一桌'],
  ['bottle','灵魂文字漂流瓶','把今晚的心情寄给同频的岛主']
]
function Match({open}) {
  return <>
    <h2 className="os-title">一键扬帆速配</h2>
    <p className="os-note mt-1 mb-5">今夜，想怎样认识新朋友？</p>
    <div className="grid gap-3">
      {modes.map(([key,title,desc])=><button key={key} className="os-option text-start" onClick={()=>open(key)}>
        <MatchIcon name={key}/>
        <span className="flex-1 min-w-0">
          <b>{title}</b><span className="os-note block mt-1">{desc}</span>
        </span>
        <ChevronRight size={17} className="shrink-0 rtl:rotate-180"/>
      </button>)}
    </div>
    <p className="os-note flex gap-1.5 items-center justify-center mt-5"><ShieldCheck size={15}/>速配不消耗顺风纸船</p>
  </>
}

const questions = [
  '最近一次忍不住笑出声，是因为什么？',
  '如果海风有一首主题曲，你会选哪首？',
  '在岛上待一天，你最想带什么？',
  '你会给自己的第一座岛起什么名字？',
  '如果今夜可以瞬移，你想去哪片海？'
]

function Topic({initial=0}) {
  const [index, setIndex] = useState(initial)
  return <div className="os-topic">
    <div className="flex justify-between items-center text-xs">
      <span className="inline-flex gap-1.5 items-center"><Sparkles size={15}/>破冰话题</span>
      <button className="inline-flex gap-1 items-center py-2 ps-3" onClick={()=>setIndex((index+1)%questions.length)}>
        <RefreshCw size={13}/>换一个
      </button>
    </div>
    <p className="mt-1" aria-live="polite">{questions[index]}</p>
  </div>
}

function Seat({p, speaking, muted, onSit, number, host}) {
  if(!p) return <button className="os-seat" onClick={onSit} disabled={!onSit} aria-label={onSit ? '坐下 '+number+' 号空位' : '空位'}>
    <span className="os-empty"><Plus size={22}/></span>空位
  </button>
  const MicIcon = muted ? MicOff : Mic
  return <div className={'os-seat' + (speaking?' os-speaking':'')}>
    <div className="os-photo">
      <Avatar look={p.look} className="os-face"/>
    </div>
    <span className="os-seatname"><MicIcon size={12}/><span className="truncate">{p.name}</span></span>
    {host && <span className="os-host">岛主</span>}
  </div>
}

function Microphone({muted, setMuted}) {
  const Icon = muted ? MicOff : Mic
  return <button className="os-secondary" aria-pressed={!muted} onClick={()=>setMuted(!muted)}>
    <Icon size={17}/>{muted?'开麦':'静音'}
  </button>
}

function Voice({me, person, close, notify}) {
  const [remaining,setRemaining] = useState(180)
  const [muted,setMuted] = useState(true)
  const [playing,setPlaying] = useState(false)
  const audio = useRef(null)
  const clip = intro(person)
  useEffect(() => {
    const a = audio.current
    const end = Date.now()+180000
    const id = setInterval(()=>setRemaining(Math.max(0,Math.ceil((end-Date.now())/1000))),250)
    return ()=>{clearInterval(id); a.pause()}
  },[])
  useEffect(()=>{
    if (!remaining) {
      close()
      notify('3 分钟茶歇结束，已为你礼貌离开')
    }
  },[remaining, close, notify])
  const time = n=> String(n).padStart(2,'0')
  const spec = lighthouseSpec(me)
  return <>
    <h2 className="os-title">海风语音速配</h2>
    <div className="os-note mt-1 mb-4">频道 {spec.hz} · 模拟连麦 · 不会调用麦克风</div>
    <Topic initial={me.mood}/>
    <div className="os-duo">
      <Seat p={person} speaking={playing}/>
      <div className="flex flex-col items-center w-[24%]">
        <span className="os-matchscore">{person.score}% 同频</span>
        <Waveform levels={clip.levels.slice(8,22)} playing={playing || !muted}/>
      </div>
      <Seat p={{...me,name:'我'}} muted={muted} speaking={!muted}/>
    </div>
    <div className="text-center">
      <audio autoPlay src={clip.src} ref={audio} onPlaying={()=>setPlaying(true)} onPause={()=>setPlaying(false)}/>
      <button onClick={()=>playing ? audio.current.pause() : audio.current.play().catch(()=>notify('无法播放问候'))}
        className="os-audition"><Headphones size={15}/>{playing?'暂停问候':'听听问候'}</button>
      <div className="os-clock" role="timer">{time(Math.floor(remaining/60))}:{time(remaining%60)}</div>
      <div className="os-timebar"><div style={{width:remaining/180*100+'%'}}/></div>
    </div>
    <div className="os-controls">
      <Microphone muted={muted} setMuted={setMuted}/>
      <button className="os-secondary os-exit flex-1" onClick={close}><PhoneOff size={16}/>礼貌收起栈桥</button>
    </div>
  </>
}

const greetings = [
  '我今天在海边捡到一颗心形石头。你今天遇到什么有趣的事了吗？',
  '我在听一首很像海浪的歌。最近有什么歌让你舍不得切走？',
  '我在凉亭里留了一盏小灯，如果你想说点什么，我在听。',
  '我刚刚连着掷出了三个六！你平时爱玩什么游戏？'
]
const replies = [
  '有时候，一件很小的事就能让一天好起来。',
  '我喜欢戴着耳机在海边走，脚步跟着节拍慢慢变轻。',
  '不用急着把话说完，我们可以在这里多坐一会儿。',
  '我喜欢和朋友边玩边聊天，输赢倒是其次。'
]
function Bottle({me,person,onConversation,onSalvage,close}) {
  const [messages,setMessages] = useState([{mine:false,text:greetings[me.mood]}])
  const [draft,setDraft] = useState('')
  const [loot] = useState(() => salvageCreatures[(person.look?.seed ?? 0 + me.mood) % salvageCreatures.length])
  const list = useRef(null)
  const save = useRef(null)
  const waiting = messages[messages.length-1].mine
  useEffect(()=>{onSalvage?.(loot.id)},[loot.id])
  save.current = () => {
    if (messages.length>1) onConversation(person, messages)
  }
  useEffect(()=>()=>save.current?.(),[])
  useEffect(()=>{
    list.current.scrollTop = list.current.scrollHeight
    if(!waiting) return
    const lines = [replies[me.mood], questions[(me.mood+1)%questions.length], '听你这么一说，我也有点想试试了。', questions[4]]
    const text = lines[(messages.length / 2 - 1) % lines.length]
    const id = setTimeout(()=>setMessages(ms=>[...ms,{mine:false,text}]),1000)
    return ()=>clearTimeout(id)
  }, [messages, waiting, me.mood])
  function submit(e) {
    e.preventDefault()
    if (!draft.trim() || waiting) return
    setMessages(ms=>[...ms,{mine:true,text:draft.trim()}])
    setDraft('')
  }
  return <>
    <h2 className="os-title">灵魂文字漂流瓶</h2>
    <p className="os-note mt-1">顺洋流打捞 · {person.channelHz||'528.0 Hz'} · 模拟对话</p>
    <div className="os-salvage">
      <Shell size={18} className="text-[var(--gold)] flex-none"/>
      <div className="min-w-0">
        <b>捞瓶奇遇：{loot.name}（{loot.kind}）</b>
        <small>{loot.lore} 已收录到「礼物盒图鉴」</small>
      </div>
    </div>
    <div className="os-recipient">
      <div className="os-photo"><Avatar look={person.look} className="os-face"/></div>
      <div><b className="text-base">{person.name}</b><div className="os-matchscore">{person.score}% 同频</div></div>
      <button className="os-secondary ms-auto" onClick={close}><LogOut size={14}/>离开</button>
    </div>
    <div className="os-chat" role="log" aria-label="漂流瓶消息" ref={list}>
      {messages.map((msg,i)=><p className={msg.mine?'os-mine':''} key={i}>{msg.text}</p>)}
      {waiting && <span className="os-note">对方正在写信…</span>}
    </div>
    <form className="os-compose" onSubmit={submit}>
      <input placeholder="给对方写一封短笺…" aria-label="漂流瓶回复" value={draft} maxLength={180} onChange={e=>setDraft(e.target.value)}/>
      <button disabled={waiting || !draft.trim()} aria-label="发送回复"><Send size={18}/></button>
    </form>
  </>
}

const players = [
  {name:'Maya',look:{gender:'女',skin:1,outfit:1,hat:2,item:1}},
  {name:'Rio',look:{gender:'男',skin:3,outfit:2,hat:1,item:3}},
  {name:'Nora',look:{gender:'女',skin:0,outfit:0,hat:0,item:2}}
]
const colors=['#f38560','#39bfae','#ffbd43','#64a5df']
const route=[[1,6],[2,6],[3,6],[4,6],[5,6],[6,5],[6,4],[6,3],[6,2],[6,1],[6,0],[7,0],[8,0]]
function Board({steps}) {
  const [x,y] = route[steps%13]
  return <svg className="os-board" viewBox="-4 -4 158 158" role="img" aria-label="Ludo 棋盘预览">
    <rect x="-4" y="-4" width="158" height="158" rx="11" fill="#b57955"/>
    <rect x="-3" y="-3" width="156" height="154" rx="11" fill="#ffeab3"/>
    {colors.map((color,i)=><g key={color} transform={'rotate('+i*90+' 75 75)'}>
      <rect width="60" height="60" rx="7" fill={color}/>
      <rect x="7" y="7" width="46" height="46" rx="4" fill="#fffaea"/>
      {[0,1,2,3].map(j=><g key={j} transform={'translate('+(20+20*(j%2))+' '+(20+20*Math.floor(j/2))+')'}>
        <circle r="7" fill={color}/>
        <circle cx="-1" cy="-2" r="3" fill="#fff" opacity=".65"/>
      </g>)}
      <path d="M60 60L75 75L60 90Z" fill={color}/>
      {route.map(([a,b],j)=><rect key={j} x={10*a} y={10*b} width="10" height="10" rx="1" fill={!j ? color:'#fff9eb'} stroke="#a68d71"/>)}
      {[1,2,3,4,5].map(j=><rect key={j} x={j*10} y="70" width="10" height="10" fill={color} stroke="#fff2cc"/>)}
    </g>)}
    <g transform={'rotate('+Math.floor((steps%52)/13)*90+' 75 75)'}>
      <circle cx={x*10+5} cy={y*10+5} r="7" stroke="#6c2920" strokeWidth="2.5" fill="#ff653a"/>
      <circle cx={x*10+3} cy={y*10+3} r="3" fill="#fff"/>
    </g>
  </svg>
}

function Campfire({panel, me, close, notify, room, blocked=[]}) {
  const camp = panel==='camp' ? room : null
  const tea = panel==='tea' || camp?.theme==='women'
  const game = !camp || camp.theme==='ludo'
  const joined = camp?.joined ?? 3
  const host = camp?.own
  const [mySeat,setMySeat] = useState(host ? 0 : panel==='quickLudo' ? 3 : null)
  const seated = mySeat!==null
  const [muted,setMuted] = useState(true)
  const [speaker,setSpeaker] = useState(0)
  const [roll,setRoll] = useState({last:0,steps:0})
  const otherCount = host ? joined-1 : joined
  useEffect(()=>{
    if (otherCount < 2) return
    const id = setInterval(()=>setSpeaker(n=>(n+1)%otherCount),2600)
    return ()=>clearInterval(id)
  },[otherCount])
  function throwDie() {
    const last = 1+Math.floor(Math.random()*6)
    setRoll(r=>({last,steps:r.steps+last}))
  }
  const guests = [players[0], tea ? {name:'Sana',look:{...players[1].look,gender:'女'}} : players[1], players[2]]
    .map((p,i)=>blocked.includes(p.name)?{...p,name:['Ivy','Dani','Jia'][i]}:p)
  const owner = host ? me : camp?.host
  const participants = camp ? [owner, ...guests.filter(p=>p.name!==owner.name)] : guests
  const seats = Array.from({length:4},(_,i)=>i===mySeat ? {...me,name:'我'} : i<joined ? participants[i] : null)
  const place = panel==='tea' ? '女士贝壳湾 · 2 人旁听' : panel==='radio' ? '海风音乐电台舞台 · 听歌热聊' : tea ? '女士贝壳湾' : camp?.theme==='chat' ? '海边闲聊' : '篝火海滩'
  function sit(i) {
    setMySeat(i)
    notify('已入座，麦克风默认关闭')
  }
  const spec = lighthouseSpec(me)
  return <>
    <h2 className="os-title os-room-title">{camp?.title || (tea?'女士星夜茶话会':panel==='radio'?'海风音乐电台派对':'深夜 Ludo 4 人局')}</h2>
    <p className="os-note mt-1" aria-live="polite">{place} · 频道 {spec.hz} · {seats.filter(Boolean).length}/4 席 · 模拟语音房</p>
    <div className="os-circle">
      {seats.map((p,i)=><Seat key={i} p={p} number={i+1} host={camp && i===0} onSit={seated ? undefined : ()=>sit(i)}
        muted={i===mySeat && muted} speaking={i===mySeat ? !muted : otherCount>0 && i===speaker+(host ? 1 : 0)}/>)}
      <Bonfire tea={tea} className="os-fire"/>
    </div>
    {(tea || panel==='radio' || !game) && <Topic initial={tea ? 2 : panel==='radio' ? 0 : me.mood}/>}
    {game && panel!=='radio' && <div className="os-game">
      <Board steps={roll.steps}/>
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold">{tea?'暖场小游戏':'Ludo 棋盘预览'}</h3>
        <p className="os-note mt-1" aria-live="polite">
          {roll.last ? '掷出 '+roll.last+' 点 · 已走 '+roll.steps+' 格' : seated ? '试掷骰子，让红棋向前走' : '入座后可试掷骰子'}
        </p>
        {seated && <button className="os-secondary mt-2" onClick={throwDie}><Dices size={17} key={roll.steps} className="os-dice"/>掷骰子</button>}
      </div>
    </div>}
    {seated ? <div className="os-controls">
      <Microphone muted={muted} setMuted={setMuted}/>
      <button className="os-secondary os-exit flex-1" onClick={close}><LogOut size={16}/>离开篝火</button>
    </div> : <button className="primary" onClick={()=>sit(3)}><Flame size={18}/>坐下空位</button>}
  </>
}

function Boundary({open, close}) {
  return <div className="text-center">
    <div className="os-shell"><Shell size={42} strokeWidth={1.4}/></div>
    <h2 className="os-title">这里是女士贝壳湾</h2>
    <p className="os-note mt-3 mb-6 leading-6">这片海湾只向女士开放，谢谢你的理解。<br/>隔壁的 Ludo 篝火还有空位，要一起玩吗？</p>
    <button className="primary" onClick={()=>open('ludo')}><Dices size={18}/>去 Ludo 篝火看看</button>
    <button className="os-return" onClick={close}><ArrowLeft size={14} className="rtl:rotate-180"/>返回海岛</button>
  </div>
}

export function Social(props) {
  const {panel,me,room} = props
  const View = {
    neighbor:Neighbor, match:Match, voice:Voice, bottle:Bottle,
    quickLudo:Campfire, ludo:Campfire, radio:Campfire, tea:me.look.gender==='男' ? Boundary : Campfire,
    camp:room?.theme==='women' && me.look.gender==='男' ? Boundary : Campfire,
    boundary:Boundary
  }[panel]
  return View ? <section className="os-social text-start"><View key={panel==='camp' ? room?.id ?? room?.title : panel} {...props}/></section> : null
}
