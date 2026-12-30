// Run from the project root with: node --test test/rules.cjs
const test = require('node:test')
const a = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const context = Object.create(null)
require('node:vm').runInNewContext(fs.readFileSync(path.join(__dirname, '../web/Rallybeaks.js'),'utf8'),context,{timeout:1000})
const { Rally } = context.Rallybeaks
const expectedTimes = [
  1370,2740,4110,5480,6910,
  8160,9410,10660,11910,13330,
  14450,15570,16690,17810,19210,
  20220,21230,22240,23250,24630,
  25530,26430,27330,28230,29580
]
const route = [1,2,1,2,3, 2,1,2,1,3, 1,2,1,2,3, 2,1,2,1,3, 1,2,1,2,3]
const turns = [...route.keys()]
const perfect = (duo) => {
  let r = new Rally(duo)
  for (const i of turns) {
    for (const wing of duo?[1,2].filter(w=>w&route[i]):[3]) {
      a.equal(r.press(wing,expectedTimes[i]),3)
      a.equal(r.press(wing,expectedTimes[i]),0)
    }
    a.equal(r.turn,i+1)
    a.equal(r.pointsAt(i),route[i]===3?400:150)
    a.equal(r.caughtAt(i),true)
    a.equal(r.syncedAt(i),route[i]===3)
  }
  r.advance(30000)
  a.deepEqual([r.turn,r.saves,r.perfects,r.syncs,r.pairs,r.chain,r.longest,r.score,r.accuracy(1),r.accuracy(2)],
              [25,25,25,5,5,25,25,5000,100,100])
}
test('equal solo and co-op ceiling and equal opportunities',()=>{
  const r = new Rally(true)
  a.equal(r.duration,30000)
  a.deepEqual(turns.map(i=>r.due(i)),expectedTimes)
  a.deepEqual(turns.map(i=>r.target(i)),route)
  for(const key of [1,2])a.equal(route.filter(m=>m&key).length,15)
  perfect(false);perfect(true)
})
test('inclusive timing bands and one swing per wing',()=>{
  for (let d=-340;d<=340;d++) {
    const r=new Rally(true), t=1370+d
    const g=d < -185?-1:d>185?0:Math.abs(d)<=56?3:Math.abs(d)<=115?2:1
    // At +265 the next flight accepts its first swing, on the opposite wing.
    a.equal(r.press(2,t),d>=265?-1:0)
    a.equal(r.press(3,t),0)
    a.equal(r.press(1,t),g)
    a.equal(r.press(1,t),0)
    r.advance(1610)
    a.equal(r.grade(0,1),d>185?-2:g)
    a.equal(r.score,[0,60,100,150][Math.max(0,g)])
  }
})
test('simultaneous tap, either wing first, inclusive 80 ms spread',()=>{
  for(const u of [1,2])for(const gap of [0,25,79,80,81,113,211,270,370]){
    const r=new Rally(true), t=r.due(4)
    r.advance(t-500)
    const off=Math.floor(gap/2)
    a.ok(r.press(u,t-off)>0)
    a.equal(r.turn,4)
    a.ok(r.press(3-u,t-off+gap)>0)
    a.equal(r.turn,5)
    a.equal(r.syncs,Number(gap<=80))
    a.equal(r.pairs,1)
  }
})
test('a partial team save awards only that swipe, never a combo',()=>{
  const r=new Rally(true)
  r.press(2,5480)
  r.press(1,6910)
  r.advance(7100)
  a.equal(r.chain,0)
  a.equal(r.saves,1)
  a.equal(r.score,300)
  a.equal(r.pointsAt(4),150)
  a.equal(r.grade(4,2),-2)
  a.equal(r.accuracy(1),33)
  a.equal(r.accuracy(2),33)
})
test('no deadlock after a time jump or stale event',()=>{
  const r=new Rally(false)
  r.advance(19100)
  a.equal(r.press(3,16690),0)
  a.equal(r.press(1,19100),0)
  a.equal(r.press(3,19210),3)
  r.advance(0)
  a.equal(r.clock,19210)
  r.advance(60000)
  a.equal(r.turn,25)
  a.equal(r.clock,30000)
  a.equal(r.score,400)
  a.equal(r.press(3,60000),0)
})
test('continuous mashing cannot score',()=>{
  for (const duo of [false,true]){
    let r=new Rally(duo)
    for(let i=0;i<=30000;i+=20)for (const k of duo?[1,2]:[3])r.press(k,i)
    r.advance(30000)
    a.equal(r.score,0)
    a.equal(r.longest,0)
  }
})
test('500 seeded games agree with an independent table of awards at 30, 60 and 144 Hz',()=>{
  let x=731805
  const roll=()=>((x=Math.imul(x,1664525)+1013904223>>>0)%10000)/10000
  const value=(d)=>Math.abs(d)>185?0:Math.abs(d)<=56?150:Math.abs(d)<=115?100:60
  for(let j=0;j<500;j++){
    const duo=(j%2===0)
    let expected=0, hits=0,longest=0,chain=0,syncs=0
    const events=[]
    for (const i of turns) {
      const m=route[i], at=expectedTimes[i], z=m===3
      const da=roll()<0.09?null:Math.round(roll()*500)-250
      const db=duo?(roll()<0.09?null:Math.round(roll()*500)-250):da
      if(!duo && da!=null)events.push([at+da,3])
      if(duo && da!=null && (m&1))events.push([at+da,1])
      if(duo && db!=null && (m&2))events.push([at+db,2])
      const va=da==null?0:value(da),vb=db==null?0:value(db)
      const caught=((m&1)===0 || va>0)&&((m&2)===0 || vb>0)
      if(caught){hits++;chain++;longest=Math.max(longest,chain)}else chain=0
      const bonus=z && caught && (duo?Math.abs(da-db)<=80:va===150)
      expected+=((m&1)?va:0)+((m&2)?vb:0)+(bonus?100:0)
      syncs+=Number(bonus)
    }
    events.sort((a,b)=>a[0]-b[0])
    for(const rate of [30,60,144]){
      let frame=0,r=new Rally(duo)
      for (const [t,w] of events){
        while(1000*frame/rate<t)r.advance(Math.floor(1000*frame++/rate))
        r.press(w,t)
      }
      r.advance(30000)
      a.deepEqual([r.score,r.saves,r.longest,r.syncs],[expected,hits,longest,syncs])
    }
  }
})


