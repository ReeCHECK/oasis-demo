export const colors=['#FFBE54','#56DED0','#7398FF','#FF895D']
export const islandTitles=['篝火派对岛主','星海吟游岛主','灯塔守望岛主','月下漫游岛主']
export const personas=['篝火玩家','音律旅人','深聊守望者','独行漫游者']
export const moods=['想找人热聊','随缘听歌','安静树洞','找人开黑']
export const interests=['音乐歌单','Ludo / 游戏','占星心理','摄影旅行','猫猫萌宠','电影书屋','咖啡美食','运动户外']
export const blankProfile={name:'星野',look:{gender:'女',skin:1,outfit:0,hat:3,item:0},guard:true,social:null,mood:null,interests:[]}
export const demoProfile={...blankProfile,social:1,interests:[0,3,4],mood:1}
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
  return neighbors.map(([name,gender,social,likes,skin,hat,outfit,item,mood,base,streams],i)=>({
    name,look:{gender,skin,hat,outfit,item,style:i%3,seed:i},interests:likes,persona:personas[social],mood,streams,variant:i%6,
    score:Math.min(99,base+likes.filter(v=>me.interests.includes(v)).length*3+(me.social===social?2:0)+(me.mood===mood?1:0)),
    trusted:![2,3,5,8,9].includes(i)
  }))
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
