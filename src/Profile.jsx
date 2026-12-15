import React,{useEffect,useState} from 'react'
import {ScanFace,TreePalm,ArrowRight,AudioLines,Ban,Check,ChevronDown,ChevronRight,ContactRound,LockKeyhole,
  LogOut,Mic,MicOff,Moon,PenLine,PhoneOff,Shell,ShieldCheck,Sparkles,Sun,UsersRound} from 'lucide-react'
import {interests,colors,moods,beaconBadge,lighthouseSpec,radarValues,salvageCreatures,traitNames} from './data'
import {reward} from './squareData'
import {Panorama} from './Panorama'
import {Glint,Lantern,Stars} from './Sea'
import {ProfileCover} from './Hayyo'
import {Moment} from './Square'
import {usePlayer} from './SquareMedia'
import {ProfileIcon} from './ProfileArt'
import {Portrait} from './Inbox'
import {Island} from './Island'
import './profile.css'

function Radar({me}){
  const values=radarValues(me)
  function vertex(i,radius){
    const a=(i*.4-.5)*Math.PI
    return [81+radius*Math.cos(a),71+radius*Math.sin(a)]
  }
  const shape=scale=>traitNames.map((_,i)=>vertex(i,scale*(values[i]??0)/100).join(',')).join(' ')
  const ring=r=>traitNames.map((_,i)=>vertex(i,r).join(',')).join(' ')
  return <svg viewBox="0 0 162 140" className="me-radar" role="img" aria-label={'五维同频雷达　'+traitNames.map((t,i)=>t+values[i]).join('，')}>
    {[12,24,36,48].map(r=><polygon key={r} points={ring(r)} fill="#65efe30a" stroke="#88e5f04d" strokeWidth=".8"/>)}
    {traitNames.map((t,i)=><path key={t} d={'M81 71L'+vertex(i,48).join(' ')} stroke="#b6ddf24a" strokeDasharray="2 2"/>)}
    <polygon points={shape(48)} stroke="#71ead5" strokeWidth="1.5" fill="#4ae2c042"/>
    {traitNames.map((t,i)=>{
      const [x,y]=vertex(i,48*values[i]/100),[a,b]=vertex(i,65)
      return <g key={t}>
        <circle cx={x} cy={y} r="4.2" fill="#ffce7555"/><circle cx={x} cy={y} r="2.4" fill="#ffe29b"/>
        <text x={a} y={b+6} textAnchor="middle" fontSize="12.5" fill="#c5dfed">{t}</text>
      </g>
    })}
  </svg>
}
const features=[
  ['workshop','海岛工坊与衣橱'],['atoll','私有环礁部落'],['gifts','我的星砂与礼物盒'],['safety','绿洲安全守护中心']
]
const companions={fox:'小沙漠狐',gull:'海鸥',none:'无宠物'}

