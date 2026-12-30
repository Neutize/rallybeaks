// Optional headless test with Playwright. Does not contact any venue or website.
const path=require('node:path')
const {pathToFileURL}=require('node:url')
const assert=require('node:assert/strict')
const engine=process.argv[2]||'chromium',total=Number(process.argv[3]||100)
const pw=require(process.env.PW_PATH||'playwright')
if(!['chromium','firefox','webkit'].includes(engine)||!Number.isInteger(total)||total<2||total>3000)throw Error('Engine and 2 to 3000 rounds expected')
;(async()=>{
  const b=await pw[engine].launch({headless:true})
  try{
    const errors=[]
    const p=await b.newPage({offline:true,viewport:{width:800,height:450},reducedMotion:'reduce'})
    p.on('pageerror',e=>errors.push(e.message))
    p.on('request',req=>{if(!req.url().startsWith('file:'))errors.push('External request')})
    await p.addInitScript(()=>{
      let t=0,next=[]
      const DynamicDate=Date
      window.Date=class extends DynamicDate{
        constructor(...a){super(...(a.length?a:[2027,0,1,12,0,0,0]))}
      }
      Object.defineProperty(performance,'now',{value:()=>t})
      window.requestAnimationFrame=fn=>next.push(fn)
      window.tick=diff=>{
        t+=diff
        const a=next
        next=[]
        if(a.length!==1)throw Error('Expected one animation loop. Found '+a.length)
        a[0](t)
      }
    })
    await p.goto(pathToFileURL(path.resolve(__dirname,'../index.html')).href)
    await p.waitForFunction(()=>document.getElementById('startInfo').hidden,undefined,{polling:50})
    const report=await p.evaluate(rounds=>{
      const tick=window.tick, button=id=>document.getElementById('ui-'+id)
      const expect=(condition,text)=>{if(!condition)throw Error(text)}
      const click=id=>{expect(button(id),'Missing '+id);button(id).click()}
      const key=code=>{
        window.dispatchEvent(new KeyboardEvent('keydown',{code}))
        window.dispatchEvent(new KeyboardEvent('keyup',{code}))
      }
      tick(0)
      // Count calls made by the UI after boot. Do not count calls made by the test itself.
      const calls={}
      for(const [type,methods] of [
        [window.Rallybeaks.Rally,['target','pointsAt','syncedAt','caughtAt','press','accuracy']],
        [window.Rallybeaks.Standings,['ticketAt','scoreAt','syncsAt','finish']]
      ]){
        for(const method of methods){
          const base=type.prototype[method]
          calls[method]=0
          type.prototype[method]=function(...args){
            calls[method]++
            return base.apply(this,args)
          }
        }
      }
      const n=document.querySelectorAll('button').length
      click('options');tick(90);click('kiosk');tick(90);click('back');tick(90)
      let best=0,duos=0
      const due=[1370,2740,4110,5480,6910,8160,9410,10660,11910,13330,14450,15570,16690,17810,19210,20220,21230,22240,23250,24630,25530,26430,27330,28230,29580]
      for(let k=0;k<rounds;k++){
        const duo=k%2===0
        if(duo)duos++
        click(duo?'duo':'solo');tick(100);tick(2000)
        expect(button(duo?'strike1':'strike3'),'Wrong mode')
        let prev=0
        for(let i=0;i<25;i++){
          tick(due[i]-prev);prev=due[i]
          if(i>=Math.min(k%27,25))continue
          if(!duo)key('Space')
          else if((i+1)%5===0){key('KeyJ');key('KeyF')}
          else key(i%2?'KeyJ':'KeyF')
          tick(96);prev+=96
        }
        tick(30000-prev)
        const hits=Math.min(k%27,25),goal=hits*150+Math.floor(hits/5)*250
        expect(document.getElementById('notice').textContent.includes('. '+goal+' points out of 5000.'),'Unexpected score after round '+k)
        best=Math.max(best,goal)
        expect(!button('card')&&button('again')&&!button('solo'),'End screen failed')
        tick(11999);expect(button('again'),'Early reset')
        tick(1)
        expect(button('duo')&&button('solo')&&document.querySelectorAll('button').length===n,'Leaked UI')
      }
      let bytes=0,stored=false
      try{
        const raw=localStorage.getItem('rallybeaks.today.v1')
        if(raw){
          const d=JSON.parse(raw)
          expect(d.duo.rounds===duos&&d.solo.rounds===rounds-duos,'Wrong match counts')
          expect(d.duo.top.length<=5&&d.solo.top.length<=5&&raw.length<1200,'Unbounded history')
          bytes=raw.length
          stored=true
        }
      }catch(e){if(e.name!=='SecurityError')throw e}
      for(const [name,count] of Object.entries(calls))expect(count>0,'Missing caller of '+name)
      return {rounds,duos,solo:rounds-duos,best,passes:rounds*25,stored,bytes,calls}
    },total)
    assert.deepEqual(errors,[])
    console.log(JSON.stringify({engine,...report}))
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

