import React,{useEffect,useState,useRef} from 'react'
import {ChevronLeft,ChevronRight,X,Heart,MessageCircle,Eye,Trash2,Flag,EyeOff} from 'lucide-react'
import {Portrait} from './Inbox'
import {Moment,Author,Caption,PostActions,Report} from './Square'
import {Asset} from './Coast'
import {Follow,usePosts,CameraButton} from './PostContext'
import {AudienceChoices,usePlayer} from './SquareMedia'
import {audienceFor} from './squareData'

export const activity=[
  {id:'reply',actor:5,action:'评论了你的瞬间',time:'3 分钟前',text:'下次一起等灯塔亮起来吧。',icon:MessageCircle},
  {id:'heart',actor:7,action:'赞了你的瞬间',time:'10 分钟前',icon:Heart},
  {id:'note',actor:2,action:'评论了你的瞬间',time:'20 分钟前',text:'我喜欢海面上的月光。',icon:MessageCircle},
]
function Activities(){
  const {seen,setSeen,all,blocked,feed,push,notify}=usePosts()
  const post=feed.find(p=>p.id==='bluehour')
  const items=activity.filter(a=>!blocked.includes(all[a.actor].name))
  return <div className="sq-events">
    {!items.length&&<p className="note text-center py-8">暂时没有互动消息</p>}
    {items.map(({id,actor,action,time,text,icon:Icon})=><button key={id} onClick={()=>{
      if(!seen.includes(id))setSeen([...seen,id])
      if(!post)return notify('帖子已删除')
      push('detail',post,0,text)
    }}>
      <Portrait person={all[actor]} online={!seen.includes(id)}/>
      <span><b>{all[actor].name}</b> {action}{text&&<p>{text}</p>}<small><Icon size={13}/>{time}</small></span>
      <Asset item={1}/>
    </button>)}
  </div>
}

function Gallery({post,start,active}){
  const {patch,reactions,open}=usePosts()
  const [i,select]=useState(start)
  const x=useRef()
  const count=post.images?.length||1
  return <div className="gallery">
    <Author {...{post,open}}/>
    <div className="gallery-stage" onTouchStart={e=>x.current=e.touches[0].clientX}
      onTouchEnd={e=>{
        const diff=(x.current-e.changedTouches[0].clientX)*(document.dir==='rtl'?-1:1)
        if(Math.abs(diff)>40)select(Math.max(0,Math.min(i+Math.sign(diff),count-1)))
      }}>
      <Asset key={i} item={post.video||post.images[i]} video={!!post.video} playing paused={!active}/>
      {i>0&&<button aria-label="上一张" onClick={()=>select(i-1)}><ChevronLeft className="rtl:rotate-180"/></button>}
      {i<count-1&&<button aria-label="下一张" onClick={()=>select(i+1)}><ChevronRight className="rtl:rotate-180"/></button>}
    </div>
    {post.text&&<Caption lines={2}>{post.text}</Caption>}
    <PostActions {...{post,open,patch}} reaction={reactions[post.id]}/>
    {count>1&&<small>{i+1} / {count}</small>}
  </div>
}
function PostPage({route,active}){
  const {page,item,index,comment}=route
  const {feed,live,open,reactions,patch,notify,back}=usePosts()
  const player=usePlayer(notify,active)
  const author=item?.author
  const post=feed.find(p=>p.id===item?.id)||live.find(p=>p.id===item?.id)
  const title={activity:'互动消息',topic:'# '+item?.topic,detail:'帖子详情',gallery:item?.video?'视频':'图片',author:author?.name}[page]
  const entries=page==='topic'?feed.filter(p=>p.topicId===item.topicId):page==='author'?feed.filter(p=>!p.own&&p.author.name===author.name):post?[post]:[]
  useEffect(()=>{if(comment&&post)open('notes',post)},[])
  return <section className={'post-page timeline arrive '+page} aria-hidden={!active} inert={active?undefined:''} role="dialog" aria-label={title}>
    <header>
      <button aria-label="返回" onClick={back}><ChevronLeft className="rtl:rotate-180"/></button>
      <h2>{title}{page==='topic'&&<button aria-label="清除话题筛选" onClick={back}><X size={17}/></button>}</h2>
      {page==='topic'&&<CameraButton topic={item}/>}
    </header>
    {page==='activity'?<Activities/>:page==='gallery'?post&&<Gallery {...{post,active}} start={index}/>:<div className="sq-scroll">
      {page==='author'&&<div className="sq-profile">
        <Portrait person={author}/><b>{author.name}</b>
        <span>{author.score}% 同频 · {entries.length} 条瞬间</span>
        <div className="flex gap-3"><Follow person={author} profile/><button className="sq-follow" onClick={()=>open('neighbor',author)}>去TA岛上</button></div>
      </div>}
      {entries.map(p=><Moment key={p.id} post={p} detail={page==='detail'} reaction={reactions[p.id]} {...{open,player,patch}}/>)}
      {!entries.length&&<p className="note py-10 text-center">这里暂时没有可见的帖子</p>}
    </div>}
  </section>
}
export function PostPages({panel}){
  const {stack,back}=usePosts()
  useEffect(()=>{
    if(!stack.length||panel)return
    const escape=e=>{if(e.key==='Escape')back()}
    window.addEventListener('keydown',escape)
    return ()=>window.removeEventListener('keydown',escape)
  },[stack,panel])
  return stack.map((route,i)=><PostPage key={i} route={route} active={!panel&&i===stack.length-1}/>)
}

export function ManagePost({post,panel,close}){
  const {open,threads,contacts,remove,editAudience}=usePosts()
  if(panel==='report')return <Report id={post.id} close={close}/>
  if(panel==='audience')return <AudienceChoices value={post.audience} all={contacts} threads={threads} womenOnly={post.theme==='women'}
    choose={key=>{if(key!==post.audience)editAudience(post,key,audienceFor(key,contacts,threads,post.theme==='women'));close()}}/>
  if(panel==='deletePost')return <div>
    <h2 className="heading">删除这条帖子？</h2><p className="note my-5">删除后，帖子和评论将无法恢复。</p>
    <button className="primary" onClick={()=>remove(post)}>确认删除</button>
    <button className="py-3 w-full" onClick={close}>取消</button>
  </div>
  return <div className="sq-menu">
    {post.own?<><button onClick={()=>open('audience',post)}><Eye size={18}/>修改可见范围</button>
      <button onClick={()=>open('deletePost',post)}><Trash2 size={18}/>删除帖子</button></>:<>
      <button onClick={()=>remove(post)}><EyeOff size={18}/>拉黑此帖</button>
      <button onClick={()=>open('report',post)}><Flag size={18}/>举报帖子</button></>}
    <button onClick={close}>取消</button>
  </div>
}
