const Arena=(()=>{
  const {push,pop,path,poly,oval,grad,text,star,arc,line,ball,bird,clamp,mix,palettes,ink,paper,gold,pi,tau}=Ink
  const {drawKey,nameplate}=Marquee
  const {sin,cos,abs,min,max}=Math
  const fmt=v=>String(v).replace(/\B(?=(\d{3})+(?!\d))/g,',')
  const flares=[palettes[0][0],palettes[1][0],gold]
  const names=['LEFT','RIGHT','BOTH']
  const grade=g=>g===3?'PERFECT':g===2?'GREAT':g===1?'SAVED':g===-1?'EARLY':'LATE'
  const duoKeys=ui=>ui.pad?'L1 + R1':ui.touch?'TAP BOTH':'F + J'
  function center(ui,n){
    const {w,h,cx,tall}=ui, reach=tall?w*.288:min(w*.271,446)
    return [n===1?cx-reach:n===2?cx+reach:cx,h*(tall?.457:n===3?.522:.502)]
  }
  function stars(x,y,r,t,color){
    for(let i=0;i<12;i++){
      const a=i*tau/12,d=r*(1.2+t*1.4*(i%3===0?1.2:1))
      push(x+cos(a)*d,y+sin(a)*d,a+.2*t)
      let s=r*.14*(1-t)
      if(i%3===1)star(0,0,s*2,color,a)
      else poly([-s*2,0,s,-s*.55,2*s,0,s,s*.55],i%3===0?paper:color)
      pop()
    }
  }
  function ring(x,y,r,eta,k,tone,locked,pulse,calm){
    const rx=r*(1+.7*clamp(eta/740))
    const active=abs(eta)<=185&&!locked,c=active?'#eaff6a':tone
    push(x,y)
    oval(0,0,r,r,active?'#fdffbea4':'#18265398',ink,13)
    arc(0,0,r,0,tau,c,7)
    if(!locked){
      arc(0,0,rx,0,tau,'#101431a1',9)
      arc(0,0,rx,0,tau,active?'#fffde7':paper,active?8:4)
      for(let i=0;i<4;i++){
        push(0,0,i*pi/2)
        const z=rx+8+(active&&!calm?3*sin(pulse*.018):0)
        poly([-8,-z-11,0,-z,8,-z-11],c,ink,2.5);pop()
      }
    }
    if(!locked)text(k,0,1,k.length>=4?30:42,paper,ink,7,'sport','center',r*1.6)
    else if(locked>0)path('M-20 -3 L-5 14 23 -15',null,paper,9)
    else path('M-13 -13 L13 13 M-13 13 L13 -13',null,paper,8)
    pop()
  }
  function scoreboard(ui,r,t){
    const {cx,h,w,g,tall}=ui
    const f=tall?1.12:1, y=tall?116:64
    push(cx,y,0,f)
    const seconds=(max(0,30000-t)/1000).toFixed(1)
    path('M-241 -49 H241 L222 37 192 51 H-192 L-222 37Z',ink,ink,7)
    path('M-237 -45 H237 L235 -38 H-235Z','#405082')
    path('M-218 33 L-191 47 H-69 L-64 33Z','#159fa8')
    path('M218 33 L191 47 H69 L64 33Z','#ff615b')
    line(-8,-29,-19,24,'#46547b',3)
    text('SCORE',-183,-5,17,'#95bbff',null,0,'bold')
    text(fmt(r.score),-43,-3,54,paper,null,0,'sport','right',106)
    const col=t<25000?gold:'#ff805d'
    arc(32,-3,14,0,tau,paper,3);line(32,-3,31,-11,paper,3);line(32,-3,39,0,paper,3)
    text(seconds,114,-4,54,col,null,0,'sport')
    text('S',184,4,24,paper)
    for(let i=0;i<5;i++){
      const z=i*21-42
      let last=i*5+4,done=r.turn>last,ok=done&&r.caughtAt(last)
      poly([z,32,z+7,39,z,46,z-7,39],ok?gold:done?'#53546c':i===Math.floor(r.turn/5)?'#fffef5':'#454a68')
    }
    pop()
    if(ui.wall&&!tall)text('ON COURT',w-154,y,25,gold,ink,8,'bold')
    if(r.chain>1)text(r.chain+' IN A ROW',cx,y+(tall?103:81),tall?36:28,paper,ink,9)
  }
  function pads(ui,r,source,t){
    const {g,w,h,tall,cx,wall}=ui
    const y=tall?h*.839:h*.866
    const num=r.duo?2:1
    for(let j=0;j<num;j++){
      const wing=r.duo?j+1:3
      const width=r.duo?(tall?w*.45:Math.min(402,.276*w)):(tall?w*.8:468)
      const x=r.duo?cx+(j?1:-1)*(tall?w*.241:min(.283*w,488)):cx
      const size=tall?min(161,h*.12):94
      const p=wing===3?[gold,'#ffad31','#f07025']:palettes[j]
      const trn=r.turn
      const aiming=source===3||source===wing||wing===3
      const diff=r.due(trn)-t
      const ready=trn<r.count&&aiming&&diff>=-185&&diff<=185
      const recent=t>=0&&t-ui.lastPress[wing-1]<128
      const a=width/2,b=size/2
      push(x,y+(recent?6:0),0,ready&&!ui.calm?1.03:1)
      let sides=[-a+18,-b,a-14,-b,a,-b+14,a-11,b-9,a-22,b,-a+13,b,-a,b-11,-a+8,-b+12]
      push(0,recent?1:8);poly(sides,p[2],ink,9);pop()
      poly(sides,aiming?p[0]:'#2c3666',ink,7)
      poly([-a+20,-b+4,a-18,-b+4,a-21,-b+9,-a+15,-b+9],aiming?'#fff6c7':p[0])
      if(ready){push(0,0,0,1.026,1.1);poly(sides,null,'#f8ff84',4);pop()}
      const fg=aiming?ink:p[0]
      const key=r.duo?(ui.pad?(j?'R1':'L1'):(j?'J':'F')):(ui.pad?'A':'SPACE')
      const phrase=ready?'HIT!':r.duo?(j?'RIGHT':'LEFT'):'HIT'
      if(!ui.touch||ui.pad){
        const offset=wing===3?-59:-35
        text(phrase,offset,1,tall?54:46,fg,null,0,'sport','center',width*.51)
        drawKey(g,width*.263,4,key,tall?56:47,aiming?paper:p[0])
      }else text(ready?'HIT!':aiming?'TAP':phrase,0,-1,tall?66:52,fg,null,0,'sport')
      pop()
      if(!wall){
        const width=wing===3?w:w/2,tx=wing===3?cx:wing===1?w/4:w*.75
        const top=tall?189:99
        ui.mark('strike'+wing,wing===3?'Hit':wing===1?'Left hit':'Right hit',tx,(top+h)*.5,width,h-top,()=>ui.swing(wing),true)
      }
    }
  }

  function drawFlight(ui,model,now){
    const {g,w,h,cx,tall,calm,t}=ui
    const n=model.turn, previous=max(n-1,0), flying=n<model.count
    const source=flying?model.target(n):0, e=model.due(n)-now
    const settledAt=ui.hits[previous]??model.due(n-1)
    const after=now-settledAt, old=model.target(n-1)
    const boost=calm?0:n&&after>=0?clamp(1-after/395)**2:0
    const pulse=calm?0:t
    const s=tall?min(w/1710,.55):.697*ui.unit, rad=tall?49:51*ui.unit
    const [tx,ty]=center(ui,source||3)
    const [px,py]=n?center(ui,old):[cx,h*(tall?.314:.325)]
    const hue=flares[source-1]||gold
    for(let i=0;i<2;i++){
      let dir=i?1:-1, include=Number((old&(i+1))!==0),hot=(source&(i+1))!==0
      let amp=include*boost
      let x=cx+dir*(tall?w*.345:min(w*.369,637))-dir*amp*(tall?38:54)
      let y=h*(tall?.667:.635)+8*sin(pulse*.0034+i*2)-amp*50
      if(source===3&&flying&&e<710&&!calm){
        const dash=clamp(1-e/710)
        x-=dir*dash*dash*(tall?w*.105:w*.154)
      }
      const act=hot&&flying&&!calm?clamp(1-abs(e)/286):0
      bird(x,y,s*(1+.04*act),i,pulse,{calm,tilt:mix(-.12,.14,act)-.23*amp,hit:amp,happy:amp>.4&&model.caughtAt(previous),blink:!calm&&!hot&&(t+310*i)%4150<84})
    }
    if(flying){
      const dg=source===3?(model.duo?0:model.grade(n,1)):model.grade(n,source)
      const cue=source===3?(model.duo?'BOTH':'STAR'):!model.duo?(ui.touch?'TAP':ui.pad?'A':'HIT'):ui.touch?(source===1?'L':'R'):ui.pad?(source===1?'L1':'R1'):(source===1?'F':'J')
      const gap=model.due(n)-(n?settledAt:0)
      const u=clamp((now-(n?settledAt:0))/gap)
      const ballR=tall?37:38*ui.unit
      const arch=n===0?h*.075:abs(tx-px)>w*.42?h*.22:h*.176
      const at=z=>{
        z=clamp(z)
        return [mix(px,tx,z),mix(py,ty,z)-4*arch*z*(1-z)]
      }
      const a=model.grade(n,1),b=model.grade(n,2)
      const both=model.duo&&source===3, lock=both?(a&&b?min(a,b):0):dg
      ring(tx,ty,rad,e,cue,hue,lock,pulse,calm)
      if(!calm)for(let i=11;i>0;i--){
        const [x,y]=at(u-i*.011),f=1-i/12
        push();g.globalAlpha=.25*f;oval(x,y,ballR*f,ballR*f,i%2===1?hue:'#fffed1');pop()
      }
      const [x,y]=at(u)
      ball(x,y,ballR,pulse,1,calm)
      const txt=lock<0?'EARLY':lock>0?'READY':abs(e)<=185?'HIT!':both?(a?'RIGHT!':b?'LEFT!':duoKeys(ui)):source===3?'DOUBLE':names[source-1]
      const accent=lock<0?'#ff9e6b':abs(e)<=185?'#edff83':hue
      if(!tall||source===3||lock||abs(e)<=185)nameplate(g,tx,ty+rad+42,txt.length>6?215:160,txt,accent,tall?33:27)
      if(both)for(let i=0;i<2;i++){
        let state=i?b:a
        push(tx+(i?1:-1)*(rad+52),ty)
        oval(0,0,18,18,state<0?'#ff7663':state?'#d5ff88':flares[i],ink,5)
        if(!state)text(ui.touch?(i?'R':'L'):(ui.pad?(i?'R':'L'):(i?'J':'F')),0,1,22,ink,null,0,'bold')
        else if(state>0)path('M-9 0 L-2 7 9 -7',null,ink,5)
        else path('M-6 -6 L6 6 M-6 6 L6 -6',null,ink,4)
        pop()
      }
    }
    if(n>0&&after<688){
      const z=clamp(after/688),ok=model.caughtAt(previous),col=ok?gold:'#ffe4e5'
      if(ok&&!calm)stars(px,py,rad,z,flares[old-1])
      const a=model.grade(previous,1),b=model.grade(previous,2)
      const g0=old===3?min(a,b):old===1?a:b
      const status=model.syncedAt(previous)?(model.duo?'IN SYNC':'SUPER'):old===3&&max(a,b)>0&&min(a,b)<0?'HALF':grade(g0)
      const value=model.pointsAt(previous)
      const fy=py-(old===3?112:95)-(calm?0:z*50),offset=old===3?(source===1?1:-1)*(tall?148:168):(old===1?-1:1)*rad*.7
      push(px+offset,fy,-.073);g.globalAlpha*=clamp((1-z)*3)
      text(status,0,0,tall?40:42,col,ink,10)
      if(value){
        const gap=old===3&&model.duo
        const offset=model.delta(previous,old===2?2:1)
        const apart=Math.abs(model.delta(previous,1)-model.delta(previous,2))
        const cue=gap?(ok?apart+' ms apart':'one hit'):offset===0?'on time':abs(offset)+' ms '+(offset<0?'early':'late')
        text('+'+value+'   /   '+cue,0,39,tall?25:23,paper,ink,7,'bold','center',tall?209:245)
      }
      pop()
    }
    if(n&&after<550&&old===3&&model.syncedAt(previous)&&!calm)
      for(let v=0;v<2;v++)stars(cx+(v?-1:1)*w*.345,h*.395,58,after/550,palettes[v][0])
    if(tall&&model.duo){
      const cap=source===3?(ui.touch?'TAP TOGETHER':'HIT TOGETHER'):source===1?'LEFT TURN':source===2?'RIGHT TURN':'FINISH!'
      text(cap,cx,max(h*.229,274),44,hue,ink,11)
    }
    return source
  }
  function play(ui,r,now){
    const {g,w,h,cx,tall}=ui, ms=clamp(now,0,r.duration)
    const source=drawFlight(ui,r,ms)
    scoreboard(ui,r,ms)
    pads(ui,r,source,now)
    if(!ui.wall&&r.duo&&!tall){
      const special=source===3
      text(special?'HIT TOGETHER':('PASS  '+min(25,r.turn+1)+' / 25'),cx,h*.87,special?37:29,special?gold:paper,ink,8)
    }
  }
  function ready(ui,r,remaining,isResume=false){
    const {g,w,h,cx,tall}=ui
    const seconds=Math.max(1,Math.ceil(remaining/700))
    g.fillStyle='#090c2cb0';g.fillRect(0,0,w,h)
    const cY=h*(tall?.38:.414),sx=clamp((remaining%700)/700)
    nameplate(g,cx,cY-(tall?183:142),423,isResume?'RESUMING':r.duo?'TEAM UP':'SOLO FLIGHT',paper,tall?33:29)
    push(cx,cY+2,0,ui.calm?1:1.03-.13*sin(sx*pi))
    oval(0,0,92,92,ink,paper,6);arc(0,0,101,-pi*.5,-pi*.5+tau*sx,gold,9)
    text(String(seconds),-2,-2,147,gold);pop()
    const msg=isResume?'Continue the rally':r.duo?(ui.touch?'Tap your side':'Hit your key'):(ui.touch?'Tap anywhere':'Press '+(ui.pad?'A':'Space'))
    text(msg,cx,cY+155,tall?53:48,paper,ink,9)
    text('Strike when the rings meet',cx,cY+211,tall?32:28,'#fffad4',ink,7,'bold')
  }
  return {fmt,play,center,ready,stars,ring}
})()

