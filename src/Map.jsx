import React,{useState,useRef,useEffect,memo} from 'react'
import {Orbit,Sparkles,Dices,Music2,Flower2,Moon,BookOpen,Camera,Cat,Coffee,Mountain,Stars,Compass,Sailboat,Filter,LocateFixed,ChevronRight,Flame,ArrowRight,Check} from 'lucide-react'
import {Island,Bonfire} from './Island'
import {Glint,Lantern,scatter} from './Sea'
import {Dots} from './Entry'
import {colors,freshFilter,moods} from './data'
import './map.css'

const streams=[
  [Sparkles,'全部洋流'],[Dices,'Ludo & 桌游'],[Music2,'音乐电台'],[Flower2,'女士贝壳湾'],[Moon,'占星与心事']
]
const interestIcons=[Music2,Dices,Stars,Camera,Cat,BookOpen,Coffee,Mountain]
const locations=[
  [[96,63],[283,90],[70,344],[321,354],[277,225],[94,203]],
  [[282,57],[83,93],[321,343],[70,354],[106,224],[290,201]],
  [[106,56],[310,86],[320,358],[69,343],[94,199],[273,221]]
]
const campgrounds=[
  {id:'ludo',streams:[1],name:'深夜 Ludo 4人局',count:'3/4'},
  {id:'tea',streams:[3],name:'女士星夜茶话会',count:'5人'}
]

const Water=memo(function Water(){
  return <svg className="absolute inset-0 w-full h-full" viewBox="0 0 390 550" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <radialGradient id="tidal"><stop stopColor="#2ec4b6" stopOpacity=".32"/><stop offset="1" stopColor="#2ec4b6" stopOpacity="0"/></radialGradient>
      <radialGradient id="kelp"><stop stopColor="#04283e" stopOpacity=".78"/><stop offset="1" stopColor="#021731" stopOpacity="0"/></radialGradient>
    </defs>
    <ellipse cx="0" cy="260" rx="265" ry="99" fill="url(#tidal)"/>
    <ellipse cx="390" cy="120" rx="180" ry="110" fill="url(#tidal)"/>
    <ellipse cx="275" cy="351" rx="160" ry="107" fill="url(#kelp)"/>
    <ellipse cx="176" cy="445" rx="214" ry="110" fill="url(#tidal)"/>
    <g fill="none" stroke="#4cd2c2" opacity=".12" strokeWidth=".7">
      {[0,9,13,20,34,64].map(i=><path key={i} transform={`translate(${-i} ${i})`} d="M-10 340C40 319 4 274 95 269S232 152 146 168S-12 135 -48 84M-27 422Q58 397 104 489T301 543"/>)}
      {[0,9,17,33,44].map(i=><path key={i} transform={`translate(${i} ${-i})`} d="M489 360C368 407 308 278 364 275S369 180 314 182S187 157 210 56C237 -26 307 12 382 -4"/>)}
    </g>
    {scatter(220,649,(r,i)=><ellipse key={i} cx={r()*390} cy={r()*550} rx={r()**6*7+.5} ry={r()*.7+.14} fill={i%4?'#7bfff2':'#ffe5a9'} opacity={r()*.58}/>)}
    {scatter(29,683,(r,i)=><Glint key={i} x={r()*390} y={r()*550} color={i%3?'#81eada':'#ffda83'} r={r()*3.5+.6} delay={-r()*4}/>)}
    {[ [214,113,-12],[31,300,22],[356,256,7],[130,384,-25] ].map(([x,y,rot])=><g key={x} transform={`translate(${x} ${y}) rotate(${rot})`} opacity=".84">
      <path d="M-16 1L-2 -1L2 -8L6 0L17 -1L5 6H-8Z" fill="#fed890"/><path d="M-16 1L17 -1L-8 6Z" fill="#fff3c4"/><path d="M-9 8H7" stroke="#5fcbbd" strokeLinecap="round"/>
    </g>)}
  </svg>
})

