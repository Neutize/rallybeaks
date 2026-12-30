const Board=(()=>{
  const {push,pop,path,poly,oval,grad,text,star,arc,line,ball,bird,pennant,random,clamp,mix,palettes,ink,deep,paper,gold,pi,tau}=Ink
  const {drawKey,nameplate,roundButton,bigButton,logo}=Marquee
  const {min,max,sin,cos}=Math
  const {fmt}=Arena
  function veil(ui,opacity=.68){
    const {g,w,h}=ui
    g.fillStyle='rgba(10,12,43,'+opacity+')';g.fillRect(0,0,w,h)
  }
  function panel(ui,title,bw,bh){
    const {g,cx,h,tall}=ui
    veil(ui)
    let y=(h-bh)/2
    push(cx,y)
    let a=bw/2
    poly([-a+44,-4,a-34,-4,a,22,a,bh-40,a-32,bh,-a+27,bh,-a,bh-31,-a,44],ink,'#070b21',12)
    poly([-a+47,4,a-38,4,a-10,28,a-10,bh-46,a-38,bh-9,-a+32,bh-9,-a+10,bh-36,-a+10,48],grad(0,0,0,bh,['#32366e','#191e44','#111634']),'#7f9cd5',2)
    text(title,0,tall?90:64,tall?75:62,gold,ink,8)
    pop()
    return y
  }
  function help(ui){
    const {w,h,cx,tall,g,t}=ui
    const bh=tall?997:697, bw=tall?769:860
    const y=panel(ui,'HOW TO PLAY',bw,bh)
    const ts=tall?1.15:1,base=y+(tall?216:163)
    const rows=[
      ['ONE BUTTON EACH',ui.touch?'Tap your half of the screen.':'Left uses F. Right uses J.',ui.touch?'Solo? Tap either half.':'Solo? Use the space bar.'],
      ['TIME YOUR HIT','Swing as the white ring closes.','One try per pass. Aim for perfect.'],
      ['MEET IN THE MIDDLE','Every fifth pass needs both players.',ui.touch?'Tap together for 100 extra points.':'Hit together for 100 extra points.']
    ]
    for(let i=0;i<3;i++){
      const yy=base+i*(tall?207:142), xx=cx-(tall?263:296)
      push(xx,yy,0,ts)
      if(i===0){
        if(!ui.touch){drawKey(g,-36,0,'F',57,palettes[0][0]);drawKey(g,36,0,'J',57,palettes[1][0])}
        else for (let wing=0;wing<2;wing++) {
          push(wing?33:-33,0);oval(0,0,30,30,palettes[wing][0],ink,4);text(wing?'R':'L',0,0,30,ink);pop()
        }
      }
      if(i===1){
        const f=ui.calm?0:(1-((t%1720)/1430))**2
        Arena.ring(0,0,37,f*760,'',gold,0,t,ui.calm);ball(0,0,28,t,1,ui.calm)
      }
      if(i===2){
        oval(-20,0,36,36,null,palettes[0][0],8);oval(20,0,36,36,null,palettes[1][0],8)
        star(0,0,20,gold)
      }
      pop()
      const tx=cx-(tall?157:187),lim=tall?487:551
      text(rows[i][0],tx,yy-(tall?45:36),tall?42:35,paper,null,0,'sport','left',lim)
      text(rows[i][1],tx,yy+5,tall?29:24,'#cce6ff',null,0,'body','left',lim)
      text(rows[i][2],tx,yy+(tall?46:36),tall?29:24,'#cce6ff',null,0,'body','left',lim)
    }
    text('25 passes   /   30 seconds   /   5,000 points possible',cx,y+bh-(tall?207:153),tall?25:22,gold,null,0,'bold','center',bw-86)
    bigButton(ui,'back','GOT IT','Close instructions',cx,y+bh-(tall?102:81),tall?472:324,tall?100:72,ui.home,{arrow:true})
  }
  function settings(ui){
    const {g,w,h,cx,tall}=ui
    const bh=tall?1004:727,bw=tall?761:881
    const y=panel(ui,'BOOTH SETTINGS',bw,bh)
    const rows=[
      ['sound','Sound effects',ui.sound?'ON':'OFF',ui.toggleSound],
      ['steady','Reduced motion',ui.calm?'ON':'OFF',ui.motion],
      ['kiosk','Booth mode',ui.booth?'ON':'OFF',ui.toggleBooth],
      ['audience','Audience window',ui.cast?'CLOSE':'OPEN',ui.castToggle],
      ['wide','Full screen',document.fullscreenElement?'EXIT':'ENTER',ui.expand],
    ]
    const sx=bw*.39,base=y+(tall?190:141), step=tall?109:78
    for(let i=0;i<rows.length;i++){
      const [id,label,state,action]=rows[i],yy=base+step*i
      const bg=ui.hot===id?'#414e87':'#252d59',active=state==='ON'||state==='CLOSE'||state==='EXIT'
      ui.mark(id,label+', '+state,cx,yy,bw-96,step-5,action)
      poly([cx-sx-25,yy-step*.406,cx+sx+26,yy-step*.406,cx+sx+16,yy+step*.406,cx-sx-34,yy+step*.406],bg)
      text(label,cx-sx,yy,tall?32:25,paper,null,0,'bold','left',bw*.51)
      text(state,cx+sx-9,yy,tall?43:32,active?'#69fdea':gold,null,0,'sport','right')
    }
    const y2=y+bh-(tall?243:172)
    text(ui.alert||'Booth mode resets after each match.',cx,y2,tall?29:23,paper,null,0,'bold','center',bw-83)
    text('Standard gamepad: A for solo, L1 and R1 together for duo.',cx,y2+(tall?43:31),tall?24:21,'#afcbe7',null,0,'body','center',bw-100)
    bigButton(ui,'back','DONE','Close settings',cx,y+bh-(tall?98:79),tall?482:350,tall?100:74,ui.home)
  }
  function paused(ui){
    const {g,cx,tall}=ui
    const y=panel(ui,'TIME OUT',tall?695:647,tall?633:473)
    text('The clock is stopped.',cx,y+(tall?180:142),tall?30:24,paper,null,0,'bold')
    bigButton(ui,'resume','RESUME','Resume game',cx,y+(tall?318:243),tall?507:408,tall?103:83,ui.resume,{arrow:true})
    bigButton(ui,'back','END ROUND','Leave this round',cx,y+(tall?465:354),tall?507:408,tall?103:83,ui.home,{soft:true})
  }
  function titleFor(r){
    return r.score===5000?'PERFECT FLIGHT':r.score>=4300?'SKY LEGENDS':r.score>=3420?'STORM CHASERS':r.score>=2400?'HIGH FLYERS':r.score>=1300?'TAILWIND':'FIRST FLIGHT'
  }
  function result(ui,r,poster=false){
    const {g,w,h,cx,t,tall,calm}=ui, k=tall?1.15:1
    const oy=tall?h*.221:h*.19
    const scoreY=tall?h*.359:h*.365
    const base=tall?h*.531:h*.546
    const birdY=tall?h*.342:h*.43
    const tag=titleFor(r)
    veil(ui,.25)
    for(let j=0;j<2;j++){
      const dir=j?1:-1,x=cx+dir*(tall?w*.343:min(w*.331,539)),y=birdY
      const s=tall?.54:.909
      bird(x,y,s,j,t,{calm,happy:r.saves>8,tilt:-.12,hit:calm?.5:.49+.22*sin(t*.006)})
      if(tall&&r.duo){
        nameplate(g,x,y+Math.min(115,h*.106),148,(j?'R  ':'L  ')+r.accuracy(j+1)+'%',palettes[j][0],27)
      }
      if(!tall&&r.duo){
        nameplate(g,x,y+169,220,(j?'RIGHT   ':'LEFT   ')+r.accuracy(j+1)+'%',palettes[j][0],24)
      }
    }
    const ttl=tall?min(88,w*.109):100
    push(cx,oy,-.058)
    text(tag,0,6,ttl,ink,ink,18,'sport','center',tall?w*.77:803)
    text(tag,0,0,ttl,paper,ink,11,'sport','center',tall?w*.77:803)
    pop()
    nameplate(g,cx,oy-(tall?105:95),371,(r.duo?'PAIR ':'RUN ')+League.num(ui.ticket)+'   /   FINAL SCORE',paper,tall?28:21)
    text(fmt(r.score),cx,scoreY,tall?124:144,gold,ink,17,'sport','center',tall?321:517)
    const resultRecord=r.duo?ui.records.duo:ui.records.solo
    const message=ui.record&&r.score>0?'NEW BEST TODAY':'TODAY   '+fmt(resultRecord)
    nameplate(g,cx,scoreY+(tall?95:79),270,message,'#6cf9dc',tall?27:22)
    const triple=[['SAVES',r.saves+'/25'],['BEST RALLY',r.longest],[r.duo?'SYNCS':'SUPERS',r.syncs+'/5']]
    const gap=tall?213:196
    const tY=tall?max(base,scoreY+211):base+41
    push(cx,tY)
    let bw=gap*1.52
    poly([-bw+15,-52,bw,-52,bw-16,58,-bw,58],ink,ink,5)
    for(let j=0;j<3;j++){
      const x=(j-1)*gap
      text(triple[j][0],x,-23,tall?24:20,'#cccdf8',null,0,'bold')
      text(String(triple[j][1]),x,22,47,paper)
      if(j<2)line(x+gap*.5,-28,x+gap*.5,33,'#434468',2.4)
    }
    pop()
    if(poster||ui.wall){
      logo(g,cx,h*.808,tall?w*.65:min(w*.48,646))
      text('STADIUM DOUBLES',cx,h*.935,tall?25:23,paper,ink,6,'bold')
      return
    }
    const yy=tall?max(h*.716,tY+141):max(h*.785,tY+127)
    const xx=tall?161:174,buttonW=tall?299:309
    bigButton(ui,'again','REMATCH','Play another round',cx-xx,yy,buttonW,tall?102:84,()=>ui.start(r.duo),{size:tall?49:44})
    bigButton(ui,'back','MAIN MENU','Return to title',cx+xx,yy,buttonW,tall?102:84,ui.home,{soft:true,size:tall?46:41})
    const fy=tall?min(h-70,yy+145):yy+97
    if(ui.booth){
      text('NEXT TEAM IN '+Math.ceil(max(1,ui.timeout)/1000)+' s',cx,fy,tall?34:27,paper,ink,7,'bold')
    }else{
      const id='card'
      ui.mark(id,'Save score card as PNG',cx,fy,tall?492:377,tall?96:55,ui.saveCard)
      text('SAVE SCORE CARD',cx+16,fy,tall?32:23,ui.hot===id?gold:paper,ink,6,'bold')
      push(cx-(tall?153:112),fy,0,tall?1.4:1)
      path('M-10 4 V11 H10 V4 M0 -12 V5 M-6 -1 L0 5 6 -1',null,paper,3)
      pop()
    }
  }
  return {help,settings,paused,result,titleFor,veil}
})()
