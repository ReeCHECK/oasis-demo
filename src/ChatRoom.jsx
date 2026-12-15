import React,{memo,useEffect,useId,useLayoutEffect,useRef,useState} from 'react'
import {Ban,ChevronLeft,ChevronRight,Dices,Ellipsis,Gift,Headphones,Heart,Link2Off,Mic,Play,RotateCcw,Send,SkipBack,SkipForward,Square,X} from 'lucide-react'
import {Island,Avatar} from './Island'
import {Glint,Stars} from './Sea'
import {voices} from './voices'
import {playRecord} from './music'
import {records} from './squareData'
import {Sleeve} from './SquareArt'
import {usePlayer} from './SquareMedia'
import {colors} from './data'
import {bond} from './chatData'
import './chatroom.css'

const actions = [
  ['ludo',Dices,'邀 TA 玩 Ludo','邀TA玩一局 Ludo'],
  ['music',Headphones,'一起听歌','一起听歌'],
  ['gift',Gift,'送礼物','送岛上小礼物'],
  ['voice',Mic,'语音消息','语音消息']
]
const gifts = {
  coconut:['冰椰青','冰冰凉的，很适合今天的海风。'],
  shell:['贝壳灯','我把它挂到门口，等你下次靠岸。']
}

const Anchorage = memo(function Anchorage({me,person,litToday}){
  return <div className="cr-anchorage">
    <svg viewBox="0 0 320 92" className="cr-channel" aria-hidden="true">
      <g fill="none" stroke={litToday?'#ffd982':'#76e9d7'} strokeLinecap="round">
        {litToday && <path d="M78 30Q160 6 242 30" stroke="#ffe49e" strokeWidth="2.4" opacity=".48"/>}
        <path d="M68 51 C140 105 172 6 251 55" strokeDasharray="2 6" strokeWidth="1.5" opacity=".75"/>
        <path d="M88 12h13m4 0h3M122 24h17m2 0h3M172 79h16m3 0h4M203 63h16M91 83h12M135 73h10M197 12h17" opacity=".35"/>
      </g>
      <g className="cr-boat">
        <ellipse cx="160" cy="55" rx="16" ry="2" fill="#ffc75e" opacity=".5"/>
        <path d="M141 42L160 47L179 39L166 54H151Z" fill="#fff0c3"/>
        <path d="M151 54L160 47L179 39Z" fill="#ffb24c"/>
        <path d="M149 44L159 31L166 44L160 47Z" fill="#ffd875"/>
        <path d="M159 31L160 47L166 44Z" fill="#fff5d9"/>
      </g>
      <Glint x={183} y={30} r={3}/><Glint x={133} y={55} r={2.5}/>
    </svg>
    <Island look={person.look} variant={person.variant??1} mood={colors[person.mood]} className="cr-isle"/>
    <Island look={me.look} lit={me.lit} variant={me.social??0} mood={colors[me.mood]} decor={me.decor} className="cr-isle"/>
  </div>
})

const Face = memo(function Face({look}){
  return <span className="cr-face"><Avatar look={look} className="w-full"/></span>
})

