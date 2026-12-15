import React,{useEffect,useRef,useState} from 'react'
import {Ellipsis,Heart,Lock,Check,ChevronLeft,ChevronRight,Disc3,Flame,Flower2,MessageCircle,Plus,Sailboat,Send,Sparkles,UsersRound} from 'lucide-react'
import {Portrait} from './Inbox'
import {MediaGrid} from './Coast'
import {Follow,usePosts,ActivityBell,CameraButton} from './PostContext'
import {Bonfire} from './Island'
import {Charm} from './Journey'
import {Glint} from './Sea'
import {DiarySky} from './SquareArt'
import {VoiceBody,Journal,RecordCover,scopeIcons,usePlayer} from './SquareMedia'
import {formats,commentDate,waitLeft,tribes,records,audiences,elapsed,reward} from './squareData'
import './square.css'

const filters={all:'全部',following:'关注',...formats}
export function PostActions({post,open,reaction={},patch,visit}){
  const {push}=usePosts()
  const count=post.shells+Number(!!reaction.liked)
  const notes=post.notes.length+(reaction.notes?.length||0)
  return <footer className="sq-actions">
    {post.topic&&<button className="sq-topic" aria-label={'筛选话题 '+post.topic} onClick={()=>push('topic',post)}># {post.topic}</button>}
    <button aria-label={'共鸣贝壳 '+count} aria-pressed={!!reaction.liked} onClick={()=>patch(post.id,{liked:!reaction.liked})} className="shell-action">
      <Heart size={19} fill={reaction.liked?'currentColor':'none'}/>{count||'点赞'}
    </button>
    <button aria-label={'留一句纸条 · '+notes+' 条评论'} onClick={()=>open('notes',post)}><MessageCircle size={19}/>{notes||'评论'}</button>
    {visit&&<button onClick={visit} aria-label={post.own?'去我的岛上':'顺风去'+post.author.name+'岛上看看'}><Sailboat size={18}/></button>}
  </footer>
}

export function Author({post,open}){
  const {author,own,audience}=post
  const {push}=usePosts()
  return <header className="sq-author">
    <button className="sq-person" onClick={()=>own?open('own'):push('author',post)} aria-label={'查看'+author.name+'的主页'}>
      <Portrait person={author}/>
      <span className="sq-details">
        <span className="sq-name">{author.name}
          {own?(audience==='private'&&<Lock size={13}/>):<span className="soul-score">{author.score}% 同频</span>}
        </span>
        <time>{elapsed(post)}</time>
      </span>
    </button>
    {!own?<Follow person={author}/>:<button className="sq-scope" onClick={()=>open('scope',post)}>{audiences[audience]}</button>}
    <button className="post-more" aria-label="更多操作" onClick={()=>open('postMenu',post)}><Ellipsis size={21}/></button>
  </header>
}

export function Caption({children,lines=4,read}){
  const ref=useRef()
  const [long,setLong]=useState(false),[expanded,expand]=useState(false)
  React.useLayoutEffect(()=>{
    const el=ref.current
    const check=()=>setLong(el.scrollHeight>lines*parseFloat(getComputedStyle(el).lineHeight)+1)
    const observer=new ResizeObserver(check)
    observer.observe(el)
    check()
    return ()=>observer.disconnect()
  },[children,lines])
  return <div className="sq-copy">
    <p ref={ref} role={read?'button':undefined} tabIndex={read?0:undefined} onKeyDown={e=>{
      if(read&&(e.key==='Enter'||e.key===' ')){e.preventDefault();read()}
    }} style={{WebkitLineClamp:expanded?'unset':lines}}>{children}</p>
    {long&&<button aria-expanded={expanded} onClick={e=>{e.stopPropagation();expand(!expanded)}}>{expanded?'收起':'展开'}</button>}
  </div>
}

function Share({post,player,matched,toggle}){
  return <>
    {post.text&&<Caption>{post.text}</Caption>}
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
    {!live&&post.text&&<Caption>{post.text}</Caption>}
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
    {live&&post.text&&<Caption>{post.text}</Caption>}
  </>
}

export function Moment({post,open,player,reaction={},patch,live,detail=false}){
  const {push}=usePosts()
  const visit=()=>post.own?open('own'):open('neighbor',post.author)
  return <article className={'sq-card kind-'+post.type} data-post={post.id}
    onClick={e=>{if(!detail&&!e.target.closest('button'))push('detail',post)}}>
    <Author {...{post,open}}/>
    {['photo','text','video'].includes(post.type)&&post.text&&<Caption read={detail?null:()=>push('detail',post)} lines={detail?400:4}>{post.text}</Caption>}
    <MediaGrid images={post.images} video={post.video} view={i=>push('gallery',post,i)}/>
    {post.type==='voice'&&<VoiceBody post={post} player={player}><Caption>{post.text}</Caption></VoiceBody>}
    {(post.type==='music'||post.type==='goods')&&<Share {...{post,player}} matched={!!reaction.matched}
      toggle={()=>patch(post.id,{matched:!reaction.matched})}/>}
    {post.type==='camp'&&<RoomPreview {...{post,open,live}}/>}
    {post.type==='journal'&&<Journal mood={post.mood} sticker={post.sticker}><Caption>{post.text}</Caption></Journal>}
    <PostActions {...{post,open,patch,reaction,visit}}/>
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

export function Square({initial=0,feed,me,open,joined,setJoined,reactions,patch,notify,panel}){
  const [view,setView]=useState(initial>1?0:initial)
  const [tribe,setTribe]=useState(null)
  const [kind,filter]=useState('all')
  const {following,threads}=usePosts()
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
  const items=view===1?feed.filter(p=>p.tribe===tribe):feed.filter(p=>kind==='all'||(kind==='following'?
    !p.own&&(following.includes(p.author.name)||threads.some(t=>t.accepted&&t.name===p.author.name)):p.type===kind))
  return <section className="square timeline arrive relative" aria-label="广场">
    <div className="timeline-head">
      <button aria-label="海风瞬间" aria-pressed={view===0} onClick={()=>{change(0);filter('all');document.querySelector('.format-row')?.scrollTo(0,0)}}>广场</button>
      <button aria-label="环礁兴趣圈" aria-pressed={view===1} onClick={()=>change(1)}>兴趣圈</button>
      <ActivityBell/><CameraButton/>
    </div>
    {view===0&&<nav className="format-row" aria-label="动态类型">
      {Object.entries(filters).map(([id,label])=><button key={id} aria-pressed={kind===id} onClick={e=>{
        player.stop();filter(id);e.currentTarget.scrollIntoView({inline:'nearest',block:'nearest'})
      }}>{label}</button>)}
    </nav>}
    <div className="sq-scroll" key={view+'-'+tribe+kind}>
      {view===1&&tribe===null?<TribeList {...{joined,me,toggle}} enter={i=>{if(!blocked(i))change(1,i)}}/>:<>
        {tribe!==null&&<div className="tribe-nav">
          <button onClick={()=>change(1)}><ChevronLeft size={18} className="rtl:rotate-180"/>{tribes[tribe].name}</button>
          <button onClick={()=>toggle(tribe)}>{joined.includes(tribe)?'已加入':'+ 加入'}</button>
        </div>}
        {!items.length&&<p className="text-center note py-10">这里暂时没有可见的内容</p>}
        {items.map(post=><Moment key={post.id} {...{post,open,player,patch}} reaction={reactions[post.id]} live={false}/>)}
      </>}
    </div>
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
      <button className="star-balance" onClick={()=>open('publish',{initial:'camp'})}><Plus size={15}/>发起聚会</button>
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

export function Notes({post,highlight,all,me,notes=[],patch}){
  const {lastComment,setComment,notify}=usePosts()
  const [draft,setDraft]=useState(''),[report,setReport]=useState(null)
  const list=useRef()
  const [now]=useState(Date.now)
  const preview=[...notes.map(n=>[me,n.text??n,n.time]),...post.notes.map(([index,text,minutes],i)=>[all[index],text,now-(minutes||i+1)*60000])]
  useEffect(()=>{if(notes.length&&list.current)list.current.scrollTop=0},[notes.length])
  useEffect(()=>{
    if(highlight)list.current?.querySelector('.located')?.scrollIntoView({block:'center'})
  },[highlight])
  function submit(e){
    e.preventDefault()
    if(!draft.trim())return
    const left=waitLeft(lastComment)
    if(left)return notify('请在 '+left+' 秒后再评论')
    const time=Date.now()
    patch(post.id,{notes:[{text:draft.trim(),time},...notes]})
    setComment(time)
    setDraft('')
  }
  if(report)return <Report id={report} comment close={()=>setReport(null)}/>
  return <div className="sq-notes">
    <h2 className="heading">评论 <small>{preview.length}</small></h2>
    <div className="notes-list" ref={list} aria-live="polite">
      {preview.length===0&&<p className="note text-center my-4">这里还没有纸条，来写第一句吧。</p>}
      {preview.map(([p,text,time],i)=><div key={i} className={'flex gap-3 items-start '+(highlight===text&&p!==me?'located':'')}>
        <Portrait person={p}/>
        <div className="flex-1 min-w-0"><b>{p===me?'我':p.name}</b> <small>{time&&commentDate(time)}</small><p>{text}</p></div>
        {p!==me&&<button aria-label="举报评论" onClick={()=>setReport(post.id+'-'+p.name+'-'+text)}><Ellipsis size={18}/></button>}
      </div>)}
    </div>
    <form onSubmit={submit}>
      <input aria-label="纸条内容" value={draft} maxLength={400} onChange={e=>setDraft(e.target.value)} placeholder="留一句友善的纸条…"/>
      <button disabled={!draft.trim()} aria-label="送出纸条"><Send size={18}/></button>
    </form>
    <small className="block text-end mt-1">{draft.length}/400</small>
  </div>
}

export function Report({id,comment,close}){
  const {reports,report,notify}=usePosts()
  const [reason,select]=useState('')
  return <div className="sq-report">
    <h2 className="heading">{comment?'举报评论':'举报帖子'}</h2>
    {reports[id]?<p className="note my-5">已经收到你的举报，请勿重复提交。</p>:<>
      {['广告或垃圾信息','骚扰或辱骂','色情或暴力','诈骗','其他'].map(item=><label key={item}>
        {item}<input type="radio" name="reason" checked={item===reason} onChange={()=>select(item)}/>
      </label>)}
      <button className="primary" disabled={!reason} onClick={()=>{report(id,reason);close();notify('已记录举报 · 本地演示')}}>提交举报</button>
    </>}
    <button className="w-full py-3" onClick={close}>取消举报</button>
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
