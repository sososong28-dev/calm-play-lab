import {T,circ,line,star,rad,lin,oval,paint,samples,clamp} from '../shared/draw.js'

const shapes=['puff','wings','humpback']
const points=[
 [[300,488],[161,364],[440,364],[161,615],[440,615]],
 [[320,502],[131,376],[509,376],[154,527],[486,527],[215,675],[425,675]],
 [[143,537],[231,429],[338,488],[472,543],[515,354],[303,635],[439,695]]
]
const colors=['#ffcb54','#ff8ecb','#5adfff']
const stamp=(g,img,i,k,x,y,s)=>g.drawImage(img,i*144,k*144,144,144,x-s/2,y-s/2,s,s)
export const game={
 centered:true,
 title:'一戳满天星',coverText:'戳开烟花',bg:['#061335','#142353','#1d164e','#091135'],logo:['#5534a0','#d17554','#fff9d6','#ffe58c'],ink:'#fffbea',shade:'#0e1148',accent:'#ffdc70',buttonInk:'#282155',shadow:'#ffb74964',soft:'#443d86',
 assets:[...shapes,'sparks','shells'],
 reset(n){
  this.level=n;this.done=false;this.free=false;this.count=0;this.ripples=[];this.drag=null;this.color=n;this.luminance=0
  this.stars=points[n].map(([x,y])=>({x,y,on:false,age:0}))
 },
 caption(){return ['金色蒲公英','月光蝶','星海鲸歌'][this.level]},
 feedHint(){return this.free?'随处点按放烟花':'戳一戳发光的星星'},
 detailHint(){return this.free?'指尖划过，烟花绽放':'划过星星，点亮夜空'},
 ratio(){return this.count/this.stars.length},
 progress(){
  if(this.free)return '满天星光，随心放烟花'
  if(this.done)return this.level===0?'蒲公英绽放了':'月光蝶展开了翅膀'
  return (this.level+1)+' / 3  ·  点亮 '+this.count+' / '+this.stars.length
 },
 cta(){return this.free?'再戳一次':'下一幅星图'},
 release(){this.drag=null},
 launch(x,y,c,scale,delay=0){
  const room=Math.max(.35,Math.min((y-206)/173,(875-y)/194))
  this.ripples.push({x,y,c,scale:Math.min(room,scale),t:-delay})
  if(this.ripples.length>12)this.ripples.shift()
 },
 input(a,b,type){
  const first=type==='tap'||type==='start'
  if(first)this.drag=null
  samples(a,b,12,(x,y)=>{
   if(y<225||y>870||x<10||x>630)return
   if(this.free){
    if(this.drag&&Math.hypot(this.drag.x-x,this.drag.y-y)<88)return
    this.drag={x,y};const c=this.color++%3
    this.launch(x,y,c,first?1.1:.78);this.fx.cue(c)
    if(first)this.fx.vibrate()
    return
   }
   if(this.done)return
   const target=this.stars.find(p=>!p.on&&Math.hypot(p.x-x,p.y-y)<68)
   if(target){
    const u=target.x,v=target.y
    target.on=true;this.count++
    this.fx.cue((this.count-1)%3)
    this.launch(u,v,this.level,1)
    this.fx.burst(u,v,8,colors[this.level])
    if(this.count===this.stars.length){
     this.done=true;this.free=this.level===2;this.drag={x,y};this.fx.finish(this.level+1)
     this.launch(189,420,1,.82,.19);this.launch(443,529,2,1,.34);this.launch(306,454,0,1.28,.56)
    }else this.fx.vibrate()
   }else if(first){
    this.launch(x,y,this.level,.62);this.fx.cue(0)
   }
  })
 },
 tick(dt){
  this.luminance+=(this.ratio()-this.luminance)*Math.min(1,dt*5)
  for(const p of this.stars)if(p.on)p.age=Math.min(1,p.age+dt)
  for(let j=this.ripples.length-1;j>=0;j--)if((this.ripples[j].t+=dt)>1.75)this.ripples.splice(j,1)
  return true
 },
 paint(g,t){
  const {sparks,shells}=this.art,k=this.level
  g.globalAlpha=.64+.36*this.luminance
  g.drawImage(this.art[shapes[k]],0,220,640,660)
  // Scattered, slow twinkles. Keep each constellation still under the finger.
  for(let i=0;i<26;i++){
   const a=i*2.39996+t*.034,r=128+(i*31)%152
   const x=316+r*Math.cos(a),y=(k?537:497)+r*.87*Math.sin(a)
   const f=.5+.5*Math.sin(t*2.7+i*13)
   g.globalAlpha=.16+f*.73;stamp(g,sparks,2,k,x,y,9+f*28)
  }
  for(const p of this.ripples){
   if(p.t<0)continue
   const v=p.t/1.75,r=(36+304*(1-(1-v)**4))*p.scale,y=p.y+v*v*70-v*32
   g.globalAlpha=clamp((1-v)*1.8,0,1)
   g.drawImage(shells,0,p.c*320,320,320,p.x-r/2,y-r/2,r,r)
   if(v<.36){
    g.globalAlpha=1-v/.36
    circ(g,p.x,p.y,r*.39,null,colors[p.c],3)
    stamp(g,sparks,2,p.c,p.x,p.y,146)
   }
   for(let j=0;j<8;j++){
    const a=j*T/8+p.c+.38*v,s=r*(j%2?.32:.44)
    g.globalAlpha=(1-v)*(.76+.24*Math.sin(j+v*21))
    stamp(g,sparks,2,p.c,p.x+Math.cos(a)*s,y+Math.sin(a)*s+v*v*44,29+Math.sin(a+v*25)*14)
   }
  }
  for(let j=0;j<this.stars.length;j++){
   let p=this.stars[j],f=.5+.5*Math.sin(t*3.2+j*.72)
   g.globalAlpha=1
   if(p.on){
    stamp(g,sparks,1,k,p.x,p.y,88+11*f+52*Math.max(0,1-2*p.age))
   }else{
    const s=j===0&&!this.count?158:111
    stamp(g,sparks,0,k,p.x,p.y,s+f*11)
    g.globalAlpha=.24+.48*(1-f)
    circ(g,p.x,p.y,s*(.27+f*.12),null,'#fffbdc',2.5)
   }
  }
  g.globalAlpha=1
 },
 // BAKE
 artwork({make,ctx,save,rnd}){
  let g
  function light(x,y,r,c,a='92'){
   circ(g,x,y,r,rad(g,x,y,r,c+a,c+'38',c+'00'))
  }
  function gem(x,y,r,c){
   light(x,y,r*3,c);star(g,x,y,r*1.32,c);star(g,x,y,r,'#fffdeb')
   circ(g,x,y,r*.25,'#fff')
  }
  function thread(x,y,u,v,h,q,c,w=1){
   g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(u,v,h,q);paint(g,null,c,w)
  }
  function silk(x,y,a,b,h,k,u,v,c,w=1){
   g.beginPath();g.moveTo(x,y);g.bezierCurveTo(a,b,h,k,u,v);paint(g,null,c,w)
  }
  function dust(x,y,rx,ry,n,c){
   for(let i=0;i<n;i++){
    const a=rnd()*T,d=Math.sqrt(rnd()),u=x+rx*d*Math.cos(a),v=y+ry*d*Math.sin(a)
    if(i%19===0)gem(u,v,2+rnd()*5,c)
    else circ(g,u,v,.4+rnd()**3*1.8,i%3?c+'ba':'#fffcedc0')
   }
  }
  function scene(){
   make(640,660);g=ctx();g.translate(0,-220);g.lineCap='round';g.lineJoin='round'
  }
  make(432,432);g=ctx()
  for(const [i,c] of colors.entries()){
   const y=i*144+72
   light(72,y,71,c,'ff')
   circ(g,72,y,36,rad(g,72,y,36,'#120f43','#23224b',c+'bc'),'#fff6e5',3)
   gem(72,y,22,c)
   light(216,y,71,c,'ff');light(216,y,42,c,'fe')
   for(let j=0;j<10;j++){
    const a=j*T/10
    line(g,216+Math.cos(a)*9,y+Math.sin(a)*9,216+Math.cos(a)*44,y+Math.sin(a)*44,1.6,c)
   }
   gem(216,y,31,c);gem(360,y,23,c)
  }
  save('sparks')
  make(320,960);g=ctx();g.lineCap='round'
  for(const [i,c] of colors.entries()){
   const y=i*320+160
   light(160,y,158,c,'75')
   for(let j=0;j<64;j++){
    const a=j*2.39996,r=40+rnd()*97,u=Math.cos(a),v=Math.sin(a)
    const x=160+u*r,b=y+v*r+10,d=r*(.14+rnd()*.54)
    const shade=j%3?c:['#fff5c6','#ffa2db','#7ffaff'][(j/3+i)%3]
    thread(160+d*u,y+d*v,x-u*16,b-v*19-7,x,b,lin(g,160,y,x,b,shade+'00',shade+'78',shade),.7+rnd()*2.2)
    if(j%4===0)gem(x,b,3+rnd()*3,shade)
    else circ(g,x,b,1+rnd()*1.6,'#fffedc')
    for(let t=0;t<4;t++)circ(g,x+rnd()*12-6,b+rnd()*11-5,rnd()+.4,shade)
   }
  }
  save('shells')
  // Dandelion. Each seed has its own bent shaft and individual parachute hairs.
  scene()
  function seed(x,y,len,a,size,c){
   g.save();g.translate(x,y);g.rotate(a)
   const bow=(rnd()-.5)*len*.26
   thread(0,0,bow,-len*.58,0,-len,lin(g,0,0,0,-len,'#ffae4662',c+'94','#fffbd7'),size*.074)
   for(let j=-6;j<=6;j++){
    const d=j*.19,u=size*Math.sin(d),v=-len-size*(.46+Math.cos(d)*.5)*(.78+rnd()*.47)
    thread(0,-len,u*.44,-len-size*.62,u,v,c+'cd',size*.053)
    circ(g,u,v,size*.052,'#fffbe6')
   }
   light(0,-len,size*1.7,c);circ(g,0,-len,size*.144,'#fffdd6');g.restore()
  }
  for(let [w,c] of [[20,'#ffb34d1f'],[8,'#ffb350'],[3,'#fff7ae']])silk(300,491,267,656,370,691,362,854,c,w)
  light(300,488,265,'#f38620','4d')
  for(let j=0;j<132;j++){
   const a=j*2.39996,r=j<59?178+rnd()*37:48+Math.sqrt(rnd())*128
   seed(300,488,r,a,8+rnd()*15,j%3?'#ffdc80':'#fffacd')
  }
  for(let [x,y,a,r] of [[484,349,.77,83],[455,306,.52,53],[496,649,2.45,66],[155,694,3.94,74],[253,756,3.28,51]]){
   seed(x,y,r,a,25,'#ffdc82')
   oval(g,x,y,3.5,11,a,'#ffe391')
  }
  light(300,488,122,'#ffb33e','ef')
  dust(300,488,247,242,674,'#ffdc70');dust(310,757,188,92,75,'#ffc887')
  save('puff')
  // Mirrored wings, with a vein between each pair of scallops.
  scene()
  light(320,521,302,'#9257f4','78')
  for(const side of [-1,1]){
   g.save();g.translate(320,0);g.scale(side,1)
   const edges=[[261,305],[253,376],[247,433],[199,486],[175,538],[218,591],[195,641],[153,681],[116,714],[68,699]]
   g.beginPath();g.moveTo(0,515)
   g.bezierCurveTo(39,402,199,282,261,305)
   for(const [i,[x,y]] of edges.entries())if(i){
    let [a,b]=edges[i-1]
    g.quadraticCurveTo((x+a)/2+(i===4?-47:23),(y+b)/2+(i===4?-5:16),x,y)
   }
   g.bezierCurveTo(40,762,127,809,155,801)
   g.bezierCurveTo(107,866,8,726,0,548);g.closePath()
   paint(g,lin(g,35,330,151,751,'#f68bbcbe','#b354d8bd','#3750a8ba','#4fbfe493','#ea89f3c5'),'#ffc8eb',3.2)
   g.save();g.clip()
   for(const [i,[x,y]] of edges.entries()){
    const b=i<5?520:542,flip=i<5?1:-1
    const u=x*.37,v=y*.6+.4*b-flip*44
    thread(0,b,u,v,x,y,'#fdd4ff75',7)
    thread(0,b,u,v,x,y,'#fff4ef',1.8)
    const X=x*.59+u*.26,Y=y*.59+v*.26+b*.15
    g.save();g.translate(X,Y);g.rotate(Math.atan2(y-b,x))
    oval(g,0,0,19+i%3*4,8,0,i%2?'#ffd1e860':'#adf9ff85','#fff3d4d9',1.4)
    g.restore()
   }
   dust(124,535,163,245,440,'#f7d6ff')
   g.restore()
   for(const [i,[x,y]] of edges.entries())gem(x,y,5+i%3*2,i<5?'#ff92d9':'#65eaff')
   silk(3,475,9,401,77,386,69,354,'#ffddf2',2.5);gem(69,354,9,'#ffcc6a')
   silk(13,552,23,710,49,807,150,803,'#ffb8ee',2.4)
   dust(171,752,71,74,43,'#ffbbdf');g.restore()
  }
  oval(g,320,545,10,86,0,'#ffe2c6','#ffaff8',2);gem(320,458,13,'#fff4bb')
  save('wings')
  // A rising humpback with pleated ivory throat and a spray of stars.
  scene()
  light(315,533,306,'#116be8','67')
  for(let j=0;j<7;j++){
   const y=695+j*17
   silk(31,y,177,y-117,355,y+91,605,y-36,j%2?'#757cff7d':'#87efffe3',1+j%3*.65)
  }
  g.beginPath();g.moveTo(52,504)
  g.bezierCurveTo(106,400,265,383,382,464)
  g.bezierCurveTo(487,535,528,474,508,394)
  g.bezierCurveTo(430,406,416,328,393,316)
  g.bezierCurveTo(457,309,492,333,516,359)
  g.bezierCurveTo(532,291,573,288,589,257)
  g.bezierCurveTo(614,346,568,375,537,392)
  g.bezierCurveTo(619,639,308,723,127,620)
  g.quadraticCurveTo(28,563,52,504);g.closePath()
  paint(g,lin(g,268,344,320,680,'#b6fbf1','#538cde','#452e97','#b68fe3'),'#b5ffff',4)
  g.save();g.clip()
  light(307,455,197,'#13e5ff')
  for(let j=0;j<8;j++){
   const y=420+j*11
   silk(50,y,252,y-67,446,y+173,564,y-6,'#bdffff68',1.6)
  }
  dust(330,502,302,218,742,'#92ffff')
  g.beginPath();g.moveTo(15,511);g.bezierCurveTo(173,628,446,605,525,504)
  g.quadraticCurveTo(565,457,619,408);g.lineTo(636,683);g.lineTo(22,707);g.closePath()
  paint(g,lin(g,271,560,271,673,'#fff9ec','#c1eaff','#8678d3'),'#fff7f9',2.8)
  for(let j=0;j<13;j++)thread(22+24*j,516+Math.min(62,j*12),119+25*j,665,269+19*j,681,'#6959b98a',1.7)
  g.restore()
  g.beginPath();g.moveTo(252,542);g.bezierCurveTo(309,565,328,683,459,702);g.bezierCurveTo(367,757,221,663,221,574)
  paint(g,lin(g,257,547,393,726,'#4d49ae','#6693e4','#65eaff'),'#cafffa',3.4)
  silk(244,576,275,655,313,685,409,705,'#a9f6ff',2)
  dust(358,670,72,38,49,'#cfffff')
  circ(g,216,513,11,'#140e44','#78f5ff',2.7);circ(g,219,509,4,'#fff')
  for(let j=-4;j<=4;j++){
   const x=221+j*32,y=310+Math.abs(j)*15+rnd()*30
   thread(227,416,221+j*15,201+Math.abs(j)*36,x,y,j%2?'#cfb8fcb2':'#96f4ffd9',j%2?1.5:3)
   gem(x,y,5+rnd()*6,'#9feaff')
  }
  dust(225,331,155,96,109,'#95eaff');dust(314,769,259,79,198,'#81d9ff')
  save('humpback')
 },
 cover(g){this.paint(g,2)}
 // END
}