// Transform only the map layer. A pinch anchors to the center of the fingers.
function useRoaming(area) {
  const ref=useRef(), contacts=useRef(new Map()), pos=useRef({x:0,y:0,k:1}), moved=useRef(false)
  const [away,setAway]=useState(false)
  const start=useRef({})
  function transform({x,y,k}){
    if(!ref.current)return
    k=Math.min(2.2,Math.max(.84,k))
    const w=ref.current.clientWidth,h=ref.current.clientHeight
    const bound=(n,size)=>Math.max(-size*(k-.47),Math.min(size*(k-.47),n))
    pos.current={x:bound(x,w/2),y:bound(y,h/2),k}
    ref.current.style.transform=`translate3d(${pos.current.x}px,${pos.current.y}px,0) scale(${k})`
    setAway(!!(pos.current.x||pos.current.y||k!==1))
  }
  function reset(){transform({x:0,y:0,k:1})}
  useEffect(()=>{reset()},[area])
  function point(e){
    const rect=ref.current.parentElement.getBoundingClientRect()
    const ratio=ref.current.clientWidth/rect.width
    return {x:(e.clientX-rect.x-rect.width/2)*ratio,y:(e.clientY-rect.y-rect.height/2)*ratio}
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
    const a=start.current,p=sample(), k=Math.max(.84,Math.min(2.2,a.old.k*p.d/a.d))
    if(!moved.current&&Math.hypot(p.x-a.x,p.y-a.y)<5&&p.d===1)return
    moved.current=true
    transform({x:p.x+(a.old.x-a.x)*k/a.old.k,y:p.y+(a.old.y-a.y)*k/a.old.k,k})
  }
  function wheel(e){
    const p=point(e), {x,y,k}=pos.current, s=Math.max(.84,Math.min(2.2,k*Math.exp(-e.deltaY*.002)))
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
        <Dots step={4}/><span className="text-xs text-[#e7cd99]">{step+1} / 3</span>
      </div>
      <h2 className="heading">{['你的灯塔，你来掌灯','让一只纸船替你问好','星海已为你点亮'][step]}</h2>
      {step<2?<button className="text-start" ref={btn}>
        <span className="block my-3 text-[14px] leading-6 text-[#c8dbe6]">{step===0?'点击星球左下角的信号，或海图顶部的灯塔，可随时放下或收起木栈桥。不想被打扰时，一键隐身。':'看到感兴趣的小岛，每天可放 5 只顺风纸船礼貌打招呼。'}</span>
        <span className="flex justify-end gap-1 items-center text-sm text-[#ffd28b] pb-2">下一步<ChevronRight size={16}/></span>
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
  const {ref,away,reset,handlers}=useRoaming(area)
  const timer=useRef(),[refreshing,setRefreshing]=useState(false)
  useEffect(()=>()=>clearTimeout(timer.current),[])
  function refresh(){
    setRefreshing(true)
    timer.current=setTimeout(()=>{changeArea();setRefreshing(false)},530)
  }
  const activeFilter=!!filter.score||filter.mood!==null
  const matches=p=>(stream===0||p.streams.includes(stream))&&(!activeFilter||p.score>=filter.score&&(filter.mood===null||p.mood===filter.mood))
  const nodes=[...neighbors,...campgrounds],coords=locations[area]
  const empty=nodes.every(p=>!p||!matches(p))
  const stage=guide?step:-1
  const inert=guide?'':undefined
  return <section className={'ocean flex-1 min-h-0 relative flex flex-col stage-'+stage} aria-label="荧光星海群岛地图">
    <div inert={inert} className="map-head flex items-center justify-between">
      <button className="light-switch" onClick={toggle} aria-pressed={lit} aria-label={lit?'灯亮 · 放下栈桥（欢迎靠岸）':'熄灯 · 收起栈桥（勿扰隐身）'}>
        {lit?<Lantern className="w-[20px] h-[32px]"/>:<Moon className="mx-0.5" size={17}/>}
        {lit?'灯亮 · 放下栈桥':'熄灯 · 收起栈桥'}<i className="switch"/>
      </button>
      <div className="flex items-center gap-2">
        <button className="quota" onClick={()=>open('quota')} aria-label={`今日顺风纸船 ${boats}/5`}><Sailboat size={17}/><span dir="ltr">{boats}<small>/5</small></span></button>
        <button className={'circle-btn '+(activeFilter?'filtered':'')} aria-label="筛选海岛" onClick={()=>open('filters')}><Filter size={16}/></button>
      </div>
    </div>
    <div className="currents" inert={inert} onWheel={e=>{
      if(Math.abs(e.deltaY)>Math.abs(e.deltaX))e.currentTarget.scrollBy({left:document.dir==='rtl'?-e.deltaY:e.deltaY})
    }}>
      {streams.map(([Icon,name],i)=><button key={name} onClick={e=>{choose(i);reset();e.currentTarget.scrollIntoView({block:'nearest',inline:'center',behavior:'smooth'})}} aria-pressed={stream===i}>
        <Icon size={14}/>{name}
      </button>)}
    </div>
    <div inert={inert} className="map-window" {...handlers}>
      <Water/>
      <div className="map-plane" ref={ref}>
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 390 550" preserveAspectRatio="none" aria-hidden="true">
          {neighbors.map((p,i)=>{
            if(!p)return null
            const [x,y]=coords[i]
            const right=x>195
            const d=i<2
              ? `M195 450C${right?265:125} 315 ${right?132:258} ${y+90} ${x} ${y+15}`
              : `M195 454C${right?268:122} 377 ${right?186:204} ${y-13} ${x} ${y+15}`
            return <g key={p.name} opacity={matches(p)?1:.12}>
              <path d={d} stroke="#67e6d9" strokeWidth="4" strokeOpacity=".13" fill="none"/>
              <path d={d} stroke={p.score>=90?'#ffe194':'#6df9eb'} className="route" strokeWidth="1.45" fill="none" strokeDasharray="4 6" strokeLinecap="round"/>
            </g>
          })}
        </svg>
        {nodes.map((p,i)=>{
          if(!p)return null
          const [x,y]=coords[i]
          return <button key={p.name} className={`map-node ${i<4?'isle':'fire'} ${matches(p)?'':'faded'}`}
            aria-label={p.id?p.name+' '+p.count:p.name+' · '+p.score+'%'}
            style={{insetInlineStart:x/390*100+'%',top:y/550*100+'%'}}
            onClick={()=>open(p.id||'neighbor',p)}>
            {i<4?<>
              <Island variant={p.variant} mood={colors[p.mood]} className="node-art"/>
              <span className="map-tag"><i className="gem" style={{color:colors[p.mood]}}/>{p.name}<b>{p.score}%</b></span>
              <span className="hobbies">{p.interests.slice(0,2).map((idx,j)=>{const Icon=interestIcons[idx];return <Icon key={idx} size={13} color={j?'#eac996':'#a7ede2'}/>})}</span>
            </>:<>
              <Bonfire tea={p.id==='tea'} className="node-art"/>
              <span className={'map-tag '+p.id}>{p.id==='tea'?<Flower2 size={13}/>:<Flame size={13}/>}{p.name}<b>{p.count}</b></span>
            </>}
          </button>
        })}
        <button className="map-node home" onClick={()=>open('own')} aria-label="我的小岛">
          <Island look={me.look} decor={me.decor} lit={lit} docked={!guide&&lit&&(me.dockMode||'open')==='open'} variant={me.social} mood={colors[me.mood]} className="node-art"/>
          <span className="map-tag"><i className="gem" style={{color:lit?colors[me.mood]:'#98b3d1'}}/>{!lit?'勿扰隐身':me.dockMode==='bottle'?'柔光收信':'我的小岛'}</span>
        </button>
      </div>
      {empty&&<button className="no-hits" onClick={()=>open('filters')}>这片海域暂无匹配 · 调整筛选</button>}
      {refreshing&&<div className="wave" aria-hidden="true"/>}
    </div>
    <div inert={inert} className="launch-row">
      {!away&&<button className="circle-btn recenter" onClick={backHome} aria-label="返回同频星海"><Orbit size={18}/></button>}
      {away&&<button className="circle-btn recenter" aria-label="回到我的小岛" onClick={reset}><LocateFixed size={19}/></button>}
      <button className="launch" onClick={()=>open('match')}><Lantern className="h-[30px] w-[20px]"/>一键扬帆速配<ArrowRight size={16} className="rtl:rotate-180"/></button>
      <button className="new-area" onClick={refresh} disabled={refreshing} aria-label="随风换一片海域" title="随风换一片海域"><Compass size={24} strokeWidth="1.55"/>换片海域</button>
    </div>
    {guide&&<Tutorial step={step} advance={()=>setStep(v=>Math.min(2,v+1))} finish={finish}/>}
  </section>
}
