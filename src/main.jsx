import React,{useState,useMemo,useEffect,useRef} from 'react'
import {createRoot} from 'react-dom/client'
import {X} from 'lucide-react'
import './base.css'

import {Device,Progress,Splash,Auth} from './Entry'
import {Night} from './Sea'
import {Journey} from './Journey'
import {Home} from './Home'
import {OceanMap,Filters} from './Map'
import {Social} from './Social'
import {Square,Party,Notes,SquareInfo} from './Square'
import {Publish} from './Publish'
import {squareFeed} from './squareData'
import {Tabbar,BoatLog,ChooseMood} from './Tabs'
import {Inbox,Shallows,Archive} from './Inbox'
import {ChatRoom} from './ChatRoom'
import {Profile,PrivateAtoll,Safety,Gifts,VoicePrivacy} from './Profile'
import {Workshop} from './Workshop'
import {BeaconHub} from './Beacon'
import {baseDecor,useHarbor} from './chatData'
import {blankProfile,demoProfile,discover,personas,islandTitles,dateKey,read,save,freshFilter} from './data'

import {PostContext} from './PostContext'
import {activity,PostPages,ManagePost} from './PostPages'
import {removeMedia} from './postStorage'
import './modern.css'
import './timeline.css'

function useLocal(key,initial) {
  const [value,set]=useState(()=>read(key,initial))
  useEffect(()=>{save(key,value)},[key,value])
  return [value,set]
}

function Sheet({close,minimal=false,children}){
  const element=useRef(),start=useRef(0)
  useEffect(()=>{
    const last=document.activeElement
    const dialog=element.current
    const target=dialog.querySelector('.sheet-close')||dialog.querySelector('button')
    target?.focus({preventScroll:true})
    function handle({key}){
      if(key==='Escape')close()
    }
    window.addEventListener('keydown',handle)
    return ()=>{
      window.removeEventListener('keydown',handle)
      last?.focus({preventScroll:true})
    }
  },[])
  return <div className="sheet-fog" onClick={e=>{if(e.target===e.currentTarget)close()}}>
    <section ref={element} className={'sheet'+(minimal?' sheet-minimal':'')} role="dialog" aria-modal="true" aria-label="海岛互动">
      {!minimal&&<div className="handle-touch" onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);start.current=e.clientY}}
        onPointerUp={e=>{if(e.clientY-start.current>42)close()}}><div className="sheet-handle"/></div>}
      {!minimal&&<button className="circle-btn sheet-close" aria-label="关闭" onClick={close}><X size={17}/></button>}
      {children}
    </section>
  </div>
}

function useBoats(){
  const [record,setRecord]=useLocal('ships',{day:dateKey(),log:[]})
  const voices=useRef(new Map())
  useEffect(()=>{
    function reset(){
      if(record.day!==dateKey()){
        voices.current.forEach(url=>URL.revokeObjectURL(url))
        voices.current.clear()
        setRecord({day:dateKey(),log:[]})
      }
    }
    reset()
    const clock=setInterval(reset,15000)
    document.addEventListener('visibilitychange',reset)
    return ()=>{clearInterval(clock); document.removeEventListener('visibilitychange',reset)}
  },[record.day])
  function send(name,text,blob){
    const day=dateKey(), log=day===record.day?record.log:[]
    if(log.length>=5)return false
    const id=Date.now()
    if(blob)voices.current.set(id,URL.createObjectURL(blob))
    setRecord({day,log:[{id,name,text},...log]})
    return true
  }
  const log=record.day===dateKey()?record.log.map(entry=>({...entry,src:voices.current.get(entry.id)})):[]
  return {log,boats:Math.max(0,5-log.length),send}
}

