import React,{useEffect,useRef,useState} from 'react'
import {ImagePlus,Film,Hash,Music2,Flame,ChevronRight,Plus,Check,Feather,Flower2,Mic,RotateCcw,MessageCircle,Dices,X} from 'lucide-react'

import {colors} from './data'
import {CreationArt,Sleeve} from './SquareArt'
import {Charm} from './Journey'
import {AudienceChoices,Journal,RecordCover,VoiceStrip,Waveform,scopeIcons,stickers,usePlayer} from './SquareMedia'
import {Asset} from './Coast'
import {storeMedia,inspectMedia} from './postStorage'
import {usePosts} from './PostContext'
import {topics,activeTopic,waitLeft,audiences,audienceFor,themes,records,goods,reward} from './squareData'
import './publish.css'

const toolLabels={
  voice:'录一段海风语音',journal:'写心情漂流文字',music:'分享歌单 / 岛上好物',camp:'发起一场海滩篝火局',
}
const shades=['琥珀金','海风青','星夜蓝','珊瑚橘']
const themeIcons={ludo:Dices,chat:MessageCircle,women:Flower2}
const tools=[
  ['post',ImagePlus,'图文 / 视频'],['voice',Mic,'语音'],['journal',Feather,'手账'],['music',Music2,'分享'],['camp',Flame,'篝火']
]

