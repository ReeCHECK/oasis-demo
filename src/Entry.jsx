import React,{useState,useEffect,useRef} from 'react'
import {ArrowRight,ChevronLeft,Volume2,VolumeX,ShieldCheck,Ticket,Check,MessageCircle,Smartphone} from 'lucide-react'
import {Harbor,Wordmark} from './Sea'
import {Island} from './Island'
import {colors} from './data'

export function Device({children}) {
  const [scale,setScale]=useState(1)
  useEffect(()=>{
    const resize=()=>setScale(Math.min(1,(innerHeight-26)/864,(innerWidth-16)/410))
    resize()
    window.addEventListener('resize',resize)
    return ()=>window.removeEventListener('resize',resize)
  },[])
  return <div className="phone" style={{'--scale':scale}}>
    <div className="screen">
      <div className="status-bar" aria-hidden="true">
        <span>9:41</span>
        <svg viewBox="0 0 71 15" fill="currentColor" width="68">
          <rect y="9" width="3.3" height="4" rx=".9"/><rect x="4.8" y="6.6" width="3.3" height="6.4" rx=".9"/><rect x="9.6" y="4" width="3.3" height="9" rx=".9"/><rect x="14.4" y="1.4" width="3.3" height="11.6" rx=".9"/>
          <path d="M22 5Q30 -2 39 5L37 7Q30 1 24 7ZM25 8Q30 3.5 36 8L34 10Q30 7 27 10ZM28 11Q30 9 33 11L30.5 14Z"/>
          <rect x="44" y="1.8" width="23.5" height="11.4" rx="3.2" stroke="currentColor" opacity=".6" fill="none"/><rect x="46" y="3.7" width="19.5" height="7.6" rx="1.7"/><path d="M69 5Q72 7.5 69 10" opacity=".75"/>
        </svg>
      </div>
      {children}
      <div aria-hidden="true" className="home-handle"/>
    </div>
  </div>
}

// Filtered surf and a soft two-note chime, started only after a gesture.
function seaSound(){
  const ctx=new (window.AudioContext||window.webkitAudioContext)()
  const surf=ctx.createBuffer(1,ctx.sampleRate*6,ctx.sampleRate), d=surf.getChannelData(0)
  for(let i=0;i<d.length;i++)d[i]=(Math.random()-.5)*(.23+.12*Math.sin(i/d.length*Math.PI*2))
  const source=ctx.createBufferSource(), low=ctx.createBiquadFilter()
  source.buffer=surf; source.loop=true; low.frequency.value=760
  source.connect(low).connect(ctx.destination); source.start()
  const chime=()=>{
    ;[523.25,783.99].forEach((hz,i)=>{
      const osc=ctx.createOscillator(), volume=ctx.createGain(), t=ctx.currentTime+i*.46
      osc.frequency.value=hz
      volume.gain.setValueAtTime(.0001,t)
      volume.gain.exponentialRampToValueAtTime(.022,t+.06)
      volume.gain.exponentialRampToValueAtTime(.0001,t+3.5)
      osc.connect(volume).connect(ctx.destination)
      osc.start(t); osc.stop(t+3.6)
    })
  }
  chime()
  const interval=setInterval(chime,12500)
  return ()=>{clearInterval(interval);ctx.close()}
}

export function Progress({page,onBack,notify}){
  const [sound,setSound]=useState(false)
  const audio=useRef(null)
  useEffect(()=>()=>audio.current?.(),[])
  function toggle(){
    if(sound){audio.current();audio.current=null}
    else try {audio.current=seaSound()} catch {notify('此浏览器暂时无法播放海浪声');return}
    setSound(!sound)
  }
  const step=page===0?0:page<=3?1:page-2
  return <div className="top-strip z-10">
    {page>0?<button onClick={onBack} className="circle-btn justify-self-start" aria-label="返回"><ChevronLeft size={20} className="rtl:rotate-180"/></button>:<span/>}
    <Dots step={step}/>
    <button className="circle-btn justify-self-end" aria-pressed={sound} aria-label={sound?'关闭海浪声':'播放海浪声'} onClick={toggle}>{sound?<Volume2 size={17}/>:<VolumeX size={17}/>}</button>
  </div>
}

export function Dots({step}) {
  return <div className="dots" role="img" aria-label={`第 ${step+1} 步，共 5 步`}>{[0,1,2,3,4].map(n=><i key={n} className={n===step?'current':n<step?'complete':''}/>)}</div>
}

export function Splash({begin,login}){
  return <div className="absolute inset-0 splash">
    <Harbor/>
    <div className="brand">
      <Wordmark/>
      <div className="brand-sub">星海绿洲群岛</div>
    </div>
    <div className="invitation text-center">
      <h1>无需露脸，以心靠岸</h1>
      <p>在星海绿洲，寻找同频的岛屿</p>
      <button className="primary" onClick={begin}><Ticket size={20} strokeWidth="1.8" className="-rotate-12 me-1"/>领取登船凭证 · 驶入迷雾海域<ArrowRight size={19} className="ms-1 rtl:rotate-180"/></button>
      <button className="login-link" onClick={login}>已有自己的海岛？<b>直接登录</b></button>
    </div>
  </div>
}

