import React,{useEffect,useLayoutEffect,useRef,useState} from 'react'
import {FRAME,studioDefaults,library,lineups,contourPresets,getPart,newSurface,composeCharacter,drawCard,drawScene,loadRigArt} from 'hayyo:studio'
import {ZoomIn,ZoomOut,Check,Shuffle} from 'lucide-react'
import './hayyo.css'

const tones=['porcelain','honey','olive','umber']
const modelOf=look=>look.gender==='男'?'male':'female'
const heads=['waves','short-wave','crop','curly-fade']
function hairstyle(look){
  if(look.hat===2) return look.gender==='男'?'ghutra':'hijab'
  if(look.gender==='男') return look.style===1?'curly-fade':'crop'
  return look.style===2?'waves':'short-wave'
}
function styleOf(look){
  const model=modelOf(look), ids=lineups.identity[model]
  const index=look.seed??[0,1,3][look.style||0]
  return {...studioDefaults[model],identity:ids[index%ids.length],skin:tones[look.skin??1],
    head:hairstyle(look),backdrop:['moon','oasis','dunes','tide','dawn'][index%5],...look.studio}
}
// Lightweight wardrobe controls keep any unrelated detailed edits.
export function quickChange(look,delta){
  const next={...look,...delta}
  if(!look.studio) return next
  const studio={...look.studio}
  if(next.gender!==look.gender) return {...next,studio:{skin:studio.skin,backdrop:studio.backdrop}}
  if(delta.style!=null) {
    delete studio.identity
    Object.assign(studio,contourPresets[delta.style].values)
  }
  if(delta.skin!=null) studio.skin=tones[next.skin]
  if(delta.hat!=null||delta.style!=null){
    studio.head=hairstyle(next)
    studio.headColor=0
  }
  return {...next,studio}
}

let loading,loaded=false
function useStudio(){
  const [ready,setReady]=useState(loaded)
  useEffect(()=>{
    if(ready)return
    let mounted=true
    loading??=loadRigArt().then(()=>{loaded=true})
    loading.then(()=>{if(mounted)setReady(true)})
    return ()=>{mounted=false}
  },[ready])
  return ready
}
function render(canvas,model,style){
  const ctx=canvas.getContext('2d')
  const scale=canvas.width/FRAME
  ctx.setTransform(scale,0,0,scale,0,0)
  ctx.clearRect(0,0,FRAME,FRAME)
  ctx.imageSmoothingQuality='high'
  composeCharacter(ctx,model,style)
}
const portraits=new Map()
function imageFor(model,style,size,scene=false){
  const key=JSON.stringify([model,style,size,scene])
  if(!portraits.has(key)){
    const canvas=newSurface(size)
    render(canvas,model,style)
    if(scene){
      const ctx=canvas.getContext('2d')
      ctx.globalCompositeOperation='destination-over'
      drawScene(canvas,style)
    }
    if(portraits.size>=52) portraits.delete(portraits.keys().next().value)
    portraits.set(key,canvas.toDataURL('image/webp',.94))
  }
  return portraits.get(key)
}
function VacationHat({hat}){
  if(hat===0)return <g transform="rotate(-6 50 24)">
    <ellipse cx="50" cy="23" rx="40" ry="5.6" fill="#b57640"/>
    <path d="M26 22L31 7Q37 2 64 5L69 8L74 22Z" fill="#efc681"/>
    <path d="M28 16Q51 12 72 16L74 21L26 21Z" fill="#72503b"/>
    <path d="M10 24Q25 13 73 19Q88 20 90 24Q48 21 10 24" fill="#ffe5a9"/>
    <path d="M32 9Q52 5 68 10M30 12Q50 8 70 13" stroke="#ad7c46" strokeDasharray="1 1" strokeWidth=".6" fill="none"/>
  </g>
  if(hat===1)return <g>
    <path d="M25 23Q25 3 50 3T75 23Z" fill="#25626b"/>
    <path d="M25 20Q55 13 74 21Q49 27 17 24Z" fill="#113949"/>
    <path d="M25 19Q56 12 74 20Q42 20 17 24Z" fill="#4f9391"/>
    <path d="M46 13L49 7L52 13" stroke="#fff5d8" strokeWidth="1.4" fill="none"/>
  </g>
  return null
}
export function HayyoPortrait({look,large,className}){
  const ready=useStudio()
  const style=styleOf(look)
  return <svg className={className} viewBox={large?'0 0 100 100':'11 0 78 78'} aria-hidden="true">
    {ready&&<><image href={imageFor(modelOf(look),style,large?520:192,!large)} width="100" height="100"/>
      <VacationHat hat={look.hat}/></>}
  </svg>
}
export function Head({look,id,paint}){
  const ready=useStudio()
  const style=styleOf(look)
  const tone=getPart('skin',style.skin).color
  return <>
    <defs>
      <linearGradient id={id('skin')}><stop stopColor={tone}/><stop offset="1" stopColor={tone}/></linearGradient>
      <clipPath id={id('bust')}><path d={heads.includes(style.head)?'M0 0H100V56Q77 67 60 61L50 67L40 61Q23 67 0 56Z':'M0 0H100V61Q72 81 50 84Q23 80 0 61Z'}/></clipPath>
    </defs>
    <path d="M36 59V82L50 96L64 82V59" fill={tone}/>
    {ready&&<g transform="translate(-11 1) scale(1.22)" clipPath={paint('bust')}>
      <image href={imageFor(modelOf(look),{...style,prop:'none'},224)} width="100" height="100"/>
      <VacationHat hat={look.hat}/>
    </g>}
  </>
}

