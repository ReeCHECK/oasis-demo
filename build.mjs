import {build, transform} from 'esbuild'
import tailwindcss from 'tailwindcss'
import postcss from 'postcss'
import {readFile, writeFile} from 'node:fs/promises'

// The original Hayyo scripts share a lexical scope. Bundle the rig without its standalone DOM UI.
const hayyo = {
  name:'hayyo',
  setup(builder) {
    builder.onResolve({filter:/^hayyo:studio$/},()=>({path:'studio',namespace:'hayyo'}))
    builder.onLoad({filter:/.*/,namespace:'hayyo'},async()=>{
      const scripts = await Promise.all(['catalog','art-data','rig'].map(name =>
        readFile(new URL('./vendor/avatar-studio/'+name+'.js',import.meta.url),'utf8')))
      scripts.push('export {studioDefaults,library,lineups,contourPresets,FRAME,newSurface,composeCharacter,drawCard,drawScene,loadRigArt,getPart}')
      return {contents:scripts.join('\n'),loader:'js'}
    })
  }
}
const {outputFiles} = await build({
  plugins:[hayyo],
  entryPoints: ['src/main.jsx'], bundle:true, jsx:'automatic', write:false, outfile:'app.js',
  minify:true, charset:'utf8', target:['safari15','chrome100'], define:{'process.env.NODE_ENV':'"production"'}
})
const js=outputFiles.find(file=>file.path.endsWith('.js')).text
const css=outputFiles.find(file=>file.path.endsWith('.css')).text
const combined = await postcss([tailwindcss({content:['./src/**/*.jsx']})]).process(css, {from:undefined})
const {code}=await transform(combined.css, {loader:'css',minify:true,charset:'utf8'})
await writeFile('index.html',`<!doctype html>
<html lang="zh-CN" dir="ltr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#0f1e3a">
<title>Oasis · 星海绿洲群岛</title>
<link rel="icon" href="data:,">
<style>${code}</style>
</head>
<body><div id="root"></div><script>${js.replaceAll(/<\/script/gi,'<\\/script')}</script></body>
</html>\n`)
