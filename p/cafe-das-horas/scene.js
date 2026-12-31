const $ = id => document.getElementById(id)
const room = $('room')
const params = new URLSearchParams(location.search)
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const mobile = matchMedia('(pointer: coarse)')
const motionButton = $('motion')
let playRequested=params.get('motion')!=='off'
const stillMode=()=>!playRequested
function syncMotion(){
 motionButton.hidden=!reduced.matches&&params.get('motion')!=='off'&&playRequested
 motionButton.innerHTML=playRequested
  ? '<span aria-hidden="true">Ⅱ</span>Show stills'
  : '<span aria-hidden="true">▶</span>Play animation'
}
syncMotion()
const clamp = x => Math.max(0, Math.min(1,x))
const ease = x => clamp(x)**2*(3-2*clamp(x))
const pose = (id,value) => $(id).setAttribute('transform',value)
const draw = (id,value) => $(id).setAttribute('d',value)
const fade = (id,value) => $(id).style.opacity=clamp(value)
const repeat = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join('')
$('ticks').innerHTML=repeat(12,i=>`<path transform="rotate(${i*30})" d="M-2-60h4v${i%3?7:13}h-4Z"/>`)
$('rays').innerHTML=repeat(40,i=>`<path transform="rotate(${i*9})" fill="var(--${i%3?'gold':'ink'})" d="M-3 -124L1 -${i%2?174:217} 3 -124Z"/>`)
$('plumes').innerHTML=repeat(19,i=>`<g transform="rotate(${i*5-45} 1250 284)"><path class="ink" d="M1250 284Q1210 49 1250 26Q1300 55 1250 284"/><path class="cream" d="M1250 272Q1220 62 1250 34Q1280 59 1250 272"/><path class="gold" d="M1250 257Q1232 67 1250 49Q1275 78 1250 257"/></g>`)
// Keep the tiled floor in two paint operations instead of 1,440 DOM nodes.
const tilePaths=repeat(2,layer=>{
 const d=repeat(20,j=>repeat(36,i=>{
  const x=(i-14)*170+(j%2)*85,y=768+j*58
  return layer?`M${x} ${y+13}l42 16-42 16-42-16Z`:`M${x} ${y}l85 29-85 29-85-29Z`
 }))
 return `<path fill="var(--${layer?'shade':'red'})" d="${d}"/>`
})
$('tiles').innerHTML=tilePaths
draw('script',repeat(6,i=>'M'+(565+16*i)+' '+(587+12*i)+repeat(i===5?4:9,j=>'q4 -'+(5+(i*j)%8)+' 6 -2t6 -1')))
$('steam').innerHTML=repeat(3,()=>'<path stroke-width="3"/>')
const rand=i=>Math.abs(Math.sin(i*173.7+2.3)*4321)%1
$('roofs').innerHTML=repeat(17,i=>{
 const x=937+i*36,y=302+Math.sin(i*.68)*29+rand(i)*30+100*Math.exp(-((x-1290)**2)/6400)
 return `<g transform="translate(${x} ${y})">
 <path fill="var(--${i%3?'shade':'hills'})" d="M0 0L21 -15H62L73 0V260H0Z"/>
 <path fill="var(--${i%2?'wood':'hills'})" d="M1 0H43V260H1Z"/>
 <path fill="var(--light)" d="M21-15H61L73 0H43Z"/>
 <path fill="url(#windows)" d="M2 5H42V155H2Z"/>
 <path class="ink" d="M0 42H44V45H0ZM0 86H44V89H0ZM10 -5V-24H17V-5Z"/>
 </g>`
})
$('stars').innerHTML=repeat(50,i=>`<circle cx="${1030+rand(i)*450}" cy="${rand(i+51)*280}" r="${.6+rand(i+72)*1.6}"/>`)
$('ripples').innerHTML=repeat(47,i=>`<path d="M${1280+rand(i)*88} ${341+rand(i+5)*70}l${7+rand(i+1)*39} 1 -21 1Z"/>`)
$('swifts').innerHTML=repeat(5,()=>'<path/>')
let aimX=0,aimY=0,pan=0,tilt=0
addEventListener('pointermove',e=>{
 aimX=e.clientX/innerWidth-.5
 aimY=e.clientY/innerHeight-.5
})
document.addEventListener('pointerleave',()=>{aimX=aimY=0})
function depth(t,d,h,still){
 if(still){pan=tilt=0;t=0}
 else{
  pan+=(aimX+.25*Math.sin(t*.27)-pan)*.052
  tilt+=(aimY+.18*Math.sin(t*.41)-tilt)*.052
 }
 // Perspective projection of parallel planes with the focal point on the notebook.
 const plane=(id,z,lift=0)=>{
  const scale=1250/(1250-z)
  pose(id,`translate(${742+pan*(1-scale)*178} ${582+tilt*(1-scale)*115+lift}) scale(${scale}) translate(-742 -582)`)
 }
 plane('back',-86-44*d)
 plane('front',120+95*d)
 plane('subject',d*72,Math.sin(t*.55)*d*10)
 pose('distance',`translate(${pan*38} ${tilt*12})`)
 pose('city',`translate(${pan*17} ${tilt*6})`)
 const portrait=innerWidth<innerHeight*.82
 $('pendant').firstElementChild.setAttribute('transform',portrait?'translate(535 -145) scale(1.38)':'translate(116 95) scale(.92)')
 const night=h<6?1-ease((h-4)/2):ease((h-17)/4)
 fade('twilight',.36+night*.64)
 fade('shaft',(.44+.15*Math.sin(t*.36))*(1-night*.85))
 pose('shaft',`translate(${Math.sin(t*.18)*83} 0)`)
 fade('warm',.09+.35*night+.04*Math.sin(t*1.4))
 const rain= Math.max(sash, ease((t%79-38)/6)*ease((68-t%79)/8))
 fade('rain',rain*.6)
 if(rain>0)draw('rain',repeat(89,i=>'M'+(1030+rand(i)*470)+' '+((rand(i+9)*640+t*(560+rand(i)*250))%640-50)+'l-6 28'))
 
 pose('pendant',`rotate(${Math.sin(t*.83)*2.8+pan*3} 135 -110)`)
 pose('sail',`translate(${1293+Math.sin(t*.082)*39} ${366+Math.sin(t*1.6)*2}) scale(.65)`)
 pose('ripples',`translate(${Math.sin(t*1.1)*9} 0)`)
 fade('ripples',.64+.23*Math.sin(t*2.7))
 fade('stars',h>18?ease((h-18)/3):1-ease((h-4)/3))
 const crossing=(t+1.5)%32
 pose('tram',`translate(${1520-crossing*73} ${536+Math.sin(t*19)*.9})`)
 for(const [i,p] of [...$('swifts').children].entries()){
  const phase=(t+2)%22
  const x=980+phase*46-i*35,y=170+Math.sin(t*.56+i)*22+i*12
  const flap=Math.sin(t*6+i)*9-5
  p.setAttribute('d',`M${x} ${y}q-7 -4 -16 ${flap}q11 -2 16 ${-flap-3}q5 -8 16 ${flap+3}q-9 -4 -16 ${-flap}`)
 }
 const blink=Math.max(0,1-Math.abs(t%6.73-3)*7)
 pose('eyes',`translate(0 243) scale(1 ${1-.97*blink}) translate(0 -243)`)
 pose('portrait',`rotate(${1.8*Math.sin(.62*t)+d*7} 554 308)`)
 pose('coat',`translate(0 548) scale(1 ${1+.006*Math.sin(t*1.45)}) translate(0 -548)`)
 pose('rays',`translate(625 229) rotate(${t*2})`)
 pose('plumes',`rotate(${Math.sin(t*.61)*13} 1250 284)`)
}

