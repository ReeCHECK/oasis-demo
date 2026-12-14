import React,{useEffect,useRef,useState} from 'react'
import {Check,ChevronUp,ChevronLeft,Feather,Flower2,Mic,RotateCcw,MessageCircle,Dices,X} from 'lucide-react'
import {Glint,Stars,Lantern} from './Sea'
import {colors} from './data'
import {CreationArt,Sleeve} from './SquareArt'
import {Charm} from './Journey'
import {AudienceChoices,Journal,RecordCover,VoiceStrip,Waveform,scopeIcons,stickers,usePlayer} from './SquareMedia'
import {audiences,audienceFor,themes,records,goods,reward} from './squareData'
import './publish.css'

const formats={
  voice:'录一段海风语音',journal:'写心情漂流文字',music:'分享歌单 / 岛上好物',camp:'发起一场海滩篝火局',
}
const shades=['琥珀金','海风青','星夜蓝','珊瑚橘']
const themeIcons={ludo:Dices,chat:MessageCircle,women:Flower2}
function Choices({pick}){
  return <div className="creation-choices">
    <div className="sky-lamp" aria-hidden="true">
      <svg viewBox="0 0 340 128">
        <path d="M-12 30Q74 66 170 6Q270 64 352 31" fill="none" stroke="#ad9b73" strokeWidth=".75"/>
        {Array.from({length:12},(_,i)=>{
          const t=(i%6+.4)/6
          const x=-12+172*t+10*t*t, y=30+72*t-96*t*t
          return <g transform={`translate(${i<6?x:340-x} ${y})`} key={i}>
            <circle r={i%3===0?2.3:1.8} fill="#ffe2a1" className="twinkle" style={{animationDelay:-i*.6+'s'}}/>
            <circle r="7" fill="#ffb04c" opacity=".09"/>
          </g>
        })}
        <Glint x={92} y={76} r={5}/><Glint x={229} y={98} r={3}/><Glint x={274} y={65} r={4}/>
      </svg>
      <Lantern className="creator-lamp"/>
    </div>
    <h1>今晚，想分享什么？</h1>
    <div className="creation-grid">
      {Object.entries(formats).map(([key,name])=><button key={key} className={'create-'+key} onClick={()=>pick(key)}>
        <CreationArt type={key} className="creation-art"/>
        <span>{name}</span>
      </button>)}
    </div>
  </div>
}

function Caption({value,onChange,placeholder,label='配文',max=140}){
  return <label className="compose-caption">
    <textarea aria-label={label} placeholder={placeholder} value={value} maxLength={max} onChange={e=>onChange(e.target.value)}/>
    <small>{value.length} / {max}</small>
  </label>
}

function VoiceEditor({draft,update,player}){
  const [timer,setTimer]=useState(null)
  const capture=useRef(null)
  function finish(commit=true){
    if(!capture.current)return
    const {start,clock}=capture.current
    clearInterval(clock)
    capture.current=null
    if(commit)update({duration:Math.min(15,Math.max(1,Math.ceil((performance.now()-start)/1000)))})
    setTimer(null)
  }
  useEffect(()=>{
    const cancel=()=>finish(false)
    window.addEventListener('blur',cancel)
    return ()=>{
      window.removeEventListener('blur',cancel)
      clearInterval(capture.current?.clock)
    }
  },[])
  function begin(){
    if(capture.current)return
    const start=performance.now()
    setTimer(0)
    capture.current={start,clock:setInterval(()=>{
      const sec=(performance.now()-start)/1000
      if(sec>=15)finish()
      else setTimer(sec)
    },80)}
  }
  function retake(){player.stop();update({duration:0})}
  const active=timer!==null
  return <div className="compose-voice">
    <div className="mic-box">
      {draft.duration?<div className="w-full">
        <VoiceStrip post={{id:'demo',duration:draft.duration}} player={player}/>
        <button className="retake" onClick={retake}><RotateCcw size={15}/>重录</button>
      </div>:<>
        <div className="w-full"><Waveform on={active} progress={timer/15}/></div>
        <span dir="ltr">00:{String(Math.floor(timer||0)).padStart(2,'0')} / 00:15</span>
        <button className="hold-mic" aria-label="按住录音" aria-pressed={active}
          onPointerDown={e=>{if(e.button===0&&e.isPrimary){e.currentTarget.setPointerCapture(e.pointerId);begin()}}}
          onPointerUp={e=>{if(e.isPrimary)finish()}} onPointerCancel={()=>finish(false)}
          onKeyDown={e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();if(!e.repeat)begin()}}}
          onKeyUp={e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();finish()}}}
          onBlur={()=>finish(false)} onContextMenu={e=>e.preventDefault()}>
          <Mic size={35} strokeWidth={1.7}/>
        </button>
        <b>{active?'松开结束录音':'按住录音，松开后可试听'}</b>
      </>}
    </div>
    <p className="note text-center mb-5">模拟录音使用示例声音，不会开启麦克风</p>
    <Caption label="声音摘要" placeholder="给这段声音写一句字幕（选填）" value={draft.text} onChange={text=>update({text})}/>
  </div>
}