function Providers({submit}){
  return <div className="flex justify-center gap-5">
    {['Apple','Google','Snapchat'].map((name,i)=><button className="provider" onClick={()=>submit(name)} key={name} aria-label={name+' 一键登录'}>
      <svg viewBox="0 0 24 24" width="23" height="23" aria-hidden="true">
        {i===0?<path fill="#fff" d="M16 1c.1 2.5-2.1 5.1-4.6 5C11 3.6 13.5 1.1 16 1ZM21 17c-.9 2.6-2.8 6-5.1 6-1.6 0-2.1-1-4-1s-2.6 1-4.1 1C5 23 1.6 16.3 2 11.9 2.2 8.7 4.5 6.1 7.8 6.1c1.7 0 2.9 1.1 4 1.1 1.2 0 2.6-1.2 4.6-1.2 2.3 0 4 1.1 5 2.6-3.3 2.1-3.9 6.2-.4 8.4Z"/>:i===1?<g>
          <path fill="#4285F4" d="M22.8 12.2c0-.8-.1-1.5-.2-2.2H12v4.3h6.1a5 5 0 0 1-2.3 3.4l3.6 2.8q3.4-3 3.4-8.3Z"/>
          <path fill="#34A853" d="M12 23.3q4.5 0 7.4-2.8l-3.6-2.8q-1.6 1-3.8 1a6.8 6.8 0 0 1-6.3-4.6L2 17a11.2 11.2 0 0 0 10 6.3Z"/>
          <path fill="#FBBC05" d="M5.7 14.1a6.7 6.7 0 0 1 0-4.2L2 7a11 11 0 0 0 0 10Z"/>
          <path fill="#EA4335" d="M5.7 9.9a6.8 6.8 0 0 1 6.3-4.6q2.5 0 4.3 1.7l3.3-3.3A11.2 11.2 0 0 0 2 7Z"/></g>:
          <path fill="#ffef48" d="M12 1.4c4 0 6 3 5.9 6.2v2.1c.9-.1 2.6-1.1 3 .3.2 1.3-2.9 1.5-2.5 3 .5 2 2.4 3.5 4.2 4.2.7.4.2 1.1-.9 1.4l-1.9.6-.5 1.3c-2.3 0-3-.1-4.3 1.1a4.8 4.8 0 0 1-6 0c-1.3-1.2-2-1.1-4.3-1.1l-.5-1.3-1.9-.6c-1.1-.3-1.6-1-.9-1.4C3.2 16.5 5.1 15 5.6 13c.4-1.5-2.7-1.7-2.5-3 .4-1.4 2.1-.4 3-.3V7.6C6 4.4 8 1.4 12 1.4Z"/>}
      </svg>
      {name}
    </button>)}
  </div>
}

export function Auth({me,update,login,submit,notify}){
  const [channel,setChannel]=useState(0), [number,phone]=useState(''), [code,type]=useState(''), [sent,mark]=useState(false)
  function request(){
    if(!/^\+?\d{7,15}$/.test(number.replaceAll(' ',''))) return notify('请填写 7 至 15 位手机号')
    mark(true); type('')
    notify('演示验证码 246810，未发送真实短信')
  }
  function verify(e){
    e.preventDefault()
    if(!sent)return request()
    if(code!=='246810')return notify('请核对演示验证码')
    submit(channel?'WhatsApp':'手机')
  }
  return <section className="auth flex-1 min-h-0 overflow-y-auto">
    <div className="auth-stage">
      <Island look={me.look} lit={!login||me.lit} decor={me.decor} variant={me.social} mood={colors[me.mood]} className="auth-isle"/>
    </div>
    <div className="glass text-start">
      <h1 className="heading">{login?'欢迎回到星海绿洲':'认领你的岛屿门牌'}</h1>
      <p className="text-[13px] leading-5 mt-2 mb-4 text-[#c1d4e2]">{login?'选择一种登录方式，回到你的专属小岛。':'为这座岛屿登记永久灯塔坐标，防止在星海中迷路。'}</p>
      <div className="flex gap-1 mb-3 channel">
        {['手机号','WhatsApp'].map((name,i)=><button key={i} type="button" aria-pressed={channel===i} onClick={()=>{setChannel(i);mark(false);type('')}}>{i?<MessageCircle size={15}/>:<Smartphone size={15}/>}{name}</button>)}
      </div>
      <form onSubmit={verify}>
        <div className="field-row"><input aria-label="手机号" type="tel" dir="ltr" value={number} placeholder="输入手机号（含区号）" onChange={e=>{phone(e.target.value);mark(false);type('')}}/><button type="button" onClick={request}>{sent?'重新获取':'获取验证码'}</button></div>
        {sent&&<input className="entry-field mt-2" value={code} onChange={e=>type(e.target.value.replace(/\D/g,'').slice(0,6))} aria-label="验证码" placeholder="演示验证码 246810" inputMode="numeric" autoFocus/>}
        <label className="guard">
          <input type="checkbox" className="sr-only" checked={me.guard} onChange={()=>update({guard:!me.guard})}/>
          <span className="guard-box">{me.guard&&<Check size={13} strokeWidth={3}/>}</span>
          <span><b className="flex items-center gap-1.5 text-[14px]"><ShieldCheck size={16}/>开启绿洲守护</b>优先匹配高信誉用户，陌生纸船需经我审核才可上岛</span>
        </label>
        <button className="primary">{sent?(login?'验证并登录':'验证并认领海岛'):'获取'+(channel?' WhatsApp ':'手机')+'验证码'}<ArrowRight size={18} className="rtl:rotate-180"/></button>
      </form>
      <div className="or-line">或一键登录</div>
      <Providers submit={submit}/>
      <p className="text-[11px] text-center opacity-65 mt-4">仅在本机演示登录，不会发送验证码或连接第三方账号</p>
    </div>
  </section>
}
