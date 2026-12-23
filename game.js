const T=THREE,$=s=>document.querySelector(s),canvas=$('canvas'),renderer=new T.WebGLRenderer({canvas,antialias:true}),scene=new T.Scene(),cam=new T.OrthographicCamera(-12,12,8,-8,.1,150)
renderer.setPixelRatio(Math.min(devicePixelRatio,1.6))
scene.background=new T.Color(0x79d4ff)
cam.position.set(0,22,30);cam.lookAt(0,1,0)
function resize(){
 let ratio=canvas.clientWidth/canvas.clientHeight,h=Math.max(7.6,11/ratio)
 Object.assign(cam,{left:-h*ratio,right:h*ratio,top:h,bottom:-h})
 cam.updateProjectionMatrix();renderer.setSize(canvas.clientWidth,canvas.clientHeight,false)
}
resize();onresize=resize
scene.add(new T.HemisphereLight(0xfffaff,0xb3bcff,1.9))
let light=new T.DirectionalLight(0xffefca,2);light.position.set(-6,12,6);scene.add(light)
const white=0xfffaff,skin=0xffac69,ink=0x241a39,violet=0x762ebe,yellow=0xffb000,pi=Math.PI
const sphere=new T.SphereGeometry(1,16,12),materials={}
function add(p,m,x,y,z){p.add(m);m.position.set(x,y,z);return m}
function group(p=scene,x=0,y=0,z=0){return add(p,new T.Group(),x,y,z)}
function mesh(p,g,col,x,y,z){
 let mat=materials[col]??=new T.MeshStandardMaterial({color:col,roughness:.78})
 return add(p,new T.Mesh(g,mat),x,y,z)
}
function ball(p,col,x,y,z,a,b=a,d=a){let m=mesh(p,sphere,col,x,y,z);m.scale.set(a,b,d);return m}
function ring(p,col,x,y,z,r,k){return mesh(p,new T.TorusGeometry(r,k,8,48),col,x,y,z)}
function disk(p,col,x,y,z,r){return ball(p,col,x,y,z,r,.024,r)}
let land=group();land.scale.z=.69
for(let [y,r,col] of [[-1.1,10,0x5677c4],[-.65,10.15,0xffbf61],[-.32,10,0xffedbf]])
 mesh(land,new T.CylinderGeometry(r,r-.2,.62,80),col,0,y,0)
