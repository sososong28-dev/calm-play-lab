import {PI,T,rect,star,oval,circ,line,paint,lin,rad,samples} from '../shared/draw.js'

const N=6,PITCH=94,CX=85,CY=315,SIDE=224
const goal=[42,54,66]
const flavors=[
 ['#ffdfd9','#ff8295','#ff3766','#c11a60','#94144b'],
 ['#fffdb8','#ffda49','#ff9e13','#e55c21','#ab3f20'],
 ['#dcffff','#73e7ff','#25b4ff','#2364cf','#36349e'],
 ['#ffecff','#d6a0ff','#ae62fa','#7831cd','#612287'],
 ['#f5ffb3','#90ee9a','#2ed5a2','#18958c','#0e726c']
]
const X=i=>CX+(i%N)*PITCH,Y=i=>CY+Math.floor(i/N)*PITCH

// BAKE
function face(g,k){
 const ink='#46203f'
 for(const side of [-1,1]){
  const x=side*29
  oval(g,side*43,28,14,7,side*.1,k===0?'#ea1648ad':'#ff5277a8')
  line(g,side*40,26,side*44,24,2.5,'#fff7e990')
  if(k===1||(k===3&&side===1)){
   g.beginPath();g.moveTo(x-10,9);g.quadraticCurveTo(x,-6,x+10,9);paint(g,null,ink,7)
  }else if(k===4){
   g.beginPath();g.moveTo(x-10,1);g.quadraticCurveTo(x,14,x+10,1);paint(g,null,ink,6)
  }else{
   oval(g,x,5,9,12,0,ink)
   circ(g,x-2,0,3.3,'#fff')
   circ(g,x+3,9,1.7,'#ffeaf4')
  }
 }
 if(k===0||k===1){
  g.beginPath();g.moveTo(-13,17);g.quadraticCurveTo(0,19,13,17);g.bezierCurveTo(11,42,-11,42,-13,17)
  paint(g,ink,ink,3);oval(g,0,29,7,4,0,'#ff7485')
 }else if(k===2){
  oval(g,0,21,7,9,0,ink);oval(g,1,25,4,2,0,'#ff9096')
 }else{
  g.beginPath();g.moveTo(-14,16);g.quadraticCurveTo(-9,29,0,18);g.quadraticCurveTo(9,29,14,16);paint(g,null,ink,5.5)
 }
}
function sweet(g,k){
 const [milk,light,main,dark,rim]=flavors[k]
 g.save()
 g.lineCap='round';g.lineJoin='round'
 oval(g,0,81,79,14,0,'#98447332')
 // Ears and leafy caps remain distinct even at phone resolution.
 for(let side of [-1,1]){
  g.save();g.scale(side,1)
  if(k===0||k===2){
   const x=k===0?55:34,rx=k===0?29:20,y=k===0?-49:-55,ry=k===0?29:35
   oval(g,x,y,rx,ry,.28,lin(g,x,y-ry,x,y,light,main,dark),dark,3)
   oval(g,x,y-1,rx*.58,ry*.6,.28,milk+'ae')
   oval(g,x-5,y-ry*.71,9,4,-.45,'#ffffffb8')
  }else if(k===1){
   g.beginPath();g.moveTo(23,-45);g.quadraticCurveTo(69,-100,74,-75);g.lineTo(77,-13);g.closePath()
   paint(g,lin(g,56,-79,60,-25,milk,light,dark),dark,3)
   g.beginPath();g.moveTo(39,-43);g.lineTo(65,-68);g.lineTo(67,-36);paint(g,'#ff8061')
  }else if(k===4){
   oval(g,17,-66,15,29,side===1?.82:1.14,lin(g,8,-82,22,-60,milk,main,dark),dark,3)
  }
  g.restore()
 }
 const r=[60,45,66,80,44][k],top=k===3?-70:-60
 rect(g,-85,top+6,170,78-top,r,lin(g,0,top,0,86,dark,rim,dark),rim,3)
 rect(g,-85,top,170,75-top,r,lin(g,0,top,0,75,milk,light,main,dark,main),dark,3)
 rect(g,-78,top+5,156,66-top,r-6,rad(g,-17,top+20,142,light,main,dark,light))
 rect(g,-76,top+6,152,63-top,r-9,lin(g,0,top+6,0,69,milk+'d4',light+'54',main+'05',milk+'94'))
 oval(g,-5,53,45,12,0,rad(g,-6,60,43,milk+'85',milk+'00'))
 g.beginPath();g.moveTo(-71,-17);g.quadraticCurveTo(-67,top+6,-12,top+11);g.quadraticCurveTo(38,top+3,55,-31);g.quadraticCurveTo(2,-10,-71,-17)
 paint(g,lin(g,0,top,0,-16,'#ffffff94','#ffffff02'))
 oval(g,-37,top+22,21,8,-.38,'#ffffffee')
 circ(g,-62,-17,6,'#fff')
 oval(g,59,38,11,5,-.83,'#ffffff86')
 circ(g,43,51,3.5,milk)
 if(k===3)star(g,44,-38,12,'#fff')
 if(k===1)for(let i=-1;i<=1;i++)oval(g,i*12,-42,3.5,8,.22*i,dark+'9a')
 face(g,k)
 g.restore()
}
function tray(g){
 rect(g,17,249,606,618,69,'#91446c49')
 rect(g,17,240,606,616,69,lin(g,0,240,0,856,'#fffaf5','#ffb999','#f88f81'),'#fffdf4',5)
 rect(g,25,246,590,598,61,'#fff1d7','#ffeac9',4)
 rect(g,33,258,574,578,50,lin(g,0,258,0,837,'#e69b9c','#fdd5be','#ffdec7'),'#e49d91',3)
 for(let i=0;i<N*N;i++)rect(g,X(i)-43,Y(i)-43,86,88,30,'#b9476126','#ffeed29c',2)
 for(let i=0;i<11;i++){
  line(g,75+i*48,251,88+i*48,251,5,i%2?'#ffd2be':'#fff')
  line(g,72+i*48,847,85+i*48,847,5,i%2?'#fff8dd':'#ffcfad')
 }
}
// END

