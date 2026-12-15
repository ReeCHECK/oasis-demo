import { interests } from './data.js'

export const reward = 10
export const audiences = {
  sea: '全部海域可见',
  current: '仅同频洋流可见',
  friends: '仅登岛好友可见',
  private: '仅自己可见',
}
export const themes = {
  ludo: {name:'Ludo 局', tag:'Ludo寻队友', title:'深夜 Ludo 四人局'},
  chat: {name:'闲聊局', tag:'海边闲聊', title:'今天有什么小确幸？'},
  women: {name:'仅限女士局', tag:'女士慢生活湾', title:'女士星夜茶话会'},
}
export const records = [
  {title:'落日拨弦', sound:'乌德琴 · 海岸民谣'},
  {title:'零点栈桥', sound:'木吉他 · 夜海轻音'},
  {title:'靛蓝初晓', sound:'弦乐 · 清晨小调'},
]
export const goods = [
  {title:'阿拉伯咖啡壶', art:9}, {title:'旅行相机', art:3}, {title:'小狐狸摆件', art:10},
]
export const tribes = [
  {name:'乌德琴与民谣岛', count:1286, line:'分享一首适合海边的歌', art:8, mood:1},
  {name:'桌游玩家公社', count:968, line:'找队友，也聊桌游里的趣事', art:1, mood:3},
  {name:'星象研究所', count:736, line:'今晚你认出了哪颗星？', art:2, mood:2},
  {name:'女士慢生活湾', count:582, line:'一壶薄荷茶，交换生活小事', art:6, mood:0, women:true},
]

// Formats control rendering. A topic is optional and keeps its publication-time name.
export const formats = {
  photo:'图文',video:'视频',text:'纯文字',voice:'语音',music:'歌单',goods:'好物',journal:'手账',camp:'篝火'
}
export const topics = [
  {id:'daily',name:'日常碎片'}, {id:'pair',name:'双人成行'},
  {id:'photo',name:'摄影分享',aliases:['随手拍']}, {id:'music',name:'听见好音乐',aliases:['海岛歌单'],tribe:0},
  {id:'food',name:'今天吃什么'}, {id:'walk',name:'城市漫步'},
  {id:'radio',name:'深夜电台',aliases:['海风语音'],tribe:0},
  {id:'thought',name:'星夜树洞',aliases:['心情手账'],tribe:2},
  {id:'objects',name:'岛上好物'}, {id:'ludo',name:'Ludo寻队友',tribe:1},
  {id:'talk',name:'海边闲聊'}, {id:'slow',name:'女士慢生活湾',tribe:3},
  {id:'sky',name:'星空观测',tribe:2}, {id:'summer',name:'夏日限定',disabled:true}
]
export function activeTopic(id){return topics.find(t=>t.id===id&&!t.disabled)}
export const waitLeft = time => Math.max(0,Math.ceil(((time||0)+30000-Date.now())/1000))
export function commentDate(ms){
  const d=new Date(ms),today=new Date()
  const day=v=>Date.UTC(v.getFullYear(),v.getMonth(),v.getDate())
  const diff=(day(today)-day(d))/86400000
  const clock=d.toLocaleTimeString(undefined,{hour:'2-digit',minute:'2-digit'})
  if(diff<1)return clock
  const date=diff===1?'昨天':diff<7?'周'+'日一二三四五六'[d.getDay()]:
    [d.getDate(),d.getMonth()+1].map(n=>String(n).padStart(2,'0')).join('/')+(today.getFullYear()!==d.getFullYear()?'/'+d.getFullYear():'')
  return date+' '+clock
}
const examples = [
  {id:'coast',type:'photo',author:12,topic:'摄影分享',time:'刚刚',shells:128,images:[0,1,2],
    text:'沿着海岸线走了三公里，刚好赶上日落。\n把今天最喜欢的三帧海，送给你。',
    notes:[[3,'第二张的灯塔在哪里？'],[7,'想把最后一张设成壁纸！'],[4,'好想去海边走走。']]},
  {id:'pier',type:'voice', author:0, topic:'深夜电台', time:'2 分钟前', shells:36, tribe:0,
    text:'闭上眼睛，听听栈桥下的浪花。退潮的时候，还能听见小石子滚动的声音。',
    notes:[[6,'听见了，好像真的坐在栈桥上。'],[2,'我也喜欢退潮的声音，晚安。']]},
  {id:'crossing',type:'video',author:3,topic:'随手拍',time:'5 分钟前',shells:57,video:{scene:0,duration:6},
    text:'等到最后一束光，帆船也要回家了。',notes:[[0,'有种坐在船上的感觉。']]},
  {id:'letter',type:'text',author:12,time:'7 分钟前',shells:0,
    text:'今天没有按原路回家。\n穿过巷口的小花店，\n听见有人在练琴，\n同一小节，反反复复。\n我在门口站了一会儿，\n等他终于弹对了才走。'},
  {id:'vinyl',type:'music', author:5, topic:'海岛歌单', time:'8 分钟前', shells:28, tribe:0,
    variant:0, text:'想把今天的落日，放进你的耳机里。',
    notes:[[0,'前奏很像我那把旧琴的声音。']]},
  {id:'dice',type:'camp', theme:'ludo', author:1,time:'12 分钟前', shells:19, joined:3, tribe:1,
    text:'最后一个空位留给你。新手也欢迎！',
    notes:[[4,'刚下班，我来！']]},
  {id:'star',type:'journal', sticker:2, mood:2, author:2, topic:'星夜树洞', time:'26 分钟前', shells:42, tribe:2,
    text:'今晚第一次认出了天琴座。\n原来有些星星，等眼睛习惯了黑暗，才会慢慢出现。',
    notes:[[7,'我在阳台上也找到了织女星。']]},
  {id:'bluehour',type:'photo',own:true,topic:'城市漫步',time:'32 分钟前',shells:18,images:[1,2,0,3],
    text:'散步回来的路上，收集了几种蓝。',notes:[[5,'下次一起等灯塔亮起来吧。',3],[2,'我喜欢海面上的月光。',20]]},
  {id:'pot',type:'goods', author:6, topic:'岛上好物', time:'38 分钟前', shells:15, tribe:3, variant:0,
    text:'小小一壶，刚好够两个人坐在海边聊到日落。', notes:[[4,'壶身上的花纹真漂亮。']]},
  {id:'summer',type:'photo',author:3,topic:'夏日限定',time:'昨天',shells:13,images:[3],
    text:'夏天最后一班渡船。'},
]
const onAir = [
  {id:'talk',type:'camp', theme:'chat', title:'睡前交换一件小事',author:3, joined:2, text:'只想听一听也可以。'},
  {id:'tea',type:'camp', theme:'women', author:4, joined:3, text:'一起聊聊最近喜欢的书和电影。'},
]

