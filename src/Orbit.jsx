import React,{memo,useEffect,useRef} from 'react'
import {scatter,Stars,Glint} from './Sea'
import {Music2,AudioLines,Sparkles} from 'lucide-react'

const TAU=Math.PI*2
const SeaGlass=memo(function SeaGlass(){
  return <svg viewBox="0 0 390 332" className="sea-glass" aria-hidden="true">
    <defs>
      <radialGradient id="aura"><stop stopColor="#1c749e" stopOpacity=".75"/><stop stopColor="#125872" offset=".62" stopOpacity=".42"/><stop stopColor="#0d294a" offset="1" stopOpacity="0"/></radialGradient>
      <radialGradient id="oceanPearl" cx=".38" cy=".28" r=".78">
        <stop stopColor="#264b78"/><stop offset=".42" stopColor="#122949"/><stop offset=".78" stopColor="#0f3c5c"/><stop offset=".93" stopColor="#187283"/><stop offset="1" stopColor="#42e0cf"/>
      </radialGradient>
      <radialGradient id="orbRim" cx=".5" cy=".5" r=".5"><stop offset=".72" stopColor="#65b8ff" stopOpacity="0"/><stop offset=".94" stopColor="#72e8e0" stopOpacity=".16"/><stop offset="1" stopColor="#b2fff7" stopOpacity=".58"/></radialGradient>
      <linearGradient id="orbHighlight" x1="0" y1="0" x2=".8" y2=".9"><stop stopColor="#ffffff" stopOpacity=".36"/><stop offset=".45" stopColor="#8ef8ee" stopOpacity=".08"/><stop offset="1" stopColor="#8ef8ee" stopOpacity="0"/></linearGradient>
      <linearGradient id="surf" x2=".76" y2=".8"><stop stopColor="#a8fff7"/><stop offset=".47" stopColor="#5edce8" stopOpacity=".18"/><stop offset="1" stopColor="#9c9eff"/></linearGradient>
      <linearGradient id="wake"><stop stopColor="#94fcee" stopOpacity=".05"/><stop offset=".55" stopColor="#6de5ed" stopOpacity=".75"/><stop offset="1" stopColor="#85fbdf" stopOpacity=".03"/></linearGradient>
      <clipPath id="pool"><circle cx="195" cy="166" r="146"/></clipPath>
    </defs>
    <ellipse cx="195" cy="167" rx="212" ry="168" fill="url(#aura)" opacity=".82"/>
    <Stars n={135} height={332} seed={234}/>
    <g transform="rotate(-20 195 166)" fill="none">
      <ellipse cx="195" cy="166" rx="195" ry="56" stroke="#8bfff7" strokeOpacity=".42" strokeWidth=".8"/>
      <ellipse cx="195" cy="166" rx="204" ry="63" stroke="#9eeada" strokeOpacity=".34" strokeDasharray="2 6"/>
    </g>
    <circle cx="195" cy="166" r="146" fill="url(#oceanPearl)" opacity=".96"/>
    <g clipPath="url(#pool)">
      <ellipse cx="145" cy="108" rx="96" ry="56" transform="rotate(-22 145 108)" fill="url(#orbHighlight)"/>
      <g transform="rotate(-19 195 166)">
        {[-2,-1,0,1,2].map(n=><ellipse key={n} cx="195" cy={166+n*54} rx={Math.sqrt(Math.max(1,146**2-(n*55)**2))} ry={28-Math.abs(n)*5} stroke="#72d9f2" strokeWidth=".55" opacity=".16" fill="none"/>)}
        {[37,105,138].map(r=><ellipse key={r} cx="195" cy="166" rx={r} ry="146" stroke="#94aff2" strokeWidth=".6" opacity=".16" fill="none"/>)}
        <path d="M0 166H390M195 0V332" stroke="#7dc5eb" strokeWidth=".65" opacity=".13"/>
      </g>
      <g fill="none" stroke="url(#surf)" strokeWidth=".65">
        {Array.from({length:24},(_,i)=><path key={i} d={'M38 '+(98-i*1.8)+'C105 '+(96-i*3)+' 90 '+(308-i*4)+' 205 '+(276-i*2.4)+'S287 '+(191+i*3)+' 371 '+(208+i)} opacity={.04+i*.005}/>)}
      </g>
      {scatter(760,709,(r,i)=>{
        const x=35+r()*320,y=187+Math.sin(x/57+4.7)*95+(r()+r()-1)*48
        return <circle key={i} cx={x} cy={y} r={.22+r()**3} opacity={r()*.62} fill={x<237?'#6bfff0':'#b0b4ff'}/>
      })}
      <Stars n={175} height={328} seed={3280}/>
      <circle cx="195" cy="166" r="146" fill="url(#orbRim)"/>
    </g>
    <circle cx="195" cy="166" r="146" fill="none" stroke="url(#surf)" strokeOpacity=".82" strokeWidth="1.2"/>
    <g transform="rotate(-20 195 166)" fill="none">
      <path d="M0 166a195 56 0 0 0 390 0" stroke="url(#wake)" strokeWidth="1"/>
      <path d="M-8 166a204 63 0 0 0 408 0" stroke="url(#wake)" strokeWidth=".85" strokeDasharray="1 6"/>
      {scatter(210,10,(r,i)=>{
        const a=r()*Math.PI
        return <circle key={i} cx={195+196*Math.cos(a)} cy={166+56*Math.sin(a)+(r()-.5)*9} r={.25+r()*.7} opacity={r()*.72} fill="#88fff2"/>
      })}
    </g>
    <g transform="translate(341 140) rotate(-23)" className="orbit-boat">
      <path d="M-13 -3L-4 0L2-9L6 0L14-3L6 5H-6Z" fill="#fff5cc"/>
      <path d="M-13-3L0 1L14-3L5 5L-6 5Z" fill="#ffbe73"/><path d="M2-9L6-1L0 1Z" fill="#ffdf8f"/><path d="M-13-3L0 1L-6 5Z" fill="#fff0b8"/>
    </g>
    <Glint x={65} y={233} r={5}/><Glint x={294} y={46} r={4} delay={-1}/><Glint x={31} y={93} r={3}/><Glint x={97} y={69} r={5} color="#affffb"/>
  </svg>
})

