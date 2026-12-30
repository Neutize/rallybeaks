/* All illustrations and the stadium type treatment are drawn in the game. */
const Ink=(()=>{
  const ink='#101431', deep='#090e26', paper='#fff6d8', gold='#ffd23c'
  const teal=['#51f8df','#00bbce','#0879ad','#164582','#f0ffdf']
  const red=['#ff9367','#ff514e','#dc2853','#811e4a','#ffe2a1']
  const palettes=[teal,red]
  const pi=Math.PI, tau=pi*2, {sin,cos}=Math
  const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x))
  const mix=(a,b,f)=>a+(b-a)*f
  const cache=new Map()
  let g
  const set=ctx=>{g=ctx;g.lineJoin='round';g.lineCap='round'}
  const push=(x=0,y=0,r=0,sx=1,sy=sx)=>{g.save();g.translate(x,y);if(r)g.rotate(r);g.scale(sx,sy)}
  const pop=()=>g.restore()
  function grad(x,y,X,Y,colors){
    const f=g.createLinearGradient(x,y,X,Y)
    colors.forEach((c,i)=>Array.isArray(c)?f.addColorStop(...c):f.addColorStop(i/(colors.length-1),c))
    return f
  }
  function path(s,c,l,w=1){
    let p=cache.get(s)
    if(!p){p=new Path2D(s);if(cache.size<1000)cache.set(s,p)}
    if(c){g.fillStyle=c;g.fill(p)}
    if(l){g.lineWidth=w;g.strokeStyle=l;g.stroke(p)}
    return p
  }
  function oval(x,y,w,h,c,stroke,width=1,r=0){
    g.beginPath();g.ellipse(x,y,Math.max(.01,w),Math.max(.01,h),r,0,tau)
    if(c){g.fillStyle=c;g.fill()}
    if(stroke){g.strokeStyle=stroke;g.lineWidth=width;g.stroke()}
  }
  function line(x,y,X,Y,c,w=2){
    g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.strokeStyle=c;g.lineWidth=w;g.stroke()
  }
  function poly(coords,c,stroke,w=1){
    g.beginPath()
    for(let i=0;i<coords.length;i+=2)g[i?'lineTo':'moveTo'](coords[i],coords[i+1])
    g.closePath()
    if(c){g.fillStyle=c;g.fill()}
    if(stroke){g.strokeStyle=stroke;g.lineWidth=w;g.stroke()}
  }
  function arc(x,y,r,a,b,c,w){
    g.beginPath();g.arc(x,y,r,a,b);g.strokeStyle=c;g.lineWidth=w;g.stroke()
  }
  function text(t,x,y,size,fill=paper,outline=ink,weight=0,font='sport',align='center',maxWidth=2000){
    g.font=font==='sport'?'italic 900 '+size+'px Stadium, sans-serif':(font==='bold'?800:700)+' '+size+'px Turn, sans-serif'
    g.textAlign=align;g.textBaseline='middle'
    if(weight){g.lineWidth=weight;g.strokeStyle=outline;g.strokeText(t,x,y,maxWidth)}
    g.fillStyle=fill;g.fillText(t,x,y,maxWidth)
  }
  const star=(x,y,s,c=paper,angle=0)=>{
    push(x,y,angle,s);path('M0 -1 Q.087 -.125 .8 0 Q.087 .126 0 1 Q-.09 .12 -.8 0 Q-.09 -.119 0 -1Z',c);pop()
  }
  function random(seed) {
    let t=seed|0
    return ()=>((t=(Math.imul(1664525,t)+1013904223)|0)>>>0)/4294967296
  }
  function dots(p,clip,x,y,w,h,spacing,color,size=1.3){
    g.save();g.clip(clip);g.fillStyle=color
    for(let j=0;j<h/spacing;j++)for(let i=0;i<w/spacing;i++){
      g.beginPath();g.arc(x+(i+(j%2)*.5)*spacing,y+j*spacing,size*(.3+.7*j*spacing/h),0,tau);g.fill()
    }
    g.restore()
  }
  function pennant(x,y,span,team,bob=0){
    push(x,y,bob,team===0?span:-span,span)
    const p=palettes[team]
    path('M5 5 L-66 -4 -48 11 -68 20 -2 25 Z',ink,ink,4)
    path('M-1 8 L-59 0 -42 12 -60 18 -1 21 Z',p[0])
    path('M-8 7 L-33 10 -22 15 -5 15Z',p[2])
    line(1,3,1,62,ink,4);oval(1,2,4,4,paper,ink,2);pop()
  }
  function ball(x,y,r,t,lit=1,slow=false){
    const s=r/40
    push(x,y,0,s)
    const aura=g.createRadialGradient(0,0,18,0,0,94)
    aura.addColorStop(0,'rgba(255,187,45,.8)');aura.addColorStop(.45,'rgba(255,182,26,.25)');aura.addColorStop(1,'rgba(255,147,0,0)')
    g.globalAlpha*=lit;oval(0,0,94,94,aura)
    g.rotate(slow?.23:t*.004)
    oval(0,3,42,42,ink,ink,3)
    oval(0,0,41,41,grad(0,-39,5,42,['#fffada','#ffe255','#ff9920','#f45424']),ink,4)
    let p
    for(let i=0;i<5;i++){
      g.save();g.rotate(tau/5*i)
      path('M-10 -9 C-23 -20 -22 -28 -21 -32 Q-15 -37 -9 -38 Q-16 -26 -10 -16 L-2 -11 Z','#c34322')
      path('M-12 -7 C-15 -14 -14 -16 -15 -18 Q-10 -14 -7 -12Z','#ffe988')
      g.restore()
    }
    path('M0 -24 L6 -8 24 -7 10 4 14 22 0 12 -14 22 -10 4 -23 -7 -6 -8Z','#ffef6e','#d3591f',3)
    path('M0 -20 L5 -5 19 -5 8 3 0 0 -12 17 -7 3 -18 -5 -5 -5Z','#fffbe0')
    g.rotate(slow?-.23:-t*.004)
    arc(-1,-1,35,3.61,5,'#fffbe3',3.2)
    oval(-19,-24,5,3.5,'#fff',null,1,-.66)
    if(!slow)star(32,-29,5+2*sin(t*.014),'#fffde7')
    pop()
  }
  function bird(x,y,s,team,t,opts={}){
    const p=palettes[team], dir=team?-1:1
    const beat=opts.calm?0:sin(t*.0061+team*.7),lift=opts.hit||0
    const breeze=opts.calm?0:sin(t*.0048+team),happy=opts.happy||false
    const alpha=opts.opacity??1,blink=opts.blink||false
    push(x,y,dir*(opts.tilt||0),dir*s,s)
    g.globalAlpha*=alpha
    // Windward scarf and its two tails.
    push(-53,18,beat*.08-lift*.25)
    path('M16 20 Q-49 62 -116 34 Q-150 20 -174 35 L-146 8 -179 -3 Q-142 -24 -89 -6 Q-24 18 6 -2Z',p[2],ink,8)
    path('M7 1 Q-29 53 -82 37 Q-143 16 -165 29 L-139 10 Q-125 1 -96 14 Q-40 32 7 1Z',p[0])
    path('M-118 5 L-99 8 -111 27 -127 22Z',paper)
    pop()
    push(-46,8,-.09-.09*breeze+lift*.26)
    path('M0 26 C-76 35 -102 -27 -159 -21 L-139 -43 -172 -58 C-81 -77 -58 -14 -5 -16Z',p[1],ink,8)
    path('M-2 -12 Q-49 -4 -100 -41 Q-130 -57 -158 -56 L-139 -49 Q-115 -42 -94 -28 Q-41 4 -9 7Z',p[0])
    path('M-119 -53 L-104 -47 -115 -19 -128 -24Z',paper)
    path('M-101 -46 L-94 -42 -103 -14 -110 -17Z',p[0])
    pop()
    // Tucked orange feet with a little webbing.
    for(let q=0;q<2;q++){
      push(-80+51*q,97+30*q,.18*(1-q)-.22*breeze-.35*lift,.86)
      path('M0 -18 L24 4 -8 42 Q-24 55 -40 51 Q-50 51 -45 34 Q-63 38 -61 22 Q-66 10 -48 6Z','#ff8a26',ink,9)
      path('M-41 40 L-23 21 -55 24 -50 16 -2 5 -17 33Z','#ffbf32')
      line(-41,32,-23,22,'#d94323',4);pop()
    }
    // Far wing, jersey and snow-white breast.
    push(41,31,-.4-.23*beat-1*lift)
    path('M-22 14 Q26 -30 91 -33 Q115 -41 142 -48 Q148 -16 119 -2 Q129 6 107 22 Q112 33 63 52 Q2 79 -27 48Z',ink,ink,7)
    path('M-4 -1 Q48 -32 131 -38 Q135 -36 128 -26 Q41 -5 12 18Z','#293769')
    path('M84 -29 L101 -33 95 25 81 31Z',p[0]);pop()
    const shell=path('M-79 -11 Q15 -58 72 -1 Q123 54 56 111 Q9 156 -91 121 Q-116 115 -151 124 L-138 104 -159 97 Q-127 69 -112 52Z',grad(-35,-32,-12,130,[p[0],p[1],p[2]]),ink,9)
    path('M-53 86 Q-2 133 72 81 Q28 160 -104 119 L-140 116 -123 92Z',ink)
    path('M-18 82 Q-1 57 42 43 Q67 27 78 5 Q103 62 61 90 Q6 134 -18 82Z',paper)
    path('M37 43 Q32 98 -2 114 Q45 106 65 70Z','#b5ddef')
    path('M-113 85 Q-74 98 -49 59 L-35 74 Q-53 104 -100 99Z',p[0])
    path('M-56 14 Q-3 44 67 15 L76 35 Q35 71 -41 39Z',p[3],ink,6)
    path('M-42 18 Q12 33 67 14 L68 22 Q13 49 -45 27Z',p[0])
    // Oval crest: two broken chevrons.
    push(13,68,.16,1);oval(0,0,24,22,p[2],ink,4)
    path('M-14 6 L-3 -10 5 -10 -6 6 Z M-3 6 L8 -10 15 -10 5 6Z',paper);pop()
    // Wide, rounded head with a swept tuft.
    push(5,-59,-.045+.045*beat-lift*.19)
    path('M-96 39 Q-130 6 -120 -47 Q-119 -73 -130 -86 L-101 -84 -121 -105 Q-85 -116 -54 -92 Q21 -124 68 -79 Q112 -41 103 15 Q88 94 -2 92 Q-70 91 -96 39Z',ink,ink,9)
    path('M-112 -99 Q-86 -91 -79 -71 Q-85 -58 -100 -60 L-115 -75 -93 -72Z','#3b5183')
    path('M-86 28 Q-101 -15 -69 -49 C-39 -81 -9 -77 17 -61 Q60 -94 87 -46 Q115 -5 76 44 Q51 87 -9 83 Q-63 78 -86 28Z',grad(0,-30,0,83,['#fffced','#fff5d8','#ffd5ac']),ink,6)
    path('M-83 27 Q-49 79 11 67 Q53 63 85 24 Q65 91 -4 83 Q-69 75 -83 27Z','#ffc58a')
    path('M-107 -42 Q-71 -114 -3 -99 Q55 -91 80 -63 Q14 -83 -61 -40Z','#273a68')
    path('M-111 -29 C-93 -88 -54 -99 -9 -90 Q32 -86 60 -74 Q-59 -79 -95 -20Z',p[1])
    path('M-90 -49 Q-71 -82 -30 -86 Q-69 -77 -84 -42Z',p[0])
    // Padded ear guard.
    push(-80,-2,-.17)
    oval(0,0,38,46,ink,ink,6)
    oval(2,-1,33,38,p[2],ink,4)
    oval(4,-3,27,31,p[0],ink,3)
    oval(4,-2,20,23,p[1])
    path('M-13 0 L8 -14 6 -5 20 -8 -5 11 -3 1Z',paper,ink,3)
    pop()
    // The near eye and the arched brow determine the expression.
    if(!blink&&!happy){
      path('M-31 -27 Q-16 -42 3 -32 Q24 -20 15 8 Q7 26 -14 24 Q-42 20 -31 -27Z',ink)
      oval(-4,-7,11.5,17,'#35436a')
      oval(-9,-12,8.8,10.2,'#fff');oval(6,7,3.5,4,p[0])
      path('M-50 -46 Q-25 -52 6 -38 Q14 -34 24 -37 Q11 -21 -7 -31 Q-27 -44 -50 -37Z',ink)
      oval(67,-15,12,20,ink)
      oval(69,-23,4.3,6,'#fff')
      path('M54 -29 L81 -53 Q89 -49 77 -39 Q62 -27 54 -29Z',ink)
    }else{
      path('M-34 3 Q-15 -24 7 1 M55 -7 Q66 -23 76 -11',null,ink,happy?10:7)
    }
    oval(-38,30,16,7,'#ff8975',null,1,-.1)
    for(let i=0;i<3;i++)line(-48+i*7,31,-45+i*7,27,'#fff2cb',1.8)
    // Striped, blunt puffin bill.
    push(37,17,.02-.025*breeze)
    path('M-17 8 Q-11 50 39 45 Q79 42 111 15 Q58 -16 6 -14Z','#f85625',ink,7)
    path('M0 25 Q33 30 78 20 Q30 50 0 31Z','#fd8226')
    path('M-13 -15 Q11 -47 50 -39 Q99 -29 122 8 Q121 25 78 22 Q22 17 -17 14Z',grad(27,-32,55,32,['#ffd330','#ff8d21','#fd5023']),ink,7)
    path('M-8 -10 Q3 -30 26 -35 Q13 -9 28 14 L-13 10Z','#344061')
    path('M36 -36 L53 -33 Q42 -9 60 17 L44 15 Q28 -8 36 -36Z','#fff395')
    path('M64 -30 Q96 -17 112 4 Q94 -6 69 -9Z','#ffcf32')
    path('M72 -21 Q89 -14 96 -7',null,'#ffe7a1',4)
    line(10,3,11,3,ink,6)
    pop()
    pop()
    // Near wing and cuff swing from the shoulder.
    push(-51,38,.25+.24*beat+lift*1.5,1)
    path('M25 1 Q17 37 -44 60 Q-77 70 -113 59 Q-144 51 -148 37 Q-146 30 -124 30 Q-168 11 -163 1 Q-152 -4 -134 -2 Q-173 -26 -165 -39 Q-159 -46 -130 -33 Q-93 -21 -64 -25 Q2 -45 25 1Z',ink,ink,7)
    path('M11 -2 Q-9 -23 -89 -16 Q-129 -18 -153 -32 Q-155 -21 -121 -8 Q-67 11 -38 11 Q-4 15 11 -2Z','#293e6a')
    path('M-129 7 Q-82 27 -56 20 Q-95 33 -129 7Z','#455a89')
    path('M-103 46 Q-74 47 -33 27 Q-55 52 -103 46Z','#283d67')
    path('M-26 -27 Q-8 -20 17 -6 L-4 38 -25 49 Q-16 23 -26 -27Z',p[1],ink,6)
    path('M-25 -25 Q-16 14 -23 44 L-39 53 Q-27 19 -40 -20Z',p[0])
    pop()
    pop()
  }
  return {set,push,pop,path,poly,oval,grad,text,star,arc,line,ball,bird,dots,pennant,random,clamp,mix,palettes,ink,deep,paper,gold,pi,tau}
})()