function App(){
  const [profile,setProfile]=useLocal('profile',null)
  const [signedIn,sign]=useLocal('signed-in',false)
  const [lit,light]=useLocal('lit',true)
  const [day,setDay]=useLocal('daylight',false)
  const [posts,setPosts]=useLocal('posts',[])
  const [reactions,setReactions]=useLocal('reactions',{})
  const [joined,setJoined]=useLocal('tribes',[])
  const [selection,select]=useState(null)
  const [draft,setDraft]=useState(blankProfile)
  const [page,go]=useState(signedIn&&profile?6:0)
  const [tab,tabTo]=useState(0),[activeName,selectThread]=useState(null)
  const [login,returning]=useState(false)
  const [map,setMap]=useState(false),[channel,setChannel]=useState(0)
  const [guide,showGuide]=useState(false)
  const [panel,show]=useState(null),[person,setPerson]=useState(null)
  const [filter,setFilter]=useState(freshFilter),[area,setArea]=useState(0)
  const [toast,pop]=useState('')
  const toastClock=useRef(),matchIndex=useRef(0)
  const {log,boats,send}=useBoats()

  const current=page===6?profile:draft
  const me=useMemo(()=>({
    ...current,lit,decor:{...baseDecor,...current.decor},
    persona:personas[current.social],title:islandTitles[current.social]
  }),[current,lit])
  const all=useMemo(()=>discover(me),[me])
  const harbor=useHarbor(me,all,notify)
  const {threads,contacts,archive,blocked}=harbor
  const activeThread=threads.find(t=>t.name===activeName)
  const group=(me.circle||['Layla','Noah','Yuki']).map(name=>threads.find(t=>t.name===name)?.person).filter(Boolean)
  const [stack,setStack]=useState([])
  const [hidden,setHidden]=useLocal('hidden-posts',[])
  const [following,setFollowing]=useLocal('following',[])
  const [seen,setSeen]=useLocal('activity-seen',[])
  const [reports,setReports]=useLocal('reports',{})
  const [lastComment,setComment]=useLocal('comment-time',0)
  const [lastPost,setLastPost]=useLocal('post-time',0)
  const [earned,setEarned]=useLocal('past-rewards',0)
  const {feed,live}=useMemo(()=>squareFeed(posts,all,me,blocked,hidden),[posts,all,me,blocked,hidden])
  const unread=activity.some(a=>!seen.includes(a.id)&&!blocked.includes(all[a.actor].name))
  const manager=['postMenu','audience','deletePost','report']
  const context={me,all,contacts,threads,open,feed,live,notify,patch,reactions,blocked,unread,seen,setSeen,stack,following,reports,lastComment,setComment,lastPost,
    push(page,item,index,comment){
      setStack(old=>{
        const route={page,item,index,comment}
        return page==='topic'&&old.at(-1)?.page==='topic'?[...old.slice(0,-1),route]:[...old,route]
      })
    },
    back:()=>setStack(old=>old.slice(0,-1)),
    toggleFollow(name){
      setFollowing(old=>old.includes(name)?old.filter(n=>n!==name):[...old,name])
      notify((following.includes(name)?'已取消关注 ':'已关注 ')+name)
    },
    report:(id,reason)=>setReports(old=>({...old,[id]:reason})),
    editAudience(post,audience,visibleTo){
      setPosts(old=>{
        const updated={audience,visibleTo}
        return old.some(p=>p.id===post.id)?old.map(p=>p.id===post.id?{...p,...updated}:p):
          [...old,{id:post.id,...updated}]
      })
      notify('可见范围已更新')
    },
    remove(post){
      if(post.own){
        setPosts(old=>old.filter(p=>p.id!==post.id))
        setEarned(old=>old+(post.reward||0))
        removeMedia(post)?.catch(()=>notify('帖子已删除，清理素材失败'))
        setReactions(old=>{const next={...old};delete next[post.id];return next})
      }
      if(!post.own||post.id==='bluehour')setHidden(old=>[...old,post.id])
      setStack(old=>old.filter(r=>!(['detail','gallery'].includes(r.page)&&r.item.id===post.id)))
      close()
      notify(post.own?'已删除帖子':'已隐藏此帖')
    }
  }
  const sand=earned+posts.reduce((sum,p)=>sum+(p.reward||0),0)
  function patch(id,delta){
    setReactions(prev=>({...prev,[id]:{...prev[id],...delta}}))
  }
  function publish(post){
    setStack([]);setLastPost(post.id)
    setPosts(prev=>[post,...prev])
    choose(1)
    close()
    notify('已发布到海风瞬间 · 星砂 +'+post.reward)
  }
  const seaIndices=[
    [0,1,2,3,5,6,7,8,9],
    [4,10,11,12,13,14,15,16,17],
    [18,19,20,21,22,23,24,25,26],
    [0,4,6,8,12,14,18,21,24]
  ]
  const neighbors=seaIndices[area%seaIndices.length].map(i=>all[i]).filter(Boolean).map(p=>blocked.includes(p.name)?null:p)
  const update=delta=>setDraft(old=>({...old,...delta}))
  const setMe=delta=>setProfile(old=>({...old,...delta}))
  function notify(text){
    clearTimeout(toastClock.current)
    pop(text);toastClock.current=setTimeout(()=>pop(''),2200)
  }
  function close(){show(null)}
  function open(type,p){
    pop('')
    if(type==='own'){setStack([]);close();tabTo(4);return}
    if(type==='voice'&&harbor.blockDirect)return show('voicePrivacy')
    if(type==='neighbor')setPerson(p)
    if(['notes','scope','camp','publish',...manager].includes(type))select(p)
    if(type==='voice'||type==='bottle'){
      const sameMood=contacts.filter(n=>n.mood===me.mood).sort((a,b)=>b.score-a.score)
      const trusted=sameMood.filter(n=>n.trusted)
      const options=me.guard&&trusted.length?trusted:sameMood
      if(!options.length)return notify('暂时找不到心情相近的岛友，请稍后再试')
      setPerson(options[matchIndex.current++%options.length])
    }
    show(type==='tea'&&me.look.gender==='男'?'boundary':type)
  }
  function start(direct){
    returning(direct)
    setDraft(direct?(profile||demoProfile):blankProfile)
    go(direct?5:1)
  }
  function enter(){
    setProfile(draft);sign(true)
    if(!login)light(true)
    showGuide(!login)
    choose(0);go(6)
    pop('')
  }
  function logout(){
    close();sign(false);go(0);setDraft(blankProfile)
    returning(false);tabTo(0);setFilter(freshFilter);setArea(0)
  }
  function next(){go(page+1)}
  function back(){
    pop('')
    go(login?0:page-1)
  }
  function toggle(){
    const next=!lit
    light(next)
    if(profile)setMe({dockMode:next?'open':'quiet'})
    notify(lit?'已收起木栈桥，进入勿扰潜航':'灯塔已点亮，欢迎靠岸')
  }
  function choose(i){
    setMap(false);setChannel(0);tabTo(i)
  }
  function sendBoat(description,blob){
    if(!send(person.name,description,blob))return notify('今天的纸船已用完，明天再来吧')
    close();notify('纸船已顺风飘向对方浅滩')
  }
  function openThread(name){
    harbor.markRead(name)
    selectThread(name)
    open('thread')
  }
  function dress(delta){
    setMe(delta)
    close()
    notify('形象与海岛装扮已保存')
  }
  const fullPanels={
    write:()=> <Publish initial="journal" all={contacts} {...{me,threads,publish,close,notify}}/>,
    publish:()=> <Publish initial={selection?.initial} topicId={selection?.topicId} all={contacts} {...{me,threads,publish,close,notify}}/>,
    face:()=> <Workshop startFace {...{me,lit,day,close,notify}} save={page===6?dress:delta=>{update(delta);close()}}/>,
    workshop:()=> <Workshop {...{me,lit,day,close,notify}} save={dress}/>,
    shallows:()=> <Shallows {...{harbor,notify,close}}/>,
    thread:()=> activeThread&&<ChatRoom {...{me,close,notify}} thread={activeThread}
      send={(message,reply)=>harbor.write(activeName,message,reply)}
      block={()=>{harbor.block(activeName);close()}}
      disconnect={()=>{harbor.disconnect(activeName);close()}}/>
  }
  const extras={
    beacon:()=> <BeaconHub {...{me,setMe,lit,setLit:light,contacts,boats,open,close,notify}}/>,
    notes:()=> <Notes post={selection} highlight={stack.at(-1)?.comment} {...{all,me,patch}} notes={reactions[selection.id]?.notes}/>,
    scope:()=> <SquareInfo panel={panel} post={selection} close={close}/>,
    sand:()=> <SquareInfo panel={panel} sand={sand}/>,
    tribeBoundary:()=> <SquareInfo panel={panel} close={close}/>,
    quota:()=> <BoatLog log={log} boats={boats} contacts={contacts} send={send} notify={notify}/>,
    archive:()=> <Archive {...{archive,open}}/>,
    safety:()=> <Safety {...{harbor,all,me,setMe}}/>,
    atoll:()=> <PrivateAtoll {...{me,setMe,threads,group,close,notify}}/>,
    gifts:()=> <Gifts {...{me,setMe,sand,notify}}/>,
    voicePrivacy:()=> <VoicePrivacy open={open}/>,
    mood:()=> <ChooseMood me={me} open={open} change={mood=>{setMe({mood});close();notify('已点亮新的心情色')}}/>,
    filters:()=> <Filters map={map} filter={filter} apply={f=>{setFilter(f);close()}}/>,
  }
  const cover=panel||stack.length
  return <Device><PostContext.Provider value={context}>
    <main className={'flex-1 min-h-0 flex flex-col relative isolate '+(day&&page===6?'day':'')} aria-hidden={panel||stack.length?true:undefined} inert={panel||stack.length?'':undefined}>
      {page!==0&&<div className="night"><Night/></div>}
      {page<6&&<Progress login={login} page={page} onBack={back} notify={notify}/>}
      {page===0&&<Splash begin={()=>start(false)} login={()=>start(true)}/>}
      {page>0&&page<=4&&<Journey customize={()=>open('face')} {...{page,me,update,next,notify}}/>}
      {page===5&&<Auth me={me} update={update} login={login} submit={enter} notify={notify}/>}
      {page===6&&<>
        {tab===0&&!map&&!guide?<Home {...{me,all,contacts,feed,open,filter,lit,toggle,patch,reactions,panel}} showMap={()=>setMap(true)}
          goSquare={i=>{setChannel(i);tabTo(1)}} goParty={()=>tabTo(2)}/>:
          tab===0?<OceanMap backHome={()=>setMap(false)} {...{me,neighbors,contacts,lit,toggle,area,open,boats,filter,guide}} changeArea={()=>{const next=(area+1)%4;setArea(next);notify('已驶入'+['琉璃湾','珊瑚湾','月光湾','星潮湾'][next]+' · 已刷新 12 座海岛')}}
            finish={()=>{showGuide(false);light(true);notify('欢迎靠岸，你的海岛已开放')}}/>:
          tab===1?<Square initial={channel} key={lastPost} {...{feed,live,me,open,joined,setJoined,reactions,patch,notify,sand}} panel={cover}/>:
          tab===2?<Party {...{live,open,reactions,patch,notify}} panel={cover}/>:
          tab===3?<Inbox {...{harbor,open,openThread}}/>:
          <Profile {...{me,open,toggle,lit,day,logout,sand,group,threads,choose,feed,notify,reactions,patch}} panel={cover} toggleDay={()=>setDay(!day)}/>}
        <Tabbar me={me} tab={tab} choose={choose} guide={guide} unread={unread||threads.some(t=>t.unread)}/>
      </>}
    </main>
    <PostPages panel={panel}/>
    {fullPanels[panel]?fullPanels[panel]():panel&&<Sheet key={panel} close={close} minimal={['postMenu','deletePost','report'].includes(panel)}>
      {manager.includes(panel)?<ManagePost post={selection} {...{panel,close}}/>:extras[panel]?extras[panel]():<Social room={selection} onConversation={harbor.addBottle}
        onSalvage={id=>{const prev=Array.isArray(current.salvaged)?current.salvaged:[];if(page===6&&!prev.includes(id))setMe({salvaged:[...prev,id]})}}
        {...{panel,open,close,person,me,boats,sendBoat,notify,blocked}}/>}
    </Sheet>}
    {toast&&<div className="toast" key={toast} role="status"><span>{toast}</span></div>}
  </PostContext.Provider></Device>
}
createRoot(document.getElementById('root')).render(<App/>)