function Present({gift}){
  const id='gift'+useId().replaceAll(':','')
  return <svg className="cr-present" viewBox="0 0 84 78" aria-hidden="true">
    <defs>
      <radialGradient id={id+'light'}><stop stopColor="#fffce0"/><stop offset=".45" stopColor="#ffcc65" stopOpacity=".7"/><stop offset="1" stopColor="#ffb122" stopOpacity="0"/></radialGradient>
      <linearGradient id={id+'pearl'} x2="0" y2="1"><stop stopColor="#fff9e8"/><stop offset=".35" stopColor="#ffd8b8"/><stop offset="1" stopColor="#d87556"/></linearGradient>
      <radialGradient id={id+'orb'} cx="35%" cy="30%" r="68%"><stop offset="0%" stopColor="#ffffff"/><stop offset="48%" stopColor="#fff7d4"/><stop offset="100%" stopColor="#ffd788"/></radialGradient>
      <linearGradient id={id+'lime'} x1="10%" y1="0%" x2="85%" y2="95%"><stop stopColor="#ecfa9b"/><stop offset=".5" stopColor="#8ed46b"/><stop offset="1" stopColor="#238e70"/></linearGradient>
    </defs>
    <ellipse cx="42" cy="69.5" rx="28" ry="5" fill="#061428" opacity=".46"/>
    {gift==='shell' ? <>
      <circle cx="42" cy="39" r="39" fill={'url(#'+id+'light)'} className="glow-breathe"/>
      <path d="M28 59L17 66Q42 73 67 66L56 59Z" fill="#b76e44" stroke="#ffe59b" strokeOpacity=".55"/>
      <path d="M30 54Q9 45 12 33Q12 26 19 25Q19 17 26 17Q29 10 35 13Q42 5 49 13Q56 10 59 17Q66 17 65 25Q75 26 72 38Q71 45 54 55Z" fill={'url(#'+id+'pearl)'} stroke="#fff7d6" strokeOpacity=".6" strokeWidth=".9"/>
      {[19,26,35,49,59,65].map((x,i)=><path key={x} d={'M'+x+' '+[25,17,13,13,17,25][i]+'Q'+(40+(x-40)*.64)+' 38 42 55'} stroke="#df8754" opacity=".52" strokeWidth="1.4" fill="none"/>)}
      <ellipse cx="42" cy="54" rx="25" ry="9" fill="#fdc188" stroke="#fff3c7" strokeOpacity=".65" strokeWidth="1.6"/>
      <circle cx="42" cy="45" r="29" fill={'url(#'+id+'light)'} className="glow-breathe"/>
      <circle cx="42" cy="45" r="11" fill={'url(#'+id+'orb)'}/>
      <circle cx="38" cy="40.5" r="3.2" fill="white" opacity=".92"/>
    </> : <>
      <path d="M23 25Q5 45 26 65Q39 74 58 65Q77 45 61 25Z" fill={'url(#'+id+'lime)'}/>
      <path d="M26 31Q17 51 34 66M54 31Q65 47 52 63" fill="none" stroke="#d8f49c" strokeWidth="1.6" opacity=".75"/>
      <ellipse cx="42" cy="27" rx="20" ry="8" fill="#fdf1da" stroke="#c3e38f" strokeOpacity=".7" strokeWidth="1.6"/>
      <ellipse cx="42" cy="27" rx="12" ry="4" fill="#8d5d40"/>
      <path d="M44 28L53 8L64 6" stroke="#ffaf75" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <path d="M44 27L46 23M48 18L50 14M55 8L59 7" stroke="white" strokeWidth="5" fill="none"/>
      <path d="M37 24Q33 5 16 9Q17 24 37 24" fill="#63cca6"/>
      <path d="M20 12L37 24" stroke="#2b9366" strokeOpacity=".7"/>
      <path d="M31 42Q26 47 31 49Q36 47 31 42M45 52Q41 56 45 58Q49 56 45 52" fill="#d0ffef" opacity=".88"/>
    </>}
    <Glint x={69} y={14} r={5}/><Glint x={12} y={53} r={3}/>
  </svg>
}

function GiftPicker({send}){
  const [choice,choose]=useState('coconut')
  return <>
    <div className="cr-gift-options">{Object.entries(gifts).map(([key,[label]])=>
      <button key={key} onClick={()=>choose(key)} aria-pressed={key===choice}><Present gift={key}/>{label}</button>
    )}</div>
    <button className="cr-pill cr-gold w-full" onClick={()=>send({kind:'gift',gift:choice,text:choice==='shell'?'送出了一盏贝壳灯':'送出了一颗冰椰青'},{text:gifts[choice][1]})}><Gift size={16}/>送出{gifts[choice][0]}</button>
  </>
}

