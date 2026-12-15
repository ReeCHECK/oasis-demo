import React,{useState,useRef,useEffect,memo} from 'react'
import {Orbit,Sparkles,Dices,Music2,Flower2,BookOpen,Camera,Cat,Coffee,Mountain,Stars,Sailboat,Filter,LocateFixed,ChevronRight,Flame,ArrowRight,Check} from 'lucide-react'
import {DioramaIsland,DioramaCampfire,resolveIslandTheme} from './DioramaIsland'
import {WEATHER_BG} from './dioramaAssets'
import {MiniLighthouseIcon,Compass3DIcon,WeatherBadgeIcon} from './Icons'
import {Glint,Lantern,scatter} from './Sea'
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

// 10 island coordinates in a spacious 750x960 free-roaming archipelago plane.
// Indices 0..3 & 8..9 (2 campfires) sit inside the initial centered viewport (x:185..565, y:210..760);
// indices 4..7 populate the outer waters so users can freely drag/scroll in all directions to discover all 10 islands.
const locations=[
  // Sea 0: 琉璃湾
  [[282,310,0.96],[470,330,0.96],[278,622,1.06],[474,634,1.06],[110,222,0.88],[640,236,0.88],[114,510,0.98],[642,518,0.98],[464,480,0.98],[286,470,0.98]],
  // Sea 1: 珊瑚湾
  [[466,308,0.96],[284,334,0.96],[472,624,1.06],[278,630,1.06],[636,226,0.88],[112,244,0.88],[634,512,0.98],[116,522,0.98],[288,480,0.98],[468,468,0.98]],
  // Sea 2: 月光湾
  [[292,306,0.96],[476,336,0.96],[466,628,1.06],[274,618,1.06],[116,232,0.88],[636,224,0.88],[112,518,0.98],[638,506,0.98],[284,468,0.98],[464,484,0.98]],
  // Sea 3: 星潮湾
  [[460,314,0.96],[282,328,0.96],[280,630,1.06],[476,620,1.06],[634,238,0.88],[114,228,0.88],[636,522,0.98],[112,502,0.98],[466,472,0.98],[286,482,0.98]]
]

const campgrounds=[
  {id:'ludo',streams:[1],name:'深夜 Ludo 4人局',count:'3/4'},
  {id:'tea',streams:[3],name:'女士星夜茶话会',count:'5人'}
]

const ArchipelagoSky=memo(function ArchipelagoSky({weather}){
  return <div className={'env-backdrop env-'+weather} aria-hidden="true">
    {WEATHERS.map(w=><img key={w} src={WEATHER_BG[w]} alt="" draggable={false}
      className={'env-photo'+(weather===w?' is-active':'')}/>)}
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
  return <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 750 960" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <radialGradient id="reefGlow"><stop stopColor={night?'#1c6c8a':'#4ce6d8'} stopOpacity={night?'.24':'.32'}/><stop offset="1" stopColor="#1b7d94" stopOpacity="0"/></radialGradient>
    </defs>
    {/* Shallow turquoise shoals & coral patches */}
    <ellipse cx="180" cy="330" rx="140" ry="72" fill="url(#reefGlow)"/>
    <ellipse cx="560" cy="420" rx="160" ry="82" fill="url(#reefGlow)"/>
    <ellipse cx="360" cy="650" rx="190" ry="88" fill="url(#reefGlow)"/>
    <ellipse cx="220" cy="760" rx="135" ry="64" fill="url(#reefGlow)"/>

    {/* Gentle ocean wave crests */}
    <g fill="none" stroke={sunny?'#d9fbff':night?'#7fd8f5':'#b5d6e6'} opacity={sunny?.28:.18} strokeWidth="1.6" strokeLinecap="round">
      {[[145,268],[395,252],[558,312],[210,418],[535,442],[372,542],[185,688],[548,704],[375,785],[420,398]].map(([x,y],i)=>
        <path key={i} d={`M${x} ${y}Q${x+14} ${y-4} ${x+28} ${y}T${x+56} ${y}`}/>
      )}
    </g>

    {/* Sparkling sea glints */}
    {scatter(36,683,(r,i)=><Glint key={i} x={40+r()*670} y={140+r()*760} color={night?(i%3?'#9be8ff':'#ffe28a'):'#ffffff'} r={r()*3.2+1} delay={-r()*4}/>)}

    {/* Little sailing boats & motorboats with foam wakes */}
    {[[378,288,12],[542,410,-14],[202,556,16],[408,712,-10]].map(([x,y,rot],i)=><g key={i} transform={`translate(${x} ${y}) rotate(${rot})`} className="sea-boat">
      <path d="M-34 6Q-18 4 -4 2M-30 10Q-16 8 -2 5" stroke="#ffffff" strokeOpacity={night?.36:.65} strokeWidth="1.4" strokeLinecap="round" fill="none"/>
      <path d="M-12 2L14 1L9 7H-9Z" fill={i%2?'#d95840':'#f7f1e3'}/>
      <path d="M-8 1L10 1L7 4H-6Z" fill="#fff9eb"/>
      {i%2===0?<path d="M0 1V-14L9 -2Z" fill="#fff8e8" stroke="#d4c19e" strokeWidth=".6"/>
        :<rect x="-3" y="-4" width="8" height="5" rx="1.2" fill="#3a6a8c"/>}
    </g>)}
  </svg>
})

