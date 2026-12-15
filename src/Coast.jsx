import React,{useEffect,useState,useId} from 'react'
import {Play,Pause,Film} from 'lucide-react'
import {readMedia} from './postStorage'

// Small coastal prints drawn at full resolution for the gallery and the motion sample.
const palettes=[
  ['#60518a','#ef7878','#ffce83','#be6872','#763f64','#193250','#e97e66','#263b68','#ffe494'],
  ['#154674','#3589a4','#f7c5a0','#6f8799','#27566b','#102c4b','#4eb4b9','#144569','#fff2be'],
  ['#141d52','#394b8b','#f1a3aa','#6e6390','#473962','#132046','#498fba','#141750','#ffcbae'],
  ['#22647b','#5cc6c8','#fff2ce','#89c0b1','#347d86','#10334b','#53e1cf','#12526d','#fff2b0']
]
function Coast({scene,time=0,wide=false}){
  const uid=useId(),paint=k=>'url(#'+uid+k+')'
  const [sky,mid,haze,far,ridge,ink,surf,deep,gold]=palettes[scene]
  const x=[172,83,133,105][scene]
  const random=i=>Math.abs(Math.sin(i*411.231)*188.703)%1
  return <svg viewBox={wide?'0 25 240 135':'0 0 240 213'} preserveAspectRatio="xMidYMid slice" role="img" aria-label={['橘色落日与帆船','白色灯塔','棕榈湾月色','夏日群山'][scene]}>
    <defs>
      <linearGradient id={uid+'s'} x2="0" y2="1"><stop stopColor={sky}/><stop offset=".63" stopColor={mid}/><stop offset="1" stopColor={haze}/></linearGradient>
      <linearGradient id={uid+'w'} x2="0" y2="1"><stop stopColor={surf}/><stop offset="1" stopColor={deep}/></linearGradient>
      <radialGradient id={uid+'g'}><stop stopColor={gold} stopOpacity=".7"/><stop offset="1" stopColor={gold} stopOpacity="0"/></radialGradient>
      <filter id={uid+'noise'}><feTurbulence baseFrequency=".7" numOctaves="3" stitchTiles="stitch"/></filter>
    </defs>
    <path fill={paint('s')} d="M0 0H240V128H0Z"/>
    <circle cx={x} cy={scene===2?65:97} r="63" fill={paint('g')}/>
    <circle cx={x} cy={scene===2?65:97} r={scene===0?23:16} fill={gold}/>
    {scene===2&&Array.from({length:47},(_,i)=><circle key={i} cx={random(i)*240} cy={random(i+54)*81} r={random(i+43)*1.1} fill="#fffce1"/>)}
    {[0,1,2,3,4,5,6,7].map(i=><path key={i} d="M-40 1L-8 -2L0 -4L9 -4L19 -1L48 0L25 1Z" fill={haze} opacity=".4" transform={'translate('+random(i+69)*240+' '+(40+random(i)*63)+') scale('+(random(i+7)+.32)+')'}/>)}
    <g transform={scene%2?'translate(240) scale(-1 1)':undefined}>
      <path d="M0 79L22 70L34 81L41 79L72 98L81 96L119 113L167 120L214 100L240 94V130H0" fill={far}/>
      <path d="M0 87L18 90L35 100L41 99L78 114L112 117L132 124L187 119L226 102L240 103V130H0" fill={ridge}/>
      <path d="M0 96L21 108L49 111L58 118L94 122L102 127H0" fill={ink}/>
    </g>
    <path fill={paint('w')} d="M0 126H240V213H0Z"/>
    {Array.from({length:144},(_,i)=>{
      const y=random(i+213),dx=i%3?random(i)*240:x+(random(i)-.5)*(21+y*50)
      return <path key={i} d={'M'+(dx+Math.sin(time*3+i)*3)+' '+(126+85*y)+'h'+(3+random(i+8)*24)} stroke={i%3?i%2?deep:haze:gold} strokeWidth={.5+y*1.7} opacity={i%3?.32:.83}/>
    })}
    {(scene===0||scene===3)&&<g transform={'translate('+(72+time*9)+' '+(151+Math.sin(time*3))+')'}>
      <path d="M-20 0H21L14 6H-14Z" fill={ink}/><path d="M0 -50V1" stroke={ink} strokeWidth="1.6"/>
      <path d="M-2 -48Q-18 -23 -19 -4H-2ZM2 -40L18 -5H2Z" fill="#fff7d7"/>
      <path d="M-2 -48Q-18 -23 -19 -4L-9 -6Z" fill="#f5ae87"/>
    </g>}
    {scene===1&&<g>
      <path d="M240 100L214 106L204 112L173 112L158 124L132 133L122 146L84 159L69 171L151 162L185 167L240 162Z" fill={ink}/>
      <path d="M170 61H181L188 120H162Z" fill="#fff0cf"/><path d="M176 61H181L188 120H176Z" fill="#c7a8a0"/>
      <path d="M168 76H183L185 88H166Z" fill="#e95d48"/>
      <path d="M164 61H187M175 45V34M174 97V102M174 111V120" stroke={ink} strokeWidth="3"/>
      <path d="M165 49L175 40L186 49H183V61H168V49" fill={ink}/><path d="M170 51H181V60H170Z" fill={gold}/>
      <circle cx="175" cy="55" r="23" fill={paint('g')}/>
      <path d="M189 93H217V110H189Z" fill="#fbe5c3"/><path d="M185 94L194 84H215L222 94Z" fill="#e06955"/>
    </g>}
    {scene===2&&<g fill={ink}>
      <path d="M0 173Q38 150 96 193L203 213H0ZM18 171Q53 121 57 55Q57 121 31 178"/>
      {[0,26,72,121,152,189,212].map(a=><path key={a} transform={'translate(56 56) rotate('+a+')'} d="M0 0Q42 -38 78 7L52 -4L60 2L39 -5L46 1L28 -3L32 1L17 -2L21 1Z"/>)}
      <path d="M240 83L224 107L209 111L196 138L164 145H240Z"/>
    </g>}
    {Array.from({length:4},(_,i)=><path key={i} d="M-7 -3Q-2 -3 0 0Q2 -4 7 -4" fill="none" stroke={ink} strokeWidth="1.6" transform={'translate('+(98+i*12-time*4)+' '+(55+Math.sin(i*4)*10)+') scale('+(1-i*.17)+')'}/>)}
    <path filter={paint('noise')} d="M0 0H240V213H0Z" opacity=".13" style={{mixBlendMode:'soft-light'}}/>
  </svg>
}
export function Asset({item,video=false,playing=false,paused=false}){
  const [src,set]=useState()
  const element=React.useRef()
  useEffect(()=>{
    if(!item?.id)return
    let url,disposed=false
    set(undefined)
    Promise.resolve(item.file||readMedia(item.id)).then(file=>{
      if(!disposed)set(file?(url=URL.createObjectURL(file)):null)
    }).catch(()=>{if(!disposed)set(null)})
    return ()=>{disposed=true;if(url)URL.revokeObjectURL(url)}
  },[item])
  useEffect(()=>{if(paused)element.current?.pause()},[paused])
  if(!item?.id)return video?<Motion {...{playing,paused}}/>:<Coast scene={item}/>
  if(!src)return <span className="asset-fallback">{src===null?'素材无法读取':'加载中…'}</span>
  return video?<video ref={element} src={src} playsInline controls={playing} autoPlay={playing} muted={!playing} preload="auto"/>:<img alt="海岛瞬间" src={src}/>
}
export const duration=d=>new Date(Math.floor(d)*1000).toISOString().slice(14,19)
function Motion({playing,paused}){
  const [running,run]=useState(playing),[time,seek]=useState(0)
  useEffect(()=>{if(paused)run(false)},[paused])
  useEffect(()=>{
    if(!running)return
    const start=performance.now()-time*1000
    const clock=setInterval(()=>{
      const t=(performance.now()-start)/1000
      if(t>=6){seek(0);run(false)}else seek(t)
    },50)
    return ()=>clearInterval(clock)
  },[running])
  return <div className="motion-print">
    <Coast scene={0} time={running?time:0} wide/>
    {playing&&<button aria-label={running?'暂停视频':'播放视频'} onClick={()=>run(!running)}>
      {running?<Pause size={19}/>:<Play size={19}/>} {duration(time)} / 00:06
      <i style={{width:time/6*100+'%'}}/>
    </button>}
  </div>
}
export function MediaGrid({images,video,view}){
  if(video)return <button className="sq-video" aria-label={'播放视频，时长 '+duration(video.duration)} onClick={()=>view(0)}>
    <Asset item={video} video/><Play size={20} fill="currentColor"/><span><Film size={13}/>{duration(video.duration)}</span>
  </button>
  if(!images?.length)return null
  return <div className={'photo-grid count-'+images.length}>{images.map((item,i)=><button key={item?.id??i} onClick={()=>view(i)} aria-label={'第 '+(i+1)+' 张图片'}><Asset item={item}/></button>)}</div>
}
