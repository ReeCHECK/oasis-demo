import React,{useState,useRef,useEffect,memo} from 'react'
import {Orbit,Sparkles,Dices,Music2,Flower2,BookOpen,Camera,Cat,Coffee,Mountain,Stars,Sailboat,Filter,LocateFixed,ChevronRight,Flame,ArrowRight,Check,Radio} from 'lucide-react'
import {DioramaIsland,DioramaPartyIsland,resolveIslandTheme} from './DioramaIsland'
import {WEATHER_BG} from './dioramaAssets'
import {MiniLighthouseIcon,Compass3DIcon,WeatherBadgeIcon,PaperBoat3DIcon} from './Icons'
import {Lantern,scatter} from './Sea'
import {TideIcon} from './TideArt'
import {Dots} from './Entry'
import {colors,freshFilter,moods} from './data'
import './map.css'

const streams=[
  [Sparkles,'全部洋流'],[Dices,'Ludo & 桌游'],[Music2,'音乐电台'],[Flower2,'女士贝壳湾'],[Stars,'占星与心事']
]
const interestIcons=[Music2,Dices,Stars,Camera,Cat,BookOpen,Coffee,Mountain]
const seaNames=['琉璃湾','珊瑚湾','月光湾','星潮湾']
const WEATHERS=['sunny','rain','night']
const weatherMeta={
  sunny:{label:'天晴',hint:'晴空微风'},
  rain:{label:'下雨',hint:'细雨听涛'},
  night:{label:'夜间',hint:'星月灯海'}
}

// 12 islands arranged in 3 staggered perspective rows across a 1040x600 horizontal roaming ocean (~2.65 screens wide):
//   Row 1 (far, smallest scale 0.72, y ~22%)
//   Row 2 (mid, medium scale 0.90, y ~49%, brick-staggered relative to Row 1 & Row 3)
//   Row 3 (near, largest scale 1.12, y ~77%)
// Indices 0..8 = 9 user islands; 9..11 = 3 distinct party islands (Ludo, Tea, Music Radio).
// Center viewport covers x: 325..715; key islands sit cleanly spaced inside center view while outer islands invite 2-3 screens of horizontal swiping.
const locations=[
  // Sea 0: 琉璃湾
  [
    [418,128,0.73],[640,136,0.73],   // 0 Layla, 1 Noah (Row 1 far)
    [408,452,1.12],[632,462,1.12],   // 2 Luna, 3 Kai (Row 3 near)
    [156,134,0.72],[892,130,0.72],   // 4 Rio, 5 Nora (Row 1 outer)
    [878,292,0.90],                  // 6 Yuki (Row 2 far-right)
    [138,458,1.10],[902,454,1.10],   // 7 Mira, 8 Zayd (Row 3 outer)
    [654,296,0.90],[392,288,0.90],[146,294,0.90] // 9 Ludo, 10 Tea, 11 Radio Party (Row 2 mid)
  ],
  // Sea 1: 珊瑚湾
  [
    [636,128,0.73],[416,136,0.73],
    [630,456,1.12],[406,462,1.12],
    [890,132,0.72],[158,130,0.72],
    [146,292,0.90],
    [900,458,1.10],[140,454,1.10],
    [394,296,0.90],[652,288,0.90],[882,294,0.90]
  ],
  // Sea 2: 月光湾
  [
    [422,132,0.73],[644,128,0.73],
    [412,460,1.12],[636,452,1.12],
    [152,128,0.72],[896,136,0.72],
    [884,290,0.90],
    [142,452,1.10],[898,460,1.10],
    [650,290,0.90],[390,296,0.90],[144,292,0.90]
  ],
  // Sea 3: 星潮湾
  [
    [638,134,0.73],[414,128,0.73],
    [634,458,1.12],[408,452,1.12],
    [892,130,0.72],[156,134,0.72],
    [148,296,0.90],
    [904,454,1.10],[138,460,1.10],
    [392,290,0.90],[654,294,0.90],[880,292,0.90]
  ]
]

const partyIslands=[
  {id:'ludo',streams:[1],name:'深夜 Ludo 4人局',count:'3/4',tag:'桌游聚会'},
  {id:'tea',streams:[3],name:'女士星夜茶话会',count:'5人',tag:'贝壳茶话'},
  {id:'radio',streams:[2],name:'海风音乐电台派对',count:'8人',tag:'音乐派对'}
]

