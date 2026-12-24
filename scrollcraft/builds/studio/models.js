// Local studio. All geometry, illumination and material definitions are procedural.
function createStudio(size=480){
 const T=THREE,pi=Math.PI
 const renderer=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true})
 renderer.setSize(size,size,false)
 renderer.toneMapping=T.ACESFilmicToneMapping
 renderer.toneMappingExposure=.93
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-2,2,2,-2,.1,100)
 camera.position.z=12
 // Radiance from large softboxes, black flags and a green rim strip.
 const room=new T.Scene()
 room.background=new T.Color(.022,.027,.026)
 function boxLight(x,y,z,w,h,intensity,color=0xffffff){
  const panel=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(color).multiplyScalar(intensity),side:T.DoubleSide}))
  panel.position.set(x,y,z);panel.lookAt(0,0,0);room.add(panel)
 }
 boxLight(-4,5,2,5,2,4);boxLight(5,1,1,1,8,6)
 boxLight(-4,-2,2,1.2,5,1.1);boxLight(1,4,-4,10,1.5,6)
 boxLight(-3,-2,-3,5,1.4,3,0x22ffab);boxLight(0,-5,0,5,.65,1.2)
 boxLight(-1,2,-5,1,9,3.5);boxLight(4,-3,-2,5,1.3,2.8)
 const pm=new T.PMREMGenerator(renderer)
 scene.environment=pm.fromScene(room,.015).texture
 pm.dispose()
 function light(x,y,z,c,p){const l=new T.DirectionalLight(c,p);l.position.set(x,y,z);scene.add(l)}
 light(-4,6,4,0xf7ffff,.95);light(2,3,-4,0xb0fff2,2.8);light(4,-2,2,0x4fffc2,.27)
 const soft=new T.PointLight(0xeafffc,4.4,7,2)
 soft.position.set(-1.3,1.6,1.8);scene.add(soft)
 const rim=new T.PointLight(0x00ffae,2.1,5,2)
 rim.position.set(1.8,-1.3,1.2);scene.add(rim)
 function surface(color,metalness,roughness,options={}){
  return new T.MeshPhysicalMaterial({color,metalness,roughness,clearcoat:.62,clearcoatRoughness:.12,...options})
 }
 const chrome=surface(0x9ba6aa,.95,.225),alloy=surface(0x707c82,.82,.29),ink=surface(0x12191c,.67,.23),slate=surface(0x182124,.62,.27)
 const white=surface(0xe7f0ee,.21,.27),green=surface(0x00c68b,.58,.16,{emissive:0x00472c}),emerald=surface(0x008466,.48,.18)
 const glass=surface(0x06ebb7,.28,.08,{transmission:.72,thickness:.55,ior:1.48,attenuationColor:new T.Color(0x00aa65),attenuationDistance:.7})
 const smoke=surface(0x717880,.48,.13,{transmission:.44,thickness:.28,ior:1.48})
 const mint=surface(0x00eda6,.38,.19,{emissive:0x009746}),black=surface(0x030809,.32,.25)
 function group(parent,x=0,y=0,z=0){let g=new T.Group();parent.add(g);g.position.set(x,y,z);return g}
 function mesh(parent,geo,m,x=0,y=0,z=0){
  const o=new T.Mesh(geo,m);parent.add(o);o.position.set(x,y,z);return o
 }
 function shape(w,h,r){
  let s=new T.Shape(),a=w/2,b=h/2
  r=Math.min(r,a,b)
  s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.quadraticCurveTo(a,-b,a,-b+r)
  s.lineTo(a,b-r);s.quadraticCurveTo(a,b,a-r,b);s.lineTo(-a+r,b)
  s.quadraticCurveTo(-a,b,-a,b-r);s.lineTo(-a,-b+r);s.quadraticCurveTo(-a,-b,-a+r,-b)
  return s
 }
 function extrusion(s,d,b=.02){
  return new T.ExtrudeGeometry(s,{depth:d-2*b,bevelEnabled:b>0,bevelThickness:b,bevelSize:b,bevelSegments:4,curveSegments:12}).translate(0,0,b-d/2)
 }
 const cache={}
 function block(g,w,h,d,r,m,x=0,y=0,z=0){
  let b=Math.min(d*.44,r*.62,.075),k=[w,h,d,r].join(':')
  return mesh(g,cache[k]??=extrusion(shape(w-b*2,h-b*2,Math.max(.001,r-b)),d,b),m,x,y,z)
 }
 function sphere(g,r,m,x,y,z){return mesh(g,new T.SphereGeometry(r,32,18),m,x,y,z)}
 function disc(g,r,d,m,x=0,y=0,z=0){let o=mesh(g,new T.CylinderGeometry(r,r,d,80),m,x,y,z);o.rotation.x=pi/2;return o}
 function ring(g,r,t,m,x=0,y=0,z=0){return mesh(g,new T.TorusGeometry(r,t,16,88),m,x,y,z)}
 function line(g,pts,r,m){
  for(let i=1;i<pts.length;i++){
   const a=new T.Vector3(...pts[i-1]),b=new T.Vector3(...pts[i]),mid=a.clone().lerp(b,.5)
   const o=mesh(g,new T.CylinderGeometry(r,r,a.distanceTo(b),12),m,...mid.toArray())
   o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),b.clone().sub(a).normalize())
  }
  pts.forEach(p=>sphere(g,r,m,...p))
 }
 function tick(g,z,s=1,m=white){
  let t=group(g,0,0,z);t.scale.setScalar(s)
  line(t,[[-.52,.02,0],[-.16,-.31,0],[.55,.38,0]],.112,m)
 }
 const models={}
 function model(name,rx,ry,rz,scale=1){
  let pivot=new T.Group(),g=group(pivot)
  g.rotation.set(rx,ry,rz);g.scale.setScalar(scale);models[name]={pivot,g}
  return g
 }
 // A. The three inputs and the outcome.
 {
  const g=model('folder',.22,-.42,.09,1.07)
  block(g,2.74,1.94,.16,.16,chrome,0,-.02,-.32)
  block(g,1.18,.44,.15,.14,alloy,-.76,.91,-.32)
  for(let i=0;i<3;i++){
   const page=group(g,.09*i-.1,.29+i*.06,-.17+.135*i)
   page.rotation.z=(1-i)*.15
   block(page,2.14,1.94,.08,.08,[slate,white,white][i])
   for(let j=0;j<4;j++)block(page,1.18-j*.09,.053,.024,.02,alloy,-.23,.72-.16*j,.05)
   block(page,.38,.38,.025,.045,green,.72,.58,.05)
  }
  block(g,2.74,1.62,.18,.15,emerald,0,-.19,.22).rotation.x=.17
  block(g,2.78,1.66,.11,.16,glass,0,-.19,.34).rotation.x=.17
  block(g,.81,.12,.06,.05,white,-.73,.21,.46).rotation.x=.17
 }
 {
  const g=model('tools',.22,-.36,-.1,1.05)
  for(let i=0;i<4;i++){
   let a=group(g,i%2?.69:-.69,i>1?-.69:.69,i===1?.31:0)
   block(a,1.24,1.24,.37,.25,chrome)
   block(a,1.22,1.22,.21,.24,[ink,green,slate,ink][i],0,0,.16)
   if(i===0){
    block(a,.82,.57,.064,.08,white,0,0,.29)
    line(a,[[-.37,.21,.33],[0,-.065,.33],[.37,.21,.33]],.031,ink)
   }else if(i===1){
    block(a,.78,.66,.07,.08,white,0,-.045,.29)
    for(let x of [-.21,.21])block(a,.072,.22,.095,.03,chrome,x,.29,.36)
    for(let x of [-.2,0,.2])for(let y of [-.19,0])block(a,.105,.105,.04,.017,emerald,x,y,.336)
   }else if(i===2){
    for(let j=0;j<3;j++)block(a,.17,.31+j*.22,.11,.04,j===2?mint:white,j*.25-.25,-.195+j*.11,.31)
   }else{
    block(a,.86,.59,.094,.22,white,0,.04,.31)
    block(a,.23,.23,.07,.025,white,-.18,-.215,.31).rotation.z=.73
    for(let x of [-.21,0,.21])disc(a,.049,.04,slate,x,.04,.366)
   }
  }
 }
 function cog(g,r,n,m,x,y,z){
  const gear=group(g,x,y,z),s=new T.Shape()
  for(let i=0;i<n;i++)for(const [t,d] of [[0,.8],[.22,.8],[.31,1],[.68,1],[.78,.8]]){
   let a=2*pi*(i+t)/n
   s[i===0&&t===0?'moveTo':'lineTo'](r*d*Math.cos(a),r*d*Math.sin(a))
  }
  s.closePath()
  let hole=new T.Path();hole.absarc(0,0,r*.38,0,2*pi,true);s.holes.push(hole)
  mesh(gear,extrusion(s,.4*r,.027*r),m)
  ring(gear,r*.48,r*.04,chrome,0,0,r*.225)
  ring(gear,r*.69,r*.014,m===green?emerald:slate,0,0,r*.225)
  return gear
 }
 {
  const g=model('gears',.28,-.44,.03,.98)
  models.gears.first=cog(g,1.06,12,chrome,-.53,.33,-.18)
  models.gears.last=cog(g,.8,9,green,.88,-.84,.09)
 }
 {
  const g=model('time',.21,-.39,.1)
  disc(g,1.47,.45,chrome);ring(g,1.38,.105,green,0,0,.21)
  disc(g,1.31,.09,ink,0,0,.24);ring(g,1.29,.048,chrome,0,0,.31)
  for(let i=0;i<60;i++){
   const a=pi*i/30
   block(g,i%5?.022:.065,i%5?.06:.17,.033,.009,i%5?alloy:white,1.13*Math.sin(a),1.13*Math.cos(a),.31).rotation.z=-a
  }
  line(g,[[0,.84,.36],[0,0,.36],[.54,-.29,.36]],.072,white)
  disc(g,.125,.08,mint,0,0,.42)
  const badge=group(g,1,-.92,.48)
  disc(badge,.62,.12,green);ring(badge,.59,.036,mint,0,0,.055);tick(badge,.1,.63)
 }
 // B. A model for each stage of delivery.
 {
  const g=model('discover',.2,-.34,0,1.05)
  const lens=group(g,-.4,.42)
  disc(lens,1.02,.21,glass);ring(lens,1.03,.14,chrome)
  mesh(lens,new T.TorusGeometry(.735,.037,12,40,1.04),white,0,0,.115).rotation.z=1.87
  ring(lens,.91,.037,green,0,0,.084)
  const grip=group(g,.35,-.36);grip.rotation.z=pi/4
  block(grip,.27,.54,.22,.09,chrome,0,-.22,0)
  block(grip,.44,1.44,.38,.15,green,0,-1.03,0)
  for(let y of [-.44,-1.58])block(grip,.46,.097,.39,.045,chrome,0,y)
 }
 {
  const g=model('plan',.36,-.43,.14)
  block(g,2.3,2.72,.22,.13,chrome)
  block(g,2.17,2.58,.08,.09,emerald,0,0,.13)
  for(let j=-4;j<=4;j++)for(let k=0;k<2;k++){
   block(g,k?1.9:.009,k?.009:2.12,.008,.003,green,k?0:j*.22,k?j*.24:0,.174)
  }
  block(g,.97,.37,.19,.085,chrome,0,1.25,.22)
  block(g,.48,.091,.04,.038,ink,0,1.28,.32)
  for(const [x,y] of [[-.48,.55],[.47,0],[-.48,-.63]])block(g,.68,.37,.09,.06,white,x,y,.25)
  line(g,[[-.47,.55,.23],[.47,.55,.23],[.47,-.63,.23],[-.47,-.63,.23]],.035,white)
 }
 {
  const g=model('connect',.29,-.46,.66,1.02)
  const top=group(g,0,.12),bottom=group(g,0,-.15)
  for(let sign of [1,-1]){
   let a=sign===1?top:bottom
   a.rotation.z=sign===1?0:pi
   block(a,.39,.73,.39,.14,ink,0,1.36,0)
   for(let k=0;k<4;k++)block(a,.51,.081,.51,.039,alloy,0,1.08+k*.093,0)
   block(a,1.39,.94,1.01,.27,sign===1?chrome:green,0,.62)
   block(a,1.43,.14,1.025,.065,ink,0,.22)
   if(sign===1)for(let x of [-.31,.31])block(a,.18,.53,.21,.06,chrome,x,-.06)
   else block(a,.6,.092,.05,.03,mint,0,.66,.53)
  }
  models.connect.parts=[top,bottom]
 }
 {
  const g=model('run',.24,-.4,.04,1.05)
  disc(g,1.09,.34,green);ring(g,1.03,.059,mint,0,0,.15);tick(g,.23,1.2)
  for(let i=0;i<2;i++){
   const h=group(g);h.rotation.z=i*pi+.32
   mesh(h,new T.TorusGeometry(1.43,.093,18,64,pi-.51),chrome)
   const arrow=mesh(h,new T.ConeGeometry(.265,.46,4),chrome,1.43,-.095)
   arrow.rotation.z=pi
  }
 }
 // C. Identical components, before and after organisation.
 for(let stage of ['loose','sorted']){
  const g=model(stage,.39,-.58,stage==='loose'?-.1:.03,stage==='loose'?.695:.94)
  const parts=[]
  let seed=427
  const rand=()=>{seed=seed*16807%2147483647;return seed/2147483647}
  for(let y=-1;y<=1;y++)for(let x=-1;x<=1;x++)for(let z=-1;z<=1;z++){
   let m=stage==='loose'?[slate,smoke,chrome,alloy][Math.floor(rand()*4)]:[green,emerald,glass,green,green][Math.floor(rand()*5)]
   let a=block(g,.759,.759,.759,.102,m,x*.8,y*.8,z*.8)
   parts.push({a,home:a.position.clone(),shift:new T.Vector3(x*.44+rand()*.78-.39,y*.4+rand()*.73-.365,z*.53+rand()*.77-.385),rot:[rand()*1.2,rand()*.92,rand()*1.22]})
  }
  models[stage].parts=parts
 }
 {
  const g=model('gate',.19,-1.04,.01,.96)
  for(let j=-1;j<=1;j++){
   const s=shape(2.47,2.72,.39)
   const hole=shape(2.02,2.27,.26)
   s.holes.push(hole)
   mesh(g,extrusion(s,.23,.048),[chrome,glass,green][j+1],0,0,j*.96)
   const thin=shape(2.4,2.65,.368)
   thin.holes.push(shape(2.29,2.54,.318))
   mesh(g,extrusion(thin,.05,.014),j===0?mint:chrome,0,0,j*.96+.12)
  }
  for(let j=0;j<5;j++)block(g,.32,.32,.32,.05,j>1?mint:white,.18*Math.sin(j*4),Math.cos(j*2)*.42,(j-2)*.68).rotation.z=j
 }
 let last
 return function render(name,x=0,y=0,progress=0){
  const item=models[name]
  if(last!==item){if(last)scene.remove(last.pivot);scene.add(item.pivot);last=item}
  item.pivot.rotation.set(-y*.13,x*.25+progress*.12,0)
  if(name==='gears'){item.first.rotation.z=x*.33+progress*.5;item.last.rotation.z=-item.first.rotation.z*4/3}
  if(name==='connect'){item.parts[0].position.y=.12-progress*.12;item.parts[1].position.y=-.15+progress*.12}
  if(name==='loose'||name==='sorted')for(const {a,home,shift,rot} of item.parts){
   let f=name==='loose'?1-progress*.51:0
   a.position.copy(home).addScaledVector(shift,f);a.rotation.set(...rot.map(n=>n*f))
  }
  renderer.render(scene,camera);return renderer.domElement
 }
}
