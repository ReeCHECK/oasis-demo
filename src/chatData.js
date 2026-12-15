import {dateKey, read, save, interests} from './data'
import {useEffect, useState} from 'react'

export const baseDecor={coral:false,glass:false,crane:false,pet:'fox'}

export function bond(points=0){
  const level=points>=100?3:points>=50?2:1
  return {level,label:['初遇茶友','共燃篝火 Lv.2','灯塔守望者 Lv.3'][level-1],
    progress:Math.min(100,(points-(level-1)*50)*2)}
}

function seedChats(){
  const now=Date.now()
  const examples=[
    ['Layla',136,true,2,6,7,'今天捡到了一个像月牙的贝壳。','留在琴旁边吧，刚好和弦月作伴。','今晚一起听那首海边的歌吗？'],
    ['Noah',84,true,0,24,4,'上次那局 Ludo 太有意思了！','最后那个六点，来得刚刚好。','今晚再来一局？我给你留个座。'],
    ['Yuki',18,false,0,172,2,'你也喜欢拍日落吗？','最喜欢天刚变紫的那一刻。','今天的晚霞是蜜桃色的。'],
    ['Rio',67,true,0,378,3,'薄荷茶好了，你要一杯吗？','好啊，我带点椰枣过来。','我在老地方，棕榈树下等你。'],
  ]
  const initial=examples.map(([name,points,online,unread,ago,spark,...messages])=>({
    name,points,online,unread,spark,litDay:'',messages:messages.map((text,i)=>({text,mine:i===1,time:now-(ago+4-i*2)*60000}))
  }))
  // Older prototypes stored bottle sessions alongside approved contacts.
  const old=read('threads',[])
  const friends=[],archive=[]
  for(const t of old){
    const name=t.person.name
    if(t.accepted??!!t.person.text){
      if(!friends.some(f=>f.name===name))friends.push({name,points:6,online:true,spark:1,litDay:'',messages:t.messages})
    }else archive.push({name,messages:t.messages})
  }
  return {
    friends:[...friends,...initial.filter(t=>!friends.some(f=>f.name===t.name))],
    archive,reviewed:read('handled',false)?['Nora']:[],blocked:[],
    sameGender:false,blockDirect:false
  }
}

function arrivals(me){
  return [
    ['Nora',[
      '你带着木吉他，最想在篝火边弹哪首歌？',
      '你岛上的咖啡壶好漂亮，平时喜欢用什么豆子？',
      '我也养了一只沙漠狐，你给它取名字了吗？',
      '看见你的游戏手柄了，要一起试试双人游戏吗？',
    ][me.look.item]],
    ['Zayd','看到你挂的「'+interests[me.interests[0]]+'」信物了，最近有什么新发现？'],
    ['Mira',['听说你爱热闹，可以一起去篝火边玩一局吗？','你也喜欢边走边听歌吗？我有一份海边歌单。','今晚灯塔前很安静，愿意交换一件小事吗？','我也爱独自散步，可以交换一张沿途的风景吗？'][me.social]],
  ]
}

export function useHarbor(me,all,notify){
  const [data,setData]=useState(()=>read('harbor',null)??seedChats())
  useEffect(()=>{
    // Actual microphone clips are session-only. Persist the message receipt.
    const friends=data.friends.map(t=>({...t,messages:t.messages.map(({audio,...m})=>m)}))
    if(!save('harbor',{...data,friends}))notify('本机存储空间不足，聊天变动仅本次有效')
  },[data])
  const today=dateKey()
  const people=Object.fromEntries(all.map(p=>[p.name,p]))
  const hidden=name=>data.blocked.includes(name)
  const contacts=all.filter(p=>!hidden(p.name))
  const visible=list=>list.filter(t=>people[t.name]&&!hidden(t.name)).map(t=>({...t,person:people[t.name]}))
  const threads=visible(data.friends).map(t=>({...t,accepted:true,spark:t.spark??1,litToday:t.litDay===today}))
  const archive=visible(data.archive)
  const incoming=arrivals(me).filter(([name])=>!hidden(name)&&!data.reviewed.includes(name)&&!threads.some(t=>t.name===name))
    .map(([name,text])=>({...people[name],text}))
    .filter(p=>!data.sameGender||p.look.gender===me.look.gender)

  function decide({name,text},accepted){
    setData(d=>({...d,reviewed:[...d.reviewed,name],
      friends:accepted?[{name,online:true,points:6,unread:1,spark:1,litDay:today,messages:[{mine:false,text,time:Date.now()}]},...d.friends]:d.friends}))
    if(accepted)notify(name+' 已登岛，今日灯塔火花已点亮')
  }
  function addBottle(person,messages){
    setData(d=>({...d,archive:[{name:person.name,messages},...d.archive].slice(0,25)}))
  }
  function markRead(name){
    setData(d=>({...d,friends:d.friends.map(t=>t.name===name?{...t,unread:0}:t)}))
  }
  function write(name,message,reply){
    const current=data.friends.find(t=>t.name===name)
    const firstToday=current&&current.litDay!==today
    const nextSpark=current?(firstToday?(current.spark??1)+(current.litDay?1:0):current.spark??1):1
    setData(d=>{
      const t=d.friends.find(t=>t.name===name)
      if(!t||d.blocked.includes(name))return d
      const now=Date.now()
      const messages=[...t.messages,{...message,mine:true,time:now}]
      if(reply)messages.push({...reply,mine:false,time:now})
      return {...d,friends:[{...t,messages,points:t.points+2,spark:nextSpark,litDay:today,online:t.online||!!reply},...d.friends.filter(f=>f!==t)]}
    })
    if(firstToday&&message?.kind==='text')notify(`✨ 与 ${name} 今日互照火花已续亮（连续 ${nextSpark} 天）`)
  }
  function disconnect(name){
    setData(d=>({...d,friends:d.friends.filter(t=>t.name!==name)}))
    notify('已收起与 '+name+' 的栈桥，对方不会收到提醒')
  }
  function block(name){
    const restore=hidden(name)
    setData(d=>({...d,blocked:restore?d.blocked.filter(n=>n!==name):[...d.blocked,name]}))
    notify(restore?'已解除对 '+name+' 的拉黑':'已拉黑 '+name+'，可在守护中心解除')
  }
  function privacy(delta){setData(d=>({...d,...delta}))}
  const {sameGender,blockDirect,blocked}=data
  return {contacts,threads,archive,incoming,decide,addBottle,markRead,write,disconnect,block,blocked,sameGender,blockDirect,privacy}
}
