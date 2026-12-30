const Marquee=(()=>{
  const {sin,cos}=Math
  const {set,push,pop,path,poly,oval,grad,text,star,arc,line,ball,bird,pennant,random,clamp,mix,palettes,ink,deep,paper,gold,pi,tau}=Ink
  function logo(g,x,y,width){
    push(x,y,-.065,width/910)
    // The pennant cuts behind the tall letters.
    path('M-477 7 L-377 -10 437 -34 486 -48 456 12 483 12 434 56 447 58 339 94 220 93 -274 113 -465 109 -426 79 -490 64 -415 40Z',ink,ink,9)
    path('M-455 21 L-287 -1 -334 40Z M-456 65 L-305 57 -329 78Z','#12d4e5')
    path('M451 -13 L378 0 384 21Z M464 16 L387 23 395 44Z','#ff545b')
    path('M-404 81 Q-33 117 416 60 Q225 108 -446 104Z','#ffa829')
    path('M-390 80 Q21 104 353 67 Q111 108 -428 96Z','#ffed69')
    const size=214
    g.font='italic 900 '+size+'px Stadium, sans-serif'
    g.textBaseline='alphabetic';g.textAlign='left'
    const a=g.measureText('RALLY').width,b=g.measureText('BEAKS').width
    g.scale(822/(a+b-5),1)
    g.translate(-(a+b-5)/2,66)
    for(let j=0;j<2;j++){
      const x0=j?a-5:0, t=j?'BEAKS':'RALLY'
      g.lineJoin='round'
      g.strokeStyle=ink
      for(let d=14;d>=0;d-=3){g.lineWidth=21;g.strokeText(t,x0-d*.55,d)}
      g.fillStyle=j?'#d64720':'#5184c2'
      g.fillText(t,x0-4,9)
      g.fillStyle=j?'#ff8b1f':'#91cdea'
      g.fillText(t,x0-2,5)
      g.fillStyle=j?grad(0,-153,0,0,['#fff898',[.58,'#ffe24a'],[.6,'#ffce2c'],'#ffac24']):grad(0,-154,0,1,['#fffcef',[.61,'#fffdeb'],[.63,'#dcf7fe'],'#b4e8f3'])
      g.fillText(t,x0,0)
    }
    pop()
  }
  function airLines(x,y,s,dir,t){
    push(x,y,0,dir*s,s)
    const p=palettes[dir<0?1:0]
    for(let j=0;j<9;j++){
      const len=34+((j*339)%121),xx=-132-12*sin(t*.006+j)-(j*313)%82,yy=-114+j*25
      poly([xx,yy,xx-len,yy+9,xx-2,yy+3+j%4],j%3===2?p[0]:paper)
    }
    pop()
  }
  function nameplate(g,x,y,width,title,tint=gold,sz=24) {
    push(x,y,0);let k=width/2
    poly([-k+9,-sz*.8,k,-sz*.8,k-10,sz*.78,-k,sz*.78],ink,ink,2)
    text(title,0,-.5,sz,tint,null,0,'bold','center',width-30)
    pop()
  }
  function badge(g,x,y,n,angle=0){
    push(x,y,angle);oval(0,0,29,29,ink,ink,5)
    oval(0,0,26,26,'#243263',paper,2)
    path('M-5 -10 L8 -10 1 -2 H10 L-7 13 -2 3 -12 3Z',gold)
    text(n,1,32,13,paper,ink,5,'bold');pop()
  }
  function drawKey(g,x,y,k,h=40,tone=paper) {
    const ww=k==='SPACE'?h*2.25:h
    push(x,y)
    g.beginPath();g.roundRect(-ww/2,-h/2+2,ww,h,8);g.fillStyle=ink;g.fill()
    g.strokeStyle=ink;g.lineWidth=4;g.stroke()
    g.beginPath();g.roundRect(-ww/2,-h/2-2,ww,h-3,7);g.fillStyle=tone;g.fill();g.lineWidth=3;g.stroke()
    text(k,0,-3,h*(k==='SPACE'?.46:.72),ink,null,0,'bold')
    pop()
  }
  function bigButton(ui,id,title,label,x,y,w,h,fn,opts={}){
    const {g}=ui
    let hover=ui.hot===id,down=ui.held===id,white=opts.soft
    const key=opts.key,fill=opts.c|| (white?paper:gold)
    const dark=opts.shadow||(white?'#8eb9de':'#f88423')
    const sh=down?0:7
    ui.mark(id,label,x,y,w,h,fn)
    push(x,y+(down?6:hover?-3:0),0,hover&&!down?1.024:1)
    const a=w/2,b=h/2
    const p=[-a+18,-b,a-11,-b,a,-b+11,a-14,b-7,a-21,b,-a+6,b,-a,b-9,-a+11,-b+9]
    push(0,sh)
    poly(p,dark,ink,9);pop()
    poly(p,fill,ink,7)
    poly([-a+20,-b+4,a-13,-b+4,a-21,-b+9,-a+18,-b+9],white?'#fffdfa':'#fff68e')
    if(key){
      const num=key==='SPACE'?103:99
      text(title,-(num-4)*.5,0,opts.size||h*.55,ink,null,0,'sport','center',w-num-58)
      if(key==='SPACE')drawKey(g,a-76,0,'SPACE',35,'#faffff')
      else{drawKey(g,a-91,0,'F',33,'#6effdf');drawKey(g,a-48,0,'J',33,'#ff8862')}
    }else{
      text(title,opts.arrow?-12:0,0,opts.size||h*.55,ink,null,0,'sport','center',w-56)
      if(opts.arrow){
        push(a-42,0);path('M-9 -14 L10 0 -9 14 -2 0Z',ink);pop()
      }
    }
    pop()
  }
  function roundButton(ui,id,label,x,y,fn,glyph,r=24){
    const {g}=ui
    ui.mark(id,label,x,y,2*r+8,2*r+8,fn)
    push(x,y,0,r/24);oval(0,1,23.4,23.4,ui.hot===id?'#414c8d':'#101637df','#fbf2e582',1.9)
    if(glyph==='audio'||glyph==='mute'){
      path('M-13 -4 L-7 -4 0 -10 0 10 -7 4 -13 4Z',paper)
      if(glyph==='audio'){arc(0,0,6,-.86,.86,paper,2.6);arc(0,0,11,-.9,.9,paper,2.6)}
      else{line(5,-4,13,4,paper,2.6);line(13,-4,5,4,paper,2.6)}
    }else if(glyph==='expand')path('M-11 -3 V-10 H-4 M11 -3 V-10 H4 M-11 3 V10 H-4 M11 3 V10 H4',null,paper,3)
    else if(glyph==='collapse')path('M-11 -5 H-5 V-11 M5 -11 V-5 H11 M-11 5 H-5 V11 M5 11 V5 H11',null,paper,3)
    else if(glyph==='cross')path('M-8 -8 L8 8 M-8 8 L8 -8',null,paper,3)
    else if(glyph==='pause')path('M-5 -8 V8 M5 -8 V8',null,paper,5)
    else if(glyph==='cup'){
      path('M-8 -10H8 V-5 Q8 3 0 6 Q-8 3 -8 -5Z',gold)
      path('M-8 -7H-13Q-12 1 -6 1 M8 -7H13Q12 1 6 1 M0 4V10 M-6 11H6',null,gold,2.8)
    }
    else if(glyph==='setup'){
      for(let i=0;i<8;i++){g.rotate(pi*.25);line(0,-8,0,-12,paper,4)}
      oval(0,0,8,8,null,paper,4)
    }
    else text('?',0,0,30,paper,null,0,'bold')
    pop()
  }
  function intro(ui){
    const {g,w,h,cx,tall,t,unit,calm}=ui
    const tiny=ui.small
    const ts=tall?1.16:1
    const y=tall?h*.433:h*.539
    const reach=tall?Math.min(.294*w,330):Math.min(.304*w,518)
    const sz=tall?Math.min(.805,w/1260):Math.min(1.075,.93*unit)
    const tt=calm?0:t
    for(let i=0;i<2;i++){
      const x=cx+reach*(i?1:-1), yy=y+(tall?0:8)+10*sin(tt*.0029+i*2)
      airLines(x,yy,sz,i?-1:1,tt)
      bird(x,yy,sz,i,tt,{calm,tilt:.075+sin(tt*.00171)*.026,blink:!calm&&(tt+i*2064)%4200>4070})
    }
    let rb=tall?51:63*unit
    let by=y+(tall?-14:-9)-sin(tt*.0039)*10
    const n=calm?0:tt*.001
    for(let i=0;i<11;i++){
      let z=n*.75+i*tau/11,r=rb*(1.4+.2*sin(n*2+i))
      star(cx+cos(z)*r*1.19,by+r*sin(z),4+(i%3)*3.5, i%2?paper:'#fff68a',z)
    }
    oval(cx,y+rb*1.58,rb*.7,rb*.078,'#211c4b44')
    ball(cx,by,rb,tt,1,calm)
    let titleW=tall?Math.min(w*.875,875):Math.min(w*.552,841)
    let titleY=tall?Math.min(h*.214,342):h*.206
    logo(g,cx,titleY,titleW)
    push(cx,titleY-titleW*.115,-.066,titleW/920)
    nameplate(g,0,0,315,'STADIUM DOUBLES',paper,22)
    path('M-125 -9 L-136 7 H-129 L-117 -9Z M-113 -9 L-124 7 H-117 L-106 -9Z','#53f8df')
    path('M130 -9 L119 7 H126 L137 -9Z M118 -9 L107 7 H114 L125 -9Z','#ff7466')
    pop()
    const aY=tall?h*.633:h*.715
    const ribbon=ui.touch?'Tap as the ball reaches your ring':'Hit the ball when the rings meet'
    if(tall){
      text(ribbon,cx,aY-33,32,paper,ink,10,'bold','center',w-75)
      text('25 passes   /   30 seconds',cx,aY+11,24,'#ffdb71',ink,8,'bold')
      const bw=Math.min(w*.79,576),bh=Math.min(108,h*.087)
      bigButton(ui,'duo','TWO PLAYERS','Play together',cx,aY+bh*1.12,bw,bh,()=>ui.start(true),{arrow:true})
      bigButton(ui,'solo','PLAY SOLO','Play solo',cx,aY+bh*2.37,bw,bh,()=>ui.start(false),{soft:true,arrow:true})
    }else{
      text(ribbon,cx,aY-14,30,paper,ink,10,'bold')
      const gap=13,nw=344,ym=aY+65
      bigButton(ui,'duo','TWO PLAYERS','Play together, F and J',cx-nw/2-gap,ym,nw+2,80,()=>ui.start(true),{key:ui.touch?null:'FJ',size:39})
      bigButton(ui,'solo','PLAY SOLO','Play solo, space bar',cx+nw/2+gap,ym,nw+2,80,()=>ui.start(false),{key:ui.touch?null:'SPACE',soft:true,size:39})
    }
    const fy=h-(tall?64:52)
    ui.helpLink(cx,fy,tall?33:23)
  }
  return {intro,logo,roundButton,bigButton,drawKey,nameplate,badge}
})()