export function Profile({me,open,toggle,lit,day,toggleDay,logout,sand,threads,choose,feed,notify,panel,reactions,patch}){
  const [island,showIsland]=useState(false)
  const mine=feed.filter(p=>p.own)
  const player=usePlayer(notify,panel)
  const badge=beaconBadge(me)
  const spec=lighthouseSpec(me)
  const stats=[[threads.length,'登岛好友',()=>choose(3)],[18,'收到贝壳',()=>open('gifts')],[sand,'我的星砂',()=>open('sand')],[mine.length,'海风瞬间',()=>document.getElementById('my-moments').scrollIntoView({behavior:'smooth'})]]
  return <section className="me-page arrive" aria-label="我的海岛主页">
    <div className={'me-hero'+(island?' me-wide':'')}>
      <Panorama me={me} day={day} lit={lit}/>
      {!island&&<ProfileCover look={me.look} day={day}/>}
      <header>
        <button className="light-switch" onClick={toggle} aria-pressed={lit} aria-label={'灯塔状态 · '+(lit?'欢迎靠岸':'勿扰隐身')}>
          {lit?<Lantern className="w-4 h-6"/>:<Moon size={15}/>}{lit?'欢迎靠岸':'勿扰隐身'}<i className="switch"/>
        </button>
        <button className="me-switch" aria-pressed={island} onClick={()=>showIsland(!island)}>{island?<ScanFace size={16}/>:<TreePalm size={16}/>}{island?'我的形象':'我的海岛'}</button>
        <button className="circle-btn" onClick={toggleDay} aria-label={'海域光线 · '+(day?'晴日海湾':'星夜落日')}>{day?<Sun size={18}/>:<Moon size={17}/>}</button>
      </header>
      <div className="me-name">
        <h1>{me.name}</h1>
        <button className="me-mood" onClick={()=>open('mood')} aria-label={'灯塔心情色 · '+moods[me.mood]}>
          <i className="gem" style={{color:colors[me.mood]}}/>{moods[me.mood]}<ChevronDown size={13}/>
        </button>
        <button className="me-edit" onClick={()=>open('face')} aria-label="装扮形象与海岛"><PenLine size={14}/>编辑形象</button>
      </div>
    </div>
    <div className="me-hub">
      <div className="me-stats">{stats.map(([count,name,action])=><button key={name} onClick={action}><strong>{count}</strong>{name}</button>)}</div>
      <div className="me-passport">
        <section>
          <span><ContactRound size={16}/>灵魂护照</span>
          <h2>{me.title}</h2>
          <p className="me-wave">{spec.short} · {spec.luminosity}% 亮度 · {spec.hz}</p>
          <div className="me-tokens">
            {me.interests.map(i=><span key={i}>{interests[i].replace(' / 游戏','')}</span>)}
          </div>
          <button className="me-beacon-btn" onClick={()=>open('beacon')}>
            <Sparkles size={12}/>{me.signal||`${badge.topTrait}校准 · 灯塔台`}<ChevronRight size={13} className="rtl:rotate-180"/>
          </button>
        </section>
        <Radar me={me}/>
      </div>
      <div className="me-grid">{features.map(([type,title],i)=><button aria-label={title} key={type} onClick={()=>open(type)} className={'me-tile me-'+type}>
        <span className="me-tile-art"><ProfileIcon type={type}/></span>
        <b>{['海岛工坊','私有环礁','礼物盒','安全守护'][i]}</b>
      </button>)}</div>
      <section id="my-moments">
        <header><h2>我的瞬间</h2><button onClick={()=>open('publish')}><PenLine size={15}/>发瞬间</button></header>
        {mine.length?mine.map(post=><Moment key={post.id} {...{post,open,player,patch}} reaction={reactions[post.id]}/>):<button className="me-first" onClick={()=>open('publish')}>
          <span><Sparkles size={17}/>记录第一条海风瞬间</span>
          <small>一段声音、一首歌，或是今天的心情</small>
          <ChevronRight size={18}/>
        </button>}
      </section>
      <button className="me-exit" onClick={logout}><LogOut size={14}/>退出登录</button>
    </div>
  </section>
}

export function Gifts({me,setMe,sand,notify}){
  const received=[['fox','Layla'],['gull','Noah']]
  const foundIds=Array.isArray(me.salvaged)?me.salvaged:['jelly']
  function equip(pet){
    setMe({decor:{...me.decor,pet}})
    notify(companions[pet]+' 已经在岛上等你了')
  }
  return <>
    <h2 className="heading">我的星砂与礼物盒</h2>
    <div className="me-balance">
      <div><Sparkles size={22}/><b>{sand}</b><span>星砂余额</span></div>
      <div><Shell size={22}/><b>18</b><span>收到的共鸣贝壳</span></div>
    </div>
    <p className="note">在广场发布动态，每次可得 {reward} 粒星砂。</p>
    <h3 className="mt-5 mb-2">好友共创装饰</h3>
    {received.map(([pet,friend])=><div key={pet} className="me-present">
      <Island decor={{pet}} variant={pet==='fox'?1:3}/>
      <div><b>{companions[pet]}</b><p className="note">{friend} 送给你</p></div>
      <button className="chip" aria-pressed={me.decor.pet===pet} onClick={()=>equip(pet)}>{me.decor.pet===pet?<><Check size={13}/>已上岛</>:'带上岛'}</button>
    </div>)}
    <h3 className="mt-5 mb-2">漂流瓶奇遇打捞图鉴（{foundIds.length}/{salvageCreatures.length}）</h3>
    <div className="me-salvage">
      {salvageCreatures.map(c=>{
        const owned=foundIds.includes(c.id)
        return <div key={c.id} className={'me-salvage-item'+(owned?' owned':'')}>
          <b>{owned?c.name:'未打捞海域生物'}</b>
          <span>{owned?c.kind:'捞起漂流瓶时概率相遇'}</span>
          {owned&&<small>{c.lore}</small>}
        </div>
      })}
    </div>
    <p className="note mt-4">每次打捞或回复漂流瓶时，都会顺带捞起海流里的奇遇生物或道具。</p>
  </>
}

