export const colors=['#FFBE54','#56DED0','#7398FF','#FF895D']
export const islandTitles=['篝火派对岛主','星海吟游岛主','灯塔守望岛主','月下漫游岛主']
export const personas=['篝火玩家','音律旅人','深聊守望者','独行漫游者']
export const moods=['想找人热聊','随缘听歌','安静树洞','找人开黑']
export const interests=['音乐歌单','Ludo / 游戏','占星心理','摄影旅行','猫猫萌宠','电影书屋','咖啡美食','运动户外']
export const dockModes=[
  {id:'open',name:'全亮 · 欢迎靠岸',short:'开放靠岸',desc:'放下木栈桥，接收纸船、连麦与篝火邀请'},
  {id:'bottle',name:'柔光 · 只收纸船',short:'柔光收信',desc:'灯塔亮着但收起栈桥，暂不接语音直连，欢迎留纸船'},
  {id:'quiet',name:'熄灯 · 勿扰潜航',short:'勿扰潜航',desc:'隐去灯塔光束与栈桥，仅保留已登岛好友私聊'}
]
export const lightQualities={
  warm:{id:'warm',name:'暖光 · 聚火型',short:'暖光',color:'#FFBE54',hz:'528.0 Hz',desc:'温和而有穿透力的琥珀光束，越外向照亮范围越广，天然吸引热聊与聚会旅人'},
  cool:{id:'cool',name:'冷光 · 星月型',short:'冷光',color:'#73C5FF',hz:'432.0 Hz',desc:'清澈沉静的银蓝光柱，照向遥远海域的知音，适合歌单、树洞与深度对话'},
  pulse:{id:'pulse',name:'脉冲光 · 潮汐型',short:'脉冲光',color:'#56DED0',hz:'639.0 Hz',desc:'随呼吸与心境节律闪烁的双频脉冲，既守护独处边界，又精准捕捉同频信号'}
}
export const beaconSignals=[
  '耳机里在循环海边民谣，欢迎来听',
  '刚泡好一杯热茶，只收一封长纸船',
  'Ludo 差 1 人开局，新手也欢迎上桌',
  '今晚雾色很轻，想找人随便聊聊',
  '正在给树洞写信，勿扰但随时可留言'
]
export const salvageCreatures=[
  {id:'jelly',name:'发光月水母',kind:'海洋生物',lore:'被灯塔微光吸引而来的透明水母，在夜海里会轻轻呼吸发光。'},
  {id:'seahorse',name:'星砂小海马',kind:'海洋生物',lore:'顺着暖流搭在漂流瓶口的小家伙，据说能带来好消息。'},
  {id:'compass',name:'海玻璃罗盘',kind:'海岛道具',lore:'被浪花打磨得温润的琉璃罗盘，永远指向同频的另一座岛。'},
  {id:'conch',name:'回声珊瑚螺',kind:'海岛道具',lore:'凑近耳边能听见远方岛屿昨夜未说完的半首歌。'},
  {id:'crab',name:'背壳邮差蟹',kind:'海洋生物',lore:'背着彩色小贝壳的快递员，常帮迷雾里的旅人捎口信。'}
]
const morseMap={'0':'-----','1':'.----','2':'..---','3':'...--','4':'....-','5':'.....','6':'-....','7':'--...','8':'---..','9':'----.',a:'.-',b:'-...',c:'-.-.',d:'-..',e:'.',f:'..-.',g:'--.',h:'....',i:'..',j:'.---',k:'-.-',l:'.-..',m:'--',n:'-.',o:'---',p:'.--.',q:'--.-',r:'.-.',s:'...',t:'-',u:'..-',v:'...-',w:'.--',x:'-..-',y:'-.--',z:'--..'}
export function encodeMorse(text=''){
  const src=(text||'oasis').trim()
  const tokens=[]
  for(const ch of Array.from(src).slice(0,8)){
    const lower=ch.toLowerCase()
    if(morseMap[lower])tokens.push(morseMap[lower])
    else if(!/\s/.test(ch)){
      const code=ch.charCodeAt(0)
      tokens.push(Array.from({length:3},(_,i)=>((code>>i)&1)?'—':'·').join(''))
    }
  }
  return tokens.join(' ').replaceAll('.','·').replaceAll('-','—')||'· — · ·'
}
export const beaconQuiz=[
  {
    id:'fog',
    title:'迷雾散开时，你想让塔顶发出怎样的光迎接经过的船？',
    options:[
      {label:'明亮炽热的篝火暖光，越远越好',hint:'暖光 · 外向度 +16 · 活力 +10',light:'warm',extro:16,delta:[4,2,10,-2,0]},
      {label:'随潮汐节律闪烁的脉冲光波',hint:'脉冲光 · 外向度 +8 · 想象 +10',light:'pulse',extro:8,delta:[2,4,2,4,10]},
      {label:'清澈安静的冷光，只照给有缘人',hint:'冷光 · 沉静度 +10 · 自在 +10',light:'cool',extro:2,delta:[6,0,-4,10,4]}
    ]
  },
  {
    id:'bottle',
    title:'一只带着摩斯光语与小生物的漂流瓶漂到岸边，你会？',
    options:[
      {label:'立刻发射探照灯回应并放出小船',hint:'暖光 · 外向度 +14 · 共情 +10',light:'warm',extro:14,delta:[10,4,4,0,0]},
      {label:'捞起小海马，发一串脉冲暗号探听',hint:'脉冲光 · 外向度 +10 · 好奇 +10',light:'pulse',extro:10,delta:[2,10,2,2,4]},
      {label:'收下贝壳罗盘，夜深写封慢回信',hint:'冷光 · 沉静度 +8 · 自在 +8',light:'cool',extro:3,delta:[4,2,-2,8,6]}
    ]
  },
  {
    id:'watch',
    title:'如果要建一条多岛共振的语音赫兹频道，你更偏爱哪种距离？',
    options:[
      {label:'敞开热闹频道，先辐散认识更多岛主',hint:'暖光 · 外向度 +16 · 活力 +8',light:'warm',extro:16,delta:[0,8,8,0,2]},
      {label:'3-4 座同频岛屿，边听歌边轻声陪伴',hint:'脉冲光 · 外向度 +9 · 共情 +8',light:'pulse',extro:9,delta:[8,2,0,4,8]},
      {label:'1 对 1 隐秘频道，在深夜安静守灯',hint:'冷光 · 沉静度 +10 · 自在 +10',light:'cool',extro:2,delta:[4,0,-2,10,4]}
    ]
  }
]
const traitBase=[[72,75,96,54,65],[87,68,66,79,94],[97,63,51,70,84],[69,82,52,97,74]]
const traitAffinity=[4,2,4,1,0,0,3,2]
export const traitNames=['共情','好奇','活力','自在','想象']
export function radarValues(me){
  const base=traitBase[me.social??1]||traitBase[1]
  const cal=Array.isArray(me.calibration)?me.calibration:[0,0,0,0,0]
  return base.map((value,i)=>{
    const affinityBoost=me.interests.filter(id=>traitAffinity[id]===i).length*6
    return Math.max(32,Math.min(100,value+affinityBoost+(cal[i]||0)))
  })
}
const badgeMatrix=[
  ['炽热篝火波段','擅长用笑声和开局把陌生人迅速拉近'],
  ['星海留声机波段','习惯先从一首歌或一件小事听懂彼此节奏'],
  ['深夜守望者波段','擅长承接细腻情绪，把慢聊留给真正同频的人'],
  ['月光漫游波段','享受独立自洽，偶尔靠岸交换一封有温度的信']
]
export function beaconBadge(me){
  const vals=radarValues(me)
  const topIdx=vals.indexOf(Math.max(...vals))
  const [wave,note]=badgeMatrix[me.social??1]||badgeMatrix[1]
  return {wave,note,topTrait:traitNames[topIdx],topScore:vals[topIdx]}
}
export function lighthouseSpec(me){
  const defaultType=['warm','pulse','cool','cool'][me?.social??1]||'pulse'
  const tally={warm:0,cool:0,pulse:0}
  const ans=me?.quizAnswers||{}
  let extroBoost=0
  beaconQuiz.forEach(q=>{
    const pick=ans[q.id]
    if(pick!=null&&q.options[pick]){
      const o=q.options[pick]
      tally[o.light]++
      extroBoost+=o.extro
    }
  })
  const hasQuiz=Object.keys(ans).length>0
  const lightType=me?.lightType||(hasQuiz?Object.entries(tally).sort((a,b)=>b[1]-a[1])[0][0]:defaultType)
  const q=lightQualities[lightType]||lightQualities.pulse
  const baseExtro=[56,42,32,26][me?.social??1]??40
  const luminosity=Math.min(98,Math.max(46,baseExtro+extroBoost+(me?.dockMode==='quiet'?-16:0)))
  const rangeNm=Math.round(14+luminosity*0.26)
  const reachCount=Math.max(6,Math.round(luminosity*0.28))
  return {
    ...q,
    luminosity,
    rangeNm,
    reachCount,
    extroLevel:luminosity>=78?'高外向强光':luminosity>=62?'柔和中广光':'沉静聚光',
    morse:encodeMorse(me?.signal||q.short)
  }
}
export function effectiveDockMode(me,lit=true){
  if(!lit)return 'quiet'
  return me?.dockMode==='bottle'?'bottle':'open'
}
export function neighborSignal(person,i=0){
  const byMood=[
    '今晚想热闹聊聊，栈桥灯还亮着',
    '在听海岸民谣，欢迎顺风来一局歌单共鸣',
    '守在树洞旁，随时可以丢一只慢热纸船',
    'Ludo 棋盘摆好了，等你补齐最后一席'
  ]
  const idx=((person?.look?.seed??i)+(person?.mood??0))%beaconSignals.length
  return person?.mood!=null?(idx%2===0?byMood[person.mood]:beaconSignals[idx]):beaconSignals[0]
}
export function explainResonance(me,person){
  const reasons=[]
  const shared=person.interests.filter(id=>me.interests.includes(id))
  const mySpec=lighthouseSpec(me)
  if(person.channelHz===mySpec.hz)reasons.push({tag:`频道共振 ${person.channelHz}`,detail:'你们的灯塔赫兹处于同一频道'})
  if(person.mood===me.mood)reasons.push({tag:'灯塔同波段',detail:moods[person.mood]+' · 此时心境一致'})
  if(shared.length)reasons.push({tag:`共同信物 ×${shared.length}`,detail:shared.map(i=>interests[i]).join('、')})
  if(reasons.length<2){
    const badge=beaconBadge(me)
    reasons.push({tag:`${lightQualities[person.lightType||'pulse'].short} × ${mySpec.short}`,detail:`${badge.topTrait}频谱(${badge.topScore}) 与对方形成互补光圈`})
  }
  if(person.trusted&&reasons.length<3)reasons.push({tag:'高信誉守灯人',detail:'绿洲守护认证 · 历史零打扰'})
  return reasons.slice(0,3)
}
export const blankProfile={name:'星野',look:{gender:'女',skin:1,outfit:0,hat:3,item:0},guard:true,social:null,mood:null,interests:[],dockMode:'open',lightType:null,signal:'',calibration:[0,0,0,0,0],quizAnswers:{},salvaged:[]}
export const demoProfile={...blankProfile,social:1,interests:[0,3,4],mood:1,signal:'耳机里在循环海边民谣，欢迎来听',salvaged:['jelly']}
export const freshFilter={score:0,mood:null}

