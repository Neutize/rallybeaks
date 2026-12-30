(()=>{
'use strict'
const canvas=document.querySelector('#arena'),panel=document.querySelector('#controls')
const g=canvas.getContext('2d',{alpha:false}), notice=document.querySelector('#notice')
const say=s=>{if(notice.textContent!==s)notice.textContent=s}
const {push,pop,path,poly,line,text,oval,arc,grad,mix,gold,ink,pi,tau,paper}=Ink
const {roundButton}=Marquee
const now=()=>performance.now()
let phase='intro', rally, origin=0, resumeAt=0, freeze=0, endStart=0, recent=0, lastReal=0
let projector=null, ctxWall, wallCanvas, lastWall=0
const buttons=new Map(),drawn=new Set()
let hold=new Set(),overlayMessageTime=0
let audio=null
const records=League.records
League.refresh()
const ui={g,ticket:0,rank:0,leagueMode:'duo',hot:'',held:'',record:false,alert:'',booth:false,t:0,wall:false,cast:false,records,
  sound:false,pad:false,calm:matchMedia('(prefers-reduced-motion: reduce)').matches,touch:navigator.maxTouchPoints>0,
  hits:[],lastPress:[-999,-999,-999],start,swing,home,resume,mark,toggleSound,castToggle,saveCard,expand,helpLink,
  motion(){ui.calm=!ui.calm},toggleBooth(){ui.booth=!ui.booth}}
function mark(id,label,x,y,w,h,fn,live=false){
  if(ui.wall)return
  drawn.add(id)
  let obj=buttons.get(id)
  if(!obj){
    const btn=document.createElement('button')
    btn.type='button';btn.id='ui-'+id;btn.dataset.key=id
    if(live)btn.setAttribute('data-live','')
    obj={btn,last:'',fn,phase}
    btn.addEventListener('pointerenter',ev=>{if(ev.pointerType!=='touch')ui.hot=id})
    btn.addEventListener('pointerleave',()=>{if(ui.hot===id)ui.hot='';if(ui.held===id)ui.held=''})
    btn.addEventListener('pointerdown',ev=>{
      if(ev.pointerType==='touch')ui.touch=true
      if(ev.button!==0)return
      ui.held=id
      if(live){ev.preventDefault();if(phase===obj.phase)obj.fn()}
    })
    btn.addEventListener('click',ev=>{
      if(obj.phase!==phase||live&&ev.detail!==0)return
      if(ev.detail!==0)btn.blur()
      obj.fn()
    })
    buttons.set(id,obj);panel.append(btn)
  }
  obj.fn=fn;obj.phase=phase
  if(obj.label!==label){
    obj.btn.setAttribute('aria-label',label);obj.btn.textContent=label;obj.label=label
  }
  const dims=[x,y,w,h,ui.w,ui.h].join(',')
  if(obj.last!==dims){
    const st=obj.btn.style
    st.left=(x-w/2)/ui.w*100+'%';st.top=(y-h/2)/ui.h*100+'%'
    st.width=w/ui.w*100+'%';st.height=h/ui.h*100+'%'
    obj.last=dims
  }
}
function clearButtons(){
  for(const [id,{btn}] of buttons)if(!drawn.has(id)){
    btn.remove();buttons.delete(id)
    if(ui.hot===id)ui.hot=''
    if(ui.held===id)ui.held=''
  }
}
function flash(s){ui.alert=s;overlayMessageTime=now()+3200;say(s)}
function switchTo(next){
  phase=next;ui.hot='';ui.held=''
  recent=now()
  if(phase!=='options')ui.alert=''
  if(!['play','ready'].includes(phase))document.activeElement?.blur?.()
}
function helpLink(x,y,size){
  const on=ui.hot==='help'
  mark('help','How to play',x,y,ui.tall?426:268,ui.tall?96:63,()=>{switchTo('help');say('Time your hit when the two rings meet. On each fifth pass, hit together.')})
  push(x,y,0,size/23)
  oval(-82,0,12,12,null,on?gold:paper,2.3)
  text('?',-82,0,18,on?gold:paper,null,0,'bold')
  text('HOW TO PLAY',15,0,23,on?gold:paper,ink,4,'bold')
  pop()
}
function resize(){
  const w=Math.max(1,innerWidth),h=Math.max(1,innerHeight)
  const tall=w/h<1.23,z=tall?Math.min(w/820,h/1060):Math.min(w/1440,h/810)
  const W=w/z,H=h/z
  const quality=Math.min(2,window.devicePixelRatio||1,Math.sqrt(3900000/(w*h)))
  canvas.width=Math.max(1,Math.round(w*quality));canvas.height=Math.max(1,Math.round(h*quality))
  Object.assign(ui,{w:W,h:H,cx:W/2,tall,z,small:Math.min(w,h)<590,unit:Math.min(1.09,H/810,W/1440),px:canvas.width/W,py:canvas.height/H})
}
function expand(){
  try{
    const request=document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.()
    if(!request)flash('Open in a full browser for full screen.')
    else request.catch(()=>flash('Full screen unavailable in this browser.'))
  }catch{flash('Full screen unavailable in this browser.')}
}
function toggleSound(){
  if(!ui.sound){
    try{
      const Audio=window.AudioContext||window.webkitAudioContext
      if(!Audio){flash('No audio output in this browser.');return}
      if(!audio)audio=new Audio()
      if(audio.state!=='running')audio.resume().catch(()=>{ui.sound=false;flash('Tap again to enable audio.')})
      ui.sound=true;sfx('tap')
    }catch{ui.sound=false;flash('Audio is unavailable here.')}
  }else{
    ui.sound=false
    if(audio)audio.suspend().catch(()=>{})
  }
}
// Single unpitched impacts and swishes. Silent until enabled.
function sfx(kind){
  if(!audio||!ui.sound)return
  const span=kind==='sync'?.26:kind==='miss'?.145:.095
  const n=Math.round(audio.sampleRate*span),buf=audio.createBuffer(1,n,audio.sampleRate)
  const y=buf.getChannelData(0)
  let sm=0
  for(let i=0;i<n;i++){
    const u=i/n,v=Math.random()*2-1
    sm+=.17*(v-sm)
    const source=kind==='miss'?sm:kind==='sync'?v*.5+sm:sm+.3*v
    y[i]=source*min1(u*60)*Math.pow(1-u,kind==='sync'?2:4)*.42
  }
  const f=audio.createBufferSource();f.buffer=buf;f.connect(audio.destination);f.start()
}
const min1=t=>Math.min(1,t)
function start(duo){
  League.refresh()
  ui.leagueMode=duo?'duo':'solo'
  rally=new Rallybeaks.Rally(duo)
  ui.lastPress=[-999,-999,-999];ui.hits=[]
  ui.record=false;resumeAt=0;freeze=0
  origin=now()+2100;switchTo('ready')
  say(duo?'Two players. F on the left, J on the right. Hit together at the center.':'Solo. Use Space or tap anywhere. Hit when the rings meet.')
  sfx('tap')
}
function captureTurns(first,t){
  for(let i=first;i<rally.turn;i++){
    ui.hits[i]=Math.min(t,rally.due(i)+186)
    if(i===rally.turn-1&&t-rally.due(i)<222)sfx(rally.syncedAt(i)?'sync':rally.caughtAt(i)?'tap':'miss')
  }
}
function elapsed(ts){return Math.max(rally.clock,Math.floor(ts-origin))}
function swing(wing){
  if(phase!=='play')return
  const t=elapsed(now()),i=rally.turn
  const val=rally.press(wing,t)
  if(val)ui.lastPress[wing-1]=t
  captureTurns(i,t)
}
function finish(t){
  const k=rally.duo?'duo':'solo'
  League.refresh()
  ui.record=rally.score>records[k]
  Object.assign(ui,League.finish(k,rally.score,rally.syncs))
  endStart=t;switchTo('result')
  say(Board.titleFor(rally)+'. '+rally.score+' points out of 5000. '+rally.saves+' saves. Best rally '+rally.longest+'.')
}
function home(){rally=null;switchTo('intro');say('Rallybeaks. Choose Two Players or Play Solo.')}
function pause(){
  if(phase!=='play'&&phase!=='ready')return
  freeze=rally.clock
  switchTo('pause');say('Time out. Resume or end this round.')
}
function resume(){
  if(phase!=='pause')return
  resumeAt=now()+1400;origin=resumeAt-freeze
  switchTo('ready')
}
function league(){switchTo('league');say('Daily top five. Choose solo or duo.')}
function options(){switchTo('options');say('Booth settings. Press Escape to return to the title.')}
function key(ev){
  const k=ev.code
  if(ev.repeat||hold.has(k)||ev.altKey||ev.ctrlKey||ev.metaKey)return
  if(['Enter','Space'].includes(k)&&ev.target?.tagName==='BUTTON'&&!ev.target.hasAttribute('data-live'))return
  if(!['KeyF','KeyJ','KeyP','KeyM','KeyS','KeyL','Space','Enter','Escape','Digit1','Digit2'].includes(k))return
  ev.preventDefault();hold.add(k)
  ui.touch=false;ui.pad=false
  if(k==='KeyM'){toggleSound();return}
  if(k==='Escape'||k==='KeyP'){
    if(phase==='pause')resume()
    else if(phase==='ready'||phase==='play')pause()
    else if(phase!=='intro')home()
    return
  }
  if(phase==='play'){if(k==='KeyF')swing(1);if(k==='KeyJ')swing(2);if(k==='Space')swing(3);return}
  if(phase==='intro'){
    if(k==='KeyS')options()
    else if(k==='KeyL')league()
    else if(k==='Digit2'||k==='Enter'||k==='KeyF'||k==='KeyJ')start(true)
    else if(k==='Digit1'||k==='Space')start(false)
  }
  else if(phase==='result'&&now()-endStart>440){
    if(k==='Enter'||k==='Space'||k==='KeyF'||k==='KeyJ')start(rally.duo)
  }
  else if(phase==='pause'&&(k==='Space'||k==='Enter'))resume()
  else if((phase==='options'||phase==='help'||phase==='league')&&(k==='Space'||k==='Enter'))home()
}
const release=e=>hold.delete(e.code)
window.addEventListener('keydown',key)
window.addEventListener('keyup',release)
window.addEventListener('pointerup',()=>{ui.held=''})
window.addEventListener('pointercancel',()=>{ui.held=''})
window.addEventListener('resize',resize)
document.addEventListener('visibilitychange',()=>{if(document.hidden){hold.clear();pause()}})
window.addEventListener('blur',()=>{hold.clear();if(!ui.cast)pause()})
const was=new Set()
function pollPad(){
  if(!navigator.getGamepads)return
  let pad
  try{pad=Array.from(navigator.getGamepads()).find(p=>p&&p.connected&&p.mapping==='standard')}catch{return}
  if(!pad){was.clear();ui.pad=false;return}
  for(const n of [0,4,5,9,1]){
    if(!pad.buttons[n]?.pressed){was.delete(n);continue}
    if(was.has(n))continue
    was.add(n);ui.pad=true;ui.touch=false
    if(n===9||n===1){
      if(phase==='play'||phase==='ready')pause()
      else if(phase==='pause'&&n===9)resume()
      else if(phase!=='intro')home()
    }else if(phase==='intro')start(n!==0)
    else if(phase==='result'&&now()-endStart>440)start(rally.duo)
    else if(phase==='play')swing(n===0?3:n===4?1:2)
    else if(phase==='pause'&&n===0)resume()
  }
}

function ownsWindow(){
  try{return !!projector&&!projector.closed&&wallCanvas?.ownerDocument===projector.document&&wallCanvas?.isConnected}
  catch{return false}
}
function dropWindow(){
  if(ownsWindow())projector.close()
  projector=ctxWall=wallCanvas=null
  ui.cast=false
}
function castToggle(){
  if(ownsWindow()){dropWindow();flash('Audience window closed.');return}
  try{
    projector=window.open('','_blank','popup,width=1100,height=720')
    if(!projector)throw new Error()
    const d=projector.document
    d.title='Rallybeaks / Audience'
    d.body.style.cssText='margin:0;overflow:hidden;background:#0e1130'
    wallCanvas=d.createElement('canvas')
    wallCanvas.style.cssText='display:block;width:100vw;height:100vh;object-fit:contain'
    wallCanvas.setAttribute('role','img')
    wallCanvas.setAttribute('aria-label','Live mirror of Rallybeaks')
    d.body.append(wallCanvas)
    ctxWall=wallCanvas.getContext('2d',{alpha:false})
    if(!ctxWall)throw new Error()
    projector.addEventListener('keydown',key)
    projector.addEventListener('keyup',release)
    projector.addEventListener('blur',()=>hold.clear())
    projector.opener=null
    ui.cast=true
    flash('Move the new window to the audience display.')
  }catch{
    dropWindow()
    flash('Allow pop-ups or mirror your screen instead.')
  }
}
function mirror(ts){
  if(!ui.cast||ts-lastWall<32)return
  if(!ownsWindow()){dropWindow();return}
  lastWall=ts
  try{
    const scene=League.project(ui,canvas,phase,rally)
    if(wallCanvas.width!==scene.width||wallCanvas.height!==scene.height){
      wallCanvas.width=scene.width;wallCanvas.height=scene.height
    }
    ctxWall.drawImage(scene,0,0)
  }catch{Ink.set(g);dropWindow();flash('Audience window unavailable.')}
}
window.addEventListener('pagehide',dropWindow)
function saveCard(){
  if(phase!=='result'||ui.booth)return
  const image=document.createElement('canvas'),cw=image.width=1440,ch=image.height=900
  const cg=image.getContext('2d')
  try{
    Field.field(cg,cw,ch,false,1)
    Field.flakes(cg,cw,ch,119,49)
    Board.result({...ui,g:cg,w:cw,h:ch,cx:cw/2,wall:true,tall:false,calm:true,t:0},rally,true)
    const link=document.createElement('a')
    link.download='Rallybeaks-'+(rally.duo?'duo':'solo')+'-'+rally.score+'.png'
    image.toBlob(blob=>{
      if(!blob){flash('Save a screenshot of this result.');return}
      const url=URL.createObjectURL(blob)
      link.href=url
      document.body.appendChild(link)
      link.click();link.remove()
      setTimeout(()=>URL.revokeObjectURL(url),45000)
      if(phase==='result')say('Score card ready.')
    },'image/png')
  }catch{flash('Save a screenshot of this result.')}
  finally{Ink.set(g)}
}
function corners(active){
  const {tall,w}=ui
  const r=tall?43:ui.small?34:27, edge=tall?68:r+23, y=tall?(active?112:71):r+21
  if(active){
    roundButton(ui,'pause','Pause',edge,y,pause,'pause',r)
  }else{
    roundButton(ui,'options','Booth settings',w-edge,y,options,'setup',r)
    roundButton(ui,'records','Today’s local top five',edge,y,league,'cup',r)
    if(!tall){
      const best=ui.records.duo
      Marquee.nameplate(g,edge+r+133,y,239,best?'DUO BEST   '+Arena.fmt(best):'30 SECOND RALLY',paper,21)
    }
  }
  roundButton(ui,'mute',ui.sound?'Mute sound':'Enable sound',active?w-edge:w-edge-2*r-23,y,toggleSound,ui.sound?'audio':'mute',r)
}
function render(){
  const {w,h,tall,t,calm}=ui
  drawn.clear()
  g.setTransform(ui.px,0,0,ui.py,0,0)
  Field.field(g,w,h,tall,ui.px)
  if(!calm)Field.flakes(g,w,h,t,phase==='result'?57:phase==='intro'?29:12)
  if(phase==='intro'){Marquee.intro(ui);corners(false)}
  else if(phase==='help')Board.help(ui)
  else if(phase==='options')Board.settings(ui)
  else if(phase==='league')League.table(ui)
  else if(phase==='pause')Board.paused(ui)
  else if(phase==='result')Board.result(ui,rally)
  else{
    Arena.play(ui,rally,rally.clock)
    if(phase==='ready')Arena.ready(ui,rally,(resumeAt||origin)-t,!!resumeAt)
    corners(true)
  }
  if(ui.alert&&phase!=='options')
    text(ui.alert,ui.cx,h*.17,tall?30:24,paper,ink,8,'bold','center',Math.min(w-142,710))
  clearButtons()
}
let drawnAt=-Infinity,priorPhase=''
const watchActivity=()=>{recent=now()}
window.addEventListener('keydown',watchActivity)
window.addEventListener('pointerdown',watchActivity)
function frame(){
  const ts=ui.t=now()
  if(document.hidden){lastReal=0;requestAnimationFrame(frame);return}
  if(lastReal&&ts-lastReal>2000&&phase==='play')pause()
  lastReal=ts
  pollPad()
  if(phase==='intro'||phase==='league')League.refresh(ts)
  if(ui.alert&&ts>overlayMessageTime)ui.alert=''
  if(phase==='ready'&&ts>=(resumeAt||origin))switchTo('play')
  if(phase==='play'){
    const t=Math.min(rally.duration,elapsed(ts)),i=rally.turn
    rally.advance(t);captureTurns(i,t)
    if(t>=rally.duration)finish(ts)
  }
  if(ui.booth){
    ui.timeout=12000-(ts-endStart)
    if((phase==='result'&&ui.timeout<=0)||(['options','help','pause','league'].includes(phase)&&ts-recent>60000))home()
  }
  const busy=phase==='ready'||phase==='play'
  if(busy||priorPhase!==phase||ts-drawnAt>=(ui.calm?62:31)){
    priorPhase=phase;drawnAt=ts
    render()
    mirror(ts)
  }
  requestAnimationFrame(frame)
}
function boot(){
  resize()
  document.getElementById('startInfo').hidden=true
  say('Rallybeaks. F and J for two players. Space for solo. S for booth settings.')
  requestAnimationFrame(frame)
}
if(document.fonts?.load){
  Promise.all([document.fonts.load('italic 900 48px Stadium'),document.fonts.load('800 27px Turn'),
    document.fonts.load('700 24px Turn')]).then(boot,boot)
}else boot()
})()