function Listen({person,player,track,play}){
  const [elapsed,setElapsed]=useState(0)
  const active=player.playing==='track'+track
  useEffect(()=>{
    setElapsed(0)
    if(!active)return
    const start=performance.now()
    const timer=setInterval(()=>setElapsed(Math.min(15,(performance.now()-start)/1000)),120)
    return ()=>clearInterval(timer)
  },[active,track])
  function next(diff) {play((track+records.length+diff)%records.length)}
  return <>
    <div className="cr-song">
      <Sleeve variant={track} className="cr-cover"/>
      <div className="min-w-0 flex-1"><strong>{records[track].title}</strong>
        <small>{records[track].sound}</small>
        <small className="truncate">{active?'与 '+person.name+' 同步播放中':'等待同步播放'} · 模拟</small>
      </div>
      <div className="cr-deck" dir="ltr">
        <button aria-label="上一首" onClick={()=>next(-1)}><SkipBack size={17} fill="currentColor"/></button>
        <button className="cr-toggle" aria-label={active?'停止播放':'播放'} onClick={()=>play(track)}>
          {active?<Square size={15} fill="currentColor"/>:<Play size={17} fill="currentColor"/>}
        </button>
        <button aria-label="下一首" onClick={()=>next(1)}><SkipForward size={17} fill="currentColor"/></button>
      </div>
    </div>
    <div className="cr-seek" dir="ltr">0:{String(Math.floor(elapsed)).padStart(2,'0')}
      <span><i style={{width:elapsed/15*100+'%'}}/></span>0:15
    </div>
  </>
}

const team=['#e47855','#53ba9b','#599bde','#efb953']
const lane=[[1,4],[2,4],[3,4],[4,3],[4,2],[4,1],[4,0],[5,0],[6,0]]
const finish=39
function GameBoard({moves}){
  return <svg className="cr-board" viewBox="-4 -4 118 118" aria-label="双人 Ludo 棋盘" role="img">
    <rect x="-4" y="-4" width="118" height="118" rx="9" fill="#b57955"/>
    <rect x="-3" y="-3" width="116" height="115" rx="9" fill="#ffedbe"/>
    {team.map((color,i)=><g key={i} transform={'rotate('+i*90+' 55 55)'}>
      <rect width="40" height="40" rx="5" fill={color}/>
      <rect width="29" height="29" x="5.5" y="5.5" rx="3" fill="#fff9e9"/>
      {[0,1,2,3].map(j=><circle key={j} r="4.5" cx={14+12*(j%2)} cy={14+12*Math.floor(j/2)} fill={color}/>)}
      {lane.map(([x,y],j)=><rect key={j} x={10*x} y={10*y} width="10" height="10" fill={j?'#fff6dc':color} stroke="#bd9f78" strokeWidth=".7"/>)}
      {[1,2,3].map(j=><rect key={j} x={j*10} y="50" width="10" height="10" fill={color} stroke="#ffedd4"/>)}
      <path d="M40 40L55 55L40 70Z" fill={color}/>
    </g>)}
    <circle cx="55" cy="55" r="5" fill="#fff6cd"/>
    {moves.map((step,i)=>{
      const [x,y]=step>=finish?[5,5]:step>=35?[step-34,5]:lane[step%9]
      const angle=(step>=35?0:Math.floor(step/9)*90)+180*i
      return <g key={i} transform={'rotate('+angle+' 55 55)'}>
        <circle cx={10*x+5} cy={10*y+5} r="7.1" fill={i?'#235bb5':'#d34629'} stroke="#552e3e" strokeWidth="1.5"/>
        <circle cx={10*x+5} cy={10*y+5} r="5.4" stroke="#ffffff" fill="none"/>
        <circle cx={10*x+4} cy={10*y+3} r="2" fill="#fffde7"/>
      </g>
    })}
  </svg>
}

const roll=()=>Math.floor(Math.random()*6)+1
const freshGame={moves:[0,0],dice:[0,0]}
function Ludo({person,game,setGame,send}){
  const {moves,dice}=game
  const winner=moves.findIndex(m=>m===finish)
  function move(){
    if(winner>=0)return setGame(freshGame)
    const nextDice=[roll(),roll()]
    const red=Math.min(finish,moves[0]+nextDice[0])
    const blue=red===finish?moves[1]:Math.min(finish,moves[1]+nextDice[1])
    if(red===finish)nextDice[1]=0
    setGame({moves:[red,blue],dice:nextDice})
    if(red===finish||blue===finish)send({kind:'ludo',text:red===finish?'Ludo · 我的红棋先到啦！':'Ludo · 蓝棋赢了，恭喜你！'},{text:'最后这几步好紧张。再来一局吗？'})
  }
  return <div className="cr-game">
    <GameBoard moves={moves}/>
    <div className="flex-1 min-w-0">
      <span className="cr-tip" aria-live="polite">{winner===0?'你的红棋获胜！':winner===1?'对方的蓝棋获胜！':'轮流掷骰，先回到中心就赢'}</span>
      {['我',person.name].map((name,i)=><div className="cr-runner" key={i}>
        <i style={{background:team[i*2]}}/><span className="truncate">{name}</span>
        <b key={moves[i]}>{dice[i]?'+'+dice[i]:''}</b>
        <small dir="ltr">{moves[i]}/{finish}</small>
      </div>)}
      <button className="cr-pill cr-gold w-full" onClick={move}><Dices size={16}/>{winner<0?'掷骰子':'再来一局'}</button>
    </div>
  </div>
}

