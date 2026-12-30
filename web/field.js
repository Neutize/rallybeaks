const Field=(()=>{
  const {set,push,pop,path,poly,oval,grad,text,star,arc,line,ball,bird,pennant,random,clamp,mix,palettes,ink,deep,paper,gold,tau,pi}=Ink
  let c,canvas,key=''
  function cloud(x,y,s,cold=false){
    push(x,y,0,s)
    const top=cold?'#b9d4ff':'#ffedbd',face=cold?'#9ea9f1':'#ffbc9e',base=cold?'#7c86d8':'#ee8799'
    path('M-225 60 Q-190 49 -149 50 Q-144 29 -119 27 Q-114 9 -87 13 Q-98 -27 -56 -50 Q-28 -74 5 -45 Q29 -80 71 -56 Q103 -45 101 -1 Q128 -11 144 8 Q182 4 190 38 L252 61Z',top)
    path('M-216 59 L-136 50 Q-125 29 -90 37 Q-96 23 -80 9 Q-65 2 -47 15 Q-58 -20 -26 -38 Q-10 -48 7 -32 Q33 -62 60 -47 Q96 -28 87 10 Q133 0 139 26 Q164 11 182 34 L212 57Z',face)
    path('M-161 60 L-91 50 Q-79 24 -41 39 Q-34 7 -4 16 Q15 10 21 37 Q80 25 85 47 L230 60Z',base)
    path('M-60 -33 Q-46 -58 -20 -48 Q-49 -47 -60 -33Z','#fff9d6')
    path('M-266 63 L5 61 -140 69 Z M-104 77 L170 73 31 80Z',top)
    pop()
  }
  function lamp(x,y,s,side){
    push(x,y,side*.09,s*side,s)
    const v='#283669'
    poly([-40,204,-20,15,16,15,12,210],v)
    for(let i=0;i<4;i++){
      line(-22,i*37+28,5,i*37+55,'#485080',5);line(5,i*37+24,-24,i*37+56,'#111938',3)
    }
    for(let i=0;i<3;i++)line(5+i*6,29,5+i*6,154,i===2?'#ff9567':'#273866',2)
    push(2,5,.12)
    path('M-81 41 L-69 -48 78 -48 73 41Z','#1c2458',ink,6)
    path('M-67 -46 H78 L77 -39 H-66Z','#dfa192')
    for(let i=0;i<6;i++)for(let j=0;j<3;j++){
      const sx=-56+22*i-j*1.75,sy=-24+22*j
      oval(sx,sy,9.8,9.8,'#ffb86b');oval(sx,sy,8.3,8.3,'#fffceb')
    }
    const haze=c.createRadialGradient(0,0,16,0,0,155)
    haze.addColorStop(0,'#fff39586');haze.addColorStop(.56,'#ffd09938');haze.addColorStop(1,'#ffd37300')
    oval(0,0,155,155,haze);pop();pop()
  }
  function hand(x,y,s,r,team){
    push(x,y,r,s)
    const p=palettes[team]
    path('M-8 6 L-10 -3 -19 -15 Q-20 -23 -13 -21 L-9 -18 -11 -39 Q-9 -45 -4 -40 L0 -22 Q6 -23 8 -19 Q14 -19 15 -14 Q19 -12 17 -7 L13 9 Z',p[1],ink,3)
    line(-3,-7,8,-10,ink,2);line(-6,1,11,0,ink,2);line(-5,-16,3,-11,ink,2)
    pop()
  }
  function backdrop(w,h,tall){
    const cx=w/2,y=h*.695,dim=Math.min(w,h*1.8),r=random(317),m=tall?1.26:1
    const sky=grad(0,0,0,y,['#18217a',[.23,'#5059c4'],[.5,'#aa73d3'],[.69,'#ff8d8f'],[.9,'#ffc073'],'#fff799'])
    c.fillStyle=sky;c.fillRect(0,0,w,h)
    // Burst from the arena horizon, kept away from the play target.
    for(let i=0;i<44;i++){
      const a=pi+pi*(i+r()*.5)/44,b=a+(.008+.032*r())
      poly([cx,y,cx+Math.cos(a)*w*2,y+Math.sin(a)*h*2,cx+Math.cos(b)*w*2,y+Math.sin(b)*h*2],i%2?'#ffe0830a':'#fff9e90c')
    }
    for(let i=0;i<78;i++){
      const x=r()*w,sy=r()*y*.76
      if(i%6===0)star(x,sy,3+6*r(),'#fef8ff94')
      else oval(x,sy,1+r(),1+r(),'#fef2dd92')
    }
    // Speed marks and staggered comic dots in the blue corners.
    for(const side of [1,-1]){
      push(side===1?0:w,0,0,side,1)
      for(let row=0;row<27;row++)for(let col=0;col<33;col++){
        const radius=clamp(.98-row/30-col/35,0,1)*3.9
        if(radius>.36)oval(col*10+row%2*5,row*10,radius,radius,'#13144954')
      }
      for(let i=0;i<14;i++){
        const x=r()*dim*.37,sy=h*(.03+.35*r()),l=dim*(.05+.18*r())
        poly([x,sy,x+l,sy+l*.19,x+3,sy+2+r()*6],i%3?'#fffaff29':'#7cbcff4a')
      }
      pop()
    }
    const sy=y-h*.116,rad=Math.min(w*.215,h*.233)
    const glow=c.createRadialGradient(cx,sy,rad*.5,cx,sy,rad*2.7)
    glow.addColorStop(0,'#fff084a8');glow.addColorStop(1,'#ff884000')
    oval(cx,sy,rad*2.72,rad*2.72,glow)
    oval(cx,sy,rad,rad,grad(0,sy-rad,0,sy+rad,['#fff8c5','#ffda74','#ffa177']))
    for(let j=0;j<7;j++){
      let off=(.03+.122*j)*rad,ww=Math.sqrt(rad*rad-off*off)
      line(cx-ww,sy+off,cx+ww,sy+off,'#ff9f7c',1+j*.95)
    }
    const scale=Math.min(1.65,w/1370)
    for(const side of [1,-1]){
      push(side>0?0:w,0,0,side,1)
      cloud(w*.052,h*.24,1.28*scale*m,true)
      cloud(w*.03,h*.44,1.58*scale*m)
      cloud(w*.218,h*.461,.79*scale*m)
      cloud(w*.355,h*.565,.43*scale*m)
      cloud(w*.07,h*.555,1.45*scale*m)
      for(let i=0;i<7;i++){
        const q=r()*w*.45,u=h*(.315+.24*r()),v=dim*(.06+.14*r())
        poly([q,u+1,q+v,u,q+v*.54,u+3,q+v*.08,u+5],i%2?'#fff2bf':'#ffd2aa')
      }
      pop()
    }
    for(let i=0;i<2;i++){
      const color=i?'#5c4b98':'#c574a0'
      const next=i?'#76539e':'#e28795'
      for(let x=-30;x<w;){
        const d=r()*70+26, high=(.035+r()*.118+Math.abs(x/w-.49)*.12)*(i?.85:1.1)*h
        const top=y-high
        poly([x-43,y+36,x-4,top+15,x+18,top,x+d,top+55,x+d+60,y+48],color)
        poly([x+18,top,x-3,y+12,x+d*.75,top+high*.4,x+d,top+55],next)
        if(i&&r()>.6){
          line(x+12,top+12,x+12,top-40,'#452c71',3)
          oval(x+12,top-40,3,3,'#fff0cc')
          line(x+6,top-16,x+17,top-17,'#f8889e',2)
        }
        x+=d
      }
    }
    for(let side of [1,-1]){
      const x=side>0?0:w
      lamp(x+side*.08*w,h*(tall?.51:.366),scale*(tall?1.16:1.06),side)
      lamp(x+side*.267*w,h*(tall?.562:.515),scale*.49,side)
      push(x,y,0,side*scale,Math.max(.85,h/810))
      path('M50 -236 L465 -53 310 10 26 -188Z',grad(58,-225,285,-75,['#fffae05c','#fffaca00']))
      pop()
    }
    // Stands and curving ribbon boards.
    const rim=(v)=>y-134*m*Math.pow(Math.abs(v-cx)/(w*.5),1.8)
    const edge=y-h*.027
    for(let i=0;i<2;i++){
      const yoff=i*82-2
      c.beginPath();c.moveTo(0,h)
      for(let x=0;x<=w+10;x+=4)c.lineTo(x,rim(x)+yoff)
      c.lineTo(w,h);c.closePath()
      c.fillStyle=grad(0,edge+yoff-150,0,edge+yoff+80,[i?'#1b2351':'#452f75',i?'#141932':'#211948'])
      c.fill()
      for(let x=-10;x<w+10;x+=8){
        let yy=rim(x)+yoff
        for(let k=0;k<8;k++){
          const c=r(),color=c<.085?'#fffac9':c<.39?(x>cx?'#ff755d':'#24dce6'):c<.6?'#8e70c0':'#333172'
          oval(x+4*r(),yy+5+k*10+r()*6,1.8+1.6*r(),2.6,color)
        }
        if(x%56===6)line(x,yy-10,x,yy+63,'#0c15363b',4)
        line(x,yy,x+9,rim(x+9)+yoff,i?ink:'#302458',11)
        line(x,yy,x+9,rim(x+9)+yoff,i?(x>cx?'#ff566a':'#15e3ee'):'#ffca9e',i?4:2)
      }
    }
    for(let i=0;i<20;i++){
      const x=(i+.3)*w/20
      if(Math.abs(x-cx)>w*.18)pennant(x,rim(x)-28-28*r(),.42+r()*.21,x>cx?1:0,(r()-.5)*.4)
    }
    c.fillStyle=grad(0,h*.67,0,h,['#14133400',[.43,'#100e319a'],'#0a1028'])
    c.fillRect(0,h*.65,w,h*.35)
    let foreground=h*(tall?.92:.91)
    for(let row=0;row<2;row++) {
      for(let u=-30;u<w+60;u+=16+20*r()){
        const height=foreground+(row*40)+r()*58-46*Math.pow(Math.abs((u-cx)/cx),1.9)
        const radius=14+r()*13
        const body=row?'#080d25':'#131634'
        const dx=r()*2-1,side=u<cx?0:1
        oval(u,height,radius,radius*1.1,body)
        oval(u,height+44,radius*1.45,36,body)
        if(r()<.52){
          line(u-7,height+43,u+22*dx,height+8,body,15)
          line(u+22*dx,height+8,u+28*dx,height-26-r()*36,body,12)
          oval(u+28*dx,height-44,9,12,body)
        }
        if(r()<.26)arc(u,height,radius,-2.7,-.4,palettes[side][2],4)
      }
    }
    hand(w*.075,h*.925,1.47,.28,0)
    hand(w*.936,h*.898,1.8,-.32,1)
    c.fillStyle=grad(0,h*.9,0,h,['#050d2500','#060c24bb']);c.fillRect(0,h*.9,w,h*.1)
  }
  function field(ctx,w,h,tall,quality=1){
    let token=[w,h,quality,tall].join('/')
    if(key!==token){
      canvas=document.createElement('canvas')
      canvas.width=Math.round(w*quality);canvas.height=Math.round(h*quality)
      c=canvas.getContext('2d');c.scale(quality,quality);set(c)
      backdrop(w,h,tall);key=token
    }
    ctx.drawImage(canvas,0,0,w,h);set(ctx)
  }
  function flakes(ctx,w,h,t,amount=29){
    const r=random(44892),colors=['#ffed98','#ffbd54','#42e9ed','#ff8e87','#ffffff']
    for(let i=0;i<amount;i++){
      const v=.45+r()
      const per=(r()+t*.000093*v)%1
      let x=w*r()+Math.sin(t*.0015*v+i)*19,y=h*per
      if(Math.abs(x-w*.5)<w*.23&&per<.71)continue
      push(x,y,i+t*.002*v,.7+.6*r());ctx.globalAlpha*=.58
      poly([-4,-7,5,-5,3,6,-3,4],colors[i%5]);pop()
    }
  }
  return {field,flakes}
})()

