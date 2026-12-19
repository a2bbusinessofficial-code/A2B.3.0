// Local studio. All geometry, illumination and material definitions are procedural.
function createStudio(size=480){
 const T=THREE,pi=Math.PI
 const renderer=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true})
 renderer.setSize(size,size,false)
 renderer.toneMapping=T.ACESFilmicToneMapping
 renderer.toneMappingExposure=1.04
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
 boxLight(-6,2,1,1,7,4.8);boxLight(1,-4,-3,8,.8,3.7,0xd2f7ff)
 boxLight(1,3,4,1.4,7,.5)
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
 const chrome=surface(0xbbc5c8,.95,.21),alloy=surface(0x707c82,.82,.29),ink=surface(0x12191c,.67,.23),slate=surface(0x182124,.62,.27)
 const white=surface(0xe7f0ee,.21,.27),green=surface(0x00b579,.53,.18,{emissive:0x003825}),emerald=surface(0x008466,.48,.18)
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
 // Precision finish shared by all five objects.
 const steel=surface(0x92a2ad,.81,.26),graphite=surface(0x20272c,.84,.25),opal=surface(0xbaffdf,.36,.16,{emissive:0x008a51})
 function shaft(g,r,h,y,m,z=0){
  return mesh(g,new T.CylinderGeometry(r,r,h,64),m,0,y,z)
 }
 function grooves(g,r,y,count,step,mat){
  for(let i=0;i<count;i++)shaft(g,r,.023,y-i*step,mat)
 }
 function arc(g,r,t,m,start,angle,z){
  let a=mesh(g,new T.TorusGeometry(r,t,10,72,angle),m,0,0,z)
  a.rotation.z=start;return a
 }
 function enamel(g,r,z,light){
  const mat=new T.ShaderMaterial({
   uniforms:{shine:{value:light}},
   vertexShader:`varying vec2 pos;varying vec3 normalV;
    void main(){pos=uv*2.-1.;normalV=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`varying vec2 pos;varying vec3 normalV;uniform float shine;
    void main(){
     vec2 p=pos;float d=length(p);
     float stripe=p.y-.48*p.x+.32*normalV.x;
     vec3 emerald=mix(vec3(.002,.012,.014),vec3(.001,.36,.16),smoothstep(.45,1.42,-stripe+shine));
     emerald+=vec3(.012,.23,.13)*pow(d,6.);
     emerald+=vec3(.08,.18,.17)*smoothstep(.37,.40,stripe)*(1.-smoothstep(.46,1.4,stripe));
     emerald+=vec3(.025,.05,.046)*smoothstep(.18,.22,stripe)*(1.-smoothstep(.25,.54,stripe));
     emerald+=vec3(.08,.94,.48)*pow(d,14.)*(.18+.82*abs(p.x+p.y));
     gl_FragColor=vec4(emerald,1.);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`
  })
  return mesh(g,new T.CircleGeometry(r,96),mat,0,0,z+.009)
 }
 {
  const g=model('discover',.24,-.44,-.065,1.035)
  const lens=group(g,-.415,.415)
  disc(lens,1.1,.31,graphite)
  ring(lens,1.053,.058,chrome,0,0,-.15)
  ring(lens,1.087,.019,mint,0,0,-.06)
  ring(lens,1.039,.082,chrome,0,0,.14)
  ring(lens,.947,.036,ink,0,0,.146)
  enamel(lens,.92,.155,.05)
  arc(lens,.777,.023,white,1.83,.76,.174)
  arc(lens,.777,.014,opal,2.69,.2,.174)
  arc(lens,.84,.015,mint,-1.25,1,.174)
  const grip=group(g,.325,-.325);grip.rotation.z=pi/4
  shaft(grip,.148,.5,-.23,steel)
  shaft(grip,.223,.17,-.45,chrome)
  shaft(grip,.213,1.18,-1.11,graphite)
  grooves(grip,.225,-.59,15,.063,alloy)
  shaft(grip,.227,.11,-1.545,mint)
  shaft(grip,.23,.135,-1.67,chrome)
  shaft(grip,.192,.042,-1.75,ink)
 }
 {
  const g=model('plan',.22,-.43,.135,1.04)
  block(g,2.19,2.79,.245,.16,chrome)
  block(g,2.13,2.73,.14,.14,alloy,0,0,.122)
  block(g,1.95,2.52,.065,.082,green,0,-.01,.21)
  block(g,1.88,2.45,.037,.058,steel,0,-.01,.26)
  for(let j=-5;j<=5;j++)for(let k=0;k<2;k++){
   if(k===0&&Math.abs(j)>4)continue
   block(g,k?1.78:.012,k?.012:2.28,.008,.002,slate,k?0:j*.21,k?j*.21:0,.286)
  }
  for(let y of [-1.1,1.1])for(let x of [-.84,.84])disc(g,.026,.03,chrome,x,y,.31)
  block(g,1.14,.37,.2,.087,chrome,0,1.235,.32)
  block(g,.53,.08,.037,.037,ink,0,1.265,.422)
  block(g,.32,.036,.016,.016,mint,0,1.265,.448)
  line(g,[[-.4,.62,.335],[.37,.62,.335],[.37,-.66,.335],[-.4,-.66,.335]],.042,mint)
  for(const [x,y] of [[-.4,.62],[.37,0],[-.4,-.66]]){
   const node=group(g,x,y,.36)
   block(node,.67,.405,.122,.095,chrome)
   block(node,.575,.317,.062,.06,y===0?green:graphite,0,0,.079)
   block(node,.32,.049,.02,.013,white,0,0,.12)
  }
 }
 function cog(g,r,n,m,x,y,z){
  const gear=group(g,x,y,z),s=new T.Shape()
  for(let i=0;i<n;i++)for(const [t,d] of [[0,.79],[.21,.79],[.32,1],[.68,1],[.79,.79]]){
   const a=2*pi*(i+t)/n
   s[i===0&&t===0?'moveTo':'lineTo'](r*d*Math.cos(a),r*d*Math.sin(a))
  }
  s.closePath()
  function bore(x,y,r){let h=new T.Path();h.absarc(x,y,r,0,2*pi,true);s.holes.push(h)}
  bore(0,0,.29*r)
  for(let i=0;i<6;i++){
   const a=i*pi/3
   bore(r*.579*Math.cos(a),r*.579*Math.sin(a),r*.105)
  }
  mesh(gear,extrusion(s,.37*r,.026*r),m)
  ring(gear,r*.33,r*.046,graphite,0,0,r*.21)
  ring(gear,r*.408,r*.033,chrome,0,0,r*.204)
  ring(gear,r*.725,r*.012,alloy,0,0,r*.211)
  ring(gear,r*.35,r*.014,mint,0,0,r*.254)
  return gear
 }
 {
  const g=model('gears',.33,-.48,.04,1.02)
  models.gears.first=cog(g,1.08,12,steel,-.54,.34,-.16)
  models.gears.last=cog(g,.81,9,green,.84,-.73,.12)
 }
 {
  const g=model('connect',.36,-.35,-.7,1.025)
  const top=group(g,0,.145),bottom=group(g,0,-.145)
  for(const sign of [1,-1]){
   const h=sign===1?top:bottom
   if(sign<0)h.rotation.z=pi
   shaft(h,.197,.61,1.38,ink)
   shaft(h,.32,.36,1.18,graphite)
   grooves(h,.342,1.32,5,.073,alloy)
   shaft(h,.476,.16,1.015,chrome)
   shaft(h,.61,.76,.59,sign>0?steel:green)
   shaft(h,.62,.105,.935,graphite)
   shaft(h,.63,.052,.849,mint)
   shaft(h,.625,.09,.32,chrome)
   shaft(h,.603,.155,.205,ink)
   shaft(h,.535,.035,.113,slate)
   for(let j=-3;j<=3;j++){
    const a=j*pi/8
    const rib=block(h,.048,.28,.036,.016,sign>0?alloy:emerald,.61*Math.sin(a),.591,.61*Math.cos(a))
    rib.rotation.y=a
   }
   for(const x of [-.225,.225]){
    const pin=group(h,x,0,0)
    if(sign<0){
     shaft(pin,.127,.024,.096,chrome)
     shaft(pin,.095,.018,.08,ink)
     continue
    }
    shaft(pin,.084,.46,-.095,chrome)
    shaft(pin,.066,.032,-.328,steel)
   }
  }
  models.connect.parts=[top,bottom]
 }
 {
  const g=model('run',.27,-.42,.06,1.025)
  disc(g,1.145,.4,graphite)
  ring(g,1.093,.06,chrome,0,0,-.19)
  ring(g,1.132,.026,mint,0,0,-.083)
  ring(g,1.078,.08,chrome,0,0,.17)
  ring(g,.965,.027,mint,0,0,.203)
  enamel(g,.955,.2,.75)
  tick(g,.308,1.125,white)
  const band=group(g)
  models.run.band=band
  for(let i=0;i<2;i++){
   const h=group(band);h.rotation.z=i*pi+.27
   arc(h,1.47,.083,green,.05,pi-.58,0)
   arc(h,1.478,.018,opal,.05,pi-.58,.078)
   const s=new T.Shape()
   s.moveTo(-.222,.1);s.lineTo(.222,.1);s.lineTo(-.042,-.295);s.closePath()
   mesh(h,extrusion(s,.172,.029),mint,1.47,.01)
  }
 }
 let last
 return function render(name,x=0,y=0,progress=0){
  const item=models[name]
  if(last!==item){if(last)scene.remove(last.pivot);scene.add(item.pivot);last=item}
  item.pivot.rotation.set(-y*.145,x*.23+progress*.12,0)
  if(name==='gears'){item.first.rotation.z=x*.33+progress*.5;item.last.rotation.z=.11-item.first.rotation.z*4/3}
  if(name==='connect'){item.parts[0].position.y=.33-progress*.322;item.parts[1].position.y=-.33+progress*.322}
  if(name==='run')item.band.rotation.z=-progress*.52-x*.22
  renderer.render(scene,camera);return renderer.domElement
 }
}