function Clip({message,id,player}){
  const src=message.sample?voices[8].src:message.audio
  const active=player.playing===id
  function play(){
    player.toggle(id,end=>{
      const audio=new Audio(src)
      audio.onended=()=>end()
      audio.onerror=end
      audio.play().catch(end)
      return ()=>{audio.onended=audio.onerror=null;audio.pause()}
    })
  }
  if(!src)return <small>本次录音已过期</small>
  return <button className="cr-clip" aria-label={(active?'停止':'试听')+message.duration+' 秒'+(message.sample?'示例':'语音')} aria-pressed={active} onClick={play}>
    {active?<Square size={14} fill="currentColor"/>:<Play size={14} fill="currentColor"/>}
    <span aria-hidden="true" className="cr-wave">
      {voices[8].levels.slice(0,20).map((h,i)=><i key={i} style={{height:h*.79,animationDelay:-i*.14+'s'}}/>)}
    </span>
    {message.duration}″{message.sample?' 示例':''}
  </button>
}

function endMic(session){
  if(!session)return
  clearTimeout(session.timer)
  clearInterval(session.tick)
  if(session.rec?.state==='recording')session.rec.stop()
  session.stream?.getTracks().forEach(t=>t.stop())
}

function VoiceMessage({send,player}){
  const current=useRef()
  const [status,change]=useState('idle')
  const [clip,save]=useState(null)
  const [time,count]=useState(0)
  const pending=status==='ask' || status==='finishing'
  function cancel(){
    const old=current.current
    current.current=null
    endMic(old)
    player.stop()
    save(null)
    change('idle')
  }
  useEffect(()=>{
    const hide=()=>{if(document.hidden && current.current)cancel()}
    document.addEventListener('visibilitychange',hide)
    return ()=>{
      document.removeEventListener('visibilitychange',hide)
      const old=current.current
      current.current=null
      endMic(old)
    }
  },[])
  function sample(){
    cancel()
    save({kind:'voice',text:'[示例语音] 5 秒',sample:true,duration:5})
  }
  async function record(){
    cancel()
    change('ask')
    count(0)
    const s=current.current={}
    function failed(){
      if(current.current!==s)return
      cancel()
      change('denied')
    }
    try {
      if(!window.MediaRecorder||!navigator.mediaDevices?.getUserMedia)return failed()
      const stream=await navigator.mediaDevices.getUserMedia({audio:true})
      if(current.current!==s)return endMic({stream})
      s.stream=stream
      const rec=s.rec=new MediaRecorder(stream)
      const chunks=[]
      rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
      rec.onerror=failed
      rec.onstop=()=>{
        if(current.current!==s)return
        endMic(s)
        if(!chunks.length)return failed()
        change('finishing')
        const reader=new FileReader()
        reader.onerror=failed
        reader.onload=()=>{
          if(current.current!==s)return
          current.current=null
          const duration=Math.min(15,Math.max(1,Math.round((performance.now()-s.start)/1000)))
          save({kind:'voice',text:'[语音] '+duration+' 秒',audio:reader.result,duration})
          change('ready')
        }
        reader.readAsDataURL(new Blob(chunks,{type:rec.mimeType||chunks[0].type}))
      }
      rec.start()
      s.start=performance.now()
      change('record')
      s.tick=setInterval(()=>count(Math.min(15,Math.floor((performance.now()-s.start)/1000))),180)
      s.timer=setTimeout(()=>endMic(s),15000)
    } catch {failed()}
  }
  return <div className="cr-recorder">
    {clip ? <>
      <div className="cr-preview"><Clip player={player} id="preview" message={clip}/>
        <button className="cr-plain" onClick={record}><RotateCcw size={14}/>重录</button>
      </div>
      <button className="cr-pill cr-gold w-full" onClick={()=>send(clip,{text:'听到啦，谢谢你把声音带到我的岛上。'})}><Send size={15}/>发送{clip.sample?'示例':''}语音</button>
    </> : <>
      <p role="status">{status==='denied'?'麦克风不可用，可开启权限后重试':pending?(status==='ask'?'请允许使用麦克风':'正在准备试听…'):status==='record'?'正在录音 · '+time+' / 15 秒':'最长 15 秒，发送前可以试听'}</p>
      <div className="flex gap-2.5 mt-3">
        {status==='record'||pending ? <>
          <button className="cr-pill flex-1" onClick={cancel}>取消</button>
          <button className="cr-pill cr-gold flex-1" disabled={pending} onClick={()=>endMic(current.current)}><Square size={14} fill="currentColor"/>完成录音</button>
        </> : <>
          <button className="cr-pill flex-1" onClick={sample}>使用示例语音</button>
          <button className="cr-pill cr-gold flex-1" onClick={record}><Mic size={16}/>{status==='denied'?'重试录音':'开始录音'}</button>
        </>}
      </div>
    </>}
    <small>{clip?.sample?'示例使用合成语音':'录音只在本地使用，刷新后清除'}</small>
  </div>
}

