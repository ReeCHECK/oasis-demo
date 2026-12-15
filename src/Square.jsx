import React,{useEffect,useRef,useState} from 'react'
import {AudioLines,Check,ChevronLeft,ChevronRight,Disc3,Flame,Flower2,MessageCircle,Plus,Sailboat,Send,Shell,Sparkles,TreePalm,Waves,UsersRound} from 'lucide-react'
import {colors} from './data'
import {Island,Bonfire,Avatar} from './Island'
import {Charm} from './Journey'
import {Glint} from './Sea'
import {DiarySky} from './SquareArt'
import {VoiceBody,Journal,RecordCover,scopeIcons,usePlayer} from './SquareMedia'
import {tribes,records,audiences,elapsed,reward} from './squareData'
import './square.css'

const pages=[[Waves,'海风瞬间'],[TreePalm,'环礁兴趣圈']]
function ShellButton({onClick,active,count}){
  return <button aria-label={'共鸣贝壳 '+count} aria-pressed={active} onClick={onClick} className="shell-action">
    <Shell size={17} fill={active?'#ffcb835c':'none'}/>共鸣贝壳<span>{count}</span>
  </button>
}

function Author({post,open,visit}){
  const {author,own,topic,audience}=post
  const Icon=scopeIcons[audience]
  return <header className="sq-author">
    <button className="sq-person" onClick={visit} aria-label={'查看'+author.name+'的小岛'}>
      <Island lit={author.lit} decor={own?author.decor:undefined} variant={own?author.social:author.variant} mood={colors[author.mood]} className="sq-islet"/>
      <span className="sq-details">
        <span className="sq-name">{author.name}
          {own?<span className="self">我</span>:<span className="soul-score"><AudioLines size={11}/>{author.score}% 同频</span>}
        </span>
        <span className="sq-tag">#{topic}</span>
      </span>
    </button>
    <div className="sq-meta">
      {elapsed(post)}
      {own&&<button onClick={()=>open('scope',post)} className="sq-scope"><Icon size={12}/>{audiences[audience]}</button>}
    </div>
  </header>
}

function Share({post,player,matched,toggle}){
  return <>
    {post.text&&<p className="sq-caption">{post.text}</p>}
    <div className={'sq-share cover-'+post.variant}>
      <RecordCover post={post} player={player}/>
      <div className="sq-share-info">
        <h3>{post.title}</h3>
        <p>{post.type==='music'?records[post.variant].sound:'岛上好物 · 私藏推荐'}</p>
        <button aria-pressed={matched} onClick={toggle}>
          {matched?<Check size={13}/>:post.type==='music'?<Disc3 size={14}/>:<Sparkles size={13}/>}
          {matched?'已同款共鸣':'同款共鸣'}
        </button>
      </div>
    </div>
  </>
}

function RoomPreview({post,open,live}){
  const women=post.theme==='women'
  return <>
    {!live&&post.text&&<p className="sq-caption">{post.text}</p>}
    <div className={'sq-room room-'+post.theme}>
      <Bonfire className="sq-fire" tea={women}/>
      <div className="flex-1 min-w-0 relative">
        <h3>{post.title}</h3>
        <p><span className="live-bars"><i/><i/><i/></span>{post.joined}/4 席 · 还缺 {4-post.joined} 人</p>
        <button onClick={()=>open('camp',{...post,host:post.author})}>
          <Flame size={14}/>{post.own?'回到篝火':'加入语音房'}<ChevronRight className="rtl:rotate-180" size={14}/>
        </button>
      </div>
    </div>
    {live&&post.text&&<p className="sq-caption">{post.text}</p>}
  </>
}

export function Moment({post,open,player,reaction={},patch,live}){
  const count=post.shells+Number(!!reaction.liked)
  const notes=post.notes.length+(reaction.notes?.length||0)
  const visit=()=>post.own?open('own'):open('neighbor',post.author)
  return <article className={'sq-card kind-'+post.type} data-post={post.id}>
    <Author {...{post,open,visit}}/>
    {post.type==='voice'&&<VoiceBody post={post} player={player}/>}
    {(post.type==='music'||post.type==='goods')&&<Share {...{post,player}} matched={!!reaction.matched}
      toggle={()=>patch(post.id,{matched:!reaction.matched})}/>}
    {post.type==='camp'&&<RoomPreview {...{post,open,live}}/>}
    {post.type==='journal'&&<Journal mood={post.mood} sticker={post.sticker}><p>{post.text}</p></Journal>}
    <footer className="sq-actions">
      <ShellButton count={count} active={!!reaction.liked} onClick={()=>patch(post.id,{liked:!reaction.liked})}/>
      <button onClick={()=>open('notes',post)}><MessageCircle size={16}/>留一句纸条{notes>0&&<span>{notes}</span>}</button>
      <button onClick={visit} aria-label={post.own?'去我的岛上':'顺风去'+post.author.name+'岛上看看'}><Sailboat size={17}/>{post.own?'我的岛':'去TA岛上'}</button>
    </footer>
  </article>
}