function Toggle({name,hint,active,onToggle}){
  return <button className="me-toggle" role="switch" aria-checked={active} aria-label={name} onClick={onToggle}>
    <span><b>{name}</b><small>{hint}</small></span>
    <i/>
  </button>
}
export function Safety({me,setMe,harbor,all}){
  const {sameGender,blockDirect,blocked,block,privacy}=harbor
  return <section className="me-safety-panel">
    <ShieldCheck size={30} className="text-[var(--mint)] mb-3"/>
    <h2 className="heading mb-2">绿洲安全守护中心</h2>
    <Toggle name="绿洲守护" hint="优先匹配高信誉旅人，纸船始终由你审核" active={me.guard} onToggle={()=>setMe({guard:!me.guard})}/>
    <Toggle name="仅接收同性纸船" hint="按当前形象筛选，关闭可恢复隐藏的纸船" active={sameGender} onToggle={()=>privacy({sameGender:!sameGender})}/>
    <Toggle name="禁止陌生人语音直连" hint="暂停一对一海风语音速配，保留好友语音和公开房间" active={blockDirect} onToggle={()=>privacy({blockDirect:!blockDirect})}/>
    <details>
      <summary><Ban size={16}/>一键拉黑 <span>已拉黑 {blocked.length} 人</span><ChevronDown size={16}/></summary>
      <p className="note">拉黑后隐藏对方的小岛、动态、纸船和会话，也不会再与对方速配。解除后可恢复。</p>
      {[...all].sort((a,b)=>Number(blocked.includes(b.name))-Number(blocked.includes(a.name))).map(p=><div key={p.name} className="me-block">
        <Portrait person={p}/><b>{p.name}</b>
        <button onClick={()=>block(p.name)} aria-label={(blocked.includes(p.name)?'解除拉黑 ':'拉黑 ')+p.name} className="chip">{blocked.includes(p.name)?'解除拉黑':'拉黑'}</button>
      </div>)}
    </details>
    <details>
      <summary><LockKeyhole size={16}/>隐私说明<ChevronDown size={16}/></summary>
      <p className="note">纸船审核通过前，对方不能发起好友对话。婉拒、拉黑或收起栈桥时不会通知对方。收起好友栈桥将删除这段会话。</p>
      <p className="note mt-2">这是单机原型。资料、设置与文字保存在本机浏览器，退出登录后仍会保留。录音只留在当前页面，刷新即清除。所有账号入口共享演示数据。</p>
    </details>
  </section>
}

export function VoicePrivacy({open}){
  return <div className="text-center py-2">
    <ShieldCheck className="mx-auto text-[var(--mint)] mb-4" size={36}/>
    <h2 className="heading">语音直连已关闭</h2>
    <p className="note mt-3 mb-5">你已禁止陌生人语音直连。仍可在好友聊天中发送语音，或加入公开篝火。</p>
    <button className="primary" onClick={()=>open('safety')}>管理守护设置<ArrowRight size={17}/></button>
  </div>
}