// Free-roaming pan & pinch/wheel zoom over the spacious 10-island archipelago.
function useRoaming(area) {
  const ref=useRef(), contacts=useRef(new Map()), pos=useRef({x:0,y:0,k:1}), moved=useRef(false)
  const [away,setAway]=useState(false)
  const start=useRef({})
  function transform({x,y,k}){
    if(!ref.current)return
    k=Math.min(1.85,Math.max(.72,k))
    const win=ref.current.parentElement
    const pw=ref.current.clientWidth, ph=ref.current.clientHeight
    const vw=win.clientWidth, vh=win.clientHeight
    const maxX=Math.max(40,(pw*k - vw)/2 + 32)
    const maxY=Math.max(40,(ph*k - vh)/2 + 32)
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
    const a=start.current,p=sample(), k=Math.max(.72,Math.min(1.85,a.old.k*p.d/a.d))
    if(!moved.current&&Math.hypot(p.x-a.x,p.y-a.y)<5&&p.d===1)return
    moved.current=true
    transform({x:p.x+(a.old.x-a.x)*k/a.old.k,y:p.y+(a.old.y-a.y)*k/a.old.k,k})
  }
  function wheel(e){
    const p=point(e), {x,y,k}=pos.current, s=Math.max(.72,Math.min(1.85,k*Math.exp(-e.deltaY*.002)))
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
        <Dots step={4}/><span className="text-xs text-[#ffe3a3]">{step+1} / 3</span>
      </div>
      <h2 className="heading">{['你的灯塔，你来掌灯','让一只纸船替你问好','星海已为你点亮'][step]}</h2>
      {step<2?<button className="text-start" ref={btn}>
        <span className="block my-3 text-[14px] leading-6 text-[#d6e9f2]">{step===0?'点击海图顶部的灯塔开关，可随时放下或收起木栈桥。不想被打扰时，一键隐身。':'自由滑动探索这片海域的 10 座海岛，每天可放 5 只顺风纸船礼貌打招呼。'}</span>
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
    <p className="note mt-2">{map?'符合条件的岛屿会在海图上亮起':'星球上只显示符合条件的岛友'}</p>
    <h3 className="my-4">同频度</h3>
    <div className="filter-choices">{[0,85,90].map(n=><button key={n} aria-pressed={draft.score===n} onClick={()=>setDraft({...draft,score:n})}>{n?n+'% 以上':'不限'}</button>)}</div>
    <h3 className="my-4">灯塔心情色</h3>
    <div className="filter-choices mood-grid">{moods.map((name,i)=><button key={name} aria-pressed={draft.mood===i} onClick={()=>setDraft({...draft,mood:draft.mood===i?null:i})}><i className="gem" style={{color:colors[i]}}/>{name}</button>)}</div>
    <div className="mt-6 flex items-center gap-3"><button className="soft-btn flex-1" onClick={()=>apply(freshFilter)}>重置</button><button className="primary !w-2/3" onClick={()=>apply(draft)}>{map?'查看海图':'查看星海'}<Check size={18}/></button></div>
  </div>
}

export function OceanMap({backHome,me,neighbors,lit,toggle,area,changeArea,open,boats,filter,guide,finish}){
  const [stream,choose]=useState(0),[step,setStep]=useState(0)
  const [weather,setWeather]=useState('sunny')
  const {ref,away,reset,handlers}=useRoaming(area)
  const timer=useRef(),[refreshing,setRefreshing]=useState(false)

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

  const activeFilter=!!filter.score||filter.mood!==null
  const matches=p=>(stream===0||p.streams.includes(stream))&&(!activeFilter||p.score>=filter.score&&(filter.mood===null||p.mood===filter.mood))
  const userIsles=neighbors.slice(0,8)
  const nodes=[...userIsles,...campgrounds].slice(0,10)
  const coords=locations[area%locations.length]
  const visibleCount=nodes.filter(Boolean).length
  const empty=nodes.every(p=>!p||!matches(p))
  const stage=guide?step:-1
  const inert=guide?'':undefined
  const meta=weatherMeta[weather]

  return <section className={`ocean weather-${weather} flex-1 min-h-0 relative flex flex-col stage-${stage}`} aria-label="荧光星海群岛地图" data-weather={weather}>
    <ArchipelagoSky weather={weather}/>
    <div inert={inert} className="map-head flex items-center justify-between relative z-[4]">
      <button className="light-switch" onClick={toggle} aria-pressed={lit} aria-label={lit?'灯亮 · 放下栈桥（欢迎靠岸）':'熄灯 · 收起栈桥（勿扰隐身）'}>
        <MiniLighthouseIcon lit={lit} size={20}/>
        {lit?'灯亮 · 放下栈桥':'熄灯 · 收起栈桥'}<i className="switch"/>
      </button>
      <div className="flex items-center gap-2">
        <button className="quota" onClick={()=>open('quota')} aria-label={`今日顺风纸船 ${boats}/5`}><Sailboat size={17}/><span dir="ltr">{boats}<small>/5</small></span></button>
        <button className={'circle-btn '+(activeFilter?'filtered':'')} aria-label="筛选海岛" onClick={()=>open('filters')}><Filter size={16}/></button>
      </div>
    </div>
    <div className="currents relative z-[4]" inert={inert} onWheel={e=>{
      if(Math.abs(e.deltaY)>Math.abs(e.deltaX))e.currentTarget.scrollBy({left:document.dir==='rtl'?-e.deltaY:e.deltaY})
    }}>
      {streams.map(([Icon,name],i)=><button key={name} onClick={e=>{choose(i);reset();e.currentTarget.scrollIntoView({block:'nearest',inline:'center',behavior:'smooth'})}} aria-pressed={stream===i}>
        <Icon size={14}/>{name}
      </button>)}
    </div>
    <div inert={inert} className="map-window" {...handlers}>
      <div className="env-hud">
        <span className="sea-pill">{seaNames[area%seaNames.length]} · {visibleCount}座海岛</span>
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
            const [x,y,scale=1]=coords[i]||[375,480,1]
            const isFire=!!p.id
            const theme=isFire?null:resolveIslandTheme(p,used)
            if(theme)used.add(theme.key)
            return <button key={`${area}-${p.name}`}
              className={`map-node ${isFire?'fire':'isle'} ${matches(p)?'':'faded'}`}
              aria-label={isFire?p.name+' '+p.count:p.name+' · '+p.score+'%'}
              style={{
                insetInlineStart:x/750*100+'%',
                top:y/960*100+'%',
                '--s':scale,
                animationDelay:`${i*45}ms`
              }}
              onClick={()=>open(p.id||'neighbor',p)}>
              {!isFire?<>
                <DioramaIsland theme={theme} mood={colors[p.mood]} weather={weather} className="node-art"/>
                <span className="map-tag"><i className="gem" style={{color:colors[p.mood]}}/>{p.name}<b>{p.score}%</b></span>
                <span className="hobbies">{p.interests.slice(0,2).map((idx,j)=>{const Icon=interestIcons[idx];return <Icon key={idx} size={12} color={j?'#ffe09e':'#b6fff2'}/>})}</span>
              </>:<>
                <DioramaCampfire tea={p.id==='tea'} weather={weather} className="node-art"/>
                <span className={'map-tag '+p.id}>{p.id==='tea'?<Flower2 size={12}/>:<Flame size={12}/>}{p.name}<b>{p.count}</b></span>
              </>}
            </button>
          })
        })()}
      </div>
      {empty&&<button className="no-hits" onClick={()=>open('filters')}>这片海域暂无匹配 · 调整筛选</button>}
      {refreshing&&<div className="wave" aria-hidden="true"><span>正在驶入新海域…</span></div>}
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