function TribeList({joined,toggle,enter,me}) {
  return <div className="tribe-list">
    {tribes.map(({name,count,art,line,mood,women},i)=>{
      const active=joined.includes(i)&&(!women||me.look.gender!=='男')
      return <article className="tribe" key={name}>
        <DiarySky mood={mood} className="tribe-scene"/>
        <button className="tribe-body" onClick={()=>enter(i)} aria-label={'查看'+name}>
          <span className="tribe-icon"><Charm number={art}/></span>
          <span className="min-w-0 text-start">
            <b>{name}</b><span>{line}</span>
            <small><UsersRound size={13}/>{(count+Number(active)).toLocaleString('en-US')} 位岛友</small>
          </span>
        </button>
        <button className="tribe-join" onClick={()=>toggle(i)} aria-label={(active?'退出':'加入')+name} aria-pressed={active}>
          {active?<Check size={14}/>:<Plus size={14}/>}{active?'已加入':'加入'}
        </button>
      </article>
    })}
  </div>
}

export function Square({initial=0,feed,me,open,joined,setJoined,reactions,patch,notify,panel,sand}){
  const [view,setView]=useState(initial>1?0:initial)
  const [tribe,setTribe]=useState(null)
  const player=usePlayer(notify,panel)
  function change(view,tribe=null){
    player.stop()
    setView(view)
    setTribe(tribe)
  }
  function blocked(i){
    if(!tribes[i].women||me.look.gender!=='男')return false
    open('tribeBoundary')
    return true
  }
  function toggle(i) {
    if(blocked(i))return
    const already=joined.includes(i)
    setJoined(already?joined.filter(v=>v!==i):[...joined,i])
    notify((already?'已退出':'已加入')+tribes[i].name)
  }
  const items=tribe===null?feed:feed.filter(p=>p.tribe===tribe)
  return <section className="square arrive relative" aria-label="广场">
    <div className="sq-top">
      <h1 className="heading">广场</h1>
      <svg width="46" height="25" viewBox="0 0 46 25" aria-hidden="true"><Glint x={11} y={12} r={6}/><Glint x={22} y={6} r={3}/><Glint x={31} y={14} r={2}/></svg>
      <button className="star-balance" onClick={()=>open('sand')}><Sparkles size={15} fill="#ffcf77"/>星砂 <b>{sand}</b></button>
    </div>
    <nav className="sq-tabs" aria-label="广场频道">
      {pages.map(([Icon,label],idx)=><button key={label} aria-pressed={view===idx} onClick={()=>change(idx)}>
        <Icon size={16} strokeWidth={1.85}/>{label}
      </button>)}
    </nav>
    <div className="sq-scroll" key={view+'-'+tribe}>
      {view===1&&tribe===null?<TribeList {...{joined,me,toggle}} enter={i=>{if(!blocked(i))change(1,i)}}/>:<>
        {tribe!==null&&<div className="tribe-nav">
          <button onClick={()=>change(1)}><ChevronLeft size={18} className="rtl:rotate-180"/>{tribes[tribe].name}</button>
          <button onClick={()=>toggle(tribe)}>{joined.includes(tribe)?'已加入':'+ 加入'}</button>
        </div>}
        {!items.length&&<p className="text-center note py-10">这里暂时没有可见的内容</p>}
        {items.map(post=><Moment key={post.id} {...{post,open,player,patch}} reaction={reactions[post.id]} live={false}/>)}
      </>}
    </div>
    {/* Floating clean flat + Publish FAB in bottom-right of Square */}
    <button className="sq-fab" onClick={()=>open('publish')} aria-label="发布" title="发布海风瞬间">
      <Plus size={26} strokeWidth={2.5}/>
    </button>
  </section>
}

