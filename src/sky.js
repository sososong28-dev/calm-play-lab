import {T,circ,line,star,rad,paint,samples,clamp} from '../shared/draw.js'
const maps=[[[94,635],[300,337],[518,579],[409,752],[94,635]],[[73,390],[188,639],[323,423],[446,665],[553,407]],[[107,321],[206,413],[300,463],[394,505],[522,552],[420,753],[258,712],[300,463]]]
const hue=['#23ebff','#799aff','#c772ff','#ff64bc','#ffaf67']
function trail(g,arr,color,opacity){
  if(arr.length<2)return
  g.lineJoin='round';g.lineCap='round'
  for(let k=-4;k<=4;k++){
    let v=k==0?0:k*.25
    g.globalAlpha=opacity*(k===0?.22:.49)
    g.beginPath()
    for(let i=0;i<arr.length;i++){
     const p=arr[i],a=p.a+v*.9,d=Math.sin(i*.19+p.t*1.5)*v*34
     let x=p.x+Math.cos(a)*d,y=p.y+Math.sin(a)*d
     if(i)g.lineTo(x,y);else g.moveTo(x,y)
    }
    paint(g,null,k===0?color:k===1?'#fff':hue[(k+6)%5],k===0?39:k===1?3:4.5)
  }
  g.globalAlpha=1
}
export const game={
 title:'指尖星河',coverText:'一划亮星河',bg:['#081736','#1e1056','#0a123c','#130639'],logo:['#893dcd','#2d6dbb','#fff9db','#a5f7ff'],ink:'#effaff',shade:'#151446',accent:'#92f6ff',buttonInk:'#132758',shadow:'#99eaff59',soft:'#434896',
 assets:['flare'],
 reset(n){
  this.level=n;this.done=false;this.free=false;this.count=0;this.curves=[];this.swirls=[];this.tint=0
  const points=maps[n].slice()
  const seen=new Set()
  this.stars=[]
  for(let p of points){if(seen.has(p[0]))break;seen.add(p[0]);this.stars.push({x:p[0],y:p[1],on:false})}
 },
 caption(){return ['夏夜风筝','仙后座','北斗七星'][this.level]},
 feedHint(){return '点亮星星，唤醒星河'},
 detailHint(){return '指尖划过每颗星'},
 ratio(){return this.count/this.stars.length},
 progress(){return this.free?'星河亮起，随心涂画':this.done?'星光已连成一线':(this.level+1)+' / 3  ·  点亮 '+this.count+' / '+this.stars.length},
 cta(){return this.free?'重新点亮':'下一组星星'},
 input(a,b,type){
  if(type==='tap'||type==='start'||!this.curves.length){
   this.curves.push({points:[],c:hue[(this.tint++)%5],t:0})
   if(this.curves.length>9)this.curves.shift()
   this.fx.cue(this.tint%3)
  }
  const q=this.curves[this.curves.length-1]
  samples(a,b,10,(x,y)=>{
   if(y<249||y>851)return
   const angle=Math.atan2(b.y-a.y,b.x-a.x)+Math.PI/2
   q.t=0;q.points.push({x,y,a:angle,t:0,u:0,v:0})
   if(q.points.length>70)q.points.shift()
   this.swirls.push({x,y,spin:this.tint%2?1:-1,t:0})
   if(this.swirls.length>8)this.swirls.shift()
   for(let p of this.stars)if(!p.on&&Math.hypot(x-p.x,y-p.y)<68){
    p.on=true;this.fx.cue(this.count%3);this.fx.vibrate();this.fx.burst(p.x,p.y,12,'#ffed94')
    if(++this.count===this.stars.length){
     this.done=true;this.free=this.level===2;this.fx.finish(this.level+1)
    }
   }
  })
 },
 tick(dt){
   for(let s of this.swirls)s.t+=dt
   this.swirls=this.swirls.filter(s=>s.t<1.45)
   for(let q of this.curves){
    q.t+=dt
    for(let p of q.points){
     p.t+=dt
     let u=Math.cos(p.y*.024+p.t*1.5)*24,v=-17+Math.sin(p.x*.029+p.t)*23
     for(let s of this.swirls){
      const x=p.x-s.x,y=p.y-s.y,m=8600*(1.45-s.t)*s.spin/(1000+x*x+y*y)
      u+=m*(-y+x*.18);v+=m*(x+y*.18)
     }
     p.u+=(clamp(u,-155,155)-p.u)*dt*5;p.v+=(clamp(v,-155,155)-p.v)*dt*5
     p.x=clamp(p.x+dt*p.u,30,607);p.y=clamp(p.y+dt*p.v,268,819)
    }
   }
   this.curves=this.curves.filter(q=>q.t<3.6)
   return true
 },
 paint(g,t){
   for(let k=0;k<2;k++){
    const arr=[]
    for(let i=0;i<70;i++){
     let a=i*.068+k*3.06+t*.112
     arr.push({x:320+Math.cos(a)*(286-i*.84),y:550+Math.sin(a*2)*159+Math.cos(a+1)*82,t:t*.34,a})
    }
    trail(g,arr,hue[k*2],.38)
   }
   for(let q of this.curves){
    let o=clamp(1-q.t/3.6,0,1)
    trail(g,q.points,q.c,o)
    for(let i=0;i<q.points.length;i+=3){
     const p=q.points[i]
     if(p.y>860||p.y<230)continue
     g.globalAlpha=o*.65;g.drawImage(this.art.flare,0,0,200,200,p.x-60,p.y-60,120,120)
     g.globalAlpha=o;star(g,p.x,p.y,4+i%6,q.c)
    }
    g.globalAlpha=1
   }
   const route=maps[this.level]
   for(let i=1;i<route.length;i++){
    const a=this.stars[i-1],b=this.stars.find(p=>p.x===route[i][0])
    if(a.on&&b.on){
     line(g,a.x,a.y,b.x,b.y,15,'#ffd66250');line(g,a.x,a.y,b.x,b.y,4,'#fff5a7')
    }else{
     const steps=Math.ceil(Math.hypot(a.x-b.x,a.y-b.y)/19)
     for(let j=1;j<steps;j++)circ(g,a.x+(b.x-a.x)*j/steps,a.y+(b.y-a.y)*j/steps,2.8,'#d0e9ffaf')
    }
   }
   for(let p of this.stars){
    const {x,y,on}=p,r=on?114:90+6*Math.sin(t*3+x)
    g.drawImage(this.art.flare,on?200:0,0,200,200,x-r,y-r,r*2,r*2)
    circ(g,x,y,on?36:31,on?'#ffbb43':'#3b3281',on?'#ffefae':'#9fe9ff',3)
    star(g,x,y,on?32:18,on?'#fffdeb':'#cbfaff')
    if(on)star(g,x+42,y-32,8,'#ffdc99')
   }
 },
 // BAKE
 artwork({make,ctx,save}){
  make(400,200);let g=ctx()
  for(let x of [100,300])circ(g,x,100,100,rad(g,x,100,100,...(x<200?['#cbfdff','#12bdff8f','#4072ff35','#3532ff00']:['#ffe992','#ff961fb0','#ff6d3d48','#ff595a00'])))
  save('flare')
 },
 cover(g){
  this.stars.forEach((p,i)=>p.on=i!==3)
  for(let j=0;j<2;j++){
   const points=[]
   for(let i=0;i<70;i++){
    let a=i*.06+j*.92
    points.push({x:321+Math.cos(a)*(310-i*.97),y:580+Math.sin(a*2+.84)*176+Math.cos(a*.5)*128,a,t:i/20})
   }
   this.curves.push({points,c:hue[2*j],t:0})
  }
  this.paint(g,2)
 }
 // END
}