for(let r of [3,6,9.5])ring(land,0xf2cc86,0,.01,0,r,.032).rotation.x=pi/2
for(let j=0;j<42;j++){
 let a=j*2.4,r=11+j%6*2
 ball(scene,white,r*Math.cos(a),-2-j%3,r*.76*Math.sin(a),2+j%3,1.55,2.3)
}
const player=group(),body=group(player),legs=[],arms=[]
ball(body,skin,0,1,0,.36,.48,.28)
ball(body,violet,0,.78,0,.49,.14,.38)
ball(body,violet,-.56,.68,-.18,.52,.09,.13).rotation.z=.3
ball(body,skin,0,1.79,0,.58,.56,.54)
ball(body,ink,0,1.68,.487,.32,.17,.065)
ball(body,white,0,1.73,.521,.29,.089,.048)
for(let s of [-1,1]){
 let leg=group(body,.23*s,.71,0);legs.push(leg)
 ball(leg,skin,0,-.41,0,.127,.29,.13)
 ball(leg,white,0,-.16,0,.26,.27,.27)
 ball(leg,0x803f24,0,-.64,.07,.17,.07,.27)
 ball(leg,skin,0,-.56,.08,.15,.085,.22)
 ball(body,white,.27*s,1.17,0,.14,.32,.32)
 let arm=group(body,.4*s,1.29,0);arms.push(arm)
 ball(arm,white,0,-.1,0,.18,.22,.19)
 let fore=ball(arm,skin,0,-.33,0,.115,.32,.115)
 let fist=ball(arm,skin,0,-.64,0,.2)
 arm.userData={fore,fist}
 ball(body,white,.21*s,1.91,.485,.15,.13,.06)
 ball(body,0xbb2142,.21*s,1.91,.54,.054,.09,.03)
 ball(body,white,.22*s,2.06,.49,.18,.046,.05).rotation.z=.2*s
 ring(body,white,.68*s,1.6,-.24,.32,.092)
 ball(body,white,.96*s,1.72,-.25,.17)
}
ball(body,white,0,2.19,-.12,.69,.45,.66)
for(let j=0;j<12;j++){
 let a=j*pi/6,u=.55*Math.cos(a),v=.43*Math.sin(a)
 ball(body,white,u,2.22+.13*Math.sin(j*4),v,.216,.25,.22)
 mesh(body,new T.ConeGeometry(.19,.55,12),white,u+.08,2.5+.13*Math.sin(j*4),v).rotation.z=-.38
}
const shadow=disk(scene,0xd9ac76,0,.04,0,.61)
const suns=[[0,4,1],[5,2,1],[-5,2,2.8],[-7,-2,1],[0,-4,3.6],[7,-2,1],[3,4,3.6],[-3,4,1],[4,-3,2.8],[-3,-3,3.6]].map(([x,z,h])=>{
 let g=group(scene,x,0,z),m=group(g,0,h,0)
 ring(g,yellow,0,.05,0,.47,.055).rotation.x=pi/2
 ball(m,yellow,0,0,0,.36);ring(m,0xfff366,0,0,0,.38,.055)
 for(let i=0;i<8;i++){let a=i*pi/4;ball(m,yellow,.55*Math.sin(a),.55*Math.cos(a),0,.066,.123,.066).rotation.z=-a}
 m.rotation.x=-.55
 return {g,m,h,x,z}
})
const enemies=[0,1,2].map(i=>{
 let g=group(),m=group(g,0,.94,0)
 disk(g,0xc49f8e,0,.035,0,.67)
 ball(m,ink,0,0,0,.62,.59,.55)
 for(let s of [-1,1]){
 ball(m,0x463574,s*.54,-.1,0,.37)
 ball(m,0xff334b,s*.23,0,.51,.17,.075,.05).rotation.z=s*.46
 }
 mesh(m,new T.ConeGeometry(.15,.46,4),yellow,0,-.59,.17).rotation.z=3.4
 return {g,m,i}
})
let keys={},sx=0,sz=0,jumps,vy,hp,score,attack,inv,time,over,moving
const pos=player.position
function hud(){
 $('aside').textContent='♥'.repeat(hp)+'♡'.repeat(3-hp)
 $('output').textContent='☀ '+score+' / 10'
 over=!hp||score===10
 $('article').hidden=!over
 if(over)$('article').innerHTML=(hp?'하늘섬 해방 성공!':'먹구름에 잡혔어요')+'<br><button onclick="reset()">다시 도전</button>'
}
function reset(){
 pos.set(0,0,2);player.rotation.y=0;hp=3
 jumps=vy=score=attack=inv=time=0;moving=false
 for(let a of suns)a.g.visible=true
 for(let e of enemies)e.wait=0
 hud()
}
reset()
function action(k){
 if(k==='KeyR')reset()
 if(over)return
 if(k==='Space'&&jumps<2){vy=.197;jumps++;moving=true}
 if(k==='KeyJ'&&!attack){
 attack=24;moving=true
 let closest=5
 for(let e of enemies){
 let dx=e.g.position.x-pos.x,dz=e.g.position.z-pos.z,d=Math.hypot(dx,dz)
 if(!e.wait&&d<closest){closest=d;player.rotation.y=Math.atan2(dx,dz)}
 }
 }
}
onkeydown=e=>{if(e.code==='Space'||e.code.startsWith('Arrow'))e.preventDefault();keys[e.code]=1;if(!e.repeat)action(e.code)}
onkeyup=e=>keys[e.code]=0
onblur=()=>{keys={};release()}
$('#jump').onpointerdown=()=>action('Space')
$('#hit').onpointerdown=()=>action('KeyJ')
const pad=$('#pad')
function steer(e){
 let r=pad.getBoundingClientRect(),a=e.clientX-r.left-52,b=e.clientY-r.top-52,n=Math.max(32,Math.hypot(a,b))
 sx=a/n;sz=b/n;$('i').style.transform='translate('+sx*30+'px,'+sz*30+'px)'
}
function release(){sx=sz=0;$('i').style.transform=''}
pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);steer(e)}
pad.onpointermove=e=>{if(pad.hasPointerCapture(e.pointerId))steer(e)}
pad.onlostpointercapture=release
function step(){
 if(over)return
 let dx=sx+!!(keys.KeyD||keys.ArrowRight)-!!(keys.KeyA||keys.ArrowLeft),dz=sz+!!(keys.KeyS||keys.ArrowDown)-!!(keys.KeyW||keys.ArrowUp)
 let speed=Math.hypot(dx,dz)
 if(speed>.1){
 moving=true
 if(!attack)player.rotation.y=Math.atan2(dx,dz)
 pos.x+=dx*.112/Math.max(1,speed);pos.z+=dz*.112/Math.max(1,speed)
 let boundary=Math.max(1,Math.hypot(pos.x/9.45,pos.z/6.4))
 pos.x/=boundary;pos.z/=boundary
 }
 if(moving)time++
 pos.y+=vy-=.011
 if(pos.y<=0){pos.y=vy=jumps=0}
 shadow.position.set(pos.x,.04,pos.z)
 body.position.y=.045*Math.sin(time*.14)
 legs.forEach((l,i)=>l.rotation.x=(i?1:-1)*(jumps?.85:speed>.1?.66*Math.sin(time*.25):0))
 if(inv)inv--
 body.visible=inv%10<6
 if(attack)attack--
 let power=Math.sin(pi*attack/24),reach=.65+4.1*power
 arms.forEach((a,i)=>{
 let long=i&&attack?reach:.65
 a.rotation.x=i&&attack?-pi/2:-.28-legs[i].rotation.x*.55
 a.rotation.z=i&&attack?0:(i?1:-1)*.35
 a.userData.fore.scale.y=long/2;a.userData.fore.position.y=-long/2
 a.userData.fist.position.y=-long;a.userData.fist.scale.setScalar(.2+(i?power*.29:0))
 })
 for(let a of suns){
 a.m.rotation.z+=.028
 if(a.g.visible&&Math.hypot(pos.x-a.x,pos.z-a.z)<.94&&Math.abs(pos.y+1.15-a.h)<1.3){
 a.g.visible=false;score++;hud();if(over)return
 }}
 for(let e of enemies){
 if(e.wait>0){e.wait--;continue}
 let angle=time*.012+e.i*2*pi/3
 e.g.visible=true;e.g.position.set(6*Math.cos(angle),0,4*Math.sin(angle))
 e.m.position.y=.94+.12*Math.sin(angle*7)
 let x=e.g.position.x-pos.x,z=e.g.position.z-pos.z,r=player.rotation.y,f=x*Math.sin(r)+z*Math.cos(r)
 if(attack&&pos.y<1.25&&f>-.4&&f<reach+.8&&Math.abs(x*Math.cos(r)-z*Math.sin(r)-.4)<1.05){
 e.g.visible=false;e.wait=220
 }else if(!inv&&pos.y<1.15&&Math.hypot(x,z)<1.09){
 hp--;inv=120;hud()
 }
 }
}
let last=performance.now(),acc=0
function frame(now){
 acc+=Math.min(100,now-last);last=now
 while(acc>=1000/60){step();acc-=1000/60}
 renderer.render(scene,cam);requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
