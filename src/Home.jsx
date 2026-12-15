import React,{useState,useRef} from 'react'
import {Shell,MessageCircle,ChevronUp,ChevronRight,SlidersHorizontal,PenLine,RefreshCw,Map,Navigation,Moon,Radio,ArrowRight} from 'lucide-react'
import {Shortcuts} from './Shortcuts'
import {Avatar} from './Island'
import {Wordmark} from './Sea'
import {WEATHER_BG,ISLAND_ART} from './dioramaAssets'
import {elapsed} from './squareData'
import {colors,dockModes,effectiveDockMode,lighthouseSpec} from './data'
import './home.css'

const entries=[
  ['wind',12,52,'晚风来信','3 分钟前','下班后绕了点远路。耳机里刚好放到喜欢的那首歌，海边的路灯也一盏盏亮了。',[[7,'好像也跟着你散了一小段步。'],[0,'想知道耳机里是哪首歌。']]],
  ['mend',15,31,'给明天的自己','12 分钟前','今天终于把搁置很久的吉他重新调好了音。手指有点疼，但很开心。',[[1,'慢慢来，下次一起合奏吧。']]],
  ['film',16,46,'睡前碎碎念','19 分钟前','搬到新城市的第三个月，楼下咖啡店的店员终于记住了我。原来归属感可以这么具体。',[[3,'是那句「还是老样子吗」吧。']]],
  ['roam',20,27,'海边日记','48 分钟前','今天没有拍照。坐在礁石上看完了整场日落，才发现自己很久没有这样发呆了。',[]],
  ['sound',23,17,'今晚的歌','1 小时前','喜欢独自坐末班车，看窗户上映着的自己。你们有没有一首只在夜里听的歌？',[]]
]

function Confession({post,open,reaction={},patch}){
  const {author,id,own}=post
  const visit=()=>own?open('own'):open('neighbor',author)
  const count=post.shells+Number(!!reaction.liked)
  return <article className="whisper">
    <header>
      <button onClick={visit} className="whisper-author"><span><Avatar look={author.look}/></span>
        <div><b>{author.name}</b><small>{elapsed(post)} · {own?'我的树洞':author.score+'% 同频'}</small></div>
      </button>
      <span>{post.topic?'#'+post.topic:'心情手账'}</span>
    </header>
    <p>{post.text}</p>
    <footer>
      <button aria-label={'共鸣贝壳 '+count} aria-pressed={!!reaction.liked} onClick={()=>patch(id,{liked:!reaction.liked})}><Shell size={17}/>{count||'共鸣'}</button>
      <button aria-label="留一句纸条" onClick={()=>open('notes',post)}><MessageCircle size={16}/>{post.notes.length+(reaction.notes?.length||0)||'纸条'}</button>
      <button onClick={visit}><Navigation size={15}/>{own?'我的岛':'去 TA 岛上'}</button>
    </footer>
  </article>
}

