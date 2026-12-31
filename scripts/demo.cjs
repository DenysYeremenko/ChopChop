// Run from the repository root with Playwright, Chrome and ffmpeg.
const {chromium} = require('playwright')
const {spawn} = require('node:child_process')
const {once} = require('node:events')
const {pathToFileURL} = require('node:url')
const fs = require('node:fs')
const shots = [
  // Frames, heading, recipe index, starting cuts, interval between presses
  [75,'Type. Click. Chop.',0,0,10],
  [48,'Cut juicy wedges.',1,0,9],
  [48,'Slice crisp rounds.',4,320,8],
  [48,'Chop carrot sticks.',11,0,8],
  [48,'Slice red onions.',16,0,8],
  [45,'Almost there.',0,955,9],
  [56,'Salad served!',0,959,0],
  [60,'Unlock the recipe.',0,960,0,'recipe'],
  [54,'Collect all 24.',0,0,0,'gallery'],
  [45,'Village Salad',1,0,0,'card'],
  [45,'Cobb',10,0,0,'card'],
  [45,'Caprese',17,0,0,'card'],
  [65,'ChopChop',23,0,0,'end']
]
async function render() {
  fs.mkdirSync('build',{recursive:true})
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'})
  const page = await browser.newPage({viewport:{width:540,height:675},deviceScaleFactor:2})
  const url = pathToFileURL('web/index.html').href
  fs.writeFileSync('build/studio.html','<!doctype html><style>body{margin:0}</style><body></body>')
  await page.goto(pathToFileURL('build/studio.html').href)
  await page.evaluate(url=>{
    document.body.innerHTML='<div id="brand">CHOPCHOP &nbsp; / &nbsp; MACOS</div><div id="heading"></div><iframe></iframe><div id="foot"></div>'
    document.querySelector('iframe').src=url
  },url)
  await page.addStyleTag({content:`
    body{background:#154436;color:#fff4d8;height:675px;text-align:center;overflow:hidden;font:600 12px -apple-system,sans-serif}
    #brand,#foot{letter-spacing:3px;color:#ffd691;padding-top:23px}
    #heading{font:bold 45px/1.2 Georgia;letter-spacing:-2px;margin:6px auto 16px}
    iframe{width:412px;height:498px;border:0;display:block;margin:auto;border-radius:22px;box-shadow:0 12px 24px #001c1944}
    #foot{padding-top:18px;font-size:11px}
  `})
  const app = page.frames()[1]
  await page.addInitScript(()=>{if(sessionStorage.demo)localStorage.setItem('chopchop.v1',sessionStorage.demo)})
  await app.waitForSelector('#art svg')
  const enc = spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','30','-i','-','-c:v','libx264','-preset','fast','-crf','16','-pix_fmt','yuv420p','-movflags','+faststart','build/ChopChop-demo.mp4'],{stdio:['pipe','inherit','inherit']})
  const done=once(enc,'close')
  let number=0
  for(const [length,title,index,start,interval,kind] of shots){
    await app.evaluate(({index,start,kind})=>{
      const completed=recipes.map((_,i)=>kind==='gallery'?i<17:kind==='card'||kind==='end'||i<index)
      const progress=recipes.map((_,i)=>i===index?Math.min(start,959):0)
      sessionStorage.demo=JSON.stringify({index,completed,progress,strokes:32})
    },{index,start,kind})

    await app.goto(url)
    await app.waitForSelector('#art svg')
    await app.evaluate(async kind=>{
      const click=selector=>document.querySelector(selector).click()
      if(kind==='gallery')click('#book')
      if(kind==='recipe'){nativeChop();click('#openRecipe')}
      if(kind==='card'||kind==='end')click('#served [aria-current]')
      await Promise.all([...document.images].map(i=>i.decode()))
      window.starts=new Map()
    },kind)
    await page.evaluate(({title,kind,number})=>{
      document.querySelector('#heading').textContent=title
      document.querySelector('#foot').textContent=kind==='end'?'TYPE. CLICK. CHOP.':kind?'24 SALADS   •   24 RECIPES':'ONE PRESS   •   ONE CUT'
      document.body.style.background=['#174437','#8e3825','#184650','#813727'][number%4]
    },{title,kind,number})
    for(let i=0;i<length;i++){
      await app.evaluate(({i,interval,kind})=>{
        if(!kind && (interval?i%interval===3:i===0))nativeChop()
        for(const a of document.getAnimations()){
          if(!starts.has(a)){starts.set(a,i);a.pause()}
          a.currentTime=(i-starts.get(a))*1000/30
        }
        if(kind==='recipe')document.querySelector('#panel').scrollTop=220*Math.min(1,Math.max(0,(i-16)/32))
      },{i,interval,kind})
      await page.evaluate(({i,length,kind})=>{
        const zoom=kind==='card'||kind==='end'?1+.025*i/length:1-.035*Math.pow(Math.max(0,1-i/7),2)
        document.querySelector('iframe').style.transform='scale('+zoom+')'
        const heading=document.querySelector('#heading')
        heading.style.transform='translateY('+(-9*Math.pow(Math.max(0,1-i/8),2))+'px)'
        heading.style.opacity=Math.min(1,.4+i/8)
      },{i,length,kind})
      const frame=await page.screenshot({type:'jpeg',quality:96})
      if(i===18)fs.writeFileSync('build/shot-'+String(number).padStart(2,'0')+'.jpg',frame)
      if(!enc.stdin.write(frame))await once(enc.stdin,'drain')
    }
    console.log(++number,title)
  }
  enc.stdin.end()
  if((await done)[0])throw Error('Encoding failed')
  await browser.close()
}
render().catch(e=>{console.error(e);process.exit(1)})