const {Standings} = context.Rallybeaks
function table(b) {
  return Array.from({length:b.capacity},(_,i)=>[b.ticketAt(i),b.scoreAt(i),b.syncsAt(i)])
}

test('ties use syncs then earliest round and zero scores never place',()=>{
  const b=new Standings(0)
  a.equal(b.finish(0,0),0)
  for(const s of [400,300,600,400,400,500])b.finish(s,0)
  a.deepEqual(table(b),[[4,600,0],[7,500,0],[2,400,0],[5,400,0],[6,400,0]])
  a.equal(b.finish(400,1),3)
  a.equal(b.place(6),0)
  a.equal(b.place(8),3)
  a.deepEqual(table(b),[[4,600,0],[7,500,0],[8,400,1],[2,400,0],[5,400,0]])
})

test('a restart restores the top five without trusting the stored row order',()=>{
  const b=new Standings(56)
  const invalid=[[0,150,0],[57,400,1],[1,5001,5],[1,-10,0],[1,100,-1],
    [1,5000,6],[1,505,0],[1,5000,4],[1,210,1]]
  for(const row of invalid)a.equal(b.restore(...row),0)
  a.equal(b.place(0),0)
  a.equal(b.restore(8,3800,0),1)
  a.equal(b.restore(8,4500,0),0)
  a.equal(b.restore(1,3800,0),1)
  a.equal(b.restore(19,4410,4),1)
  a.equal(b.finish(4500,4),1)
  a.deepEqual(table(b),[[57,4500,4],[19,4410,4],[1,3800,0],[8,3800,0],[0,0,0]])
  a.equal(new Standings(-1).rounds,0)
  a.equal(new Standings(10000).rounds,0)
})

test('five local slots agree with an independent sorted list after every one of 9,000 rounds',()=>{
  let seed=31
  const rand=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)%n)
  let b=new Standings(0)
  let expected=[]
  for(let i=1;i<=9000;i++){
    const s=rand(6),score=400*s+10*rand(301)
    if(score)expected.push([i,score,s])
    expected.sort((a,b)=>b[1]-a[1]||b[2]-a[2]||a[0]-b[0])
    expected=expected.slice(0,5)
    const place=b.finish(score,s)
    a.equal(place,expected.findIndex(x=>x[0]===i)+1)
    if(i%29===0){
      const next=new Standings(b.rounds)
      for(const row of table(b).reverse())next.restore(...row)
      b=next
    }
    a.deepEqual(table(b).filter(x=>x[0]!==0),expected)
  }
})


test('all ten Kotlin members marked unused by Kotlin-only inspection are still on the web bridge',()=>{
  const callers=['arena','board','driver','league'].map(name=>fs.readFileSync(path.join(__dirname,'../web',name+'.js'),'utf8')).join('\n')
  for(const [type,methods] of [
    [Rally,['target','pointsAt','syncedAt','caughtAt','press','accuracy']],
    [Standings,['ticketAt','scoreAt','syncsAt','finish']]
  ]){
    for(const name of methods){
      a.equal(typeof type.prototype[name],'function',name)
      a.ok(callers.includes('.'+name+'('),name)
    }
  }
})

