import React,{useEffect,useState} from 'react'
import {Play,Pause,Film} from 'lucide-react'
import {readMedia} from './postStorage'
import {REAL_PHOTOS} from './realMediaAssets'

const SCENE_PHOTOS=[
  {src:REAL_PHOTOS.sunset,alt:'橘色海岸日落实景'},
  {src:REAL_PHOTOS.lighthouse,alt:'海岸礁石与灯塔实景'},
  {src:REAL_PHOTOS.nightbay,alt:'星夜海岸实景'},
  {src:REAL_PHOTOS.summersea,alt:'夏日碧海海岸实景'}
]

function RealPhoto({scene}){
  const item=SCENE_PHOTOS[scene%SCENE_PHOTOS.length]||SCENE_PHOTOS[0]
  return <img src={item.src} alt={item.alt} className="real-photo-img" draggable={false}/>
}

export function Asset({item,video=false,playing=false,paused=false}){
  const [src,set]=useState()
  const element=React.useRef()
  useEffect(()=>{
    if(!item?.id)return
    let url,disposed=false
    set(undefined)
    Promise.resolve(item.file||readMedia(item.id)).then(file=>{
      if(!disposed)set(file?(url=URL.createObjectURL(file)):null)
    }).catch(()=>{if(!disposed)set(null)})
    return ()=>{disposed=true;if(url)URL.revokeObjectURL(url)}
  },[item])
  useEffect(()=>{if(paused)element.current?.pause()},[paused])
  if(!item?.id)return video?<Motion {...{playing,paused}}/>:<RealPhoto scene={item}/>
  if(!src)return <span className="asset-fallback">{src===null?'素材无法读取':'加载中…'}</span>
  return video?<video ref={element} src={src} playsInline controls={playing} autoPlay={playing} muted={!playing} preload="auto"/>:<img alt="海岛瞬间" src={src}/>
}

export const duration=d=>new Date(Math.floor(d)*1000).toISOString().slice(14,19)

function Motion({playing,paused}){
  const [running,run]=useState(playing),[time,seek]=useState(0)
  useEffect(()=>{if(paused)run(false)},[paused])
  useEffect(()=>{
    if(!running)return
    const start=performance.now()-time*1000
    const clock=setInterval(()=>{
      const t=(performance.now()-start)/1000
      if(t>=6){seek(0);run(false)}else seek(t)
    },50)
    return ()=>clearInterval(clock)
  },[running])
  const progress=time/6
  const scale=1.02+progress*0.1
  const tx=(progress-0.5)*-14
  return <div className={'motion-print real-video-stage'+(running?' is-playing':'')}>
    <img src={REAL_PHOTOS.video_poster} alt="海边落日实拍视频" className="real-video-frame" draggable={false}
      style={{transform:`translate3d(${tx.toFixed(1)}px,0,0) scale(${scale.toFixed(3)})`}}/>
    <div className="real-video-sheen" aria-hidden="true"/>
    {playing&&<button aria-label={running?'暂停视频':'播放视频'} onClick={()=>run(!running)}>
      {running?<Pause size={19}/>:<Play size={19}/>} {duration(time)} / 00:06
      <i style={{width:progress*100+'%'}}/>
    </button>}
  </div>
}

export function MediaGrid({images,video,view}){
  if(video)return <button className="sq-video" aria-label={'播放视频，时长 '+duration(video.duration)} onClick={()=>view(0)}>
    <Asset item={video} video/><Play size={20} fill="currentColor"/><span><Film size={13}/>{duration(video.duration)}</span>
  </button>
  if(!images?.length)return null
  return <div className={'photo-grid count-'+images.length}>{images.map((item,i)=><button key={item?.id??i} onClick={()=>view(i)} aria-label={'第 '+(i+1)+' 张图片'}><Asset item={item}/></button>)}</div>
}
