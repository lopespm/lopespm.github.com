// Short, spatialized room sounds. Each event gets a new envelope and position.
const sound=document.querySelector('button')
let audio,noise,roomBus,reverb,enabled=false
try{enabled=localStorage.cafeSound==='on'}catch{}
sound.setAttribute('aria-pressed',enabled)
function unlock(){
 if(!enabled||!window.AudioContext)return
 if(audio){if(audio.state==='suspended')audio.resume();return}
 audio=new AudioContext()
 const rate=audio.sampleRate
 function hiss(seconds,decay){
  const b=audio.createBuffer(2,Math.floor(rate*seconds),rate)
  for(let c=0;c<2;c++){
   const data=b.getChannelData(c)
   for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*Math.exp(-decay*i/data.length)
  }
  return b
 }
 noise=hiss(3,0)
 roomBus=audio.createGain()
 roomBus.connect(audio.destination)
 reverb=audio.createConvolver()
 reverb.buffer=hiss(2.7,7)
 const wet=audio.createGain()
 wet.gain.value=.29
 roomBus.connect(reverb).connect(wet).connect(audio.destination)
 audio.resume()
 events={}
}
function voice(freq,duration,volume,pan=0,delay=0,end=freq,attack=.005,band=0){
 if(!audio||!enabled)return
 const ctx=audio,t=ctx.currentTime+delay
 const env=ctx.createGain(),p=ctx.createStereoPanner()
 const source=band?ctx.createBufferSource():ctx.createOscillator()
 let pitch
 if(band){
  source.buffer=noise;source.loop=true
  const filter=ctx.createBiquadFilter()
  filter.type='bandpass';filter.Q.value=band
  source.connect(filter).connect(env);pitch=filter.frequency
 }else{source.connect(env);pitch=source.frequency}
 pitch.setValueAtTime(freq,t);pitch.exponentialRampToValueAtTime(end,t+duration)
 p.pan.value=pan
 env.gain.setValueAtTime(0,t)
 env.gain.linearRampToValueAtTime(volume,t+attack)
 env.gain.exponentialRampToValueAtTime(.00001,t+duration)
 env.connect(p).connect(roomBus)
 source.start(t);source.stop(t+duration)
}
function china(){
 const pitch=1235+Math.random()*245
 for(const n of [1,2.61,4.32])voice(pitch*n,1.3/n,.032/n,.32)
 voice(690,.27,.12,.32,.09,320,.01,1)
}
function rail(){
 for(let j=0;j<20;j++){
  const p=.94-j*.042
  voice(98,.48,.19,p,j*.24,64,.04,1)
  voice(760,.22,.038,p,j*.24+.09,280,.01,2)
 }
 for(const delay of [.52,.83]){
  voice(842,2,.021,.78,delay)
  voice(1976,1,.009,.78,delay)
 }
 voice(2270,4,.023,.55,1,998,1.2,28)
}
function wings(){
 for(let i=0;i<7;i++)voice(670,.66,.093,.3-i*.13,i*.31,220,.16,.8)
}
let events={}
function listen(age,d,move,bt,open,raining){
 if(!audio||!enabled)return
 roomBus.gain.setTargetAtTime(1-.76*d,audio.currentTime,.25)
 const due=(name,wait,fn)=>{
  if(age>=(events[name]||0)){events[name]=age+wait;fn()}
 }
 due('air',4,()=>{
  voice(194,11,.083,-.41,0,130,3,.8)
  voice(535,8,open ? .074 : .023,.71,.1,298,2,1.3)
 })
 if((open||raining)&&!d)due('rain',2.4,()=>{
  voice(1850,6,.053,.55,0,1240,1.3,.55)
  for(let i=0;i<12;i++)voice(1900+Math.random()*1100,.11,.016,Math.random(),i*.2,860,.006,3)
 })
 if(age%32<.3&&!d)due('rail',20,rail)
 if(move>.25||bt>3&&bt<10)due('ink',.2+Math.random()*.38,()=>voice(1800+Math.random()*1600,.24,.046,-.06,0,1200,.05,1.8))
 if(!d&&age>8)due('china',16+Math.random()*29,china)
 if(age%22<1&&open)due('gull',14,()=>voice(1480,1.38,.043,.8,0,527,.42,43))
 if(bt>26&&bt<27)due('wing',9,wings)
}
sound.onclick=()=>{
 enabled=!enabled
 sound.setAttribute('aria-pressed',enabled)
 try{localStorage.cafeSound=enabled?'on':'off'}catch{}
 if(enabled){unlock();china()}
 else{audio?.close();audio=noise=null}
}
addEventListener('pointerdown',unlock)
addEventListener('keydown',unlock)
