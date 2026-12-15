import assert from 'node:assert/strict'
import {demoProfile, discover} from '../src/data.js'
import {squareFeed, activeTopic, audienceFor, waitLeft, topics} from '../src/squareData.js'

const people=discover(demoProfile)
const mine=[
  {id:6,type:'photo',topicId:'photo',topic:'随手拍'},
  {id:5,type:'text',topic:null,text:'#随手拍 #摄影分享'},
  {id:4,type:'text',topicId:'daily',topic:'摄影分享'},
  {id:3,type:'goods',variant:1,topic:'岛上好物'},
  {id:2,type:'camp',theme:'ludo',topic:null},
  {id:1,type:'voice',topic:'海风语音'}
]
const {feed}=squareFeed(mine,people,demoProfile)
const my=feed.filter(p=>typeof p.id==='number')
assert.deepEqual(my.filter(p=>p.topicId==='photo').map(p=>p.id),[6])
assert.equal(my[0].topic,'随手拍')
assert.equal(activeTopic(my[0].topicId).name,'摄影分享')
assert.equal(activeTopic('summer'),undefined)
assert.equal(feed.find(p=>p.id==='summer').topicId,'summer')
assert.equal(my[3].topicId,'objects')
assert.equal(my[4].topic,null)
assert.equal(my[4].tribe,1)
assert.equal(my[5].topicId,'radio')
assert.equal(new Set(topics.map(t=>t.id)).size,topics.length)
assert.deepEqual(audienceFor('private',people,[]),[])
assert.equal(waitLeft(Date.now()-31000),0)
assert.ok(waitLeft(Date.now())>0)
const filtered=squareFeed(mine,people,demoProfile,['Layla'],['dice'])
assert.equal(filtered.feed.some(p=>p.id==='pier'||p.id==='dice'),false)
assert.equal(filtered.live.some(p=>p.id==='dice'),false)
assert.ok(filtered.live.some(p=>p.id===2))
console.log('Passed topic snapshots, aliases, type independence, cooldowns and hidden content.')
