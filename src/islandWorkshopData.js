import {ISLAND_ART} from './dioramaAssets'

// 10 complete User Island presets: 7 feminine-leaning (female) + 3 masculine-leaning (male)
export const ISLAND_PRESETS=[
  {
    id:'sakura_tea',name:'樱海花茶屿',style:'female',art:ISLAND_ART.tea,
    desc:'粉樱木屋 · 粉白灯塔 · 樱花林 · 贝壳秋千',
    parts:{house:'sakura',tower:'sakura',landscape:'blossom',accent:'swing'},
    decor:{coral:false,glass:false,crane:false,pet:'fox'},
    unlock:null
  },
  {
    id:'moon_glass',name:'月光玻璃花房',style:'female',art:ISLAND_ART.observatory,
    desc:'玻璃花房 · 星月灯塔 · 拱桥潮池 · 耳廓狐',
    parts:{house:'glass',tower:'moon',landscape:'tidepool',accent:'chime'},
    decor:{coral:false,glass:true,crane:false,pet:'fox'},
    unlock:null
  },
  {
    id:'cat_garden',name:'橘猫暖阳花园',style:'female',art:ISLAND_ART.cats,
    desc:'红瓦猫屋 · 暖橘灯塔 · 柑橘果园 · 沙滩吊床',
    parts:{house:'cat',tower:'amber',landscape:'orchard',accent:'hammock'},
    decor:{coral:false,glass:false,crane:false,pet:'fox'},
    unlock:null
  },
  {
    id:'cafe_orchard',name:'海风烘焙咖啡屿',style:'female',art:ISLAND_ART.cafe,
    desc:'条纹咖啡屋 · 奶油灯塔 · 苹果果园 · 露天茶座',
    parts:{house:'cafe',tower:'cream',landscape:'orchard',accent:'lanterns'},
    decor:{coral:false,glass:false,crane:false,pet:'gull'},
    unlock:null
  },
  {
    id:'pearl_bay',name:'珍珠贝壳星湾',style:'female',art:ISLAND_ART.tea,
    desc:'珍珠白亭 · 极光灯塔 · 珊瑚浅滩 · 千纸鹤',
    parts:{house:'pearl',tower:'aurora',landscape:'coral',accent:'crane'},
    decor:{coral:true,glass:false,crane:true,pet:'gull'},
    unlock:{type:'level',need:2,label:'Lv.2 岛主解锁',taskId:'t_level2'}
  },
  {
    id:'lavender_star',name:'薰衣草占星台',style:'female',art:ISLAND_ART.observatory,
    desc:'星象穹顶 · 紫晶灯塔 · 薰衣草田 · 水晶风铃',
    parts:{house:'dome',tower:'amethyst',landscape:'lavender',accent:'crystal'},
    decor:{coral:false,glass:true,crane:false,pet:'fox'},
    unlock:{type:'task',label:'任务解锁 · 发 1 条瞬间',taskId:'t_post'}
  },
  {
    id:'cloud_dream',name:'云朵梦境花屿',style:'female',art:ISLAND_ART.cats,
    desc:'云白花屋 · 晨曦灯塔 · 粉霞棕榈 · 浮光水母灯',
    parts:{house:'cloud',tower:'dawn',landscape:'blossom',accent:'jelly'},
    decor:{coral:true,glass:true,crane:true,pet:'fox'},
    unlock:{type:'task',label:'任务解锁 · 放 1 只纸船',taskId:'t_boat'}
  },
  {
    id:'radio_reef',name:'灯塔电台礁屿',style:'male',art:ISLAND_ART.music,
    desc:'原木电台屋 · 经典红白塔 · 吉他露台 · 海鸥',
    parts:{house:'cabin',tower:'classic',landscape:'cliff',accent:'guitar'},
    decor:{coral:false,glass:false,crane:false,pet:'gull'},
    unlock:null
  },
  {
    id:'windmill_port',name:'风车麦田港口',style:'male',art:ISLAND_ART.windmill,
    desc:'石木风车屋 · 铜顶灯塔 · 金色麦田 · 渔船栈桥',
    parts:{house:'windmill',tower:'brass',landscape:'wheat',accent:'boat'},
    decor:{coral:false,glass:false,crane:false,pet:'gull'},
    unlock:null
  },
  {
    id:'surf_camp',name:'黑礁冲浪营地',style:'male',art:ISLAND_ART.surf,
    desc:'冲浪木屋 · 靛蓝灯塔 · 冲浪板沙滩 · 礁石营火',
    parts:{house:'surf',tower:'indigo',landscape:'surf',accent:'bonfire'},
    decor:{coral:true,glass:false,crane:false,pet:'gull'},
    unlock:{type:'task',label:'任务解锁 · 校准灯塔光质',taskId:'t_beacon'}
  }
]