// Looping ocean surface shimmer motion adapted to Sunny, Rain, and Night
const OceanShimmerMotion=memo(function OceanShimmerMotion({weather}){
  const sunny=weather==='sunny', rain=weather==='rain', night=weather==='night'
  return <div className={'ocean-motion motion-'+weather} aria-hidden="true">
    <div className="shimmer-caustic caustic-a"/>
    <div className="shimmer-caustic caustic-b"/>
    <svg className="shimmer-svg" viewBox="0 0 390 480" preserveAspectRatio="none">
      <defs>
        <filter id="sparkSoft"><feGaussianBlur stdDeviation=".75"/></filter>
      </defs>
      {/* Looping delicate specular water sparkles across the ocean surface */}
      <g filter="url(#sparkSoft)">
      {scatter(48,409,(r,i)=>{
        const x=12+r()*366, y=14+r()*450
        const w=sunny?2.5+r()*7.5:night?2.2+r()*6.5:2+r()*5.5
        const h=sunny?.65+r()*.55:.55+r()*.45
        const fill=sunny?(i%3?'#ffffff':'#fff7c8'):night?(i%3?'#d8f1ff':i%2?'#7cf5e6':'#ffe496'):(i%2?'#d6eef8':'#9fd0e6')
        return <ellipse key={i} cx={x} cy={y} rx={w} ry={h} fill={fill}
          className="water-spark" style={{animationDelay:`-${(r()*4.5).toFixed(2)}s`,animationDuration:`${(2.4+r()*2.6).toFixed(2)}s`}}/>
      })}
      </g>
      {/* Expanding concentric raindrop ripples in Rain mode */}
      {rain&&scatter(16,913,(r,i)=>{
        const x=20+r()*350, y=30+r()*430
        return <ellipse key={'rr'+i} cx={x} cy={y} rx={10+r()*8} ry={3+r()*2.5} fill="none" stroke="#d8f3ff" strokeWidth="1"
          className="rain-ring" style={{animationDelay:`-${(r()*3.2).toFixed(2)}s`,animationDuration:`${(2.1+r()*1.4).toFixed(2)}s`}}/>
      })}
    </svg>
  </div>
})

const ArchipelagoSky=memo(function ArchipelagoSky({weather}){
  return <div className={'env-backdrop env-'+weather} aria-hidden="true">
    {WEATHERS.map(w=><img key={w} src={WEATHER_BG[w]} alt="" draggable={false}
      className={'env-photo'+(weather===w?' is-active':'')}/>)}
    <OceanShimmerMotion weather={weather}/>
    {weather==='rain'&&<div className="env-rain">
      <div className="rain-layer rain-a"/>
      <div className="rain-layer rain-b"/>
    </div>}
    {weather==='night'&&<svg className="env-stars" viewBox="0 0 390 220" preserveAspectRatio="xMidYMin slice">
      {scatter(28,91,(r,i)=><circle key={i} cx={r()*390} cy={r()*140} r={.6+r()*1.1} fill={i%3?'#e3f2ff':'#ffe7a3'} opacity={.4+r()*.6} className="twinkle" style={{animationDelay:-r()*4+'s'}}/>)}
    </svg>}
  </div>
})

const SeaDecor=memo(function SeaDecor({weather}){
  const sunny=weather==='sunny', night=weather==='night'
  return <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1040 600" preserveAspectRatio="none" aria-hidden="true">
    {/* Little sailing boats & motorboats gliding between islands */}
    {[[284,210,10],[526,198,-12],[768,214,8],[266,386,14],[524,376,-10],[774,388,12]].map(([x,y,rot],i)=><g key={i} transform={`translate(${x} ${y}) rotate(${rot})`} className="sea-boat">
      <path d="M-28 5Q-14 3 -3 1.5M-24 8.5Q-12 6.5 -1 4" stroke="#ffffff" strokeOpacity={night?.32:.58} strokeWidth="1.2" strokeLinecap="round" fill="none"/>
      <path d="M-10 1.5L12 1L8 6H-8Z" fill={i%2?'#d95840':'#f7f1e3'}/>
      <path d="M-6 1L8 1L6 3.5H-5Z" fill="#fff9eb"/>
      {i%2===0?<path d="M0 1V-12L8 -1.5Z" fill="#fff8e8" stroke="#d4c19e" strokeWidth=".55"/>
        :<rect x="-2.5" y="-3.5" width="7" height="4.5" rx="1" fill="#3a6a8c"/>}
    </g>)}
  </svg>
})

