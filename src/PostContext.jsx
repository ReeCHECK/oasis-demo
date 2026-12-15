import React,{useContext} from 'react'
import {Bell,Camera,Plus} from 'lucide-react'

export const PostContext=React.createContext(null)
export const usePosts=()=>useContext(PostContext)
export function ActivityBell(){
  const {push,unread}=usePosts()
  return <button className="sq-bell" aria-label={'互动消息'+(unread?'，有未读消息':'')} onClick={()=>push('activity')}>
    <Bell size={22}/>{unread&&<i/>}
  </button>
}
export function CameraButton({topic}){
  const {open}=usePosts()
  return <button className="camera-post" aria-label="发布" title="发帖" onClick={()=>open('publish',{topicId:topic?.topicId})}><Camera size={22}/></button>
}
export function Follow({person,profile=false}){
  const {threads,following,toggleFollow}=usePosts()
  const friend=threads.some(t=>t.name===person.name&&t.accepted)
  const active=following.includes(person.name)
  const back=person.name==='Kai'
  if(!profile&&(friend||active))return null
  const label=friend?'登岛好友':active?(back?'互相关注':'已关注'):back?'回关':'关注'
  return <button className="sq-follow" aria-label={(active?'取消关注':label)+person.name} disabled={friend} aria-pressed={active} onClick={()=>toggleFollow(person.name)}>
    {!active&&!friend&&<Plus size={14}/>}{label}
  </button>
}
