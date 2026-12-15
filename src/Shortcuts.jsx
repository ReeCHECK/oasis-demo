import React from 'react'
import {TideIcon} from './TideArt'

const cards=[
  ['voice','语音速配','3 分钟连麦'],
  ['topics','兴趣话题','找到你的同好'],
  ['live','房间热聊','加入篝火房间'],
  ['journal','树洞','说说心里话']
]
export function Shortcuts({go}){
  return <div className="shortcuts">
    {cards.map(([key,name,sub])=><button key={key} className={'way-'+key} onClick={()=>go(key)}>
      <b>{name}</b><small>{sub}</small>
      <TideIcon kind={key}/>
    </button>)}
  </div>
}