// Modular DIY parts split out from the 10 presets so users can mix & match freely
export const DIY_MODULES=[
  {
    slot:'house',title:'海岛主建筑',sub:'拆分自 10 套方案 · 自由搭配',
    items:[
      {id:'sakura',name:'粉樱木屋',color:'#f4a8be',unlock:null},
      {id:'glass',name:'星月玻璃房',color:'#7ee8e0',unlock:null},
      {id:'cat',name:'红瓦猫屋',color:'#e8845c',unlock:null},
      {id:'cafe',name:'海风咖啡屋',color:'#e6b875',unlock:null},
      {id:'cabin',name:'原木电台屋',color:'#c98a54',unlock:null},
      {id:'windmill',name:'石木风车屋',color:'#d9c08c',unlock:null},
      {id:'dome',name:'星象穹顶',color:'#b89eff',unlock:'t_post'},
      {id:'surf',name:'冲浪木屋',color:'#58b8d6',unlock:'t_beacon'}
    ]
  },
  {
    slot:'tower',title:'专属灯塔款式',sub:'顶部射灯随你的光质变色',
    items:[
      {id:'classic',name:'经典红白塔',color:'#e65a44',unlock:null},
      {id:'sakura',name:'粉樱白塔',color:'#f59eb8',unlock:null},
      {id:'cream',name:'奶油暖塔',color:'#ffe0a3',unlock:null},
      {id:'moon',name:'星月琉璃塔',color:'#8ae2ff',unlock:null},
      {id:'brass',name:'铜顶灯塔',color:'#d99b4e',unlock:null},
      {id:'amethyst',name:'紫晶灯塔',color:'#c29eff',unlock:'t_post'},
      {id:'indigo',name:'靛蓝礁塔',color:'#4f8cd6',unlock:'t_beacon'},
      {id:'aurora',name:'极光白塔',color:'#7cf5e6',unlock:'t_level2'}
    ]
  },
  {
    slot:'landscape',title:'地貌与植被',sub:'草坡、花田与沙滩自由组合',
    items:[
      {id:'blossom',name:'樱花林坡',color:'#f6b2c6',unlock:null},
      {id:'orchard',name:'柑橘果园',color:'#7ac956',unlock:null},
      {id:'tidepool',name:'拱桥潮汐池',color:'#4ec9cc',unlock:null},
      {id:'wheat',name:'金色麦田',color:'#e8c15a',unlock:null},
      {id:'cliff',name:'礁石松林',color:'#5c8a72',unlock:null},
      {id:'lavender',name:'薰衣草花田',color:'#b08cf2',unlock:'t_post'},
      {id:'surf',name:'冲浪板沙滩',color:'#55c4d6',unlock:'t_beacon'}
    ]
  },
  {
    slot:'accent',title:'精致庭院摆件',sub:'含任务限定装扮',
    items:[
      {id:'swing',name:'贝壳秋千',color:'#ffd1dc',unlock:null},
      {id:'hammock',name:'棕榈吊床',color:'#f5d08a',unlock:null},
      {id:'guitar',name:'海风吉他台',color:'#e09255',unlock:null},
      {id:'boat',name:'停泊小渔船',color:'#7eb8d6',unlock:null},
      {id:'crystal',name:'水晶风铃',color:'#d4b8ff',unlock:'t_post'},
      {id:'jelly',name:'浮光水母灯',color:'#80f7eb',unlock:'t_boat'},
      {id:'bonfire',name:'礁石营火',color:'#ff9c42',unlock:'t_beacon'}
    ]
  }
]

export const ISLAND_TASKS=[
  {id:'t_level2',title:'岛主升至 Lv.2',reward:'解锁「珍珠贝壳星湾」& 极光白塔',xp:80},
  {id:'t_post',title:'发布 1 条海风瞬间',reward:'解锁「薰衣草占星台」& 星象穹顶',xp:60},
  {id:'t_boat',title:'放飞 1 只顺风纸船',reward:'解锁「云朵梦境花屿」& 浮光水母灯',xp:50},
  {id:'t_beacon',title:'完成灯塔光质校准',reward:'解锁「黑礁冲浪营地」& 靛蓝礁塔',xp:60}
]

export const DEFAULT_DIY={
  preset:'radio_reef',
  house:'cabin',
  tower:'classic',
  landscape:'cliff',
  accent:'guitar',
  claimed:[]
}
