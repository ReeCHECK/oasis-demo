// Keep Blobs out of localStorage and only create object URLs for mounted media.
let connection
function mediaStore(mode,work){
  connection??=new Promise((resolve,reject)=>{
    const req=indexedDB.open('oasis-post-media',1)
    req.onupgradeneeded=()=>req.result.createObjectStore('assets')
    req.onsuccess=()=>resolve(req.result)
    req.onerror=()=>{connection=null;reject(req.error)}
  })
  return connection.then(db=>new Promise((resolve,reject)=>{
    const tx=db.transaction('assets',mode)
    const request=work(tx.objectStore('assets'))
    tx.oncomplete=()=>resolve(request?.result)
    tx.onabort=()=>reject(tx.error)
  }))
}
export const readMedia=id=>mediaStore('readonly',s=>s.get(id))
export const storeMedia=items=>mediaStore('readwrite',s=>items.forEach(({id,file})=>s.put(file,id)))
export const removeMedia=post=>{
  const items=(post.images||[post.video]).filter(item=>item?.id)
  if(items.length)return mediaStore('readwrite',s=>items.forEach(item=>s.delete(item.id)))
}

export async function inspectMedia(file,video){
  if(video&&file.size>200*1024*1024)throw Error('视频不能超过 200 MB')
  const url=URL.createObjectURL(file)
  try {
    const element=document.createElement(video?'video':'img')
    await new Promise((resolve,reject)=>{
      element.onloadeddata=element.onload=resolve
      element.onerror=()=>reject(Error('无法预览，请换一个文件'))
      element.src=url
    })
    if(video&&(!Number.isFinite(element.duration)||element.duration>180))throw Error('视频最长 3 分钟')
    return {id:crypto.randomUUID(),file,duration:element.duration}
  } finally {URL.revokeObjectURL(url)}
}