export const game={
 centered:true,
 title:'果冻消消乐',assets:['candy','tray'],coverText:'指尖连爆',
 bg:['#ffe2c8','#fff5dc','#ccf7e6','#91dfdc'],logo:['#962458','#fffaff','#ff8d60','#ed2376'],
 ink:'#6c2d49',accent:'#ce2766',buttonInk:'#fff',soft:'#fff4eb',shadow:'#a9306b3d',shade:'#ffffffae',
 reset(n){
  this.level=n;this.done=false;this.count=0;this.seed=8519+n*485;this.drops=[];this.held=false
  const patterns=[
   ['002211','000211','300122','331122','113330','112200'],
   ['114402','134002','332211','202431','000433','441132'],
   ['220044','410423','410223','332112','102430','114400']
  ]
  this.cells=patterns[n].join('').split('').map(v=>({k:+v,fall:0}))
 },
 caption(){return ['草莓奶冻','蜜桃派对','缤纷糖罐'][this.level]},
 feedHint(){return '点果冻，同色一起消'},
 detailHint(){return '滑过果冻，连爆一大片'},
 ratio(){return this.count/goal[this.level]},
 progress(){return this.done?'收好 '+goal[this.level]+' 颗果冻啦':(this.level+1)+' / 3  ·  还差 '+(goal[this.level]-this.count)+' 颗'},
 cta(){return this.level===2?'再来一轮':'下一盒'},
 // Freeze the grid during a stroke so every jelly touched stays under the finger.
 pop(i){
  const cells=this.cells,first=cells[i]
  if(!first||this.done)return
  const group=[i],k=first.k
  cells[i]=null
  for(let n=0;n<group.length;n++){
   const j=group[n]
   for(const u of [j-N,j+N,j%N?j-1:-1,j%N<N-1?j+1:-1]){
    if(cells[u]?.k===k){group.push(u);cells[u]=null}
   }
   this.drops.push({i:j,k,t:0})
   if(n<6)this.fx.burst(X(j),Y(j),4,flavors[k][1])
  }
  this.fx.cue(Math.min(group.length-1,2))
  this.count=Math.min(goal[this.level],this.count+group.length)
  if(this.count>=goal[this.level]){
   this.done=true;this.fx.finish(this.level+1);this.settle()
  }
 },
 settle(){
  const c=this.cells
  for(let x=0;x<N;x++){
   let dest=(N-1)*N+x
   for(let i=dest;i>=0;i-=N){
    if(!c[i])continue
    const item=c[i];item.fall+=(dest-i)/N
    c[dest]=item;dest-=N
   }
   const fall=1+Math.floor(dest/N)
   for(;dest>=0;dest-=N){
    this.seed=(Math.imul(this.seed,1664525)+1013904223)>>>0
    const r=this.seed/4294967296,neighbor=c[dest+N]
    let k=Math.floor(r*(this.level?5:4))
    if(neighbor&&r<.18)k=neighbor.k
    c[dest]={k,fall}
   }
  }
  this.held=false
 },
 input(a,b,type){
  if(type==='tap'||type==='start')this.held=false
  samples(a,b,22,(x,y)=>{
   const col=Math.round((x-CX)/PITCH),row=Math.round((y-CY)/PITCH)
   if(col<0||row<0||col>=N||row>=N||this.done)return
   if(!this.held){this.held=true;this.fx.vibrate()}
   this.pop(row*N+col)
  })
  if(type==='tap'||type==='end')this.release()
 },
 release(){if(this.held)this.settle()},
 tick(dt){
  let moving=false
  for(const p of this.drops)p.t+=dt
  if(this.drops.length)this.drops=this.drops.filter(p=>p.t<.22)
  for(const item of this.cells)if(item&&item.fall>0){
   item.fall=Math.max(0,item.fall-dt*(9+item.fall*5));moving=true
  }
  return moving||this.drops.length>0
 },
 paint(g){
  g.drawImage(this.art.tray,0,225,640,648)
  const draw=(k,x,y,w,h)=>{
   const top=y-h/2,cut=Math.max(0,260-top)
   if(h<=cut)return
   const source=SIDE*cut/h
   g.drawImage(this.art.candy,k*SIDE,source,SIDE,SIDE-source,x-w/2,top+cut,w,h-cut)
  }
  g.save()
  for(let i=0;i<this.cells.length;i++){
   const p=this.cells[i]
   if(!p)continue
   const y=Y(i)-PITCH*p.fall
   if(y<204)continue
   const squash=p.fall>1?0:Math.sin(p.fall*PI)*9
   draw(p.k,X(i),y,114-squash,114+squash)
  }
  for(const p of this.drops){
   const a=p.t/.22,b=114*(1-a*a)
   g.globalAlpha=1-a*a
   draw(p.k,X(p.i),Y(p.i)-13*Math.sin(a*PI),b*(1+.22*Math.sin(a*T)),b)
  }
  g.restore()
 },
 // BAKE
 artwork({make,ctx,save}){
  make(SIDE*5,SIDE)
  for(let k=0;k<5;k++){
   const g=ctx();g.save();g.translate(SIDE*(k+.5),SIDE/2);sweet(g,k);g.restore()
  }
  save('candy')
  make(640,648,1.5)
  const g=ctx();g.translate(0,-225);tray(g);save('tray')
 },
 cover(g){this.paint(g)}
 // END
}