export function Home({me,all,contacts,feed,open,showMap,filter,goSquare,goParty,lit,toggle,patch,reactions}){
  const [shift,rotate]=useState(0)
  const [latest,sort]=useState(false)
  const [reading,read]=useState(false)
  const page=useRef(),list=useRef()
  const users=contacts.filter(p=>p.score>=filter.score&&(filter.mood===null||filter.mood===p.mood))
  const filtered=filter.score||filter.mood!==null
  const featured=users.length?Array.from({length:Math.min(8,users.length)},(_,i)=>users[(shift*4+i)%users.length]):[]
  const posts=entries.filter(([,i])=>contacts.includes(all[i])).map(([id,i,shells,topic,time,text,notes])=>({
    id,author:all[i],shells,topic,time,text,notes:notes.filter(([j])=>contacts.includes(all[j]))
  }))
  const journals=feed.filter(p=>p.type==='journal')
  const minutes=p=>p.own?(Date.now()-p.id)/60000:parseInt(p.time,10)*(p.time.includes('小时')?60:1)
  const stream=[...posts,...journals].sort((a,b)=>latest?minutes(a)-minutes(b):b.shells-a.shells)
  const mode=effectiveDockMode(me,lit)
  const modeLabel=dockModes.find(d=>d.id===mode)?.short||'开放靠岸'
  const spec=lighthouseSpec(me||{})
  const beaconColor=lit?(colors[me?.mood]??spec.color):'#7c94b0'

  const toList=()=>list.current.scrollIntoView({block:'start',behavior:'smooth'})
  function setOrder(value){
    sort(value)
    if(reading)toList()
  }
  function go(key){
    if(key==='journal')return toList()
    if(key==='voice')return open('voice')
    if(key==='live')return goParty?.()
    goSquare(1)
  }

  return <section className="home-sea arrive" ref={page} onScroll={e=>{
    const top=getComputedStyle(list.current).scrollMarginTop
    read(list.current.getBoundingClientRect().top<=e.currentTarget.getBoundingClientRect().top+parseFloat(top)+1)
  }}>
    <header className="sea-head">
      <button onClick={showMap} aria-label="群岛地图"><Map size={16}/>群岛地图</button>
      <Wordmark/>
      <button aria-pressed={!!filtered} onClick={()=>open('filters')}><SlidersHorizontal size={15}/>筛选</button>
    </header>

    {/* Redesigned Coastal Archipelago Hub (replaces old Orbit planet) */}
    <div className="home-hub">
      <div className="home-hero-card">
        <img src={WEATHER_BG.sunny} alt="" className="home-hero-bg" draggable={false}/>
        <img src={ISLAND_ART.music} alt="" className="home-hero-isle" draggable={false}/>
        <div className="home-hero-body">
          <div className="home-hero-top">
            <span className="home-online"><i/><strong>{users.length}</strong>{filtered?' 位匹配岛友':' 位岛友在线'}</span>
            <button className="sonar" aria-label={lit?'灯亮 · 放下栈桥':'熄灯 · 收起栈桥'} aria-pressed={lit} onClick={toggle}>
              {lit?<Radio size={17}/>:<Moon size={16}/>}
            </button>
          </div>
          <h2>探索附近的 12 座海岛</h2>
          <p>寻找同频岛友，加入篝火聚会</p>
          <button className="primary home-sail-btn" onClick={showMap}>
            进入群岛海域<ArrowRight size={16} className="rtl:rotate-180"/>
          </button>
        </div>
      </div>

      {/* Live Lighthouse Console Bar */}
      <button className="beacon-bar" onClick={()=>open('beacon')} aria-label="打开灯塔中枢：光质测试、摩斯光语与状态">
        <i style={{color:beaconColor}}/>
        <span className="beacon-state">{spec.short} · {modeLabel}</span>
        <span className="beacon-text">{spec.hz} · {me?.signal||spec.morse}</span>
        <span className="beacon-action">灯塔台<ChevronRight size={13} className="rtl:rotate-180"/></span>
      </button>

      {/* Nearby Resonant Islanders Strip */}
      <div className="home-peers-wrap">
        <div className="home-peers-head">
          <span>附近同频岛友</span>
          <button type="button" aria-label="换一批岛友" onClick={()=>rotate(shift+1)}><RefreshCw size={13}/>换一批</button>
        </div>
        {featured.length?<div className="home-peers">
          {featured.map(p=><button key={p.name} className="home-peer" onClick={()=>open('neighbor',p)}>
            <span className="home-peer-av" style={{borderColor:colors[p.mood]}}><Avatar look={p.look}/></span>
            <b>{p.name}</b>
            <small>{p.score}%</small>
          </button>)}
        </div>:<button className="orb-empty !static !translate-x-0 w-full" onClick={()=>open('filters')}>暂无匹配 · 调整筛选</button>}
      </div>
    </div>

    <Shortcuts go={go}/>

    <section className={'whispers'+(reading?' reading':'')} ref={list}>
      <div className="whispers-title">
        <h2>树洞</h2>
        <button aria-pressed={!latest} onClick={()=>setOrder(false)}>推荐</button>
        <button aria-pressed={latest} onClick={()=>setOrder(true)}>最新</button>
        {reading&&<button className="back-globe" aria-label="返回顶部" onClick={()=>page.current.scrollTo({top:0,behavior:'smooth'})}><ChevronUp size={17}/></button>}
        <button className="write-tree" onClick={()=>open('write')}><PenLine size={14}/>写树洞</button>
      </div>
      {stream.map(post=><Confession key={post.id} {...{post,open,patch}} reaction={reactions[post.id]}/>)}
      <p className="whisper-end">已经听完这片海的故事</p>
    </section>
  </section>
}