export function Party({live,open,reactions,patch,notify,panel}){
  const [kind,setKind]=useState('all')
  const player=usePlayer(notify,panel)
  const filters=[['all','全部聚会'],['ludo','桌游篝火'],['chat','海边闲聊'],['women','女士贝壳湾']]
  const rooms=kind==='all'?live:live.filter(p=>p.theme===kind)
  return <section className="square arrive relative" aria-label="聚会">
    <div className="sq-top">
      <h1 className="heading">聚会</h1>
      <svg width="46" height="25" viewBox="0 0 46 25" aria-hidden="true"><Glint x={11} y={12} r={6}/><Glint x={22} y={6} r={3}/><Glint x={31} y={14} r={2}/></svg>
      <button className="star-balance" onClick={()=>open('publish')}><Plus size={15}/>发起聚会</button>
    </div>
    <nav className="sq-tabs" aria-label="聚会分类">
      {filters.map(([k,label])=><button key={k} aria-pressed={kind===k} onClick={()=>setKind(k)}>{label}</button>)}
    </nav>
    <div className="sq-scroll" key={kind}>
      {!rooms.length&&<p className="text-center note py-10">这一类篝火暂时散场了，去发起一场吧</p>}
      {rooms.map(post=><Moment key={post.id} {...{post,open,player,patch}} reaction={reactions[post.id]} live/>)}
    </div>
  </section>
}

export function Notes({post,all,me,notes=[],patch}){
  const [draft,setDraft]=useState('')
  const list=useRef()
  const preview=[...post.notes.map(([index,text])=>[all[index],text]),...notes.map(text=>[me,text])]
  useEffect(()=>{if(notes.length)list.current.scrollTop=list.current.scrollHeight},[notes.length])
  function submit(e){
    e.preventDefault()
    if(!draft.trim())return
    patch(post.id,{notes:[...notes,draft.trim()]})
    setDraft('')
  }
  return <div className="sq-notes">
    <h2 className="heading">岛友纸条 <small>{preview.length}</small></h2>
    <p className="note mt-1">{post.author.name} · #{post.topic}</p>
    <div className="notes-list" ref={list} aria-live="polite">
      {preview.length===0&&<p className="note text-center my-4">这里还没有纸条，来写第一句吧。</p>}
      {preview.map(([p,text],i)=><div key={i} className="flex gap-3 items-start">
        <span className="face"><Avatar look={p.look} className="w-full"/></span>
        <div className="flex-1 min-w-0"><b>{p===me?'我':p.name}</b><p>{text}</p></div>
      </div>)}
    </div>
    <form onSubmit={submit}>
      <input aria-label="纸条内容" value={draft} maxLength={140} onChange={e=>setDraft(e.target.value)} placeholder="留一句友善的纸条…"/>
      <button disabled={!draft.trim()} aria-label="送出纸条"><Send size={18}/></button>
    </form>
  </div>
}

export function SquareInfo({panel,post,close,sand}){
  if(panel==='tribeBoundary')return <div className="text-center py-2">
    <Flower2 className="mx-auto mb-4 text-[#ffbdad]" size={38}/>
    <h2 className="heading">女士慢生活湾</h2>
    <p className="note mt-3 mb-6">这里是女士专属的环礁，谢谢你尊重这片空间。<br/>其他三个兴趣圈也有许多岛友在等你。</p>
    <button className="primary" onClick={close}>看看其他环礁</button>
  </div>
  if(panel==='sand')return <div className="text-center py-3">
    <Sparkles size={36} className="mx-auto mb-3 text-[var(--gold)]"/>
    <h2 className="heading">我的星砂</h2>
    <strong className="text-4xl block my-3 text-[var(--gold)]">{sand}</strong>
    <p className="note">每发布一条新动态，可收集 {reward} 粒星砂。</p>
  </div>
  const Icon=scopeIcons[post.audience]
  return <div>
    <h2 className="heading">这条动态谁能看？</h2>
    <div className="flex items-center gap-2 my-4 text-[var(--mint)]"><Icon size={18}/>{audiences[post.audience]}</div>
    {post.theme==='women'&&<p className="note my-2">这场篝火仅向女士开放</p>}
    <p className="note mb-3">{post.visibleTo?.length?'发布时符合条件的模拟岛友 · '+post.visibleTo.length+' 人':'目前只有你能看到'}</p>
    <div className="flex gap-2 flex-wrap">{post.visibleTo?.map(n=><span key={n} className="chip">{n}</span>)}</div>
  </div>
}