function TextEditor({draft,update}){
  return <>
    <Journal mood={draft.mood} sticker={draft.sticker}>
      <textarea aria-label="动态内容" value={draft.text} maxLength={300} placeholder="让今晚的心情随海风漂远…" onChange={e=>update({text:e.target.value})}/>
      <small>{draft.text.length} / 300</small>
    </Journal>
    <h3>心情底色</h3>
    <div className="journal-palette">
      {shades.map((label,i)=><button key={label} aria-pressed={draft.mood===i} onClick={()=>update({mood:i})}>
        <span style={{'--shade':colors[i]}}>{draft.mood===i&&<Check size={18} strokeWidth={2.5}/>}</span>{label}
      </button>)}
    </div>
    <h3>情绪贴纸</h3>
    <div className="journal-stamps">
      {stickers.map(([Icon,label,color],i)=><button key={label} aria-pressed={draft.sticker===i} onClick={()=>update({sticker:i})}>
        <Icon size={15} color={color} fill={color}/>{label}
      </button>)}
    </div>
  </>
}

function ShareEditor({draft,update,player}){
  const goodsMode=draft.kind==='goods'
  const items=goodsMode?goods:records
  function pick(delta){player.stop();update(delta)}
  return <>
    <div className="channel flex gap-1">
      <button aria-pressed={!goodsMode} onClick={()=>{if(goodsMode)pick({kind:'music',variant:0})}}>海岛歌单</button>
      <button aria-pressed={goodsMode} onClick={()=>{if(!goodsMode)pick({kind:'goods',variant:0})}}>岛上好物</button>
    </div>
    <div className={'record-stage cover-'+draft.variant}>
      <RecordCover post={{type:draft.kind,id:'sample',variant:draft.variant}} player={player}/>
      <div className="text-center">
        <b>{items[draft.variant].title}</b>
        {!goodsMode&&<small>{player.playing?'正在试听 · 点击停止':'点击唱片试听 15 秒'}</small>}
      </div>
    </div>
    <div className="share-selection">
      {items.map(({title,art},i)=><button key={title} aria-pressed={draft.variant===i} onClick={()=>pick({variant:i})}>
        {goodsMode?<Charm number={art}/>:<Sleeve variant={i}/>}
        {title}
      </button>)}
    </div>
    {goodsMode&&<input className="entry-field mt-4" maxLength={24} aria-label="好物名称" placeholder={'好物名称（默认'+items[draft.variant].title+'）'} value={draft.title} onChange={e=>update({title:e.target.value})}/>}
    <Caption value={draft.text} onChange={text=>update({text})} placeholder={goodsMode?'这件好物陪你度过了哪些时光？（选填）':'想把这首曲子送给谁？（选填）'}/>
  </>
}

function CampEditor({me,draft,update,notify}){
  return <>
    <CreationArt type="camp" className="camp-hero"/>
    <h3>篝火主题</h3>
    <div className="camp-choices">
      {Object.entries(themes).map(([key,{name}])=>{
        const Icon=themeIcons[key]
        return <button key={key} aria-pressed={draft.theme===key} onClick={()=>{
          if(key==='women'&&me.look.gender==='男')return notify('仅限女士局由女士发起，欢迎选择其他主题')
          update({theme:key})
        }}><Icon size={21}/>{name}</button>
      })}
    </div>
    <h3>为你的篝火取个名字</h3>
    <input className="entry-field" aria-label="篝火名称" maxLength={24} placeholder={themes[draft.theme].title} value={draft.title} onChange={e=>update({title:e.target.value})}/>
    <Caption label="组局邀请" placeholder="想邀请大家一起做什么？（选填）" value={draft.text} onChange={text=>update({text})}/>
    {draft.theme==='women'&&<p className="note mt-3">仅向所选范围里的女士开放。</p>}
  </>
}

const editors={voice:VoiceEditor, journal:TextEditor, music:ShareEditor, camp:CampEditor}