// The published audience is a snapshot. Changing mood later cannot widen it.
export function audienceFor(key, all, threads, womenOnly=false){
  if(key==='private')return []
  const friends=new Set(threads.filter(t=>t.accepted || (t.accepted==null && t.person.text)).map(t=>t.person.name))
  return all.filter(p=>(!womenOnly||p.look.gender==='女') &&
    (key==='friends'?friends.has(p.name):key==='current'?p.score>=90:true)).map(p=>p.name)
}
export function audienceLine(key, names){
  if(key==='private')return '仅保存在自己的广场和主页'
  const label=key==='current'?'同频度 90% 及以上':key==='friends'?'已同意靠岸的好友':'所有旅人'
  return names.length ? label+' · '+names.length+' 人' : label+' · 现在只有你能看到'
}
function normalize(post,author,own=false){
  const type=post.type || 'journal'
  const topic=typeof post.topic==='number' ? interests[post.topic] : post.topic===undefined?themes[post.theme]?.tag:post.topic
  const entry=post.topicId?topics.find(t=>t.id===post.topicId):topics.find(t=>t.name===topic||t.aliases?.includes(topic))
  const topicId=post.topicId||entry?.id||(topic?'legacy-'+topic:null)
  const room=themes[post.theme]
  const name=type==='music'?records[post.variant].title:type==='goods'?goods[post.variant].title:room?.title
  const tribe=post.tribe??(type==='camp'?({ludo:1,women:3})[post.theme]:entry?.tribe??({journal:2,voice:0,music:0})[type])
  return {
    shells:0, notes:[], mood:2, sticker:2, tribe, audience:'sea', joined:1,
    ...post, type, author, own, title:post.title||name, topic,topicId,
  }
}
export function squareFeed(posts,all,me,blocked=[],hidden=[]) {
  const mine=posts.filter(p=>p.id!=='bluehour').map(p=>normalize(p.visibleTo ? p : {...p,visibleTo:all.map(person=>person.name)},me,true))
  const feed=[...mine,...examples.map(p=>p.own?
    normalize({...p,visibleTo:all.map(a=>a.name),...posts.find(x=>x.id===p.id)},me,true):normalize(p,all[p.author]))]
  const live=[...feed.filter(p=>p.type==='camp'),...onAir.map(p=>normalize(p,all[p.author]))]
  // Keep the original person indices for fixture authors and comments.
  const visible=list=>list.filter(p=>!hidden.includes(p.id)&&(p.own||!blocked.includes(p.author.name))).map(p=>({
    ...p,notes:p.notes.filter(([index])=>!blocked.includes(all[index].name))
  }))
  return {feed:visible(feed),live:visible(live)}
}
export function elapsed(post){
  if(post.time)return post.time
  if(!Number.isFinite(post.id))return post.type==='camp'?'正在热聊':'刚刚'
  const minutes=Math.floor((Date.now()-post.id)/60000)
  if(minutes<1)return '刚刚'
  if(minutes<60)return minutes+' 分钟前'
  if(minutes<1440)return Math.floor(minutes/60)+' 小时前'
  return Math.floor(minutes/1440)+' 天前'
}