// Free-roaming horizontal & vertical pan + pinch/wheel zoom over the 2.65-screen archipelago.
function useRoaming(area) {
  const ref=useRef(), contacts=useRef(new Map()), pos=useRef({x:0,y:0,k:1}), moved=useRef(false)
  const [away,setAway]=useState(false)
  const start=useRef({})
  function transform({x,y,k}){
    if(!ref.current)return
    k=Math.min(1.8,Math.max(.75,k))
    const win=ref.current.parentElement
    const pw=ref.current.clientWidth, ph=ref.current.clientHeight
    const vw=win.clientWidth, vh=win.clientHeight
    const maxX=Math.max(60,(pw*k - vw)/2 + 24)
    const maxY=Math.max(24,(ph*k - vh)/2 + 20)
    pos.current={x:Math.max(-maxX,Math.min(maxX,x)),y:Math.max(-maxY,Math.min(maxY,y)),k}
    ref.current.style.transform=`translate3d(${pos.current.x}px,${pos.current.y}px,0) scale(${k})`
    setAway(!!(Math.abs(pos.current.x)>3||Math.abs(pos.current.y)>3||Math.abs(k-1)>.01))
  }
  function reset(){transform({x:0,y:0,k:1})}
  useEffect(()=>{reset()},[area])
  function point(e){
    const rect=ref.current.parentElement.getBoundingClientRect()
    return {x:e.clientX-rect.x-rect.width/2,y:e.clientY-rect.y-rect.height/2}
  }
  function sample(){
    const [a,b]=[...contacts.current.values()]
    return b?{x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))}:{...a,d:1}
  }
  function origin(){start.current={...sample(),old:pos.current}}
  function down(e){
    if(e.button!==0)return
    e.target.setPointerCapture(e.pointerId)
    if(!contacts.current.size)moved.current=false
    contacts.current.set(e.pointerId,point(e));origin()
  }
  function up(e){
    contacts.current.delete(e.pointerId)
    if(contacts.current.size)origin()
  }
  function move(e){
    if(!contacts.current.has(e.pointerId))return
    contacts.current.set(e.pointerId,point(e))
    const a=start.current,p=sample(), k=Math.max(.75,Math.min(1.8,a.old.k*p.d/a.d))
    if(!moved.current&&Math.hypot(p.x-a.x,p.y-a.y)<5&&p.d===1)return
    moved.current=true
    transform({x:p.x+(a.old.x-a.x)*k/a.old.k,y:p.y+(a.old.y-a.y)*k/a.old.k,k})
  }
  function wheel(e){
    const p=point(e), {x,y,k}=pos.current, s=Math.max(.75,Math.min(1.8,k*Math.exp(-e.deltaY*.002)))
    transform({x:p.x+(x-p.x)*s/k,y:p.y+(y-p.y)*s/k,k:s})
  }
  return {ref,away,reset,handlers:{onPointerDown:down,onPointerUp:up,onPointerCancel:up,onPointerMove:move,onWheel:wheel,
    onClickCapture:e=>{if(moved.current&&e.detail){e.stopPropagation();moved.current=false}}}}
}

function Tutorial({finish,step,advance}){
  const btn=useRef()
  useEffect(()=>{btn.current?.focus({preventScroll:true})},[step])
  useEffect(()=>{
    if(step===2)return
    const timer=setTimeout(advance,5000)
    return ()=>clearTimeout(timer)
  },[step])
  return <div className={'tutorial show-'+step} role="dialog" aria-label="开岛引导" key={step}>
    <div className="tut-box" onClick={step<2?advance:undefined}>
      <div className="mb-3 flex items-center justify-between">
        <Dots step={4}/><TideIcon className="tutorial-art" kind={['lantern','chat','island'][step]}/><span className="text-xs text-[#ffe3a3]">{step+1} / 3</span>
      </div>
      <h2 className="heading">{['你的灯塔，你来掌灯','让一只纸船替你问好','星海已为你点亮'][step]}</h2>
      {step<2?<button className="text-start" ref={btn}>
        <span className="block my-3 text-[14px] leading-6 text-[#d6e9f2]">{step===0?'点击海图顶部的灯塔开关，可随时放下或收起木栈桥。不想被打扰时，一键隐身。':'左右滑动探索这片海域的 12 座海岛，每天可放 5 只顺风纸船礼貌打招呼。'}</span>
        <span className="flex justify-end gap-1 items-center text-sm text-[#ffd68a] pb-2">下一步<ChevronRight size={16}/></span>
        <i className="tut-timer"/>
      </button>:<button className="primary mt-5" ref={btn} onClick={finish}>放下木栈桥，正式开岛！<Sparkles size={18}/></button>}
    </div>
  </div>
}

