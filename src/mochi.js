import {PI,T,circ,oval,star,line,rad,lin,paint,clamp,samples} from '../shared/draw.js'

const cx=320,cy=545,N=80
const flavors=[
 {name:'草莓爱心冻',base:'#ef3d65',deep:'#aa234d',mid:'#ff5679',halo:'#ff8497',light:'#ffb7bb',glow:'#ffe2d5'},
 {name:'蜜橘小花冻',base:'#ff8820',deep:'#c4441c',mid:'#ffa221',halo:'#ffbf3e',light:'#ffdd83',glow:'#fff6be'},
 {name:'蓝莓星星冻',base:'#8863eb',deep:'#4b36af',mid:'#9879fa',halo:'#b899fc',light:'#d2c5ff',glow:'#fce6ff'}
]
const heart=[133,210,260,285,280,260,237,214,199,190,191,205,249]
function radius(n,a){
 if(n===1)return 219+27*Math.cos(a*6)-8*Math.cos(a*12)
 if(n===2)return 211+48*Math.cos(a*5)+12*Math.cos(a*10)
 const pos=Math.acos(clamp(Math.cos(a),-1,1))*12/PI,i=Math.min(11,Math.floor(pos)),t=pos-i
 const b=heart[i],c=heart[i+1],l=heart[Math.max(0,i-1)],r=heart[Math.min(12,i+2)]
 return b+.5*t*(c-l+t*(2*l-5*b+4*c-r+t*(3*(b-c)+r-l)))
}
function path(g,points,k,dx,dy){
 g.beginPath()
 for(let i=0;i<points.length;i++){
  const p=points[i],x=dx+p.x*p.r*k,y=dy+p.y*p.r*k
  if(i)g.lineTo(x,y);else g.moveTo(x,y)
 }
 g.closePath()
}
// BAKE
function dish(g,n){
 const points=Array.from({length:N},(_,i)=>{
  const a=i*T/N
  return {x:Math.sin(a),y:-Math.cos(a),r:radius(n,a)}
 })
 g.lineJoin='round'
 function rim(y,w,c){
   path(g,points,1,0,y);paint(g,c,c,w)
 }
 rim(17,69,'#ae586432')
 rim(11,66,'#a34760')
 rim(9,60,lin(g,-239,0,231,0,'#d38187','#ffe5b5','#de8886','#fdabb7','#d27084'))
 rim(0,62,'#fffbf5')
 rim(0,55,lin(g,0,-246,0,242,'#fff6dc','#ffbdac','#ffb0ac','#ffecdf'))
 rim(1,36,lin(g,-252,-211,133,309,'#f49b85','#ffeebf','#ffc072','#fff5d9','#eab67a'))
 rim(0,27,'#fff8ec')
 rim(1,19,lin(g,0,-273,0,273,'#843855','#e39999'))
 rim(6,7,lin(g,0,-216,0,225,'#7f3653','#b65d72','#ce777a','#fba396'))
 path(g,points,.988,0,7)
 paint(g,rad(g,16,26,285,'#693350','#9b4865','#c66775','#fcb28e'))
 for(let j=0;j<32;j++){
  const a=j*T/32,d=radius(n,a)+22
  circ(g,Math.sin(a)*d,-Math.cos(a)*d,3.2,'#fff7db')
 }
}
function portrait(g,n,joy){
 const colors=flavors[n]
 circ(g,0,0,113,rad(g,-20,-19,121,colors.glow+'9a',colors.light+'5c',colors.light+'00'))
 for(let side of [-1,1]){
   let x=side*49
   oval(g,x*1.42,27,21,11,0,n===0?'#e83b62aa':'#ff6e82af')
   for(let h=-1;h<=1;h++)line(g,x*1.42+h*7-2,29,x*1.42+h*7+2,24,2.8,'#ffede2cb')
   if(joy){
    g.beginPath();g.moveTo(x-14,7);g.quadraticCurveTo(x,-14,x+14,7);paint(g,null,'#4b2043',8)
   }else{
    oval(g,x,5,12.7,17,0,'#432040')
    oval(g,x,12,8.1,7,0,'#72335a')
    circ(g,x-3,0,5,'#fff')
    circ(g,x+4,11,2.6,'#fff')
   }
 }
 g.beginPath();g.moveTo(-17,21);g.quadraticCurveTo(0,27,17,21);g.bezierCurveTo(12,48,-12,48,-17,21);g.closePath()
 paint(g,'#602043','#602043',4)
 oval(g,0,36,9,5,0,'#ff92a3')
 for(const [x,y,r] of [[-93,-10,6],[63,65,4],[-77,46,4],[15,-63,3],[-35,-66,5],[88,-24,6],[-34,78,3]]){
   circ(g,x,y,r,'#ffffff26','#ffffff8e',1.4);circ(g,x-.35*r,y-.45*r,1.75,'#fff')
 }
 g.translate(49,-63);g.rotate(.3)
 if(n===0){
  g.beginPath();g.moveTo(-26,-12);g.bezierCurveTo(-24,-29,-7,-27,0,-22);g.bezierCurveTo(34,-34,34,1,6,25);g.bezierCurveTo(-3,32,-31,5,-26,-12)
  paint(g,rad(g,-7,-14,44,'#ff9587','#ec3447','#c02453'),'#fff3d8',2.8)
  for(let [x,y] of [[-14,-6],[2,-9],[14,-3],[-6,5],[6,12]])oval(g,x,y,1.9,3.5,.12,'#ffe3a4')
  for(let i of [-1,0,1])oval(g,13*i,-23,5.7,13,-i*.98,lin(g,0,-37,0,-12,'#d5ff7c','#3c9446'))
 }else if(n===1){
  circ(g,0,0,27,'#fff8d2','#fc821a',3)
  for(let j=0;j<8;j++){
   g.rotate(T/8)
   g.beginPath();g.moveTo(3,1);g.arc(0,0,23,.06,.71);g.closePath();paint(g,j%2?'#ff9824':'#ffba36')
  }
  oval(g,20,-24,6,13,.78,'#76b852')
 }else{
  oval(g,8,-19,9,18,.87,'#9cd760')
  for(let x of [-13,11]){
   const y=x*.6
   circ(g,x,y,17,rad(g,x-6,y-8,22,'#949fff','#4e54c4','#342c87'),'#fff9ef',1.7)
   star(g,x+4,y-5,6,'#282056');circ(g,x-5,y-7,3,'#fff')
  }
 }
}
// END
export const game={
 centered:true,
 title:'糯叽叽果冻',coverText:'捏出小甜心',bg:['#fd9cad','#ffe2d7','#fff2d7','#ffd0c4'],logo:['#852c54','#fff4e8','#ff937f','#df2264'],ink:'#752442',accent:'#b32657',buttonInk:'#fffafb',shadow:'#9a476447',soft:'#fff8e9',shade:'#fff9efc9',
 assets:['dishes','faces'],
 reset(n){
  this.level=n;this.done=false;this.count=0;this.grip=null;this.swell=0;this.settle=0
  const total=[8,12,10][n]
  this.stars=Array.from({length:total},(_,i)=>{
   const a=i*T/total,r=radius(n,a)*.837
   return {x:Math.sin(a)*r,y:-Math.cos(a)*r,on:false}
  })
  this.nodes=Array.from({length:N},(_,i)=>{
    const a=i*T/N,edge=radius(n,a),base=Math.min(137,edge*.62)
    return {x:Math.sin(a),y:-Math.cos(a),edge,base,r:base,v:0,home:base}
  })
 },
 caption(){return flavors[this.level].name},
 progress(){return this.done?'果冻成形啦':(this.level+1)+' / 3  ·  已填 '+this.count+' / '+this.stars.length},
 feedHint(){return '点按果冻，填满模具'},
 detailHint(){return '把果冻拉向小星星'},
 cta(){return this.level===2?'再捏一次':'换个模具'},
 ratio(){return this.count/this.stars.length},
 release(){if(this.grip)this.settle=1;this.grip=null},
 fill(id){
  const mark=this.stars[id],length=this.stars.length
  if(!mark||mark.on||this.done)return
  mark.on=true;this.count++
  this.fx.cue(this.count%3);this.fx.vibrate();this.fx.burst(cx+mark.x,cy+mark.y,9)
  this.swell=.38;this.settle=1
  // The outline spans independent radial springs; adjacent filled arcs share a seam.
  for(let i=0;i<N;i++){
    const p=this.nodes[i],pos=length*i/N,idx=Math.floor(pos),t=(pos-idx)*PI
    const a=this.stars[idx].on?1:0,b=this.stars[(idx+1)%length].on?1:0
    const f=(a+b+(a-b)*Math.cos(t))*.5
    const target=p.base+(p.edge-p.base)*f
    p.v+=3*(target-p.home)
    p.home=target
  }
  if(this.count===length){this.done=true;this.grip=null;this.fx.finish(this.level+1)}
 },
 press(x,y){
   let id=-1,min=Infinity
   for(let i=0;i<this.stars.length;i++){
    const p=this.stars[i],d=Math.hypot(p.x-x,p.y-y)
    if(!p.on&&d<min){id=i;min=d}
   }
   this.fill(id)
 },
 input(a,b,type){
  if(this.done)return
  const x=b.x-cx,y=b.y-cy
  if(type==='tap'||type==='start'){
    if(Math.abs(x)>290||Math.abs(y)>292)return
    if(type==='tap'){this.press(x,y);return}
    this.grip={x,y,wait:.86,first:this.count}
    this.swell=.38
  }
  if(!this.grip)return
  this.grip.x=x;this.grip.y=y
  samples(a,b,18,(u,v)=>{
   const xx=u-cx,yy=v-cy,ang=(Math.atan2(xx,-yy)+T)%T,d=Math.hypot(xx,yy)
   if(d>.54*radius(this.level,ang)&&d<365){
    this.fill(Math.round(ang*this.stars.length/T)%this.stars.length)
   }
  })
  if(type==='end'&&this.grip){
    if(this.grip.first===this.count)this.press(x,y)
    this.release()
  }
 },
 tick(dt){
   if(!this.grip&&this.settle<=0)return false
   if(this.grip){
     this.grip.wait-=dt
     if(this.grip.wait<=0){this.grip.wait=1.3;this.press(this.grip.x,this.grip.y)}
   }
   this.swell=Math.max(0,this.swell-dt);this.settle=Math.max(0,this.settle-dt)
   const a=this.grip,d=a?Math.hypot(a.x,a.y):0
   const steps=clamp(Math.ceil(dt*90),1,8),h=Math.min(dt/steps,.014)
   for(const p of this.nodes){
     if(!a&&this.settle===0){p.v=0;p.r=p.home;continue}
     let aim=p.home+Math.sin(this.swell/.38*PI)*8
     if(a){
       const alignment=d>1?(a.x*p.x+a.y*p.y)/d:0
       aim+=d<53?16:Math.max(0,alignment)**8*Math.min(d*.55,87)-6
     }
     aim=clamp(aim,p.base*.9,p.edge+4)
     for(let k=0;k<steps;k++){
       p.v+=((aim-p.r)*252-13*p.v)*h
       p.r=clamp(p.r+p.v*h,p.base*.84,p.edge+12)
     }
   }
   return true
 },
 paint(g,t){
  const k=this.level,c=flavors[k],pts=this.nodes
  g.drawImage(this.art.dishes,k*620,0,620,620,cx-310,cy-310,620,620)
  g.save();g.translate(cx,cy);g.lineJoin='round';g.lineCap='round'
  const layer=(scale,y,col)=>{path(g,pts,scale,0,y);paint(g,col)}
  layer(1.018,11,'#60153048');layer(1,8,c.deep);layer(1,1,c.base)
  layer(.968,-3,c.halo);layer(.925,-5,c.mid);layer(.884,-10,c.base)
  layer(.86,-11,c.mid);layer(.785,-17,c.halo);layer(.695,-20,c.light)
  const flare=(i,j,a,width,col)=>{
    g.beginPath()
    for(let h=i;h<=j;h++){
      const p=pts[h%N],x=p.x*p.r*a,y=p.y*p.r*a
      if(h===i)g.moveTo(x,y);else g.lineTo(x,y)
    }
    paint(g,null,col,width)
  }
  flare(63,76,.846,20,'#ffffff42')
  flare(66,73,.857,11,'#fff8eaf2')
  flare(75,76,.854,7,'#fff')
  flare(25,36,.927,7,'#ffffe3aa')
  flare(37,38,.93,5,'#fff')
  const f=this.ratio(),wobble=.055*Math.sin(this.swell/.38*T)
  g.save()
  if(this.grip)g.translate(this.grip.x*.066,this.grip.y*.066)
  const stretch=1+f*.18
  g.scale(stretch+wobble,stretch-wobble)
  g.drawImage(this.art.faces,248*k,this.done?248:0,248,248,-124,-124,248,248)
  g.restore()
  for(let s of this.stars){
    if(s.on)continue
    const x=s.x,y=s.y
    circ(g,x,y,20,'#ffebbf41','#ffdbb382',2)
    star(g,x,y,16,'#fff8f2');star(g,x,y,10,'#ffbd12')
  }
  if(this.grip&&!this.done){
    circ(g,this.grip.x,this.grip.y,24,'#ffffff40','#ffffffe3',3)
  }
  g.restore()
 },
 // BAKE
 artwork({make,ctx,save}){
   make(1860,620);let g=ctx()
   for(let n=0;n<3;n++){g.save();g.translate(310+n*620,310);dish(g,n);g.restore()}
   save('dishes')
   make(744,496);g=ctx();g.lineCap='round'
   for(let n=0;n<3;n++)for(let j=0;j<2;j++){
     g.save();g.translate(124+248*n,124+248*j);portrait(g,n,j);g.restore()
   }
   save('faces')
 },
 // END
}