function Bubble({message:m,person,me,index,player,toggle}){
  const date=m.time?new Date(m.time):null
  const time=date && !isNaN(date) ? date.toTimeString().slice(0,5) : ''
  const gift=m.kind==='gift' && gifts[m.gift]
  const invite=m.kind==='music'||m.kind==='ludo'
  const ActionIcon=m.kind==='music'?Headphones:Dices
  return <div className={'cr-row '+(m.mine?'cr-own':'')}>
    <Face look={m.mine?me.look:person.look}/>
    <div className="cr-line">
      <div className={'cr-message '+(gift?'cr-gift-msg':'')}>
        <span className="sr-only">{m.mine?'我':person.name}说</span>
        {m.kind==='voice'?<Clip message={m} id={'msg'+index} player={player}/>:
          invite ? <button className="cr-invite text-start" onClick={()=>toggle(m.kind,m.track,true)}>
            <ActionIcon size={18}/><span>{m.text}</span><ChevronRight className="rtl:rotate-180" size={15}/>
          </button> : <>{gift && <Present gift={m.gift}/>}{m.text}</>}
      </div>
      {time && <time dir="ltr">{time}</time>}
    </div>
  </div>
}

function AccountMenu({person,hide,disconnect,block}){
  const [action,choose]=useState('')
  const cancel=useRef()
  useLayoutEffect(()=>{cancel.current?.focus({preventScroll:true})},[action])
  const isBlock=action==='block'
  return <div className="cr-shade" onClick={e=>{if(e.currentTarget===e.target)hide()}}>
    <section className="cr-menu" role="dialog" aria-modal="true" aria-labelledby="cr-manage-title">
      <div className="cr-menu-person"><Face look={person.look}/>
        <h3 id="cr-manage-title">{action?(isBlock?'拉黑 '+person.name+'？':'收起栈桥？'):'管理与退场'}</h3>
      </div>
      {action ? <>
        <p>{isBlock?'将隐藏此对话，并阻止对方再次联系你。你可以在守护中心解除拉黑。':'将与 '+person.name+' 结束连接，同时移除这段聊天记录。此操作无法撤销。'}</p>
        <div className="flex gap-3">
          <button className="cr-pill flex-1" ref={cancel} onClick={hide}>取消</button>
          <button className="cr-pill cr-alert flex-1" onClick={isBlock?block:disconnect}>{isBlock?'确认拉黑':'确认收起栈桥'}</button>
        </div>
      </> : <>
        <button className="cr-choice text-start" onClick={()=>choose('disconnect')}>
          <Link2Off size={20}/><span>收起栈桥<small>礼貌结束与 {person.name} 的连接</small></span><ChevronRight size={16} className="rtl:rotate-180"/>
        </button>
        <button className="cr-choice text-start" onClick={()=>choose('block')}>
          <Ban size={19}/><span>拉黑<small>隐藏对话，阻止对方再联系我</small></span><ChevronRight size={16} className="rtl:rotate-180"/>
        </button>
        <button className="cr-pill w-full mt-4" ref={cancel} onClick={hide}>取消</button>
      </>}
    </section>
  </div>
}