export function Filters({filter,apply,map}) {
  const [draft,setDraft]=useState(filter)
  return <div>
    <h2 className="heading">筛选海岛</h2>
    <p className="note mt-2">{map?'符合条件的岛屿会在海图上亮起':'附近只显示符合条件的岛友'}</p>
    <h3 className="my-4">同频度</h3>
    <div className="filter-choices">{[0,85,90].map(n=><button key={n} aria-pressed={draft.score===n} onClick={()=>setDraft({...draft,score:n})}>{n?n+'% 以上':'不限'}</button>)}</div>
    <h3 className="my-4">灯塔心情色</h3>
    <div className="filter-choices mood-grid">{moods.map((name,i)=><button key={name} aria-pressed={draft.mood===i} onClick={()=>setDraft({...draft,mood:draft.mood===i?null:i})}><i className="gem" style={{color:colors[i]}}/>{name}</button>)}</div>
    <div className="mt-6 flex items-center gap-3"><button className="soft-btn flex-1" onClick={()=>apply(freshFilter)}>重置</button><button className="primary !w-2/3" onClick={()=>apply(draft)}>{map?'查看海图':'查看星海'}<Check size={18}/></button></div>
  </div>
}

export function OceanMap({backHome,me,neighbors,contacts=[],lit,toggle,area,changeArea,open,boats,filter,guide,finish}){
  const [stream,choose]=useState(0),[step,setStep]=useState(0)
  const [weather,setWeather]=useState('sunny')
  const {ref,away,reset,handlers}=useRoaming(area)
  const timer=useRef(),[refreshing,setRefreshing]=useState(false)
  const [filterGen,setFilterGen]=useState(0)

  useEffect(()=>()=>clearTimeout(timer.current),[])

  // Dynamic environment weather: randomly switches among sunny, rain, night every 8 seconds.
  useEffect(()=>{
    const id=setInterval(()=>{
      setWeather(prev=>{
        const others=WEATHERS.filter(w=>w!==prev)
        return others[Math.floor(Math.random()*others.length)]
      })
    },8000)
    return ()=>clearInterval(id)
  },[])

  function cycleWeather(){
    setWeather(prev=>WEATHERS[(WEATHERS.indexOf(prev)+1)%WEATHERS.length])
  }

  function refresh(){
    setRefreshing(true)
    timer.current=setTimeout(()=>{changeArea();setRefreshing(false)},530)
  }

  function selectStream(i){
    if(i===stream)return
    setRefreshing(true)
    clearTimeout(timer.current)
    timer.current=setTimeout(()=>{
      choose(i)
      setFilterGen(g=>g+1)
      reset()
      setRefreshing(false)
    },260)
  }

  const activeFilter=!!filter.score||filter.mood!==null
  const matches=p=>(stream===0||p.streams.includes(stream))&&(!activeFilter||(!p.id&&p.score>=filter.score&&(filter.mood===null||p.mood===filter.mood)))
  const baseUsers=neighbors.slice(0,9).filter(Boolean)
  let nodes
  if(stream===0&&!activeFilter){
    nodes=[...neighbors.slice(0,9),...partyIslands].slice(0,12)
  }else{
    // Refresh current sea keeping ONLY islands matching the selected stream / filter
    const matchedUsers=baseUsers.filter(matches)
    const seen=new Set(matchedUsers.map(p=>p.name))
    const extraUsers=contacts.filter(p=>p&&!seen.has(p.name)&&matches(p))
    const matchedParties=partyIslands.filter(matches)
    nodes=[...matchedUsers,...extraUsers].slice(0,12-matchedParties.length).concat(matchedParties)
  }
  const coords=locations[area%locations.length]
  const visibleCount=nodes.filter(Boolean).length
  const empty=visibleCount===0
  const stage=guide?step:-1
  const inert=guide?'':undefined
  const meta=weatherMeta[weather]
  const streamLabel=stream>0?` · ${streams[stream][1]}`:''

  return <section className={`ocean weather-${weather} flex-1 min-h-0 relative flex flex-col stage-${stage}`} aria-label="荧光星海群岛地图" data-weather={weather}>
    <ArchipelagoSky weather={weather}/>
    <div inert={inert} className="map-head flex items-center justify-between relative z-[4]">
      <button className="light-switch" onClick={toggle} aria-pressed={lit} aria-label={lit?'灯亮 · 放下栈桥（欢迎靠岸）':'熄灯 · 收起栈桥（勿扰隐身）'}>
        <MiniLighthouseIcon lit={lit} size={20}/>
        {lit?'灯亮 · 放下栈桥':'熄灯 · 收起栈桥'}<i className="switch"/>
      </button>
      <div className="flex items-center gap-2">
        <button className="quota" onClick={()=>open('quota')} aria-label={`今日顺风纸船 ${boats}/5`}><PaperBoat3DIcon size={22} sent={boats===0}/><span dir="ltr">{boats}<small>/5</small></span></button>
        <button className={'circle-btn '+(activeFilter?'filtered':'')} aria-label="筛选海岛" onClick={()=>open('filters')}><Filter size={16}/></button>
      </div>
    </div>
    <div className="currents relative z-[4]" inert={inert} onWheel={e=>{
      if(Math.abs(e.deltaY)>Math.abs(e.deltaX))e.currentTarget.scrollBy({left:document.dir==='rtl'?-e.deltaY:e.deltaY})
    }}>
      {streams.map(([Icon,name],i)=><button key={name} onClick={e=>{selectStream(i);e.currentTarget.scrollIntoView({block:'nearest',inline:'center',behavior:'smooth'})}} aria-pressed={stream===i}>
        <Icon size={14}/>{name}
      </button>)}
    </div>
    <div inert={inert} className="map-window" {...handlers}>
      <div className="env-hud">
        <span className="sea-pill">{seaNames[area%seaNames.length]}{streamLabel} · {visibleCount}座海岛</span>
        <button type="button" className="weather-pill" onClick={e=>{e.stopPropagation();cycleWeather()}} aria-label={`当前海域天气：${meta.label}，每 8 秒随机切换`}>
          <WeatherBadgeIcon mode={weather} size={15}/>
          <span>{meta.label}</span>
        </button>
      </div>
      <div className="map-plane" ref={ref}>
        <SeaDecor weather={weather}/>
        {(()=>{
          const used=new Set()
          return nodes.map((p,i)=>{
            if(!p)return null
            const [x,y,scale=1]=coords[i]||[520,300,1]
            const isParty=!!p.id
            const theme=isParty?null:resolveIslandTheme(p,used)
            if(theme)used.add(theme.key)
            return <button key={`${area}-${filterGen}-${p.name}`}
              className={`map-node ${isParty?'fire party':'isle'}`}
              aria-label={isParty?p.name+' '+p.count:p.name+' · '+p.score+'%'}
              style={{
                insetInlineStart:x/1040*100+'%',
                top:y/600*100+'%',
                '--s':scale,
                zIndex:Math.round(scale*10),
                animationDelay:`${i*40}ms`
              }}
              onClick={()=>open(p.id||'neighbor',p)}>
              {!isParty?<>
                <DioramaIsland theme={theme} lightType={p.lightType} weather={weather} seed={p.look?.seed??i} className="node-art"/>
                <span className="map-tag"><i className="gem" style={{color:colors[p.mood]}}/>{p.name}<b>{p.score}%</b></span>
                <span className="hobbies">{p.interests.slice(0,2).map((idx,j)=>{const Icon=interestIcons[idx];return <Icon key={idx} size={12} color={j?'#ffe09e':'#b6fff2'}/>})}</span>
              </>:<>
                <DioramaPartyIsland kind={p.id} weather={weather} className="node-art"/>
                <span className={'map-tag '+p.id}>
                  {p.id==='tea'?<Flower2 size={12}/>:p.id==='radio'?<Radio size={12}/>:<Flame size={12}/>}
                  {p.name}<b>{p.count}</b>
                </span>
              </>}
            </button>
          })
        })()}
      </div>
      {empty&&<button className="no-hits" onClick={()=>open('filters')}>这片海域暂无匹配 · 调整筛选</button>}
      {refreshing&&<div className="wave" aria-hidden="true"><span>正在刷新海域…</span></div>}
    </div>
    <div inert={inert} className="launch-row relative z-[4]">
      {!away&&<button className="circle-btn recenter" onClick={backHome} aria-label="返回同频星海"><Orbit size={18}/></button>}
      {away&&<button className="circle-btn recenter" aria-label="回到海域中心" onClick={reset}><LocateFixed size={19}/></button>}
      <button className="launch" onClick={()=>open('match')}><Lantern className="h-[28px] w-[18px]"/>一键扬帆速配<ArrowRight size={16} className="rtl:rotate-180"/></button>
      <button className={'new-area '+(refreshing?'spinning':'')} onClick={refresh} disabled={refreshing} aria-label="随风换一片海域" title="随风换一片海域"><Compass3DIcon size={28}/>换片海域</button>
    </div>
    {guide&&<Tutorial step={step} advance={()=>setStep(v=>Math.min(2,v+1))} finish={finish}/>}
  </section>
}