const hues=['#74f8e3','#ffab9d','#b2afff','#86dcff','#ffd88e','#ffb2d2']
const lanes=[4,6,7,6,4]
const tags={
  Layla:'民谣',Mira:'新人',Noah:'桌游搭子',Luna:'深夜电台',Kai:'摄影',Yuki:'观星',
  橘子海:'新人',岛屿来信:'新人',弦外音:'弹吉他',七月蓝:'新人',南风:'夜跑',
}
function layout(users){
  // Place the best match near the viewer, then stagger nearby longitudes.
  const people=users.slice()
  let top=0
  people.forEach((p,i)=>{if(p.score>people[top].score)top=i})
  if(people.length>10)[people[10],people[top]]=[people[top],people[10]]
  const result=[]
  let i=0
  const bands=people.length===1?[1]:people.length<=4?[2,2]:people.length<=8?[2,3,3]:people.length<=14?[2,3,4,3,2]:lanes
  // Interleave sparse filter results so the globe doesn't fill from one pole.
  const slots=bands.flatMap((n,row)=>Array.from({length:n},(_,j)=>({n,row,j})))
  if(people.length<slots.length)slots.sort((a,b)=>Math.min(a.j,a.n-a.j)-Math.min(b.j,b.n-b.j))
  for(const {n,row,j} of slots){
    if(i>=people.length)break
    const p=people[i],phi=bands.length===5?[-.82,-.41,0,.4,.84][row]:(row-(bands.length-1)/2)*.56
    const a=TAU*(j+(n%2?0:.475))/n+(row%2?.08:-.04)
    const tag=Math.abs(phi)>.75?null:p===people[people.length>10?10:top]?p.score+'% 同频':tags[p.name]
    result.push({p,tag,a,phi,color:hues[(i*5+row)%6]})
    i++
  }
  return result
}
export function Orbit({users,open,paused,shift}){
  const ref=useRef(),gesture=useRef({}),angle=useRef(0),spin=useRef(0),lastShift=useRef(shift)
  const points=layout(users)
  const key=users.map(p=>p.name+p.score).join('|')
  useEffect(()=>{
    if(lastShift.current!==shift){spin.current=1.03;lastShift.current=shift}
    const root=ref.current
    const nodes=Array.from(root.querySelectorAll('.drifter'))
    let frame,time=0,seen=true
    const motion=!matchMedia('(prefers-reduced-motion: reduce)').matches
    const observer=new IntersectionObserver(entries=>{seen=entries[0].isIntersecting})
    observer.observe(root)
    function draw(t){
      const dt=Math.min(50,t-time)
      time=t
      if(!seen)return
      if(!paused&&!gesture.current.down){
        const amount=spin.current*(1-Math.exp(-dt/215))
        angle.current+=amount+(motion&&t>(gesture.current.rest||0)?dt*.000038:0)
        spin.current-=amount
      }
      const positions=points.map(({a,phi,tag,p},i)=>{
        const b=a+angle.current,z=Math.cos(b)*Math.cos(phi)
        const x=195+129*Math.sin(b)*Math.cos(phi),y=166+126*Math.sin(phi)+z*3+Math.cos(b*2+phi*4)*(Math.abs(phi)>.75?3:9)
        const size=.76+.24*z
        return {i,x,y,z,size,w:Math.max(25,p.name.length*7,tag?30:0)*size+6}
      }).sort((a,b)=>b.z-a.z)
      const shown=[]
      for(const pos of positions){
        const {i,x,y,z,size,w}=pos,node=nodes[i]
        const hide=shown.some(s=>Math.abs(s.x-x)<s.w+w && (Math.abs(s.y-y)<43||
          (Math.abs(s.y-y)<33*(s.size+size) && points[y<s.y?i:s.i].tag)))
        if(!hide)shown.push(pos)
        node.style.transform='translate(-50%,-50%) scale('+size+')'
        node.style.left=x/3.9+'%'
        node.style.top=y/3.32+'%'
        node.style.opacity=hide?0:Math.min(1,.74+z*.48)
        node.style.pointerEvents=hide?'none':''
        if(node.tabIndex!==(hide?-1:0)){
          node.tabIndex=hide?-1:0
          node.setAttribute('aria-hidden',hide)
        }
      }
    }
    function tick(t){
      if(!time||t-time>30)draw(t)
      frame=requestAnimationFrame(tick)
    }
    draw(performance.now())
    if(!paused)frame=requestAnimationFrame(tick)
    return ()=>{observer.disconnect();cancelAnimationFrame(frame)}
  },[key,paused,shift])
  function start(e){
    if(e.button!==0)return
    spin.current=0
    gesture.current={down:true,x:e.clientX,y:e.clientY,angle:angle.current,rest:Infinity}
  }
  function move(e){
    const g=gesture.current
    if(!g.down)return
    const dx=e.clientX-g.x
    if(!g.drag&&Math.abs(dx)<6)return
    g.drag=true
    e.currentTarget.setPointerCapture(e.pointerId)
    angle.current=g.angle+dx/ref.current.getBoundingClientRect().width*4
  }
  function stop(){
    const g=gesture.current
    g.down=false
    g.rest=performance.now()+3000
  }
  return <div ref={ref} className="orbit" dir="ltr" aria-label="同频星海，左右拖动旋转" role="group" onPointerDown={start} onPointerMove={move} onPointerUp={stop} onPointerCancel={stop}>
    <SeaGlass/>
    {points.map(({p,tag,color})=><button key={p.name} className="drifter" style={{'--star':tag?.includes('%')?hues[0]:color}}
      onClick={e=>{if(!e.detail||!gesture.current.drag)open('neighbor',p)}}
      aria-label={p.name+' · '+p.score+'% 同频 '+(tag||'')}>
      <b>{p.name}</b><i/>
      {tag&&<span>{tag.includes('%')?<AudioLines size={11}/>:tag==='新人'?<Sparkles size={10}/>:tag==='弹吉他'?<Music2 size={10}/>:null}{tag}</span>}
    </button>)}
  </div>
}