function replyTo(text,n){
  if(/歌|音乐|弹琴|吉他|民谣/.test(text))return '要试试听《零点栈桥》吗？木吉他的声音很像夜里的海浪。'
  if(/你好|嗨|哈喽|^hi\b|^hello\b/i.test(text))return '嗨，我刚走到栈桥边。你今天过得怎么样？'
  if(/晚安|睡觉/.test(text))return '晚安，祝你今晚梦到一片发光的海。'
  if(/ludo|桌游|游戏/i.test(text))return '我也想玩一局，红棋留给你！'
  if(/累|难过|失落/.test(text))return '我在听，想慢慢说也没关系。'
  return ['很高兴能在这里遇见你。','我正在海边听风，你那边呢？','我在凉亭里泡好了薄荷茶，坐下来慢慢聊吧。','说到这个，今天有件小事想跟你分享。'][n%4]
}

export function ChatRoom({thread,me,close,notify,send,disconnect,block}){
  const {person,messages,points}=thread
  const affinity=bond(points)
  const [input,write]=useState('')
  const [menu,manage]=useState(false)
  const [panel,show]=useState('')
  const [game,setGame]=useState(freshGame)
  const [track,setTrack]=useState(1)
  const player=usePlayer(notify,person.name)
  const root=useRef(),log=useRef(),back=useRef(),more=useRef(),field=useRef()
  const title={music:'海边播放器',gift:'送岛上小礼物',voice:'语音消息',ludo:'双人 Ludo · 快速局'}[panel]
  useLayoutEffect(()=>{
    const last=document.activeElement
    back.current.focus({preventScroll:true})
    return ()=>last?.focus({preventScroll:true})
  },[])
  useLayoutEffect(()=>{
    const el=log.current
    const anchor=()=>{el.scrollTop=el.scrollHeight}
    anchor()
    const observer=new ResizeObserver(anchor)
    observer.observe(el)
    return ()=>observer.disconnect()
  },[messages,panel])
  useEffect(()=>{
    const view=window.visualViewport
    if(!view || innerWidth>560)return
    function resize(){
      const el=root.current
      if(!el || view.scale!==1)return
      const height=Math.min(el.parentElement.clientHeight,view.height)
      el.style.height=height+'px'
      el.style.top=view.offsetTop+'px'
      el.classList.toggle('cr-compact',height<515)
    }
    resize()
    view.addEventListener('resize',resize)
    view.addEventListener('scroll',resize)
    return ()=>{view.removeEventListener('resize',resize);view.removeEventListener('scroll',resize)}
  },[])
  function dismiss(){
    player.stop()
    show('')
  }
  function hideMenu(){
    manage(false)
    requestAnimationFrame(()=>more.current?.focus({preventScroll:true}))
  }
  useEffect(()=>{
    function esc(e){
      if(e.key!=='Escape'||e.isComposing)return
      if(menu)hideMenu()
      else if(panel)dismiss()
      else close()
    }
    document.addEventListener('keydown',esc)
    return ()=>document.removeEventListener('keydown',esc)
  },[menu,panel,close])
  function play(index){
    setTrack(index)
    player.toggle('track'+index,end=>playRecord(index,end))
  }
  function toggle(key,index,reopen=false){
    if(panel===key&&!reopen)return dismiss()
    player.stop()
    show(key)
    if(key==='music'){
      const id=Number.isInteger(index)&&records[index]?index:track
      play(id)
      if(!reopen)send({kind:'music',track:id,text:'一起听《'+records[id].title+'》'},{text:'戴好耳机啦，我们一起听。'})
    }
    if(key==='ludo'&&!reopen&&!game.moves.some(Boolean)){
      send({kind:'ludo',text:'邀请你玩一局 Ludo'},{text:'好呀，你先掷骰吧！'})
    }
  }
  function submit(event){
    event.preventDefault()
    const text=input.trim()
    if(!text)return
    send({kind:'text',text},{text:replyTo(text,messages.filter(m=>m.mine).length)})
    write('')
    field.current.focus()
  }
  function sendItem(message,reply){
    dismiss()
    send(message,reply)
  }
  return <section className="cr-room" ref={root} role="dialog" aria-modal="true" aria-label={'与 '+person.name+' 的双人海岛'}>
    <svg className="cr-ocean" viewBox="0 0 390 844" preserveAspectRatio="none" aria-hidden="true">
      <Stars n={135} height={700} seed={61}/>
      {Array.from({length:9},(_,i)=><path key={i} fill="none" stroke="#49dacb" strokeOpacity=".10" strokeWidth=".8" d={'M-4 '+(420+13*i)+' Q80 '+(375+10*i)+' 193 '+(485+16*i)+' T395 '+(493+10*i)}/>)}
      <Glint x={363} y={340} r={3}/><Glint x={58} y={478} r={2.5}/><Glint x={237} y={531} r={2}/>
    </svg>
    <div className="cr-inner" inert={menu?'':undefined}>
      <header className="cr-top">
        <button className="cr-icon" ref={back} aria-label="返回聊天列表" onClick={close}><ChevronLeft size={24} className="rtl:rotate-180"/></button>
        <Face look={person.look}/>
        <div className="cr-id">
          <h2>{person.name}</h2>
          <div className="cr-bond">
            <Heart size={12} fill="currentColor"/>{affinity.label}{affinity.level===1?' Lv.1':''}
            <span role="progressbar" aria-label="羁绊等级" aria-valuenow={affinity.progress} aria-valuemin="0" aria-valuemax="100"><i style={{width:affinity.progress+'%'}}/></span>
          </div>
        </div>
        <button className="cr-icon" ref={more} aria-label="管理与退场" aria-expanded={menu} onClick={()=>{dismiss();manage(true)}}><Ellipsis size={23}/></button>
      </header>
      <div ref={log} className="cr-log" role="log" aria-label="聊天消息">
        <Anchorage me={me} person={person} litToday={thread.litToday}/>
        <div className="cr-caption">{person.score?person.score+'% 同频 · ':''}{thread.litToday?`🔥 今日双塔已互照 · 连续 ${thread.spark} 天火花`:`✨ 发消息续亮今日灯塔火花（已连续 ${thread.spark} 天）`}</div>
        {messages.map((m,i)=><Bubble key={i} message={m} index={i} {...{me,person,player,toggle}}/>)}
      </div>
      {panel&&<section key={panel} className="cr-panel" aria-label={title}>
        <div className="cr-panel-head">
          <h3>{title}</h3>
          {panel==='ludo'&&<small>模拟对局</small>}
          <button aria-label="关闭互动面板" onClick={dismiss}><X size={17}/></button>
        </div>
        {panel==='music'&&<Listen {...{track,play,player,person}}/>}
        {panel==='ludo'&&<Ludo {...{game,setGame,person,send}}/>}
        {panel==='gift'&&<GiftPicker send={sendItem}/>}
        {panel==='voice'&&<VoiceMessage send={sendItem} player={player}/>}
      </section>}
      <footer className="cr-dock">
        <div className="cr-tools" role="group" aria-label="互动工具">
          {actions.map(([key,Icon,label,full])=><button key={key} aria-label={full} aria-expanded={panel===key} onClick={()=>toggle(key)}>
            <Icon size={18} strokeWidth={1.8}/>{label}
          </button>)}
        </div>
        <form className="cr-form" onSubmit={submit}>
          <input ref={field} value={input} onChange={e=>write(e.target.value)} placeholder="给岛友捎句话…" aria-label="聊天消息" autoComplete="off" maxLength={300} enterKeyHint="send"/>
          <button aria-label="发送" disabled={!input.trim()}><Send size={18}/></button>
        </form>
      </footer>
    </div>
    {menu&&<AccountMenu {...{person,hide:hideMenu,disconnect,block}}/>}
  </section>
}