const neighbors=[
  ['Layla','女',1,[0,4,2],1,2,1,0,1,88,[2,3]],
  ['Noah','男',0,[1,7,3],2,1,2,3,3,85,[1]],
  ['Luna','女',2,[2,5,6],0,0,0,1,2,82,[3,4]],
  ['Kai','男',3,[3,0,7],3,3,0,2,0,80,[2,4]],
  ['Amal','女',0,[1,3,5],2,1,0,3,3,90,[1,3]],
  ['Rio','男',1,[0,7,6],1,3,0,0,1,84,[2]],
  ['Nora','女',2,[5,6,4],1,2,1,2,0,87,[3,4]],
  ['Yuki','女',3,[2,3,4],0,0,2,1,2,82,[4]],
  ['Mira','女',3,[7,0,4],2,1,2,2,1,83,[2,3]],
  ['Zayd','男',2,[5,2,6],2,3,1,1,2,87,[4]],
  ['Sana','女',0,[1,6,5],3,2,1,3,3,82,[1,3]],
  ['Ari','男',1,[0,3,1],1,1,0,0,0,88,[2,1]],
  ['浅夏','女',3,[4,6,0],0,3,1,2,1,84,[2,3]],
  ['月光邮局','女',2,[2,3,0],2,0,3,0,2,85,[3,4]],
  ['小屿','男',2,[3,1,7],1,3,0,3,2,86,[1,4]],
  ['晚风','男',1,[0,7,4],0,3,2,0,1,87,[2]],
  ['橘子海','女',3,[3,5,4],0,3,0,2,2,89,[2,3]],
  ['弦外音','男',1,[0,1,5],2,3,2,0,1,85,[1,2]],
  ['岛屿来信','女',0,[0,4,1],1,2,3,3,3,80,[1,3]],
  ['落日航线','男',2,[2,5,6],3,1,1,1,2,85,[4]],
  ['云朵','女',0,[1,3,5],1,3,0,2,0,83,[1,3]],
  ['Kiki','女',0,[1,0,5],2,1,2,3,3,86,[1,3]],
  ['南风','男',3,[7,3,6],1,0,3,1,0,85,[4]],
  ['七月蓝','女',1,[0,2,7],2,2,1,0,1,83,[2,3]],
  ['海盐','女',2,[5,4,1],0,1,2,3,2,89,[1,4]],
  ['Ezra','男',3,[3,2,1],2,1,0,3,3,85,[4]],
  ['眠','女',2,[2,5,4],0,3,3,2,0,86,[3,4]]
]
export function discover(me) {
  const cal=Array.isArray(me.calibration)?me.calibration:[0,0,0,0,0]
  const calBump=cal.some(Boolean)?1:0
  const ltypes=['warm','pulse','cool','cool']
  return neighbors.map(([name,gender,social,likes,skin,hat,outfit,item,mood,base,streams],i)=>{
    const lt=ltypes[social]||'pulse'
    const q=lightQualities[lt]
    const lum=social===0?86:social===1?74:social===2?62:54
    const sig=neighborSignal({look:{seed:i},mood},i)
    return {
      name,look:{gender,skin,hat,outfit,item,style:i%3,seed:i},interests:likes,persona:personas[social],mood,streams,variant:i%6,
      score:Math.min(99,base+likes.filter(v=>me.interests.includes(v)).length*3+(me.social===social?2:0)+(me.mood===mood?1:0)+calBump),
      trusted:![2,3,5,8,9].includes(i),
      dockMode:i%7===4?'bottle':'open',
      lightType:lt,
      luminosity:lum,
      rangeNm:Math.round(14+lum*0.26),
      channelHz:q.hz,
      signal:sig,
      morse:encodeMorse(sig)
    }
  })
}
export function dateKey(){
  const d=new Date()
  return [d.getFullYear(),d.getMonth()+1,d.getDate()].join('-')
}
export function read(key,fallback){
  try { return JSON.parse(localStorage.getItem('oasis-'+key))??fallback }
  catch {return fallback}
}
export function save(key,value){
  try {localStorage.setItem('oasis-'+key,JSON.stringify(value));return true}
  catch {return false}
}