function Constellation({me,members,live,muted}){
  const [speaker,set]=useState(0)
  useEffect(()=>{
    if(!live)return
    const clock=setInterval(()=>set(s=>(s+1)%members.length),2700)
    return ()=>clearInterval(clock)
  },[live,members.length])
  const theta=i=>Math.PI*(i*2/members.length-.5)
  const points=members.map((_,i)=>[170+Math.cos(theta(i))*121,150+Math.sin(theta(i))*103])
  return <div className="me-constellation">
    <svg viewBox="0 0 340 300" aria-hidden="true">
      <Stars n={95} height={300}/>
      <ellipse cx="170" cy="150" rx="121" ry="103" fill="none" stroke="#82e7d339" strokeDasharray="3 4"/>
      {points.map(([x,y],i)=><path key={i} d={'M170 150L'+x+' '+y} className="route" stroke="#76eade" strokeWidth="1.4" strokeDasharray="3 5"/>)}
      <Glint x={286} y={28}/><Glint x={83} y={87} r={3}/><Glint x={103} y={251} r={4}/>
    </svg>
    {[me,...members].map((p,i)=>{
      const [x,y]=i?points[i-1]:[170,150]
      const speaking=live&&(i?speaker===i-1:!muted)
      return <div key={p.name} style={{insetInlineStart:x/340*100+'%',top:y/3+'%'}} className={'me-member '+(speaking?'talking':'')}>
        {live?<Portrait person={p}/>:<Island variant={i?p.variant:p.social} lit={p.lit} look={p.look} mood={colors[p.mood]} decor={p.decor}/>}
        <span>{speaking?<AudioLines size={12}/>:live&&i===0&&<MicOff size={11}/>}{i?p.name:'我'}</span>
      </div>
    })}
  </div>
}

export function PrivateAtoll({group,me,setMe,threads,close,notify}){
  const [live,enter]=useState(false)
  const [muted,mute]=useState(true)
  const [editing,edit]=useState(false)
  const [selected,select]=useState(group.map(p=>p.name))
  function choose(name){
    if(selected.includes(name))select(selected.filter(n=>n!==name))
    else if(selected.length<7)select([...selected,name])
    else notify('环礁最多容纳 8 位岛主')
  }
  function save(){
    setMe({circle:selected})
    edit(false)
  }
  return <div className="me-circle">
    <h2 className="heading">{live?'星湾私语房':'私有环礁部落'}</h2>
    <p className="note mt-1">{live?'模拟语音房 · 仅限本环礁的 '+(group.length+1)+' 人':'星湾小队 · '+(group.length+1)+' 人 · 仅限已登岛好友'}</p>
    {editing?<>
      <p className="mt-5 text-sm text-[var(--gold)]">选择 2 至 7 位好友，已选 {selected.length} 位</p>
      {threads.map(({person:p})=><button key={p.name} className="me-block w-full" aria-pressed={selected.includes(p.name)} onClick={()=>choose(p.name)}>
        <Portrait person={p}/>{p.name}<span>{selected.includes(p.name)?<Check size={15}/>:null}</span>
      </button>)}
      {threads.length<2&&<p className="note py-5">至少需要 2 位已登岛好友才能开房。</p>}
      <button className="primary mt-5" disabled={selected.length<2} onClick={save}>保存成员</button>
    </>:<>
      <Constellation {...{me,members:group,live,muted}}/>
      {live?<div className="flex gap-3">
        <button className="soft-btn flex-1" aria-pressed={!muted} onClick={()=>mute(!muted)}>{muted?<><MicOff size={17}/>开麦</>:<><Mic size={17}/>静音</>}</button>
        <button className="soft-btn flex-1 !text-[#ffb698]" onClick={close}><PhoneOff size={16}/>离开房间</button>
      </div>:<>
        <div className="flex items-center justify-between mb-4 text-[13px]">
          <span className="note">{group.length<2?'至少需要 2 位好友':'每个环礁可容纳 3 至 8 人'}</span>
          <button className="chip" onClick={()=>edit(true)}><UsersRound size={15}/>管理成员</button>
        </div>
        <button className="primary" onClick={()=>enter(true)} disabled={group.length<2}><AudioLines size={18}/>一键开房</button>
      </>}
    </>}
  </div>
}