function resize(){
 const ratio=innerWidth/innerHeight
 const w=Math.max(814,1038*ratio),h=w/ratio
 const x=w<1600? 695-w/2+90*(w-816)/784 : 709-w/2
 room.setAttribute('viewBox', [x, Math.min(-8,(1038-h)*.48-8),w,h].join(' '))
 pose('leftBird',`translate(${Math.max(114,x+40)} ${w<980?360:252})`)
 pose('rightBird',`translate(${Math.min(1534,x+w-36)} 338) scale(-1 1)`)
 pose('clock',w<980?'translate(387 183) scale(.86)':'translate(321 210) scale(.82)')
 pose('window',`translate(${Math.min(144,x+w-1310)} 0)`)
 const canvas=$('grain')
 const ctx=canvas.getContext('2d')
 canvas.width=innerWidth;canvas.height=innerHeight
 const data=ctx.createImageData(innerWidth,innerHeight)
 for(let i=0;i<data.data.length;i+=4){
   data.data[i]=data.data[i+1]=data.data[i+2]=70+Math.random()*118
   data.data[i+3]=255
 }
 ctx.putImageData(data,0,0)
 // Build the pigment from several scales of dry strokes, once per viewport.
 for(const scale of [4,13,39]){
  const layer=document.createElement('canvas')
  layer.width=Math.ceil(innerWidth/scale);layer.height=Math.ceil(innerHeight/scale)
  const paint=layer.getContext('2d')
  for(let y=0;y<layer.height;y++)for(let x=0;x<layer.width;x++){
   paint.fillStyle=Math.random()>.5?'white':'black'
   paint.fillRect(x,y,1,1)
  }
  ctx.globalAlpha=.09
  ctx.drawImage(layer,0,0,innerWidth,innerHeight)
 }
 ctx.globalAlpha=.12
 for(let i=0;i<innerWidth*innerHeight/65;i++){
  const x=Math.random()*innerWidth,y=Math.random()*innerHeight
  const angle=.53*Math.sin(y*.014)+.86*Math.cos(x*.023)
  const len=2+Math.random()*28
  ctx.strokeStyle=Math.random()<.5?'white':'black'
  ctx.beginPath();ctx.moveTo(x,y)
  ctx.lineTo(x+len*Math.cos(angle),y+len*Math.sin(angle));ctx.stroke()
 }
 ctx.globalAlpha=1
}
resize()
addEventListener('resize',resize)
const names='wall red orange trim shade sky hills river lights table wood light skin rust lightSkin cream ink lapel blue gold page'.split(' ')
const studies=[
 [2,430,'271427 60212a a64027 b16a38 141425 192947 364662 334467 e7b965 56232a 8f4129 a74b28 ce8053 773626 f5ae69 f7d99d 090c17 182139 42587c c19249 fce4ac'],
 [6,240,'572038 963735 d56d38 e6ac68 302036 f8e6bf b77e67 d8ac81 ffdf99 752532 b55334 dc7e42 dc9267 903f31 fcc38e fff2d2 101426 27344b 617da0 c1934c f5deb2'],
 [9,40,'771b20 c33819 ef761b fbb548 491529 ffdea0 ce7444 f1af55 ffe08c 922720 c34c21 f29c38 ee9e69 9b452d ffce95 fff0cd 0c1123 1e304c 507698 c38937 ffe2a5'],
 [12,385,'83181a df4219 ff8b16 ffbd49 49121d ffe3a1 d88545 fdbb59 ffe7a1 9d2c19 ce551c ffa82c f7a56c a54b30 ffd396 fffadf 090f1c 1c2a43 547dad b7843b ffedbe'],
 [16,140,'570f19 b42614 e95812 f59b26 36101c ffd084 c3623c ef9443 ffdf90 73151c b9411a ef7622 e48a56 853124 ffb97d ffe7bb 080d19 162744 527ea2 c58d41 f9d59a'],
 [19,-80,'470f22 9c201d eb4619 f58a34 250f21 d96e50 854152 b35649 ffb060 741922 ac361a d84a1b ec8953 872f26 ffb575 ffd798 090e1b 182340 42608b d49748 fdd493'],
 [22,330,'321227 831f23 c63c1c d88235 181124 203763 425483 354e79 f8c470 661a23 9e3720 c95c23 de8754 893923 ffbc72 ffe5b3 080c19 192444 436491 c99648 ffdfab']
]
studies.push([26,...studies[0].slice(1)])
const paper='f5eedb f2ead5 f8f1df b58b40 181613 f8f2df f2ead5 f2ead5 bc9044 eee4ca b98c47 f8f0db f7f0dc c7a063 fff7e3 fff9ea 141310 373127 bb9049 b88b42 fff9e7'.split(' ')
let lastPaint,lastMinute
function paint(hour,d){
 const minute=Math.floor(hour*60)
 if(minute!==lastMinute){
  pose('hours','rotate('+minute/2+')')
  pose('minutes','rotate('+minute*6+')')
  lastMinute=minute
 }
 const key=hour.toFixed(3)+'/'+d.toFixed(4)
 if(key===lastPaint)return
 lastPaint=key
 const h=hour<2?hour+24:hour
 const i=studies.findIndex(s=>s[0]>h)
 const [a,u,from]=studies[i-1],[b,v,to]=studies[i]
 const f=ease((h-a)/(b-a)),x=u+(v-u)*f
 const A=from.split(' '),B=to.split(' ')
 names.forEach((name,j)=>{
  const k=ease(d*1.65-([9,11,20].includes(j)?0:j<9?.65:.3))
  room.style.setProperty('--'+name,`color-mix(in oklab,color-mix(in oklab,#${A[j]},#${B[j]} ${f*100}%),#${paper[j]} ${k*100}%)`)
 })
 room.style.setProperty('--dream',ease(d))
 room.style.setProperty('--awake',1-ease(d))
 fade('morning',ease((h-7)/1.5)*ease((11-h)/1.5)*(1-d))
 fade('moon',1-ease((h-3)/4)+ease((h-18)/4))
 draw('sun',`M${x} 95H910V740H${x-270}Z`)
 draw('shadow',`M1050 769H1480L${x-300} 1100H-620Z`)
 fade('shadow',.78*(1-d))
 fade('tiles',1-.95*d)
 document.querySelector('.panel').style.opacity=.55*(1-d)
}
const fly=makeFlight($('flight'))
let released=-100,openStreet=false,sash=0
let sashFrom=0,sashStart=0
function setWindow(open){
 sashFrom=sash
 sashStart=now()
 openStreet=open
 $('street').setAttribute('aria-pressed',open)
}
function updateWindow(t,still){
 const target=Number(openStreet)
 if(sash===target)return
 const progress=still?1:clamp((t-sashStart)/1.4)
 sash=progress===1?target:sashFrom+(target-sashFrom)*ease(progress)
 pose('sash',`translate(1040 0) scale(${1-sash*.9} 1) translate(-1040 0)`)
}
activate('coffee',()=>{
 released=stillMode()&&released===Infinity?-100:stillMode()?Infinity:now()
 china()
 wings()
})
activate('street',()=>{
 setWindow(!openStreet)
 voice(440,.62,.14,.67,0,120,.05,2)
})
const length=$('guide').getTotalLength()
$('brush').setAttribute('stroke-dasharray',length)
function bird(t,first){
 const reveal=t>=0?ease((t-3)/7)*(1-ease((t-26)/6)):first
 $('brush').setAttribute('stroke-dashoffset',length*(1-reveal))
 const grow=ease((t-10)/4),fold=ease((t-26)/8)
 fade('bird',grow*(1-fold))
 pose('bird',`translate(981 530) translate(${28*fold} ${-104*fold}) scale(${(.15+.85*grow)*(1-.96*fold)} ${.35+.65*grow}) translate(-981 -530)`)
 pose('head',`translate(960 450) scale(${1-2*ease((t-20)/1.4)} 1) translate(-960 -450)`)
 pose('finger','rotate('+(-4*ease(t/3)*(1-fold))+' 600 536)')
}
let glint=0
let start=performance.now()/1000, next=start+29+Math.random()*17
let preview=null,manual=false,action=null,goldHour=null,last=0
const now=()=>performance.now()/1000
const hourOf=date=>params.has('hour')?((Number(params.get('hour'))||0)%24+24)%24:date.getHours()+date.getMinutes()/60+date.getSeconds()/3600+date.getMilliseconds()/3600000
function reset(){
 action=null;preview=null;manual=false;released=-100;next=now()+46+Math.random()*39
}
function activate(id,fn){
 const el=$(id)
 el.onclick=fn
 el.onkeydown=e=>{
  if([' ','Enter'].includes(e.key)){e.preventDefault();if(!e.repeat)fn()}
 }
}
activate('clock',()=>{
 if(stillMode()){manual=!manual;action=null;return}
 if(preview){preview.exit??=now();return}
 action=null
 preview={start:now(),h:hourOf(new Date())}
})
activate('notebook',()=>{
 if(preview||hourOf(new Date())<.05)return
 if(stillMode()){action=action?null:now();return}
 if(action===null)action=now()
})
addEventListener('keydown',e=>{
 if(e.key==='Escape'){
  if(preview)preview.exit??=now()
  else reset()
 }
})
reduced.addEventListener('change',syncMotion)
const midnight=s=>ease(s/40)*ease((180-s)/40)
function frame(ms){
 if(document.hidden)return
 animation=requestAnimationFrame(frame)
 if(ms-last<(stillMode()?100:mobile.matches?40:32))return
 last=ms
 const t=ms/1000,date=new Date(),local=hourOf(date),still=stillMode()
 const age=t-start
 updateWindow(t,still)
 if(voyage(t,still)){
  const hour=hourOf(date)
  if(hour<.05||lastMinute<3)paint(hour,midnight(hour*3600))
  return
 }
 let h=local,d=still?Number(manual!==(local<.05)):midnight(h*3600)
 if(preview){
  const elapsed=(preview.exit??t)-preview.start
  const pause=(24-preview.h)*1.25
  const phase=elapsed-pause
  const swept=(preview.h+(elapsed-8*clamp(phase/8))*.8)%24
  const back=ease((t-(preview.exit??(preview.start+38)))/1.5)
  h=(swept+24+((local-swept+36)%24-12)*back)%24
  d=ease(phase/2)*ease((8-phase)/2)*(1-back)+d*back
  if(back>=1)reset()
 }else if(local<.05){action=null;next=t+100}
 else if(!room.hasAttribute('inert')&&!params.has("hour")&&!still&&t>=next&&action===null){
  if(Math.random()<.35){glint=t;next=t+100+Math.random()*90}
  else action=t
 }
 if(action!==null&&!still&&t-action>=34){goldHour=Math.floor(local);reset()}
 if(goldHour!==Math.floor(local))goldHour=null
 paint(h,d)
 depth(age,d,h,still||params.has("hour"))
 const bt=params.has('bird')?Number(params.get('bird')):action===null?-1:still?18:t-action
 const quiet=!preview&&!still&&!d&&bt<0&&!params.has("hour")
 bird(bt,quiet ? .42*ease((age-30)/15)*(1-ease((age-60)/12)):0)
 fade('trace',goldHour!==null?1:0)
 const move=quiet?ease((age%17-2)/2)*(1-ease((age%17-8)/2))*(.66+.32*Math.sin(age*5)):0
 pose('gaze','translate(0 '+(2*move)+')')
 pose('wrist','rotate('+(-1.6*move)+' 550 560)')
 draw('scratch','M742 582l'+(-5*move)+' '+(-5*move))
 const flash=quiet?ease((glint?t-glint:age-26)/12):0
 pose('reflection','translate('+flash*400+' 0)')
 fade('reflection',.18*Math.sin(flash*Math.PI))
 for(const [i,path] of [...$('steam').children].entries()){
  const f=((still||params.has('hour')?2:t)/(6+i*.8)+i/3)%1
  const a=15*Math.sin(6*f+i)
  path.setAttribute('d',`M${995+i*12} 523q${a} -20 0 -41t${a} ${-75*f}`)
  path.style.opacity=.44*Math.sin(Math.PI*f)*(1-d)
 }
 if(!room.hasAttribute('inert'))listen(age,d,move,bt,openStreet,age%79>38&&age%79<68)
 const elapsed=released===Infinity?5:t-released
 const fixed=still||params.has('hour')
 const manualFlight=elapsed<16
 const phase=age%48
 const autoFlight=fixed||bt>=0?0:ease((phase-1)/5)*ease((19-phase)/6)
 const strength=Math.max(d,manualFlight?ease(elapsed*2)*ease((16-elapsed)/3):0,autoFlight,bt>0?ease((bt-24)/4)*ease((34-bt)/3):0)
 fly(fixed?6:manualFlight?elapsed:age,strength,manualFlight&&!fixed)
 $('street').setAttribute('transform',$('back').getAttribute('transform')+' '+$('window').getAttribute('transform'))

}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){cancelAnimationFrame(animation);audio?.suspend()}
 else{reset();start=now()-80;events={};unlock();animation=requestAnimationFrame(frame)}
})
const voyage=makeJourney()
let animation=requestAnimationFrame(frame)