export function Publish({initial=null,me,all,threads,publish,close,notify}){
  const [format,pick]=useState(initial)
  const [drafts,setDrafts]=useState(()=>({
    voice:{duration:0,text:''},
    journal:{mood:me.mood,sticker:2,text:''},
    music:{kind:'music',variant:0,title:'',text:''},
    camp:{theme:'ludo',title:'',text:''},
  }))
  const [audience,select]=useState('sea')
  const [choosing,showChoices]=useState(false)
  const player=usePlayer(notify,format+':'+choosing)
  const modal=useRef(),scopeButton=useRef(),submitted=useRef(false)
  const draft=drafts[format]
  const womenOnly=format==='camp'&&draft.theme==='women'
  const Editor=editors[format]
  const Scope=scopeIcons[audience]
  const ready=!!format&&(format!=='voice'||draft.duration>0)&&(format!=='journal'||draft.text.trim().length>0)
  useEffect(()=>{
    const last=document.activeElement
    modal.current.focus({preventScroll:true})
    return ()=>last?.focus({preventScroll:true})
  },[])
  useEffect(()=>{
    if(choosing)modal.current.querySelector('.scope-menu [aria-pressed=true]')?.focus({preventScroll:true})
    function escape(e){
      if(e.key!=='Escape')return
      if(choosing)showChoices(false)
      else if(format)pick(null)
      else close()
    }
    window.addEventListener('keydown',escape)
    return ()=>window.removeEventListener('keydown',escape)
  },[choosing,format])
  function update(delta){
    setDrafts(old=>({...old,[format]:{...old[format],...delta}}))
  }
  function share(){
    if(!ready||submitted.current)return
    if(womenOnly&&me.look.gender!=='女')return notify('仅限女士局由女士发起')
    const type=draft.kind||format
    const post={
      id:Date.now(),type,audience,visibleTo:audienceFor(audience,all,threads,womenOnly),
      text:draft.text.trim(),reward
    }
    if(type==='voice')Object.assign(post,{duration:draft.duration,topic:'海风语音',text:post.text||'给你一段来自海边的声音。'})
    if(type==='journal')Object.assign(post,{sticker:draft.sticker,mood:draft.mood,topic:'心情手账'})
    if(type==='music')Object.assign(post,{variant:draft.variant,topic:'海岛歌单'})
    if(type==='goods')Object.assign(post,{variant:draft.variant,title:draft.title.trim(),topic:'岛上好物'})
    if(type==='camp')Object.assign(post,{theme:draft.theme,title:draft.title.trim()})
    submitted.current=true
    publish(post)
  }
  const label=format?formats[format]:'发布台'
  return <section className="publisher" ref={modal} tabIndex={-1} role="dialog" aria-modal="true" aria-label={label}>
    <svg className="writer-stars" viewBox="0 0 390 844" preserveAspectRatio="none" aria-hidden="true"><Stars height={840} seed={104} n={190}/></svg>
    <div className="publisher-main" inert={choosing?'':undefined}>
      <header>
        {format?<button className="circle-btn" aria-label="返回发布台" onClick={()=>pick(null)}><ChevronLeft size={19} className="rtl:rotate-180"/></button>:<span/>}
        <h2>{label}</h2>
        <button className="circle-btn" aria-label="关闭发布台" onClick={close}><X size={17}/></button>
      </header>
      <div className="writer-scroll" key={format||'choices'}>
        {Editor?<div className="writer-content"><Editor {...{me,draft,update,player,notify}}/></div>:<Choices pick={pick}/>}
      </div>
      <footer>
        <button className="audience-pill" onClick={()=>showChoices(true)} ref={scopeButton} aria-expanded={choosing}>
          <Scope size={16}/>{audiences[audience]}<ChevronUp size={15}/>
        </button>
        {format&&<button className="primary" onClick={share} disabled={!ready}><Feather size={17}/>发布到广场</button>}
      </footer>
    </div>
    {choosing&&<div className="sheet-fog" onClick={e=>{if(e.target===e.currentTarget)showChoices(false)}}>
      <div className="sheet" role="dialog" aria-label="选择可见范围" aria-modal="true">
        <button className="circle-btn sheet-close" aria-label="关闭可见范围" onClick={()=>showChoices(false)}><X size={17}/></button>
        <AudienceChoices value={audience} {...{all,threads,womenOnly}} choose={key=>{
          select(key)
          showChoices(false)
          requestAnimationFrame(()=>scopeButton.current?.focus({preventScroll:true}))
        }}/>
      </div>
    </div>}
  </section>
}
