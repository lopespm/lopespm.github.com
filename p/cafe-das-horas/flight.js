// Folded paper swallows. Local x runs along the keel, z spans the wings.
function makeFlight(group){
 const count=11
 const colors=['#dda149','#fff2c2','#913b23','#f9d887','#ffefc2','#fff7db','#d99038','#f5cd73']
 group.innerHTML=Array.from({length:count},()=>'<g>'+colors.map(c=>'<path fill="'+c+'"/>').join('')+'</g>').join('')
 const birds=[...group.children]
 return function fly(t,strength,fromCup){
  const cycle=16
  group.style.opacity=strength
  if(strength<=0)return
  birds.forEach((g,i)=>{
   const u=((t-i*1.17)%cycle+cycle)%cycle/cycle
   const a=u*Math.PI*2
   const phase=i*4.12
   const z=420*Math.sin(a+phase)+u*220
   const x=820+Math.sin(a+phase*.6)*605
   const y=275+Math.cos(a*2+phase)*169+Math.sin(phase*6)*85
   const size=(.52+.44*rand(i))*ease(u*8)*ease((1-u)*7)
   const yaw=Math.atan2(Math.cos(a+phase)*.7,Math.cos(a+phase*.6))
   const bank=.45*Math.sin(a+phase)+.3
   const flap=.16+.96*Math.sin(t*(3+i*.15)+phase)
   const origin=fromCup?ease(t*.3):1
   const cos=Math.cos,sin=Math.sin
   function point(X,Y,Z){
    const height=Y*cos(bank)-Z*sin(bank)
    const span=Y*sin(bank)+Z*cos(bank)
    const depth=origin*z+size*(X*sin(yaw)+span*cos(yaw))
    const scale=1250/(1250-depth)
    const px=1008+(x-1008)*origin+size*(X*cos(yaw)-span*sin(yaw))
    const py=504+(y-504)*origin+size*height
    return [(742+(px-742)*scale+pan*160*(1-scale)).toFixed(1),(582+(py-582)*scale).toFixed(1)]
   }
   const head=point(39,-7,0),chest=point(1,8,0),back=point(-14,0,0)
   const facets=[]
   for(const side of [-1,1]){
    const elbow=point(-6,-18*sin(flap),side*24*cos(flap))
    const tip=point(-39,-41*sin(flap-.3),side*61*cos(flap-.3))
    const tail=point(-52,3,side*13)
    facets.push([head,chest,elbow],[elbow,back,tip],[tail,back,chest],[back,chest,elbow])
   }
   facets.forEach((p,j)=>g.children[j].setAttribute('d','M'+p.join('L')+'Z'))
  })
 }
}
