import { interests } from './data.js'

export const reward = 10
export const audiences = {
  sea: '全部海域可见',
  current: '仅同频洋流可见',
  friends: '仅登岛好友可见',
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

const examples = [
  {id:'pier',type:'voice', author:0, topic:'深夜电台', time:'2 分钟前', shells:36, tribe:0,
    text:'闭上眼睛，听听栈桥下的浪花。退潮的时候，还能听见小石子滚动的声音。',
    notes:[[6,'听见了，好像真的坐在栈桥上。'],[2,'我也喜欢退潮的声音，晚安。']]},
  {id:'vinyl',type:'music', author:5, topic:'海岛歌单', time:'8 分钟前', shells:28, tribe:0,
    variant:0, text:'想把今天的落日，放进你的耳机里。',
    notes:[[0,'前奏很像我那把旧琴的声音。']]},
  {id:'dice',type:'camp', theme:'ludo', author:1,time:'12 分钟前', shells:19, joined:3, tribe:1,
    text:'最后一个空位留给你。新手也欢迎！',
    notes:[[4,'刚下班，我来！']]},
  {id:'star',type:'journal', sticker:2, mood:2, author:2, topic:'星夜树洞', time:'26 分钟前', shells:42, tribe:2,
    text:'今晚第一次认出了天琴座。\n原来有些星星，等眼睛习惯了黑暗，才会慢慢出现。',
    notes:[[7,'我在阳台上也找到了织女星。']]},
  {id:'pot',type:'goods', author:6, topic:'岛上好物', time:'38 分钟前', shells:15, tribe:3, variant:0,
    text:'小小一壶，刚好够两个人坐在海边聊到日落。', notes:[[4,'壶身上的花纹真漂亮。']]},
]
const onAir = [
  {id:'talk',type:'camp', theme:'chat', title:'睡前交换一件小事',author:3, joined:2, text:'只想听一听也可以。'},
  {id:'tea',type:'camp', theme:'women', author:4, joined:3, text:'一起聊聊最近喜欢的书和电影。'},
]

// The published audience is a snapshot. Changing mood later cannot widen it.
export function audienceFor(key, all, threads, womenOnly=false){
  const friends=new Set(threads.filter(t=>t.accepted || (t.accepted==null && t.person.text)).map(t=>t.person.name))
  return all.filter(p=>(!womenOnly||p.look.gender==='女') &&
    (key==='friends'?friends.has(p.name):key==='current'?p.score>=90:true)).map(p=>p.name)
}
export function audienceLine(key, names){
  const label=key==='current'?'同频度 90% 及以上':key==='friends'?'已同意靠岸的好友':'所有旅人'
  return names.length ? label+' · '+names.length+' 人' : label+' · 现在只有你能看到'
}
function normalize(post,author,own=false){
  const type=post.type || 'journal'
  const topic=typeof post.topic==='number' ? interests[post.topic] : post.topic
  const room=themes[post.theme]
  const name=type==='music'?records[post.variant].title:type==='goods'?goods[post.variant].title:room?.title
  const tribe=type==='camp'?({ludo:1,chat:2,women:3})[post.theme]:({journal:2,voice:0,music:0})[type]
  return {
    shells:0, notes:[], mood:2, sticker:2, tribe, audience:'sea', joined:1,
    ...post, type, author, own, title:post.title||name, topic:topic||room?.tag||'星夜树洞',
  }
}
export function squareFeed(posts,all,me,blocked=[]) {
  const mine=posts.map(p=>normalize(p.visibleTo ? p : {...p,visibleTo:all.map(person=>person.name)},me,true))
  const feed=[...mine,...examples.map(p=>normalize(p,all[p.author]))]
  const live=[...feed.filter(p=>p.type==='camp'),...onAir.map(p=>normalize(p,all[p.author]))]
  // Keep the original person indices for fixture authors and comments.
  const visible=list=>list.filter(p=>p.own||!blocked.includes(p.author.name)).map(p=>({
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
