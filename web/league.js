/* The host keeps five slots per mode. No form, names, network calls or tracking. */
const League=(()=>{
  const {push,pop,path,poly,oval,grad,text,star,line,ink,paper,gold,palettes}=Ink
  const key='rallybeaks.today.v1',sides=['duo','solo']
  let day='', lastCheck=-Infinity, local=false
  const boards={},records={}
  const stamp=()=>{
    const d=new Date()
    return [d.getFullYear(),d.getMonth()+1,d.getDate()].join('-')
  }
  const num=n=>String(n).padStart(3,'0')
  const row=(b,i)=>[b.ticketAt(i),b.scoreAt(i),b.syncsAt(i)]
  const safeNumber=n=>Number.isInteger(n)&&n>=0&&n<10000
  function refresh(ts=Infinity){
    if(ts!==Infinity&&ts-lastCheck<1000)return
    if(ts!==Infinity)lastCheck=ts
    const today=stamp()
    if(day===today)return
    day=today
    let data=null
    try{
      const raw=localStorage.getItem(key)
      local=true
      if(raw&&raw.length<1200)data=JSON.parse(raw)
    }catch{local=false}
    for(const mode of sides){
      const info=data?.day===day?data[mode]:null
      const b=boards[mode]=new Rallybeaks.Standings(safeNumber(info?.rounds)&&info.rounds<9999?info.rounds:0)
      if(Array.isArray(info?.top))for(const item of info.top.slice(0,5)){
        if(Array.isArray(item)&&item.length===3&&item.every(safeNumber))b.restore(...item)
      }
      records[mode]=b.scoreAt(0)
    }
  }
  function finish(mode,score,syncs){
    refresh()
    const b=boards[mode], rank=b.finish(score,syncs)
    records[mode]=b.scoreAt(0)
    const out={day}
    for(const name of sides){
      const s=boards[name]
      out[name]={rounds:s.rounds,top:Array.from({length:s.capacity},(_,i)=>row(s,i)).filter(a=>a[0]>0)}
    }
    try{localStorage.setItem(key,JSON.stringify(out));local=true}catch{local=false}
    return {ticket:b.rounds,rank}
  }
  function rows(mode,ticket=0,step=77){
    const b=boards[mode],duo=mode==='duo'
    for(let i=0;i<b.capacity;i++){
      const [n,score,syncs]=row(b,i),featured=n&&n===ticket,lead=!i&&n
      const hue=lead?gold:paper
      push(0,i*step)
      const bh=step*.429
      poly([-210,-bh,218,-bh,205,bh,-221,bh],featured?'#275867':i%2?'#232852':'#2d3461',featured?'#66fbe6':null,3)
      text(i+1,-179,0,41,lead?gold:'#acbeec')
      if(n){
        text((duo?'PAIR ':'RUN ')+num(n),-132,-8,26,hue,null,0,'bold','left')
        for(let j=0;j<5;j++)star(-125+j*21,16,7,j<syncs?gold:'#596895')
        text(Arena.fmt(score),169,0,51,hue,null,0,'sport','right')
      }else{
        text('OPEN',-128,0,23,'#98a5cf',null,0,'bold','left')
        line(128,0,160,0,'#98a5cf',4)
      }
      pop()
    }
  }
  function table(ui){
    const {g,cx,h,w,tall,leagueMode:mode}=ui
    Board.veil(ui)
    const s=tall?1.33:1
    const x=cx,y=h/2-347*s
    push(x,y,0,s)
    poly([-266,-20,296,-20,284,697,248,718,-302,718,-290,6],grad(0,0,0,718,['#2e3661','#101636']),ink,11)
    text('TODAY’S TOP FIVE',0,39,54,gold,ink,7)
    for(let i=0;i<2;i++){
      const dx=i?118:-118,active=sides[i]===mode
      push(dx,115)
      poly([-107,-30,114,-30,104,30,-114,30],active?palettes[i][0]:'#1a1c43')
      text(i?'SOLO':'DUO',0,0,36,active?ink:paper)
      ui.mark('tab'+i,i?'Solo results':'Duo results',x+dx*s,y+115*s,227*s,68*s,()=>ui.leagueMode=sides[i])
      pop()
    }
    push(0,201);rows(mode,0,74);pop()
    text(boards[mode].rounds+' ROUNDS   /   '+(local?'THIS DEVICE':'THIS SESSION'),0,564,22,paper,null,0,'bold')
    text('Stars break ties, then the earlier round.',0,596,20,'#b9c6ef',null,0,'body')
    pop()
    Marquee.bigButton(ui,'back','DONE','Close top five',x,y+658*s,377*s,69*s,ui.home,{size:s*38})
  }
  let output
  function project(ui,canvas,phase,r){
    if(!output){output=document.createElement('canvas');output.width=1920;output.height=1080}
    const g=output.getContext('2d',{alpha:false})
    const mode=r?(r.duo?'duo':'solo'):phase==='league'?ui.leagueMode:(ui.calm?ui.leagueMode:sides[Math.floor(ui.t/7300)%2])
    const b=boards[mode],done=phase==='result',duo=mode==='duo'
    Ink.set(g)
    g.fillStyle=grad(0,0,1920,1080,['#0f1030','#263469','#0d1332'])
    g.fillRect(0,0,1920,1080)
    for(let i=-230;i<2400;i+=55)line(i,0,i-490,1080,'#b0d8ff0b',19)
    Marquee.logo(g,245,73,341)
    const tag=done?'FINAL SCORE':phase==='pause'?'TIME OUT':r?'LIVE RALLY':'UP NEXT'
    const ticket=done?ui.ticket:b.rounds+1
    text(tag,756,77,58,paper,ink,8)
    Marquee.nameplate(g,1204,80,302,(duo?'PAIR ':'RUN ')+num(ticket),gold,34)
    const s=Math.min(1380/canvas.width,778/canvas.height),w=canvas.width*s,h=canvas.height*s
    const x0=718-w/2,y0=533-h/2
    g.fillStyle=ink;g.fillRect(23,137,1390,792)
    g.drawImage(canvas,x0,y0,w,h)
    g.strokeStyle='#6179b8';g.lineWidth=3;g.strokeRect(23,137,1390,792)
    push(1667,0)
    text('TOP FIVE',0,85,84,gold,ink,9)
    text((duo?'DUO':'SOLO')+'   /   TODAY',0,162,34,palettes[duo?0:1][0],null,0,'bold')
    push(0,266);rows(mode,done?ticket:0,108);pop()
    text(b.rounds+' ROUNDS',0,822,49,paper)
    text(local?'ON THIS STATION':'THIS SESSION',0,881,26,'#bed9ff',null,0,'bold')
    pop()
    if(r){
      const score=r.score
      const target=b.scoreAt(0),diff=target-score
      text(done?(ui.rank?'#'+ui.rank+' TODAY':'TRY AGAIN'):'PASS '+Math.min(r.turn+1,25)+' / 25',50,1003,53,gold,ink,7,'sport','left')
      for(let i=0;i<25;i++){
        const x=366+i*38,hit=i<r.turn
        const col=hit?r.caughtAt(i)?'#71fce2':'#ff825d':i===r.turn?paper:'#566388'
        if(i%5===4)star(x,1004,19,r.syncedAt(i)?gold:col)
        else oval(x,1004,11,11,col)
      }
      const status=diff>0?Arena.fmt(diff)+' TO TIE FIRST':!score?(done?'NEXT TEAM':'SET THE MARK'):diff<0||done&&ui.rank===1?'LEADING':'TIED ON POINTS'
      text(status,1870,1004,49,paper,ink,7,'sport','right',533)
    }else{
      text('ONE BUTTON EACH. JOIN FORCES ON EVERY FIFTH PASS.',958,1003,54,paper,ink,7)
    }
    Ink.set(ui.g)
    return output
  }
  return {refresh,records,finish,num,table,project}
})()

