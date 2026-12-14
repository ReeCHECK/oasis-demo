import React,{useId} from 'react'

function Paint({id,colors,radial=false}){
  const Tag=radial?'radialGradient':'linearGradient'
  return <Tag id={id} {...(radial?{cx:'.32',cy:'.18',r:'.88'}:{x1:'.16',x2:'.83',y2:'1'})}>
    {colors.split(' ').map((c,i,a)=><stop key={i} offset={i/(a.length-1)} stopColor={'#'+c}/>)}
  </Tag>
}
function Star({x,y,r}){
  return <path transform={`translate(${x} ${y}) scale(${r/8})`} d="M0 -9Q1 -1 7 0Q1 1 0 9Q-1 1-7 0Q-1-1 0-9" fill="#fffeed"/>
}
function Sound({id,fill}){
  return <>
    <defs>
      <Paint id={id+'band'} colors="70dbff ffffff 94fff7 2cdcd1 1a75af"/>
      <Paint id={id+'inner'} colors="3ab5d2 2284bf 0a407d 0e629f"/>
      <Paint id={id+'body'} radial colors="ffffff f4ffff a7ecff 51d3de 2578b0"/>
      <Paint id={id+'foam'} colors="c1ffff 39ded2 28babc 1176b4 0f4787"/>
    </defs>
    <g transform="rotate(21 59 57)">
      <path d="M15 60V46C15-5 95-6 95 45V60" stroke={fill('inner')} strokeWidth="11" fill="none"/>
      <path d="M12 59V45C12-9 96-9 96 44V60" stroke={fill('band')} strokeWidth="10" fill="none"/>
      <path d="M10 38C13 12 41-1 65 6" fill="none" stroke="#fff" strokeWidth="2.3" strokeLinecap="round"/>
      <path d="M12 35L17 37M90 35L99 33" stroke="#3399c2" strokeWidth="2"/>
      {[0,1].map(i=><g key={i} transform={i?'translate(109 0) scale(-1 1)':''}>
        <g transform="rotate(-12 24 65)">
          <ellipse cx="26" cy="68" rx="15" ry="24" fill={fill('inner')}/>
          <rect x="19" y="44" width="19" height="49" rx="9" fill={fill('foam')}/>
          <ellipse cx="35" cy="69" rx="7" ry="21" fill={fill('inner')}/>
          <ellipse cx="34" cy="69" rx="4" ry="14" fill="#144985"/>
          <rect x="8" y="44" width="19" height="46" rx="9.5" fill={fill('band')}/>
          <ellipse cx="13" cy="66" rx="11" ry="19" fill={fill('body')}/>
          <path d="M5 65Q6 51 14 50M22 48Q28 49 25 70" fill="none" stroke="#fff" opacity=".82" strokeLinecap="round" strokeWidth="2"/>
        </g>
      </g>)}
      <path d="M47 51v8m6-15v22m6-17v12m6-9v5" stroke="#fff" strokeWidth="3.5" strokeLinecap="round"/>
    </g>
    <Star x={17} y={25} r={6}/><Star x={72} y={94} r={4}/>
  </>
}
function Topics({id,fill}){
  return <>
    <defs>
      <Paint id={id+'rear'} colors="ffd6cf ff99cd b953cb 742bb5"/>
      <Paint id={id+'glass'} radial colors="ffffff fff4ff e2caff b397fb"/>
      <Paint id={id+'hash'} colors="5b35b9 8453e6 f185de"/>
    </defs>
    <g transform="rotate(15 73 65)">
      <rect x="44" y="33" width="61" height="54" rx="20" fill={fill('rear')} stroke="#ffd8fa" strokeOpacity=".5" strokeWidth="1.1"/>
      <path d="M92 80L94 97Q80 93 75 84" fill="#af51cd"/>
      <path d="M80 40H87Q97 41 99 49" stroke="#fff" opacity=".65" strokeWidth="2" fill="none" strokeLinecap="round"/>
    </g>
    <g transform="rotate(-13 41 44)">
      <path d="M15 51Q14 17 41 17H61Q83 17 83 43V55Q82 76 56 76H39Q33 84 18 86L22 70Q15 65 15 51" fill="#8358d9"/>
      <path d="M11 46Q11 14 39 14H56Q80 14 80 39V48Q80 72 52 72H35L18 82L19 65Q11 61 11 46" fill={fill('glass')}/>
      <path d="M15 42Q15 17 40 17H54" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round" opacity=".9"/>
      <path d="M42 28L32 58M58 28L48 58M31 37H63M27 50H59" fill="none" stroke={fill('hash')} strokeLinecap="round" strokeWidth="6.2"/>
    </g>
    <Star x={88} y={15} r={8}/><Star x={8} y={71} r={4}/>
  </>
}
function Fire({id,fill}){
  return <>
    <defs>
      <Paint id={id+'flame'} colors="fff893 ffa337 ff733a f23d58 d92968"/>
      <Paint id={id+'core'} colors="fff892 ffd044 ff8735 ff6737"/>
      <Paint id={id+'heart'} radial colors="ffffff fffecc fff58a"/>
    </defs>
    <g transform="rotate(10 57 55)">
      <path d="M55 99C21 99 5 65 24 39Q25 56 34 56C28 30 55 25 45 0Q80 15 75 46Q85 40 85 28C110 58 92 98 55 99" fill={fill('flame')} stroke="#ffd69c" strokeOpacity=".45" strokeWidth="1.2"/>
      <path d="M55 96C32 96 21 74 31 60Q34 72 43 69C42 48 61 46 58 25Q75 39 66 59Q76 56 79 48C91 75 74 97 55 96" fill={fill('core')}/>
      <path d="M34 56C29 36 56 25 49 7M18 60Q15 77 31 88" fill="none" stroke="#fff6b5" strokeLinecap="round" strokeWidth="3" opacity=".75"/>
      <path d="M57 91C18 72 50 53 56 68C65 52 92 71 57 91" fill={fill('heart')}/>
    </g>
    <Star x={20} y={22} r={6}/><Star x={93} y={19} r={5}/>
  </>
}
function Moon({id,fill}){
  return <>
    <defs>
      <Paint id={id+'moon'} radial colors="ffffff fff9d2 ffdf92 ffa264"/>
      <Paint id={id+'cloud'} radial colors="ffffff edf4ff bbd8ff 8ca9fa"/>
    </defs>
    <path d="M80 14C31-8 0 57 37 84C61 102 101 87 101 55Q88 69 72 60C52 49 57 20 80 14" fill="#6979de"/>
    <path d="M79 12C31-9 1 53 35 79C60 98 96 82 100 52Q87 64 70 55C50 44 57 19 79 12" fill={fill('moon')}/>
    <path d="M27 50Q26 14 64 11" fill="none" stroke="#fffef7" strokeWidth="3" strokeLinecap="round" opacity=".9"/>
    <path d="M17 93C-1 93 0 69 16 69C22 48 48 48 54 71C72 68 76 94 55 94Z" fill={fill('cloud')}/>
    <circle cx="35" cy="74" r="19" fill={fill('cloud')}/>
    <circle cx="17" cy="82" r="12" fill={fill('cloud')}/>
    <Star x={80} y={32} r={11}/><Star x={11} y={45} r={5}/><Star x={100} y={13} r={4}/>
  </>
}
const cards=[
  ['语音速配','3 分钟连麦',Sound,'voice'],
  ['兴趣话题','找到你的同好',Topics,'topics'],
  ['房间热聊','加入篝火房间',Fire,'live'],
  ['树洞','说说心里话',Moon,'journal']
]
export function Shortcuts({go}){
  const id='way'+useId().replaceAll(':','')
  return <div className="shortcuts">
    {cards.map(([name,sub,Art,key])=><button key={key} className={'way-'+key} onClick={()=>go(key)}>
      <b>{name}</b><small>{sub}</small>
      {key==='voice'&&<span>开始匹配</span>}
      {key==='journal'&&<svg className="way-wave" aria-hidden="true" viewBox="0 0 76 20" stroke="white" strokeWidth="1.25" fill="none">
        <path d="M0 10Q9 2 18 10T36 10T54 10T72 10" opacity=".73"/><path d="M0 16Q9 8 18 16T36 16T54 16T72 16" opacity=".34"/>
      </svg>}
      <svg viewBox="0 0 110 104" aria-hidden="true"><Art id={id} fill={k=>'url(#'+id+k+')'}/></svg>
    </button>)}
  </div>
}