const groups=[
  [['identity','面孔'],['contour','轮廓'],['skin','肤色'],['eyes','眉眼'],['mouth','嘴型'],['detail','细节']],
  [['head','发型头饰'],['outfit','上装'],['wearable','配饰'],['prop','道具'],['backdrop','背景']]
]
const ranges={shape:'下颌宽度',cheek:'脸颊饱满度',chin:'下巴长度',eyebrow:'眉毛高度',nose:'鼻翼宽度'}
function choices(slot,model){
  return lineups[slot]?lineups[slot][model].map(id=>getPart(slot,id)):library[slot].filter(part=>!part.model||part.model===model)
}
function Thumb({model,style,slot,part}){
  const ref=useRef()
  useLayoutEffect(()=>{
    const sample={...studioDefaults[model],skin:style.skin,identity:style.identity,[slot]:part.id}
    if(slot==='identity') Object.assign(sample,{skin:part.skin,head:model==='female'?'waves':'crop'})
    if(slot==='head'||slot==='outfit') sample[slot+'Color']=part.id===style[slot]?style[slot+'Color']:0
    drawCard(ref.current,model,sample,slot)
  },[model,slot,style.skin,style.identity,style[slot],style[slot+'Color'],part])
  return <canvas ref={ref} width="174" height={slot==='identity'?154:121} aria-hidden="true"/>
}
export function Stage({look,change,zoom,setZoom}){
  const ready=useStudio(),scene=useRef(),portrait=useRef()
  const style=styleOf(look),model=modelOf(look)
  useLayoutEffect(()=>{
    if(!ready)return
    drawScene(scene.current,style)
    render(portrait.current,model,style)
  },[ready,look])
  function shuffle(){
    const random=slot=>{
      const list=choices(slot,model).filter(p=>p.id!==style[slot])
      return list[Math.floor(Math.random()*list.length)]
    }
    const face=random('identity'),head=random('head').id
    change({...look,hat:heads.includes(head)?3:2,studio:{...style,head,headColor:0,identity:face.id,eyes:random('eyes').id,mouth:random('mouth').id}})
  }
  return <div className={'hy-stage'+(zoom?' is-close':'')}>
    <canvas ref={scene} width="800" height="800"/>
    <div className="hy-subject"><canvas ref={portrait} width="740" height="740"/>
      <svg viewBox="0 0 100 100" aria-hidden="true"><VacationHat hat={look.hat}/></svg>
    </div>
    <div className="hy-gender">{['女','男'].map(gender=><button key={gender} aria-pressed={gender===look.gender} onClick={()=>change(quickChange(look,{gender}))}>{gender}</button>)}</div>
    <button className="hy-tool" aria-label="随机搭配" onClick={shuffle}><Shuffle size={18}/></button>
    <button className="hy-tool" aria-label={zoom?'缩小头像':'放大五官'} onClick={()=>setZoom(!zoom)}>{zoom?<ZoomOut size={19}/>:<ZoomIn size={19}/>}</button>
  </div>
}
export function FaceKit({look,change,setZoom}){
  const ready=useStudio(),[slot,select]=useState('identity')
  const model=modelOf(look),style=styleOf(look)
  const modify=(delta,patch={})=>change({...look,...patch,studio:{...style,...delta}})
  function choose(part){
    const delta={[slot]:part.id},patch={}
    if(slot==='head'||slot==='outfit') delta[slot+'Color']=0
    if(slot==='head') patch.hat=heads.includes(part.id)?3:2
    if(slot==='identity') delta.skin=part.skin
    if(delta.skin) patch.skin=[0,0,0,1,1,2,2,3,3,3][library.skin.findIndex(t=>t.id===delta.skin)]
    modify(delta,patch)
  }
  function pick(key){
    select(key)
    setZoom(['contour','eyes','mouth','detail'].includes(key))
  }
  const range=key=><label key={key} className="hy-range"><span>{ranges[key]}</span>
    <input aria-label={ranges[key]} type="range" min="-100" max="100" step="5" value={style[key]} onChange={e=>modify({[key]:Number(e.target.value)})}/><output>{style[key]}</output>
  </label>
  const fabric=['head','outfit'].includes(slot)
  return <div className="hy-kit">
    <div className="hy-menu">{groups.map((group,i)=><div key={i}>{group.map(([key,name])=><button key={key} aria-pressed={slot===key} onClick={()=>pick(key)}>{name}</button>)}</div>)}</div>
    <div key={slot} className="hy-choices">
      {slot==='contour'?<>
        <div className="hy-presets">{contourPresets.map(({id,label,values})=><button key={id} aria-pressed={Object.keys(values).every(key=>style[key]===values[key])} onClick={()=>modify(values)}>{label.zh}</button>)}</div>
        {['cheek','shape','chin'].map(range)}
      </>:<>
        {slot==='eyes'&&range('eyebrow')}{slot==='detail'&&range('nose')}
        {fabric&&<div className="hy-colors">{getPart(slot,style[slot]).colors.map((color,i)=><button key={color} style={{background:color}} aria-label={'色号 '+(i+1)} aria-pressed={i===style[slot+'Color']} onClick={()=>modify({[slot+'Color']:i})}/>)}</div>}
        <div className={'hy-options hy-'+slot}>{choices(slot,model).map(part=><button key={part.id} aria-label={part.label.zh} aria-pressed={part.id===style[slot]} onClick={()=>choose(part)}>
          {slot==='skin'?<i style={{background:part.color}}/>:ready&&<Thumb {...{model,style,slot,part}}/>}
          <span>{part.label.zh}</span>
          {style[slot]===part.id&&<b><Check size={12} strokeWidth={3}/></b>}
        </button>)}</div>
      </>}
    </div>
  </div>
}

export function ProfileCover({look,day}){
  const ready=useStudio(),back=useRef(),subject=useRef()
  useLayoutEffect(()=>{
    if(!ready)return
    const style=styleOf(look)
    drawScene(back.current,day?{...style,backdrop:'dawn'}:style)
    render(subject.current,modelOf(look),style)
  },[ready,look,day])
  return <div className="me-cover" aria-hidden="true">
    <canvas ref={back} width="830" height="610"/>
    <div><canvas ref={subject} width="670" height="670"/>
      <svg viewBox="0 0 100 100"><VacationHat hat={look.hat}/></svg>
    </div>
  </div>
}
