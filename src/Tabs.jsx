import React,{useState} from 'react'
import {Send,Sparkles} from 'lucide-react'
import {Avatar} from './Island'
import {TabIslandIcon,TabSquareIcon,TabPartyIcon,TabChatIcon,PaperBoat3DIcon} from './Icons'
import {colors,moods} from './data'
import './tabs.css'

const tabs=['海岛','广场','聚会','聊天','ME']
export function Tabbar({me,tab,choose,guide,unread}){
  return <nav className="tabbar" aria-label="主导航" inert={guide?'':undefined}>
    {tabs.map((label,i)=>{
      const active=i===tab
      return <button key={label} aria-current={active?'page':undefined} onClick={()=>choose(i)}>
        {i===0&&<TabIslandIcon active={active}/>}
        {i===1&&<TabSquareIcon active={active}/>}
        {i===2&&<TabPartyIcon active={active}/>}
        {i===3&&<TabChatIcon active={active}/>}
        {i===4&&<span className="nav-face"><Avatar look={me.look}/></span>}
        {i===3&&unread&&<i className="tab-unread" aria-hidden="true"/>}
        <span>{label}</span></button>
    })}
  </nav>
}

export function ChooseMood({me,open,change}){
  return <><h2 className="heading mb-5">灯塔心情色</h2><div className="filter-choices mood-grid">{moods.map((m,i)=><button key={m} aria-pressed={me.mood===i} onClick={()=>change(i)}><i style={{color:colors[i]}} className="gem"/>{m}</button>)}</div>
    {open&&<button className="soft-btn w-full mt-4" onClick={()=>open('beacon')}>进入灯塔中枢 · 状态 / 暗号 / 频谱测试</button>}
  </>
}

const quickPrompts=['今晚的海风很温柔，你在听什么歌？','刚好路过你的海域，打个招呼呀','想和你交换一件今天的小确幸']

export function BoatLog({log,boats,contacts=[],send,notify}){
  const [draft,setDraft]=useState('')
  const sentNames=new Set(log.map(l=>l.name))

  function sendRandom(e){
    e?.preventDefault()
    const msg=draft.trim()
    if(!msg||boats<=0||!send)return
    const pool=contacts.filter(c=>!sentNames.has(c.name))
    const list=pool.length?pool:contacts
    if(!list.length)return notify?.('附近海域暂时没有可投递的岛友')
    const target=list[Math.floor(Math.random()*list.length)]
    if(send(target.name,msg)){
      setDraft('')
      notify?.(`纸船已随机飘向 ${target.name} 的浅滩`)
    }
  }

  return <div className="boat-sheet">
    <h2 className="heading">顺风纸船</h2>
    <p className="note mt-1.5">每天可放出 5 只纸船，次日零点补满。未送出为亮色，已送出将置灰。</p>
    <div className="boat-fleet" aria-label={`剩余 ${boats} 只未送出纸船`}>
      {[1,2,3,4,5].map(n=>{
        const isSent=n>boats
        return <div key={n} className={'boat-slot'+(isSent?' is-sent':'')}>
          <PaperBoat3DIcon size={46} sent={isSent}/>
          <span>{isSent?'已送出':'待放飞'}</span>
        </div>
      })}
    </div>

    {boats>0&&send&&<form className="boat-compose" onSubmit={sendRandom}>
      <div className="boat-compose-head">
        <span><Sparkles size={13}/>随机放飞顺风纸船</span>
        <small>剩余 {boats} 只</small>
      </div>
      <textarea aria-label="随机纸船留言" rows={2} maxLength={120} value={draft}
        onChange={e=>setDraft(e.target.value)}
        placeholder="写一句随风飘向随机海岛的问候…"/>
      <div className="boat-prompts">
        {quickPrompts.map(q=><button type="button" key={q} onClick={()=>setDraft(q)}>{q}</button>)}
      </div>
      <button type="submit" className="primary boat-send-btn" disabled={!draft.trim()}>
        <Send size={15}/>随机送出一只纸船
      </button>
    </form>}

    <h3 className="text-sm font-semibold mt-5 mb-3">今天已送出 {5-boats} 只</h3>
    {!log.length&&<p className="note">在上方写一句问候随机放飞，或点开海图上的邻岛打招呼吧。</p>}
    <div className="space-y-3">{log.map(({name,text,src},i)=><div key={i} className="boat-log-item">
      <PaperBoat3DIcon size={26} sent={false} className="flex-none mt-0.5"/>
      <div className="min-w-0 flex-1"><b className="text-sm">{name}</b><p className="note mt-0.5">{text}</p>
        {src&&<audio controls preload="none" className="w-full h-9 mt-2" src={src}/>}</div></div>)}</div>
  </div>
}
