// A continuous trip, in seconds. Coordinates are centered on the vanishing point.
function makeJourney(){
 const screen=$('beyond'),toggle=$('depart')
 const output=screen.getContext('2d')
 const layer=document.createElement('canvas')
 let ctx=output
 const {sin,cos,PI,pow,abs}=Math,turn=PI*2
 const ink='#100c32',gold='#ffbb53',ivory='#fff4c9',rose='#ff5066',sea='#13cac4'
 let w,h,unit
 function size(){
  const budget=mobile.matches?540000:4000000
  const ratio=Math.min(2,devicePixelRatio,2000/innerWidth,Math.sqrt(budget/(innerWidth*innerHeight)))
  delete screen.dataset.page
  screen.width=innerWidth*ratio;screen.height=innerHeight*ratio
  if(mobile.matches){layer.width=screen.width;layer.height=screen.height}
  unit=Math.min(screen.height/1000,screen.width/860)
  w=screen.width/unit/2;h=screen.height/unit/2
 }
 size();addEventListener('resize',size)
 function place(x,y,s=1,angle=0){
  ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(s,s)
 }
 function end(){ctx.restore()}
 function paint(fill,line,width=2){
  if(fill){ctx.fillStyle=fill;ctx.fill()}
  if(line){ctx.strokeStyle=line;ctx.lineWidth=width;ctx.stroke()}
 }
 function path(d,fill,line,width){
  const p=new Path2D(d)
  if(fill){ctx.fillStyle=fill;ctx.fill(p)}
  if(line){ctx.strokeStyle=line;ctx.lineWidth=width;ctx.stroke(p)}
 }
 function oval(x,y,r,c,ry=r,line,width){
  ctx.beginPath();ctx.ellipse(x,y,r,ry,0,0,turn);paint(c,line,width)
 }
 function rect(x,y,a,b,c){ctx.fillStyle=c;ctx.fillRect(x,y,a,b)}
 function grad(top,bottom,...colors){
  const g=ctx.createLinearGradient(0,top,0,bottom)
  colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c))
  return g
 }
 function sky(...colors){rect(-w,-h,2*w,2*h,grad(-h,h,...colors))}
 function glow(x,y,r,c){
  const g=ctx.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,c);g.addColorStop(1,c.slice(0,7)+'00')
  oval(x,y,r,g)
 }
 function stars(t,n){
  for(let i=0;i<n;i++){
   const x=(rand(i)-.5)*2*w,y=(rand(i+923)-.5)*2*h,r=1.6+sin(t+i)
   oval(x,y,r,ivory)
   if(i%11===0){rect(x-.6,y-4*r,1.2,8*r,ivory);rect(x-3*r,y-.5,6*r,1,ivory)}
  }
 }
 function eye(t){
  const lid=.12+.88*ease((.97+sin(t*.72))/ .32)
  place(0,0);ctx.scale(1,lid)
  const shape=new Path2D('M-108 0Q0 -105 108 0Q0 105 -108 0')
  ctx.fillStyle=ivory;ctx.fill(shape);ctx.clip(shape)
  place(23*sin(t*.55),4*cos(t*.81))
  oval(0,0,51,ink);oval(0,0,46,sea)
  for(let j=0;j<44;j++){
   ctx.rotate(turn/44);rect(0,25,1.8,13+rand(j)*8,ink)
  }
  oval(0,0,29,ink);oval(-11,-13,7,ivory)
  end();end()
 }
 function town(t,n,c,lit){
  for(let i=0;i<n;i++){
   const x=(i-n/2)*50,y=-45-100*rand(i+3)-48*cos(i*.51+t)
   rect(x,y,51,-y,c)
   path(`M${x} ${y}l26 -20 27 20Z`,i%3?c:rose)
   if(i%4===0)rect(x+6,y-26,6,26,c)
   if(i%7===0){
    oval(x+26,y-27,19,c);rect(x+7,y-28,38,28,c)
    rect(x+25,y-68,2,43,c);rect(x+19,y-61,14,2,c)
   }
   for(let j=0;j<3;j++)for(let k=0;k*24<-y-20;k++){
    if(rand(i*20+j*3+k)>.38)rect(x+6+j*14,y+9+k*24,6,11,lit)
   }
  }
 }
 function tram(t){
  place(0,0,1,.05*sin(t*.7))
  path('M-120 -89H103L141 -66V41L110 62H-118L-141 39V-65Z',gold,ink,5)
  path('M-141 -65L-117 -89V61L-141 39Z','#bc3827')
  path('M-146 -68L-119 -101H111L149 -68Z',ink)
  rect(-127,-59,258,58,ink)
  for(let i=0;i<7;i++){
   const x=i*36-117
   rect(x,-54,29,48,i%2?ivory:'#ff9543')
   if(i%3){oval(x+16,-30,8,ink);oval(x+16,-9,13,ink,16)}
  }
  rect(-140,6,280,6,rose);rect(-126,47,251,8,ink)
  for(const x of [-89,89]){oval(x,63,14,ink);oval(x,63,6,gold)}
  oval(119,28,10,ivory);glow(119,28,72,'#fff093c0')
  path('M-45 -100L-7 -150 34 -100M-7 -150L-78 -227',null,ink,4)
  end()
 }
 function lisbon(t){
  panels(t)
  stars(t,138)
  const y=-135+29*sin(t*.23)
  glow(0,y,430,'#ffb73ddb')
  place(0,y,1,t*.028)
  for(let i=0;i<72;i++){
   ctx.rotate(turn/72)
   path('M0 144L-7 175 0 780 2 170Z','#ffde783f')
  }
  oval(0,0,158,ivory);oval(0,0,181,null,181,gold,2)
  end()
  for(let i=0;i<3;i++){
   place(40*sin(t*.18+i),65+i*48,.72+i*.24)
   town(i*.9,Math.ceil(w/14),['#bb3718','#741023',blueBlack][i],i===2?gold:'#f98060')
   end()
  }
  rect(-w,154,2*w,h,grad(154,h,'#fa922b','#982016','#210c18'))
  for(let i=0;i<135;i++){
   const z=rand(i),x=sin(i*39+t*.9)*z*315
   rect(x-32,155+z*h*.68,30+rand(i+33)*120,1+z*2,i%3?gold:ivory)
  }
  // Looping elevated rails, with piers disappearing into reflected sky.
  const rail=x=>106+87*sin(x/290+t*.26)
  for(let i=-Math.ceil(w/225);i<Math.ceil(w/225);i++){
   const x=i*225-((t*25)%225),y=rail(x)
   path(`M${x-54} ${y}q51 44 38 780h38q-13 -728 45 -780Z`,ink)
  }
  for(const dy of [0,10,-227]){
   ctx.beginPath()
   for(let x=-w;x<w+10;x+=10)ctx.lineTo(x,rail(x)+dy)
   paint(null,ink,dy<0?2:6)
  }
  const x=(t-6)*74
  place(x,rail(x)-74,1,Math.atan(.30*cos(x/290+t*.26)))
  tram(t);end()
  // Foreground arches project past the viewer.
  for(let i=3;i>=0;i--){
   const z=i+1-(t*.18%1),s=2.55/z
   place(48*sin(t*.36)*s,45,s,.07*sin(t*.27))
   ctx.globalAlpha*=ease((4-z)/.9)
   path('M-730 1100V-1150H730V1100H520V-60A520 520 0 0 0-520-60V1100Z','#370e19',gold,5)
   for(let k=0;k<2;k++){
    ctx.scale(-1,1)
    rect(546,-73,5,1200,rose);rect(524,-48,173,10,gold)
    rect(586,-40,32,1150,'#8c2018')
   }
   end()
  }
 }
 function whale(t){
  const tail=45*sin(t*1.35)
  place(-36,-55,.64)
  ctx.beginPath();ctx.ellipse(0,-90,363,153,0,0,turn);ctx.clip()
  town(.3,13,'#141538',gold)
  end()
  path(`M-325 -25C-301 -116 -63 -120 93 -73Q204 -39 309 ${tail}Q345 ${tail-80} 424 ${tail-67}Q390 ${tail-15} 337 ${tail+8}Q375 ${tail+20} 389 ${tail+82}Q312 ${tail+55} 303 ${tail+22}C170 7 11 163 -207 86Q-336 46 -325 -25`,grad(-100,100,'#185778','#0d163d','#06092c'),'#78f4e3',3)
  path('M-325 -15Q-195 63 94 35Q-210 193 -325 -15',grad(0,104,'#177c92',sea,ivory))
  for(let i=0;i<8;i++){
   path(`M-313 ${i*3}Q-205 ${60+i*16} 65 43`,null,'#0e305a',2)
  }
  for(let i=0;i<86;i++){
   const x=rand(i)*350-278,y=rand(i+43)*55-65
   oval(x,y,rand(i+42)*2.5,'#66c7c7')
  }
  place(-66,22,1,.28*sin(t*.9))
  path('M-17 1Q63 30 157 164Q28 138 -17 1',ink,sea,2)
  path('M-9 12Q58 76 139 152Q47 107 -9 12','#1c4868')
  end()
  place(-217,-9,.19);eye(t);end()
  // The air of the city is held in an iridescent bubble.
  path('M-267 -82C-213 -346 116 -336 172 -52','#53fcff15','#9cf9ffb0',2)
  path('M-225 -171Q-185 -240 -92 -255Q-185 -227 -225 -171',ivory)
 }
 function jelly(t,i){
  const pulse=sin(t*2+i)
  ctx.scale(1+pulse*.11,1-pulse*.08)
  for(let j=0;j<10;j++){
   const x=j*9-40
   ctx.beginPath()
   for(let y=0;y<180+65*sin(j);y+=6)ctx.lineTo(x+sin(y/32+t*2+j)*y*.12,y)
   paint(null,j%3?'#ffc9a294':'#ff6c91',j%3?1.2:3)
  }
  path('M-60 0C-61 -92 61 -92 60 0Q0 21 -60 0',grad(-70,6,'#ffe792','#ff438bb0','#eb337640'),ivory,2)
  for(let j=-2;j<=2;j++)path(`M0 -67Q${j*23} -48 ${j*19} 7`,null,'#ffd3cba4',2)
  glow(0,-12,78,'#ff577baa')
  oval(0,0,60,null,9,ivory,1)
 }
 function ocean(t){
  sky('#149fa6','#0c4c75','#111447','#080821')
  place(0,-h,1,.18*sin(t*.25))
  for(let i=0;i<16;i++){
   const x=(i-8)*143+sin(t*.4+i)*49
   path(`M${x} -160l${-330+50*sin(t+i)} 1370 252 0 ${x*.14} -1370Z`,grad(0,1120,'#8efffb57','#46baf200'))
  }
  end()
  for(let i=0;i<160;i++){
   const y=h-((rand(i)*2*h+t*(14+i%21))%(2*h))
   oval((rand(i+66)*2-1)*w+sin(i+y*.015)*15,y,1+i%6,null,1+i%6,'#95e8ff60',1)
  }
  for(let i=0;i<36;i++){
   const x=w-((t*68+i*44)%(w*2)),y=-185+90*sin(x*.005)+rand(i)*92
   place(x,y,.4+rand(i+7)*.4,.28*cos(x*.005))
   path('M-23 0Q0 -15 20 0L32 -8V8L20 0Q0 15 -23 0',i%3?'#68ddd9':gold)
   end()
  }
  // The river brings the café tiles down to the sea bed.
  place(0,h-368)
  ctx.globalAlpha*=.43
  tiles(t)
  end()
  place((6-t)*36,46+41*sin(t*.48),Math.min(w/420,1.3)*(.89+.14*sin(t*.22)),sin(t*.44)*.09)
  whale(t);end()
  for(const side of [-1,1]){
   place(side*w*.9,h)
   for(let j=0;j<12;j++){
    place(j*18*side-90*side,42,.53+rand(j)*.7,.32*cos(j+t*.71))
    path('M0 0C-4 -99 -70 -173 0 -331Q-23 -210 26 -108L15 0',j%3?'#080f2b':'#13556a')
    for(let i=0;i<10;i++)path(`M-8 ${-i*23}l-20 -39 28 31`,j%3?'#080f2b':ochre)
    end()
   }
   end()
  }
  for(let i=0;i<9;i++){
   const y=h+300-((rand(i+61)*(2*h+660)+t*(31+i*4))%(2*h+660))
   place((i%2?1:-1)*w*(.56+.45*rand(i))+36*sin(t+i),y,.42+rand(i+75)*.99,.23*sin(t*.75+i))
   jelly(t,i);end()
  }
 }
 function flower(t,i){
  for(let ring=0;ring<2;ring++){
   place(0,0,ring ? .74 : 1,t*(ring?-.13:.07))
   for(let j=0;j<16;j++){
    ctx.rotate(turn/16)
    const length=125+29*sin(t*1.6+i+j*.8)
    path(`M0 0Q-59 -82 0 -${length}Q58 -97 0 0`,ring?red:j%2?gold:'#eb6814',ink,2)
    path(`M0 -18L-3 -52 0 -${length-19} 3 -50Z`,ring?gold:red)
   }
   end()
  }
  oval(0,0,58,ink)
  place(0,0,.49);eye(t+i);end()
 }
 function garden(t){
  panels(t)
  stars(t,132)
  place(0,-133,1,t*.11)
  for(let i=0;i<54;i++){
   ctx.rotate(turn/54)
   path('M-4 -178L0 -720 7 -178Z',i%2?'#ff9b5177':'#ffc45caa')
  }
  oval(0,0,186,gold);oval(0,0,174,ink);oval(0,0,163,rose)
  end()
  place(0,-133,1.32);eye(t);end()
  for(let j=0;j<7;j++){
   ctx.beginPath();ctx.moveTo(-w,h)
   for(let x=-w;x<=w+14;x+=14)ctx.lineTo(x,75+j*71+54*sin(x*.005+j+t*.22)+21*cos(j+x*.013))
   ctx.lineTo(w,h);paint(['#ff8b18','#e84d0e','#ae1b12','#8b0d12','#4d1020','#231322',blueBlack][j],gold,1)
  }
  for(const side of [-1,1]){
   place(w*.63*side,-72+14*sin(t+side),Math.min(1,w/760))
   ctx.scale(-side,1)
   sentry(t+side)
   for(let i=0;i<3;i++){
    place(4,-11,.38,-1.15+i*.51);feather(t+i,.92);end()
   }
   end()
  }
  // An endless stair curls up toward the watching sun.
  for(let i=55;i>0;i--){
   const z=i-(t*3%1)+1,k=10/z,y=30+90*k
   const x=sin(z*.125+t*.29)*Math.min(190,k*340)
   rect(x-k*128,y,256*k,44*k,ink)
   rect(x-k*128,y,256*k,7*k,ivory)
   rect(x+k*86,y+7*k,42*k,37*k,rose)
  }
  for(let i=0;i<10;i++){
   const side=i%2?1:-1,s=.5+i*.102,x=(.45+.53*rand(i))*w*side,y=49+i*36+sin(t+i)*29
   place(x,y,s,.08*sin(t+i))
   path('M0 0Q-40 133 6 817H30Q-18 126 0 0',ink)
   path('M-9 217Q-85 193 -134 99Q-53 109 -9 217M-12 168Q9 72 92 64Q31 163 -12 168',cobalt,ink,3)
   flower(t,i);end()
  }
 }
 function spiral(t){
  sky(blueBlack,'#76111a',black)
  stars(t,210)
  const colors=[ochre,paper,'#b62316','#ef6015',gold,ivory]
  for(let i=0;i<17;i++){
   const z=(i+t*1.14)%17
   const r=16*pow(1.34,z)
   place(sin(t*.4+z*.22)*r*.13,cos(t*.4+z*.22)*r*.15,r/100,z*.22+t*.12)
   ctx.globalAlpha*=ease(z/2)*ease((17-z)/2)
   for(let j=0;j<18;j++){
    ctx.rotate(turn/18)
    const c=colors[(i+j%2)%6]
    path('M-15 -96Q0 -151 15 -96L0 -80Z',j%2?black:c,c,1)
    if((i+j)%3===0){
     place(0,-101,.12);eye(t+j);end()
    }else if(i%3===0){
     place(0,-99,.14);palmette(t,.82);end()
    }else oval(0,-101,5,j%2?c:ink)
   }
   end()
  }
  place(0,0,.26);eye(t);end()
 }
 // Editions in printer's black, shell gold and warm paper.
 const black='#151411',paper='#faf4e5',ochre='#bb883e'
 // Woodcut ornaments. Local coordinates face inward from the left margin.
 function palmette(t,size){
  place(0,0,size,.08*sin(t))
  for(let i=-3;i<=3;i++){
   place(0,0,1,i*.34)
   const tip=100-abs(i)*12
   path(`M0 0Q-28 -56 0 -${tip}Q28 -56 0 0`,i%2?black:ochre,black,2)
   path(`M0 -6L-2 -55 0 ${-tip+11} 3 -51Z`,paper)
   oval(0,-tip+14,3,black)
   end()
  }
  path('M-24 -6Q-55 18 -2 27Q53 18 24 -6L0 8Z',black)
  oval(0,13,6,ochre)
  end()
 }
 function curledLeaf(t){
  place(0,0,1,.04*cos(t))
  path('M0 0C9 -148 86 -221 160 -155Q216 -101 124 -105C190 -125 101 -190 81 -105Q63 -32 0 0',black)
  path('M8 -19Q28 -144 106 -164Q64 -128 64 -93Q47 -33 8 -19',ochre)
  for(let i=0;i<8;i++){
   const y=-36-12*i
   path(`M${12+4*i} ${y}q18 -4 42 -27`,null,black,2)
  }
  oval(137,-116,13,ochre,14,black,3);oval(139,-117,4,black)
  end()
 }
 function scallop(t){
  place(0,0,1,.065*sin(t))
  for(let j=0;j<12;j++){
   const radius=60+j*10
   ctx.beginPath()
   for(let i=0;i<81;i++){
    const a=PI*(1+i/80),r=radius+1.6*sin(i*2.7+j)+j*3*cos(a*5)
    ctx.lineTo(r*cos(a),r*sin(a))
   }
   paint(null,j%3?black:ochre,j%3===0?3:1.6)
  }
  end()
 }
 function printGround(t,edition){
  sky('#e6d7bb','#faf5e8','#fbf9f1','#f5edde','#e4d6ba')
  const s=Math.min(1,w/760),bottom=h-45*s
  for(const side of [-1,1]){
   place(-side*(w-48*s),bottom,s)
   ctx.scale(side,1)
   const top=-2*h/s+80
   const reach=w/s
   // The triangular corners and patterned base hold the white field in tension.
   path(`M0 0L212 -594 364 -594 304 -485 280 -559 69 -52H${reach+1}V0Z`,black)
   path('M213 -551L78 -148 163 -411ZM231 -574H302L253 -562 222 -492Z',paper)
   for(let i=0;i<20;i++){
    const x=55+i*7.9,y=-69-i*19
    path(`M${x} ${y}l24 -9 -7 11 -23 6Z`,ochre)
   }
   for(let x=28,i=0;x<reach-10;x+=82,i++){
    place(x,-25,.77)
    if(i%3===1){
     for(let j=0;j<4;j++){ctx.rotate(PI/2);oval(0,14,7,ochre,13)}
     oval(0,0,4,paper)
    }else if(i%3){
     for(let j=0;j<5;j++)path(`M${j*13-34} 17l19 -35 -7 28Z`,ochre)
    }else path('M-24 21L-10 -23 8 8 27 -21 19 23 14 -5 5 20 -10 -4 -16 21Z',ochre)
    end()
   }
   place(316,-54,.91);curledLeaf(t+side);end()
   place(234,-47,.82);palmette(t,.93);end()
   path(`M16 ${top}H${reach+2}v3H36l116 12 -128 1Z`,black)
   path(`M15 ${top+29}H${reach}v2H27Z`,ochre)
   const drift=sin(t*.72+side)*15
   place(46,top+66+drift,1.31)
   sentry(t+side);end()
   // Each print has its own marginal narrative.
   place(222,top+132+drift)
   if(edition===0){
    for(let i=0;i<3;i++){place(i*82,30+i*18,.6,.81);curledLeaf(t+i);end()}
   }else if(edition===1){
    const a=t*.22*side
    place(65,13,.92,a)
    rays(t,23,53);oval(0,0,45,ochre);oval(14,3,36,paper);end()
    for(let i=0;i<4;i++){place(186+i*47,80+28*cos(t+i),.19,.8);feather(t+i,1);end()}
   }else if(edition===2){
    place(115,170,1);scallop(t);end()
    path('M-25 173Q192 164 331 178L-57 182Z',black)
   }else if(edition===3){
    for(let i=0;i<4;i++){
     place(i*48,69,.53,.2+.39*i)
     feather(t+i,.84);end()}
   }else if(edition===4){
    for(let i=0;i<3;i++){
     place(i*101,36+45*cos(t*.8+i),.76,.18*sin(t+i))
     oval(0,0,33,i%2?black:ochre)
     oval(0,0,63,null,10,black,2)
     oval(56,5,6,black);end()
    }
   }else{
    place(105,12,.76,t*.26);rays(t,20,83)
    for(let i=0;i<12;i++){ctx.rotate(PI/6);rect(-2,-75,4,12,black)}
    path('M-5 0L-2 -68 6 -4 54 -4 0 7Z',black);end()
   }
   end()
   if(h/s>1150){
    place(148,top+385);palmette(t,1.6);end()
    place(158,-671,1.3);curledLeaf(t);end()
   }
   end()
  }
  if(h/s>980){
   const room=h-w*.65
   const radius=Math.min(135,room*.26)
   place(0,-h+room*.51,radius/135)
   for(let j=0;j<4;j++){
    place(0,0,1,.08*sin(t*.4)+j*PI/4)
    oval(0,0,194,null,51,ochre,1.8)
    const a=t*.55+j
    oval(194*cos(a),51*sin(a),9,black)
    end()
   }
   rays(t,40,92)
   oval(0,0,88,black)
   oval(0,0,71,paper)
   if(edition%2===0){
    oval(0,0,65,ochre)
    oval(24*cos(t*.49),-7,53,paper)
   }else{
    for(let i=0;i<12;i++){ctx.rotate(PI/6);rect(-2,-66,4,13,black)}
    place(0,0,1,t*.7);path('M0 -52L5 3 -5 3Z',black);end()
    place(0,0,1,-t*.33);path('M0 -43L6 2 -6 2Z',ochre);end()
   }
   end()
   for(const side of [-1,1]){
    place(0,h-room*.39,radius/140)
    ctx.scale(side,1)
    for(let j=0;j<4;j++){
     place(0,0,.62-j*.048,.34+j*.34)
     feather(t+j,.94);end()
    }
    end()
   }
   place(0,h-room*.39,radius/140);palmette(t,1.24);end()
  }
 }
 function feather(t,s){
  place(0,0,s,.05*sin(t))
  path('M0 0C-6 -124 -120 -271 2 -378C89 -321 54 -118 0 0',paper,black,4)
  path('M0 0C26 -179 -52 -225 2 -378C-42 -213 41 -181 0 0',black)
  for(let i=0;i<18;i++){
   const k=i/18,y=-49-284*k,x=12*sin(5*k)-6
   const radius=11+34*sin(PI*k)
   for(const side of [-1,1]){
    const a=side*radius
    path(`M${x} ${y}q${a*.56} -39 ${a} -46q${-a*.77} 31 ${-a} 46`,i%4?black:ochre)
    if(i%3===0)oval(x+a,y-46,3,ochre)
   }
  }
  end()
 }
 function sentry(t){
  path('M0 0Q-42 9 -20 153L-34 310 2 170Q46 118 16 70L8 16Z',black)
  path('M-9 22Q14 79 -16 198Q-14 145 -22 117Z',ochre)
  path('M4 142L10 331 17 330ZM15 138L29 333 35 333Z',black)
  for(let j=0;j<12;j++)path(`M-19 ${51+j*7}l14 -9`,null,black,1.3)
  place(0,0,1,.19*sin(t*.9))
  path('M-19 11Q-16 -23 20 -13L87 2 49 6 19 3Q13 24 -19 11',black)
  oval(7,-2,7,paper);oval(9,-2,4,black)
  path('M27 -5L75 1 36 0Z',ochre);end()
 }
 function muse(t){
  printGround(t,0)
  place(0,32+9*sin(t*.63),Math.min(w/(h>w?492:666),1.01))
  place(-70,-49,1,t*.035)
  for(let j=0;j<63;j++){
   ctx.rotate(turn/63)
   path(`M-5 -188L0 ${-223-rand(j)*119} 4 -184Z`,j%3?black:ochre)
  }
  oval(0,0,186,paper,186,black,4);end()
  place(0,0,1,.045*sin(t*.49))
  for(let j=0;j<9;j++){
   place(4,-122,.79+.13*cos(j),-.29+j*.245)
   feather(t+j,1);end()
  }
  path('M-49 -158C175 -251 345 81 173 190Q311 343 33 422H-277Q-87 282 -33 115L-113 153 -142 142 -131 94 -165 84 -145 37 -201 32Z',black)
  path('M-68 -124L-194 28 -141 34 -156 78 -114 95 -131 102 -134 134 -108 142 -1 55 -34 162 47 185 18 -52Z',paper)
  path('M-190 28L-94 -54 -139 35 -144 23ZM-159 75L-103 77 -128 86ZM-56 -130L-126 -72 -34 -85 0 -5Z',black)
  path('M-139 -18L-40 -69 -84 -9Z',paper,black,4)
  path('M-151 -30L-52 -78 -108 -38ZM-124 -72L-82 19 -103 -8ZM-134 63Q-101 54 -54 8L-111 58Z',black)
  path('M-145 26Q-114 17 -120 39Q-133 24 -145 31ZM-112 84Q-146 91 -153 80Q-140 98 -112 84Z',black)
  oval(-91+7*sin(t),-30,10,black);oval(-93+7*sin(t),-34,3,paper)
  path('M-53 -70L-16 30 -62 -45ZM-151 92L-110 88 -132 99Z',ochre)
  for(let j=0;j<8;j++){
   place(15+j*21,-68+j*11,1,.26*sin(j+t*.34))
   path('M0 0Q-36 49 2 109T1 205Q61 161 17 101T0 0',j%3?paper:ochre,black,3)
   end()
  }
  for(let k=0;k<4;k++){
   path(`M${-21+k*8} -109q-45 44 -12 87t-8 80`,null,k%2?ochre:black,4)
  }
  for(let j=0;j<24;j++){
   const a=j*.078-1.23
   place(103+118*cos(a),86+200*sin(a),1,a)
   path('M-4 -28L2 17 4 -14Z',paper);end()
  }
  oval(6,36,19,ochre,26,black,4);oval(6,36,8,paper)
  for(let j=0;j<27;j++){
   place(-7,170,1,-1.13+j*.087)
   path('M0 7L-9 201 4 238Z',j%3?paper:ochre)
   end()
  }
  end()
  for(const side of [-1,1]){
   place(side*Math.min(371,w*.84),-135+20*sin(t+side),.85)
   ctx.scale(-side,1);sentry(t+side);end()
  }
  end()
 }
 function shell(t){
  printGround(t,2)
  const k=Math.min(1,w/610)
  place(0,0,k)
  // A line of ink winds into a chambered shell. The boat sails the outer turn.
  place(0,-29,1,.23*sin(t*.37))
  const point=a=>[cos(a)*18*Math.exp(.159*a),sin(a)*18*Math.exp(.159*a)]
  for(let j=0;j<72;j++){
   const a=j*PI/12
   const p=point(a),q=point(a+PI/12),r=point(a-PI*2)
   const m=point(a-PI*2+PI/12)
   path(`M${p}L${q}Q${p} ${m}L${r}Q${point(a-PI/12)} ${p}`,j%5===0?ochre:j%2?paper:black,black,2)
  }
  for(let line=0;line<3;line++){
   ctx.beginPath()
   for(let j=0;j<=540;j++){
    const [x,y]=point(j*PI/90)
    ctx.lineTo(x*(1+line*.035),y*(1+line*.035))
   }
   paint(null,line===1?paper:black,3)
  }
  end()
  ctx.save()
  ctx.beginPath()
  ctx.rect(-.73*w/k,-h/k,1.46*w/k,(2*h-104*Math.min(1,w/760))/k)
  ctx.clip()
  for(let j=0;j<19;j++){
   ctx.beginPath()
   for(let x=-.82*w/k;x<.82*w/k;x+=6)ctx.lineTo(x,237+j*17+sin(x*.024+t+j*.6)*13+sin(t*.4+x*.009)*23)
   paint(null,j%4?black:ochre,j%4?2:6)
  }
  ctx.restore()
  place(134*sin(t*.34),224+13*cos(t),1,.09*sin(t*1.1))
  path('M-166 -17Q0 6 154 -29L95 20H-105Z',black)
  path('M-119 -4Q0 13 113 -11L77 5H-91Z',ochre)
  rect(-4,-225,6,220,black)
  path('M-10 -213Q-135 -137 -135 -31L-10 -18Z',paper,black,4)
  path('M8 -184Q44 -68 121 -41L7 -26Z',ochre,black,4)
  place(-66,-85,.2);sentry(t);end()
  path('M-3 -222l-75 -10 73 33Z',black)
  end()
  for(let j=0;j<7;j++){
   place(((t*105+j*221)%(w*2/k+180))-w/k-90,-282+68*cos(j*1.3+t*.47),.55+rand(j)*.41)
   const flap=sin(t*3+j)*40
   path(`M0 0Q-32 ${flap-21} -70 ${flap}Q-26 ${flap-4} 0 12Q18 ${flap-4} 60 ${flap}Q22 ${flap-21} 0 0`,black)
   end()
  }
  end()
 }
 function fan(t){
  printGround(t,3)
  place(0,h>w?105:162,Math.min(w/(h>w?611:790),.92))
  for(let j=0;j<35;j++){
   const angle=(j-17)*(.086+.012*sin(t*.68))+.017*sin(t+j)
   place(0,0,1,angle)
   const len=420+89*cos(angle)+30*sin(j+t)
   path(`M-4 0Q-69 ${-len*.8} 0 ${-len}Q75 ${-len*.8} 4 0`,j%2?paper:black,black,3)
   path(`M0 0L-5 ${-len+130} 0 ${-len+50} 4 ${-len+130}Z`,ochre)
   for(let i=0;i<14;i++){
    const y=-len+103+i*17
    path(`M-23 ${y}l23 24 21 -24`,null,j%2?black:paper,1.6)
   }
   oval(0,62-len,22,ochre,42,black,2)
   oval(0,59-len,13,black,24);oval(3,53-len,6,paper)
   end()
  }
  place(0,-131,1.5)
  path('M-11 0Q-10 87 -65 138Q-96 182 0 266Q108 171 62 119Q8 65 15 0Z',black,ochre,3)
  for(let j=0;j<8;j++)path(`M-52 ${127+j*10}Q0 ${204+j*9} 52 ${127+j*10}`,null,j%2?paper:ochre,2)
  place(0,0,1,.14*sin(t))
  for(let j=-2;j<=2;j++){
   place(0,-19,1,j*.35);rect(-1,-55,2,55,black);oval(0,-56,6,ochre,13,black,2);end()
  }
  path('M-25 12Q-43 -38 17 -24L75 0 19 6 12 28Z',black)
  oval(3,-9,10,paper);oval(6,-10,5,black)
  path('M21 -11L65 0 28 -2Z',ochre)
  end();end();end()
 }

 // A theatre constructed from moving panes of vermilion and indigo.
 const blueBlack='#080c19',cobalt='#1d3255',skin='#e59863',red='#b12616'
 function panels(t){
  sky('#310b14','#9b2216','#ea5412','#63101b')
  for(let i=-Math.ceil(w/187);i<Math.ceil(w/187);i++){
   const x=i*187-65+40*sin(t*.25+i*.57)
   rect(x,-h,189,2*h,i%2?'#ff8b1938':'#45051d58')
   rect(x,-h,7,2*h,'#28061b92')
   rect(x+10,-h,1.8,2*h,'#ffb74fa0')
   rect(x+15,-360+95*cos(i*.8+t*.32),148,413,i%3?'#ed4d1654':'#680f1782')
  }
  rect(-w,-h,2*w,h-330,'#1c081c5a')
  rect(-w,104,2*w,27,'#450f14bb')
  rect(-w,141,2*w,4,'#ffb147aa')
  place(112*sin(t*.4),0,1,.43)
  rect(-138,-h*2,234,h*4,'#ffb33943')
  rect(110,-h*2,7,h*4,'#ffd57b77')
  end()
 }
 function tiles(t){
  for(let j=0;j<7;j++){
   const s=1+j*.21
   place(0,296+j*38+j*j*4,s)
   for(let i=-Math.ceil(w/132)-1;i<=w/132+1;i++){
    place(i*132+(j%2)*66+28*sin(t*.26),0)
    path('M-65 0L0 -22 65 0 0 22Z','#47101d',gold,1.4)
    path('M-45 0L0 -14 45 0 0 14Z',blueBlack)
    end()
   }
   end()
  }
 }
 function profile(t){
  path('M-27 4L-24 58 16 70 11 19Z','#a14a2a')
  path('M-33 -34Q10 -75 35 -38L34 -10 46 11 34 14 27 39 13 40 -27 13Z',skin)
  path('M6 -32L34 -35 32 -9 43 9 29 9 27 36 18 36 0 7Z','#f4be80')
  path('M-29 17Q-63 -16 -37 -50Q9 -82 48 -45L29 -31 -5 -37 -17 3 -23 -9Z',blueBlack)
  path('M-42 -23Q-32 -64 23 -55L-21 -48Z',cobalt)
  path('M1 -17Q11 -25 28 -15L22 -13ZM20 21L33 18 25 23Z',blueBlack)
  path('M2 -8L24 -10 17 -4Z',ivory)
  path('M-13 -21L-9 12 13 34 -25 10Z','#bf6845')
  path('M25 -9L31 12 20 10M16 26L26 27',null,'#713725',1.3)
  oval(17+sin(t),-8,3,blueBlack,2.4)
  oval(16+sin(t),-9,.75,ivory)
  oval(-25,0,6,skin,10);oval(-26,12,4,gold)
 }
 function audience(t,side){
  place(side*w*.78,0,Math.min(w/810,1.25));ctx.scale(-side,1)
  for(const height of [-185,164]){
   place(0,height)
   path('M-161 90V-44A161 161 0 0 1 161 -44V90Z','#350c18',gold,3)
   path('M-146 -26Q-138 -195 -9 -186L-112 -16V69H-146ZM146 -26Q138 -195 9 -186L112 -16V69H146Z','#991816')
   for(let j=-1;j<2;j++){
    place(j*78,10+6*cos(t*1.6+j),.68,.08*sin(t+j))
    profile(t+j)
    path('M-53 34L-20 27 9 50 21 29 59 56 70 128H-75Z',blueBlack)
    path('M-23 27L9 50 21 29 21 95Z',ivory)
    if(j){
     path('M-74 -44L-39 -57 -36 -116 32 -111 36 -56 77 -47Q20 -25 -74 -44',blueBlack)
     rect(-39,-69,76,6,cobalt)
    }else{
     oval(-51,-31,30,blueBlack);place(-45,-41,.25,-.6);feather(t,.85);end()
    }
    end()
   }
   path('M-173 58H173L150 113H-153Z','#56101a',gold,4)
   for(let i=-6;i<=6;i++){
    place(i*23,85,.17);palmette(t,1.2);end()
   }
   end()
  }
  end()
 }
 function circus(t){
  for(const side of [-1,1]){
   place(side*w,0,1);ctx.scale(-side,1)
   for(let i=0;i<7;i++){
    const x=(i-1)*w*.17
    path(`M${x} -${h}h${w*.17+1}L${w} ${-h-30}Q${x} -127 ${x} -${h}`,i%2?'#640e21':'#c43518')
   }
   const y=f=>-h+118+143*sin(PI*f)
   ctx.beginPath()
   for(let i=0;i<=30;i++)ctx.lineTo(w*i/30,y(i/30))
   paint(null,blueBlack,3)
   for(let i=0;i<16;i++){
    place(w*i/16,y(i/16),Math.min(w/850,1),.18*sin(t*1.3+i))
    path('M-18 0L1 58 20 0Z',i%3?blueBlack:gold)
    path('M-10 5L0 29 10 5Z',ivory)
    end()
   }
   place(w*.2,0,Math.min(w/800,1),.06*sin(t+side))
   rect(-2,-h*2,4,2*h-26,blueBlack)
   oval(0,43,72,null,72,blueBlack,8)
   oval(0,43,68,null,68,gold,2)
   place(-2,17,.29,.12*sin(t));sentry(t);end()
   end();end()
  }
 }
 function pipes(t){
  for(const side of [-1,1]){
   place(side*365,0);ctx.scale(side,1)
   for(let j=0;j<(w-360)/48;j++){
    const y=-210-185*abs(sin(j*.46+t*.37))
    rect(j*49,y,46,h-y,'#370b18')
    rect(j*49+4,y,31,h-y,'#891b18')
    rect(j*49+9,y,8,h-y,'#c24a1f')
    rect(j*49+13,y,2,h-y,gold)
    oval(j*49+23,y,22,blueBlack,9,gold,2)
    rect(j*49,y+14,46,3,gold)
    rect(j*49+1,y+83,42,19,blueBlack)
    rect(j*49+1,y+103,42,3,gold)
   }
   end()
  }
  for(let j=0;j<5;j++){
   ctx.beginPath()
   for(let x=-w;x<=w+10;x+=10)ctx.lineTo(x,-252+j*16+120*sin(t*.4+x*.007))
   paint(null,'#ffc46094',2)
  }
 }
 function wire(t){
  panels(t);circus(t);place(0,145);tiles(t);end()
  place(0,0,Math.min(w/505,1.05))
  const sway=.09*sin(t*1.3)
  path('M-1900 89Q0 495 1900 89',null,blueBlack,6)
  path('M-1900 87Q0 493 1900 87',null,gold,2)
  place(0,292,1,sway)
  path('M-42 -292L-5 -274 13 -10 37 -2 -5 0Z',blueBlack)
  path('M15 -284L41 -268 158 -132 2 -57 -10 -72 103 -145 -14 -208Z',cobalt)
  path('M-11 -73L11 -85 17 -63 -15 -45Z',blueBlack)
  place(0,-267,1,-1.7*sway)
  place(-3,-155,.97,-sway*2);profile(t);end()
  path('M-17 -120L37 -106 58 -75 15 -7 31 16 -46 15 -34 -8 -71 -75Z',blueBlack)
  path('M-39 -111L6 -89 36 -106 0 -18Z',ivory)
  path('M-43 -108L-4 -87 -10 -52Z','#5d7e9f')
  path('M-45 0L27 -7 32 12 -46 19Z',gold)
  for(const side of [-1,1]){
   place(0,0);ctx.scale(side,1)
   path('M32 -106L155 -59 245 -122 264 -106 161 -21 44 -64Z',blueBlack)
   path('M54 -88L156 -42 193 -64 158 -24Z',cobalt)
   path('M236 -119L250 -132 274 -112 260 -98Z',ivory)
   path('M249 -128L275 -159 284 -175 285 -150 324 -166 318 -155 292 -132 266 -114Z',skin)
   end()
  }
  for(let j=0;j<5;j++){
   const cycle=(t*.28+j/5)%2
   const u=1-abs(cycle-1)
   const x=(u-.5)*576,y=-156-(cycle<1?213:102)*4*u*(1-u)
   place(x,y,1,t+j)
   for(let k=0;k<17;k++){ctx.rotate(turn/17);path('M-2 -26L0 -44 3 -26Z',gold)}
   oval(0,0,27,ivory);oval(0,0,18,j%2?red:gold)
   end()
  }
  end();end();end()
 }
 function dancer(t){
  panels(t);tiles(t);audience(t,-1);audience(t,1)
  place(0,0,Math.min(w/480,1.08))
  oval(4,-164,237,'#f9a427')
  oval(73*sin(t*.43),-173,221,blueBlack)
  place(35*sin(t*.8),29*cos(t*1.1),1,.09*sin(t))
  path('M-74 25L-12 75 13 307 57 341 -6 333Z',skin)
  path('M52 56L242 111 366 213 310 204 226 142 -26 99Z','#b95830')
  place(-56,-228,1.04,-.3)
  oval(-60,-29,42,'#210d1c')
  oval(-60,-29,30,blueBlack,30,gold,2)
  profile(t)
  path('M-44 -9Q-53 -88 30 -62Q51 -57 45 -37Q15 -43 -19 -20L-23 4Z','#29121a')
  path('M-41 -33Q0 -72 40 -44Q13 -67 -26 -56Z',gold)
  oval(-24,17,7,ivory,13)
  for(let j=0;j<4;j++){
   place(-55,-53,.22,-.95+j*.36);feather(t+j,.98);end()
  }
  end()
  path('M-91 -190L-15 -171 37 -97 25 -15 -60 -7 -107 -125Z',ivory)
  path('M-82 -176L-20 -143 -48 -45 15 -26 -60 -3Z',cobalt)
  path('M-89 -183L-226 -67 -358 -155 -385 -174 -370 -139 -223 -17 -61 -131ZM-9 -166L125 -227 202 -359 230 -382 212 -334 151 -203 22 -115Z',skin)
  path('M-95 -182L-132 -153 -92 -100 -62 -133ZM-21 -171L38 -194 58 -128 17 -112Z',ivory)
  // Fabric pleats turn about the waist. Each edge shares the next panel's vertex.
  for(let i=0;i<42;i++){
   const hem=j=>{
    const f=j/42,a=f*PI+t*1.64
    return [(f-.5)*760,83+135*sin(f*PI)+47*cos(a*3)+8*sin(j*2.7)]
   }
   const x=-62+i*2.2,a=hem(i),b=hem(i+1)
   path(`M${x} -25L${a} ${b} ${x+3} -25Z`,[blueBlack,cobalt,blueBlack,ivory,'#bc3619',gold][i%6])
  }
  for(let i=0;i<22;i++){
   const f=i/21,a=f*PI+t*1.64
   place((f-.5)*672,73+118*sin(f*PI)+42*cos(a*3),.15,(f-.5)*2.1)
   palmette(t+i,.89);end()
  }
  path('M-65 -36L30 -42 39 -17 -63 -12Z',red)
  end()
  for(let i=0;i<8;i++){
   const a=t*.55+i*turn/8
   place(380*cos(a),260*sin(a),.34+.1*cos(a),a)
   feather(t+i,.6);end()
  }
  end()
 }
 function keyboard(t){
  panels(t);pipes(t)
  place(0,0,Math.min(w/460,1))
  place(0,-212,1.25,.1*sin(t))
  profile(t)
  path('M13 18L25 12 35 19ZM-47 -40L-41 -95 28 -90 39 -45 72 -37Q28 -18 -81 -44Z',blueBlack)
  path('M-45 -63L35 -57 39 -46 -46 -53Z',cobalt)
  oval(14,-6,12,null,11,ivory,1.5)
  path('M2 -6L-23 -7M26 -7L34 -7',null,ivory,1.6)
  end()
  path('M-27 -163L-167 -123 -330 47 -136 49 -88 -46 -64 81 96 81 96 -39 177 44 311 44 170 -125 30 -154Z',blueBlack)
  path('M-53 -159L14 -121 39 -157 38 -29Z',ivory)
  path('M-98 -134L-17 -39 -57 -118ZM54 -132L74 -72 135 -101Z',cobalt)
  path('M-10 -141L12 -121 36 -142 35 -103 9 -114 -10 -99Z',blueBlack)
  for(let j=0;j<6;j++){
   const a=(t*.19+j)%6,s=.14+a*.075
   place(307*sin(a*2.5),-51-103*a,s,.49*sin(a*2))
   path('M-38 -87L-24 -128 57 -128 67 -87 114 -77Q0 -46 -120 -78Z',blueBlack)
   rect(-35,-94,99,6,gold)
   end()
  }
  for(let i=0;i<36;i++){
   const x=i-18,y=42+23*sin(t*2.4+i*.49)
   const top=j=>[j*21,42+23*sin(t*2.4+(j+18)*.49)]
   const base=j=>[j*61+113*sin(t*.86+j*.24),h*2]
   path(`M${top(x)}L${top(x+1)} ${base(x+1)} ${base(x)}Z`,i%5===0?'#f7ad54':ivory,blueBlack,3)
   if(i>0&&![2,6].includes(i%7)){
    const k=x*21+(base(x)[0]-x*21)*(233-y)/(h*2-y)
    path(`M${x*21-7} ${y}h14L${k+13} 233h-26Z`,blueBlack)
   }
  }
  for(const side of [-1,1]){
   place(0,0);ctx.scale(side,1)
   place(141+52*sin(t*1.4+side),40+12*sin(t*4+side),1,.16)
   path('M7 -47L139 -87 145 -36 32 -11Z',blueBlack)
   path('M30 -57L65 -72 77 -20 40 -9Z',ivory)
   path('M34 -48L-38 -34 -64 7 11 18 47 -15Z',skin)
   for(let i=0;i<5;i++){
    place(i*17-51,-6,1,.27+.2*sin(t*4+i))
    path(`M-8 -8L-11 ${48+12*sin(t*4+i)}Q-8 71 1 57L10 -13`,skin,'#853527',1.3)
    end()
   }
   end();end()
  }
  end()
 }
 function rays(t,n,r){
  place(0,0,1,t*.07)
  for(let j=0;j<n;j++){
   ctx.rotate(turn/n)
   path(`M-2 ${-r}L0 ${-r-16-rand(j)*41} 4 ${-r}Z`,j%4?black:ochre)
  }
  oval(0,0,r,null,r,black,2);end()
 }
 function steed(t){
  printGround(t,1)
  place(0,0,Math.min(w/(h>w?475:655),1.03))
  rays(t,96,331)
  place(15*sin(t*.71),22+32*sin(t*2.7),1,-.12+.05*sin(t*2.7))
  for(let j=0;j<7;j++){
   place(-157,0,1,-1.96-j*.16+.12*cos(t*2+j*.21))
   path('M0 0Q-43 -72 -17 -114T0 -239Q46 -172 9 -114T0 0',j%3?black:ochre)
   end()
  }
  for(const s of [-1,1]){
   const c=s===1?black:ochre
   place(-137,4,1,.46*sin(t*2.7+s))
   path('M-54 -12Q-77 54 -112 69L-201 107 -221 139 -192 138 -172 115 -80 98 18 42Z',c)
   end()
   place(123,5,1,.45*cos(t*2.7+s))
   path('M-24 34L116 78 193 142 224 145 210 119 188 118 130 51 9 -35Z',c)
   end()
  }
  path('M-196 28Q-232 -88 -87 -72L55 -62Q90 -213 216 -178L262 -225 253 -163 337 -90 324 -60 274 -68 205 -96Q219 74 105 60L-125 44Z',black)
  path('M217 -169L239 -159 324 -89 316 -80 243 -119Z',ochre)
  oval(247,-135,8,paper);oval(249,-135,4,black)
  path('M197 -100Q145 18 47 -8M195 -111Q130 -4 45 -19M312 -115L285 -70',null,ochre,3)
  for(let i=0;i<8;i++){
   place(62,-31,.94-i*.031,-.42-i*.16+.26*sin(t*2.7))
   feather(t+i,.92);end()
  }
  end();end()
 }
 function orrery(t){
  printGround(t,4)
  place(0,0,Math.min(w/(h>w?491:647),.98))
  rays(t,87,373)
  for(let j=0;j<7;j++){
   place(0,0,1,t*.1+j*PI/7)
   oval(0,0,351,null,112,ochre,1.8)
   const a=t*.66+j*2
   oval(cos(a)*351,sin(a)*112,10+6*cos(a),black)
   end()
  }
  for(let j=0;j<3;j++){
   const a=t*.47+j*turn/3
   place(221*cos(a),221*sin(a),.89,a+PI/2)
   place(-85,0,1,.38*sin(t*3+j))
   path('M12 0Q-46 -65 -124 -77L-81 -2 -122 74Q-34 60 12 0',black)
   for(let i=-6;i<=6;i++)path(`M-17 0L${-80-abs(i)*4} ${i*10}`,null,ochre,2)
   end()
   path('M-94 0Q-35 -125 158 -5Q15 107 -94 0',paper,black,5)
   path('M-70 -12Q-17 -88 97 -33Q0 -56 -70 -12M66 -42Q35 18 77 35Q13 23 66 -42',black)
   for(let i=0;i<6;i++)for(let k=-2;k<=2;k++){
    const x=i*15-59,y=k*(9+i)+6*sin(i+t)
    path(`M${x} ${y}q-15 9 0 16q-6 -9 0 -16`,i%2?black:ochre)
   }
   oval(98,-6,16,black);oval(101,-8,9,ochre);oval(105,-10,3,paper)
   end()
  }
  oval(0,0,94,paper,94,black,4)
  for(let j=0;j<12;j++){ctx.rotate(turn/12);rect(-2,-87,4,11,black)}
  place(0,0,1,t*1.35);path('M0 -74L5 9 -5 9Z',black);end()
  place(0,0,1,-t*.54);path('M0 -54L7 9 -7 9Z',ochre);end()
  oval(0,0,7,black)
  end()
 }
 function hourglass(t){
  printGround(t,5)
  place(0,0,Math.min(w/(h>w?565:680),.9))
  for(const side of [-1,1]){
   place(451*side,-129+28*cos(t*.6),.83);ctx.scale(-side,1)
   sentry(t+side);end()
  }
  place(0,0,1,PI*ease((t-4)/3))
  for(const side of [-1,1]){
   place(0,0,1,side===1?0:PI)
   path('M-310 -361H310L272 -335H-275Z',black)
   rect(-270,-331,540,7,ochre)
   rect(-269,-320,8,650,black)
   for(let i=0;i<4;i++){
    place(-267,-202+i*138,.38);feather(t+i,.71);end()
   }
   path('M-229 -310Q-221 -129 -6 0H6Q221 -129 229 -310Z',paper,black,4)
   ctx.clip(new Path2D('M-224 -302Q-217 -129 0 0Q217 -129 224 -302Z'))
   place(0,-303,1,PI);town(1,10,black,ochre);end()
   for(let j=0;j<130;j++){
    const u=((side*t*64+2600+rand(j)*159)%159)/159
    oval((rand(j+299)-.5)*306*u*u,-u*166,1.8+rand(j)*3,ochre)
   }
   end()
  }
  end()
  for(let i=0;i<28;i++){
   const a=t*.21+i*turn/28
   place(309*cos(a),409*sin(a),1,a)
   path('M-11 0L0 -22 9 0 0 21Z',i%3?black:ochre);end()
  }
  end()
 }

 // The opening for each scene inherits a focal point from the previous one.
 const route=[
  [lisbon,'A tram above the Tagus',181,0],
  [muse,'The plumed muse',320,-135],
  [wire,'The sun juggler',232,0],
  [steed,'The horse of the upper air',110,-140],
  [ocean,'The city on the whale',87,0],
  [shell,'The chambered sea',194,20],
  [keyboard,'The keyboard of hats',125,190],
  [orrery,'The fish that turn the sky',315,0],
  [garden,'Garden of watching suns',244,0],
  [fan,'The hundred-eyed fan',415,-133],
  [dancer,'Waltz of the eclipse',212,45],
  [hourglass,'The city of falling hours',370,-164],
  [spiral,'The infinite iris',117,0]
 ]
 const beat=7,transition=2.8
 const duration=route.length*beat+transition
 const frozen=params.has('trip')
 let began=null,leaving=null,due=now()+beat,page=0,lastCue=-1
 // Each moving edge belongs to the object we leave or the one coming into view.
 // Work in the same projection as the artwork, so the cuts also work in portrait.
 function cut(to,p){
  const reach=Math.hypot(w,h),bleed=reach*1.6
  const rim=sin(PI*p)
  function edge(){
   if(rim>.01){
    paint(null,black,13*rim);paint(null,ochre,8*rim);paint(null,paper,2*rim)
   }
   ctx.clip()
  }
  ctx.beginPath()
  if(to===lisbon){
   const box=$('street').getBoundingClientRect()
   const x=((box.left+box.width/2)/innerWidth-.5)*2*w*(1-p)
   const r=p*(w+h*.45)
   const y=-h*.19-r*.32
   ctx.arc(x,y,r,PI,turn)
   ctx.lineTo(x+r,y+p*(h*2+w));ctx.lineTo(x-r,y+p*(h*2+w));ctx.closePath()
  }else if(to===muse){
   // Sunset turns into the rays behind the muse.
   for(let j=0;j<=216;j++){
    const a=turn*j/216+p*.18,r=(reach+190)*p+rim*(j%3===0?94:0)
    ctx.lineTo(r*cos(a),-135+r*sin(a))
   }
   ctx.closePath()
  }else if(to===wire||to===dancer){
   // Spreading pleats emerge from the ruff and from the peacock's breast.
   const y=to===wire?188:80,n=to===wire?22:34
   for(let j=0;j<n;j++){
    const angle=j*turn/n-PI/2
    const u=clamp(p*1.6-.6*(1+sin(angle))*.5)
    const b=(.02+.506*ease(u*1.24))*turn/n
    ctx.moveTo(0,y)
    ctx.arc(0,y,bleed*ease(u*1.45),angle-b,angle+b)
    ctx.closePath()
   }
  }else if(to===steed){
   // Five tossed suns descend, eclipse one another, then become the horse's medallion.
   for(let j=0;j<5;j++){
    const phase=(beat+transition*p)*.28+j/5
    const u=1-abs(phase%2-1),k=Math.min(w/505,1.05)
    const x=(u-.5)*576*k*(1+p*2)
    const y=(-130-(phase%2<1?213:102)*4*u*(1-u))*k*(1-p)+p*h*.2
    const r=bleed*pow(p,1.75)
    ctx.moveTo(x+r,y);ctx.arc(x,y,r,0,turn)
   }
  }else if(to===ocean||to===shell){
   // Rolling combs of water followed by a logarithmic whirl of ink.
   if(to===ocean){
    for(let x=-w;x<w+9;x+=8){
     const y=(h+80)*(1-2*p)+rim*(55*sin(x*.016+p*9)+24*cos(x*.037-p*5)+82*sin(x*.006-p*6))
     ctx.lineTo(x,y)
    }
    ctx.lineTo(w,h);ctx.lineTo(-w,h);ctx.closePath()
   }else{
    for(let i=0;i<6;i++){
     const a=i*turn/6+p*2
     ctx.moveTo(0,0)
     for(let j=1;j<=54;j++){
      const r=reach*p*j/53,theta=a+j*.033
      ctx.lineTo(r*cos(theta),r*sin(theta))
     }
     ctx.arc(0,0,reach*p*54/53,a+54*.033,a+54*.033+turn/6*ease(p*1.3)+.008)
     for(let j=54;j>=0;j--){
      const r=reach*p*j/53,theta=a+j*.033+turn/6*ease(p*1.3)+.008
      ctx.lineTo(r*cos(theta),r*sin(theta))
     }
     ctx.closePath()
    }
   }
  }else if(to===keyboard||to===orrery){
   const n=Math.ceil(w/40),step=2*w/n
   for(let i=0;i<n;i++){
    const a=ease(1.7*p-.7*(to===keyboard?i/n:.5+.5*cos(i*.84)))
    const y=(2*h+25)*a,x=-w+step*i
    ctx.rect(x,to===keyboard?h-y:-h,step+1,y)
   }
  }else if(to===garden){
   ctx.moveTo(0,0);ctx.arc(0,0,reach+15,-PI/2,turn*p-PI/2);ctx.closePath()
   for(let i=0;i<60;i++){
    const a=i*turn/60
    ctx.moveTo(40*cos(a),40*sin(a))
    ctx.arc(40*cos(a),40*sin(a),42*p,0,turn)
   }
  }else if(to===fan){
   for(let i=0;i<=400;i++){
    const a=turn*i/400+p*.34,r=(reach+180)*p+rim*134*cos(a*16)
    ctx.lineTo(r*cos(a),-133+r*sin(a))
   }
   ctx.closePath()
  }else if(to===hourglass){
   for(const side of [-1,1]){
    ctx.moveTo(0,0)
    ctx.lineTo(side*2*w*p,side*2*h*p)
    ctx.lineTo(-side*2*w*p,side*2*h*p)
    ctx.lineTo(0,0)
    ctx.closePath()
   }
   ctx.rect(-w*p*p,-h*p*p,w*2*p*p,h*2*p*p)
  }else if(to===spiral){
   // The grains falling between the cities open hundreds of little windows.
   const cell=68
   for(let row=-Math.ceil(h/cell);row<=Math.ceil(h/cell);row++){
    for(let j=-Math.ceil(w/cell);j<=Math.ceil(w/cell);j++){
     const x=j*cell,y=row*cell
     const delay=.37*abs(y)/h+.21*rand(row*171+j)
     const r=57*ease((p-delay)/.35)
     if(r>0){ctx.moveTo(x+r,y);ctx.arc(x,y,r,0,turn)}
    }
   }
  }else{
   // The final iris blinks shut over the room.
   const width=w*1.3*p,height=h*2.7*p
   ctx.moveTo(-width,0);ctx.quadraticCurveTo(0,-height,width,0)
   ctx.quadraticCurveTo(0,height,-width,0)
  }
  edge()
 }
 function begin(){
  began=now();leaving=null;page=0;lastCue=-1
  reset()
  room.setAttribute('inert','')
  delete screen.dataset.page
  toggle.setAttribute('aria-pressed','true')
  toggle.title='Return to the café (Esc)'
  toggle.setAttribute('aria-label',toggle.title)
  screen.style.display='block'
  screen.style.pointerEvents='auto'
 }
 function finish(){
  setWindow(false)
  began=null;leaving=null;due=now()+beat-transition
  screen.style.display='none'
  screen.setAttribute('aria-hidden','true')
  room.removeAttribute('inert')
  toggle.setAttribute('aria-pressed','false')
  toggle.title='Dream beyond the café (D)'
  toggle.setAttribute('aria-label',toggle.title)
  if(audio)roomBus.gain.setTargetAtTime(1,audio.currentTime,.25)
  reset();events={}
 }
 function leave(){
  if(stillMode()||frozen)finish()
  else leaving??=now()
 }
 // A still frame is intentional until the viewer explicitly opts into motion.
 motionButton.onclick=()=>{
  playRequested=!playRequested
  syncMotion()
  if(began===null){
   reset()
   start=now()
   due=start+beat
  }else if(playRequested){
   // Resume the selected scene rather than skipping ahead by the idle time.
   began=now()-(page*beat+transition)
   leaving=null
  }else{
   if(leaving!==null){finish();return}
   page=Math.max(0,lastCue)
   delete screen.dataset.page
  }
  events={}
 }
 toggle.onclick=()=>began===null?begin():leave()
 screen.onclick=()=>{
  if(stillMode()&&page<route.length-1){page++;return}
  leave()
 }
 addEventListener('keydown',e=>{
  if(e.repeat||e.ctrlKey||e.altKey||e.metaKey)return
  if(e.key.toLowerCase()==='d')toggle.click()
  if(began===null)return
  if(e.key==='Escape')leave()
  if(stillMode()&&e.key==='ArrowRight')screen.onclick()
  if(stillMode()&&e.key==='ArrowLeft')page=Math.max(0,page-1)
 })
 reduced.addEventListener('change',()=>{if(began!==null)finish()})
 let hiddenAt
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden)hiddenAt=now()
  else if(hiddenAt!==undefined){
   const offset=now()-hiddenAt
   if(began!==null)began+=offset
   if(leaving!==null)leaving+=offset
   due+=offset
  }
 })
 if(frozen)begin()
 return function travel(t,still){
  if(began===null){
   if(openStreet){
    if(sash<1)return false
   }else if(sash>0||still||params.has('hour')||frozen||preview||action!==null||t<due||t-released<16)return false
   begin()
  }
  const elapsed=frozen?Math.min(duration-.01,Math.max(0,+params.get('trip')||0)):still?page*beat+6:Math.max(0,t-began)
  const exit=leaving===null?0:ease((t-leaving)/1.3)
  if(elapsed>=duration||exit>=1){finish();return false}
  const index=Math.min(route.length-1,Math.floor(elapsed/beat))
  const local=elapsed-index*beat
  const [drawWorld,title,pitch,pivot]=route[index]
  if(index!==lastCue){
   screen.setAttribute('aria-label',title)
   screen.removeAttribute('aria-hidden')
   lastCue=index;events={}
  }
  if(audio&&enabled){
   roomBus.gain.setTargetAtTime(.9,audio.currentTime,.35)
   if(t>=(events.world||0)){
    events.world=t+3.7
    voice(pitch,10,.17,-.35,0,96,3,.8)
    voice(740,7,.037,.5,0,227,2,1.3)
    if(drawWorld===ocean){
     voice(155,5,.029,.21,0,63,1.1)
     for(let i=0;i<9;i++)voice(319+rand(i)*530,.32,.012,sin(i),i*.31,1324,.04)
    }
    if([garden,fan,steed,dancer].includes(drawWorld))wings()
    if(index%2){
     for(let j=0;j<6;j++)voice(2400+rand(j)*1200,.48,.039,sin(j),.25*j,860,.075,2.4)
    }
    if(drawWorld===orrery||drawWorld===hourglass){
     for(let j=0;j<4;j++)voice(980-j%2*220,.12,.04,.45*cos(j*PI),j*.91,370,.003,6)
    }
    if(drawWorld===spiral)voice(1410,6,.06,sin(t),0,99,1,18)
   }
   if(index===0&&local>5&&!events.tram){rail();events.tram=true}
  }
  if((still||frozen)&&screen.dataset.page===String(index))return true
  screen.dataset.page=String(index)
  ctx.setTransform(unit,0,0,unit,screen.width/2,screen.height/2)
  ctx.clearRect(-w-1,-h-1,2*w+2,2*h+2)
  ctx.save()
  const entering=ease(elapsed/transition),leavingRoom=ease((duration-elapsed)/transition)*(1-exit)
  if(entering<1)cut(lisbon,entering)
  if(leavingRoom<1)cut(null,leavingRoom)
  if(index&&local<transition){
   const blend=ease(local/transition)
   place(0,pivot,1+blend*.48)
   ctx.translate(0,-pivot)
   route[index-1][0](local+beat)
   end()
   cut(drawWorld,blend)
  }
  // Composite a single bitmap through the moving mask on mobile. Applying
  // a complex clip separately to every line of an engraving can stall a GPU.
  if(mobile.matches&&(entering<1||leavingRoom<1||local<transition)){
   ctx=layer.getContext('2d')
   ctx.setTransform(unit,0,0,unit,layer.width/2,layer.height/2)
   try{drawWorld(local)}finally{ctx=output}
   ctx.drawImage(layer,-w,-h,2*w,2*h)
  }else drawWorld(local)
  ctx.restore()
  return entering===1&&leavingRoom===1
 }
}