function Caption({value,onChange,placeholder,label='配文',max=400}){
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
      <textarea aria-label="动态内容" value={draft.text} maxLength={400} placeholder="让今晚的心情随海风漂远…" onChange={e=>update({text:e.target.value})}/>
      <small>{draft.text.length} / 400</small>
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

export function Publish({initial='post',topicId,me,all,threads,publish,close,notify}){
  const {lastPost}=usePosts()
  const [format,pick]=useState(initial)
  const [drafts,setDrafts]=useState(()=>({
    post:{text:'',images:[],video:null}, voice:{duration:0,text:''},
    journal:{mood:me.mood,sticker:2,text:''},
    music:{kind:'music',variant:0,title:'',text:''},
    camp:{theme:'ludo',title:'',text:''},
  }))
  const [audience,select]=useState('sea')
  const [topic,tag]=useState(()=>activeTopic(topicId))
  const [sheet,show]=useState('')
  const [preview,view]=useState(null)
  const [busy,setBusy]=useState(false)
  const [remaining,wait]=useState(()=>waitLeft(lastPost))
  const modal=useRef(),file=useRef()
  const player=usePlayer(notify,format+sheet)
  const draft=drafts[format]
  const womenOnly=format==='camp'&&draft.theme==='women'
  const Editor=editors[format]
  const Scope=scopeIcons[audience]
  const ready=format==='post'?draft.text.trim()||draft.images.length||draft.video:format==='voice'?draft.duration:format==='journal'?draft.text.trim():true
  function exit(){
    if(busy)return
    if(sheet)show('')
    else if(Object.values(drafts).some(d=>d.text||d.title||d.duration||d.images?.length||d.video))show('discard')
    else close()
  }
  useEffect(()=>{
    const last=document.activeElement
    modal.current.focus({preventScroll:true})
    return ()=>last?.focus({preventScroll:true})
  },[])
  useEffect(()=>{
    if(!remaining)return
    const clock=setInterval(()=>wait(waitLeft(lastPost)),500)
    return ()=>clearInterval(clock)
  },[!!remaining,lastPost])
  useEffect(()=>{
    function escape(e){if(e.key==='Escape')exit()}
    window.addEventListener('keydown',escape)
    return ()=>window.removeEventListener('keydown',escape)
  })
  function update(delta){
    setDrafts(old=>({...old,[format]:{...old[format],...delta}}))
  }
  function browse(video){
    const input=file.current
    input.accept=video?'video/*':'image/*'
    input.multiple=!video
    input.click()
  }
  async function load(e){
    const input=e.target,files=[...input.files],video=!input.multiple
    input.value=''
    show('')
    if(!files.length)return
    if(video&&files.length!==1)return notify('只能选择一个视频')
    if(!video&&files.length+draft.images.length>9)return notify('最多添加 9 张图片')
    if(files.some(f=>!f.type.startsWith(video?'video/':'image/')))return notify('请选择同一类型的素材')
    setBusy(true)
    try{
      const items=await Promise.all(files.map(f=>inspectMedia(f,video)))
      update(video?{video:items[0]}:{images:[...draft.images,...items]})
    }catch(error){notify(error.message)}
    finally{setBusy(false)}
  }
  async function share(){
    if(!ready||busy||waitLeft(lastPost))return
    if(womenOnly&&me.look.gender!=='女')return notify('仅限女士局由女士发起')
    if(topic&&!activeTopic(topic.id))return notify('该话题已停用，请重新选择或移除')
    const type=format==='post'?(draft.video?'video':draft.images.length?'photo':'text'):draft.kind||format
    const post={id:Date.now(),type,audience,visibleTo:audienceFor(audience,all,threads,womenOnly),
      text:draft.text.trim(),reward,topicId:topic?.id||null,topic:topic?.name||null}
    if(type==='voice')Object.assign(post,{duration:draft.duration,text:post.text||'给你一段来自海边的声音。'})
    if(type==='journal')Object.assign(post,{sticker:draft.sticker,mood:draft.mood})
    if(type==='music')post.variant=draft.variant
    if(type==='goods')Object.assign(post,{variant:draft.variant,title:draft.title.trim()})
    if(type==='camp')Object.assign(post,{theme:draft.theme,title:draft.title.trim()})
    if(type==='video'||type==='photo'){
      setBusy(true)
      try{
        await storeMedia(draft.video?[draft.video]:draft.images)
      }catch{setBusy(false);return notify('素材保存失败，请检查本地空间后重试')}
      if(draft.video)post.video={id:draft.video.id,duration:draft.video.duration}
      else post.images=draft.images.map(({id})=>({id}))
    }
    publish(post)
  }
  return <section className="publisher post-editor" ref={modal} tabIndex={-1} role="dialog" aria-modal="true" aria-label="发帖">
    <div className="publisher-main" aria-hidden={!!sheet||busy} inert={sheet||busy?'':undefined}>
      <header>
        <button aria-label="关闭发布台" onClick={exit}><X size={22}/></button>
        <h2>发帖</h2>
        <button className="send-post" aria-label="发布到广场" onClick={share} disabled={!ready||!!remaining||busy}>{remaining?remaining+'s':'发布'}</button>
      </header>
      <div className="writer-scroll" key={format}>
        <div className="writer-content">
          {Editor?<Editor {...{me,draft,update,player,notify}}/>:<>
            <div className="asset-list">
              {(draft.video?[draft.video]:draft.images).map((item,i)=><div key={item.id}>
                <button aria-label={'预览素材 '+(i+1)} onClick={()=>{view(item);show('preview')}}><Asset item={item} video={!!draft.video}/>{draft.video&&<Film size={18}/>}</button>
                <button aria-label={'移除素材 '+(i+1)} onClick={()=>update(draft.video?{video:null}:{images:draft.images.filter(x=>x!==item)})}><X size={15}/></button>
              </div>)}
              {!draft.video&&draft.images.length<9&&<button aria-label="选择素材" onClick={()=>draft.images.length?browse(false):show('media')}><Plus size={26}/>添加素材</button>}
              <input hidden ref={file} type="file" onChange={load}/>
            </div>
            <Caption label="正文" value={draft.text} onChange={text=>update({text})} placeholder="分享此刻的想法…"/>
          </>}
          <button className="setting-row" onClick={()=>show('topics')}><Hash size={19}/>{topic?'更换话题':'添加话题'}<b>{topic?.name}</b><ChevronRight size={17}/></button>
          <button className="setting-row" onClick={()=>show('audience')}><Scope size={19}/>谁可以看<b>{audiences[audience]}</b><ChevronRight size={17}/></button>
          {remaining>0&&<p className="note mt-3">还有 {remaining} 秒可以再次发布</p>}
        </div>
      </div>
      <nav className="tools-row" aria-label="发布形式">
        {tools.map(([key,Icon,label])=><button key={key} aria-label={toolLabels[key]||label} aria-pressed={format===key} onClick={()=>pick(key)}><Icon size={21}/>{label}</button>)}
      </nav>
    </div>
    {busy&&<div className="sheet-fog grid place-items-center">正在保存素材…</div>}
    {sheet&&<div className="sheet-fog" onClick={e=>{if(e.target===e.currentTarget)show('')}}>
      <div className="sheet" role="dialog" aria-modal="true">
        <button className="circle-btn sheet-close" aria-label="关闭" onClick={()=>show('')}><X size={17}/></button>
        {sheet==='audience'&&<AudienceChoices value={audience} {...{all,threads,womenOnly}} choose={key=>{select(key);show('')}}/>}
        {sheet==='topics'&&<>
          <h2 className="heading">添加话题</h2>
          <p className="note mt-2">任选一个话题，再点一次可移除</p>
          <div className="topic-options">{topics.filter(t=>!t.disabled).map(t=><button key={t.id} aria-pressed={topic?.id===t.id} onClick={()=>{tag(topic?.id===t.id?undefined:t);show('')}}># {t.name}</button>)}</div>
        </>}
        {sheet==='media'&&<div className="sq-menu">
          <button onClick={()=>browse(false)}><ImagePlus size={20}/>图片 · 最多 9 张</button>
          <button onClick={()=>browse(true)}><Film size={20}/>视频 · 最长 3 分钟，200 MB 以内</button>
        </div>}
        {sheet==='preview'&&<div className="asset-preview"><Asset item={preview} video={!!draft.video} playing/></div>}
        {sheet==='discard'&&<div className="sq-menu"><h2 className="heading">放弃本次编辑？</h2>
          <button onClick={close}>放弃编辑</button><button onClick={()=>show('')}>继续编辑</button>
        </div>}
      </div>
    </div>}
  </section>
}
