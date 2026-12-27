import {PI,T,circ,line,star,rad,lin,rect,oval,paint,samples,clamp} from '../shared/draw.js'
const centers=[[200,398],[450,531],[216,712]]
function groove(g,x,y,a,b){
 for(let k=0;k<4;k++){
  const r=75+k*10
  for(let j=0;j<3;j++){
   g.beginPath();g.arc(x,y+(j-1)*2,r,a,b)
   paint(g,null,['#fff6cf','#ad865c','#e8ca91'][j],[6,5,2][j])
  }
 }
}
function leaf(g,x,y,a,size){
 g.save();g.translate(x,y);g.rotate(a);g.scale(size,size)
 for(let i=-2;i<=2;i++){
  let b=i*.67
  oval(g,Math.sin(b)*11,-Math.cos(b)*11,4.5,13,b,i%2?'#d34816':'#f77923')
 }
 line(g,0,-2,0,11,2,'#8d3f22')
 g.restore()
}
function rake(g,path){
 if(!path.length)return
 g.lineJoin='round';g.lineCap='round'
 for(let q=-2;q<=2;q++){
  for(let k=0;k<2;k++){
   g.beginPath()
   for(let i=0;i<path.length;i++){
    let p=path[i],x=p.x+q*9*Math.cos(p.a),y=p.y+q*9*Math.sin(p.a)
    if(i)g.lineTo(x,y+k*2);else g.moveTo(x,y+k*2)
   }
   paint(g,null,k?'#b98e63':'#fffedf',k?3:6)
  }
 }
}
export const game={
 title:'一方小院',coverText:'耙沙绕石',bg:['#ffefc3','#f8efd9','#fbf2df','#ffe5b2'],logo:['#ba663e','#fff7d7','#273e37','#103f36'],ink:'#253e34',accent:'#b0381f',buttonInk:'#fff5d6',shade:'#ffffde',shadow:'#43291037',soft:'#fff4d5',
 assets:['rocks','garden'],
 reset(n){
  this.level=0;this.done=this.free=false;this.count=0;this.paths=[]
  this.stones=centers.map(([x,y])=>({x,y,steps:new Set(),ok:false}))
  this.held=null;this.lastStep=0
 },
 release(){this.held=null},
 caption(){return this.done?'晚风入院':'枯山水'},
 feedHint(){return '轻点石旁，耙出沙纹'},detailHint(){return '绕石划一圈，留下沙纹'},
 progress(){return this.done?'三处圆满，随心造景':'已绕石 '+this.count+' / 3'},
 cta(){return '重新铺沙'},
 ratio(){return this.stones.reduce((q,s)=>q+Math.min(s.steps.size,11),0)/33},
 input(a,b,type){
  if(type==='start'||type==='tap'){
   this.held=null;this.fx.cue(this.count%3)
  }
  samples(a,b,7,(x,y)=>{
   if(x<61||x>579||y<268||y>832)return
   const p=this.stones.find(s=>Math.hypot(x-s.x,y-s.y)<131)
   if(p&&!p.ok){
    this.held=null
    const prev=p.steps.size
    let i=Math.floor((Math.atan2(y-p.y,x-p.x)/T+1)*12)%12
    if(type==='tap'){
     if(p.steps.has(i))i=Array.from({length:12},(_,i)=>i).find(v=>!p.steps.has(v))
     for(let j=0;j<4;j++)p.steps.add((i+j)%12)
    }else{
     p.steps.add(i);p.steps.add((i+1)%12);p.steps.add((i+11)%12)
    }
    if(p.steps.size>prev&&p.steps.size%3===0)this.fx.cue(p.steps.size/3%3)
    if(p.steps.size>=11){
     p.ok=true;this.count++;this.fx.burst(p.x,p.y-29,9,'#ea7a1a');this.fx.finish(this.count)
     this.level=Math.min(2,this.count)
     if(this.count===3){this.done=true;this.free=true}
    }
   }else if(p&&Math.hypot(x-p.x,y-p.y)<62){
    this.held=null
    if(this.free&&(type==='tap'||type==='start')){p.dec=!p.dec;this.fx.burst(x,y,6,'#cd512b')}
   }else{
    if(!this.held||this.held.length>=98){
     this.held=[];this.paths.push(this.held);if(this.paths.length>32)this.paths.shift()
    }
    if(type==='tap'){for(let j=0;j<=15;j++){let d=j/15*PI-.2;this.held.push({x:clamp(x+Math.cos(d)*28,61,579),y:clamp(y+Math.sin(d)*24,266,833),a:d})}}
    else{
      const prev=this.held[this.held.length-1]
      const angle=Math.atan2(b.y-a.y,b.x-a.x)+PI/2
      if(!prev||Math.hypot(prev.x-x,prev.y-y)>4)this.held.push({x,y,a:angle})
      if(this.held.length===2)this.held[0].a=angle
    }
   }
  })
 },
 tick(){return false},
 paint(g){
  g.drawImage(this.art.garden,0,216,640,672)
  for(let p of this.paths)rake(g,p)
  this.stones.forEach(({x,y,steps,ok,dec},i)=>{
   if(ok)groove(g,x,y,0,T)
   else for(let j=0;j<12;j++){
     const a=j*T/12
     if(steps.has(j))groove(g,x,y,a,a+T/12+.01)
     else{g.beginPath();g.arc(x,y,93,a+.044,a+.47);paint(g,null,'#b56c42bd',4)}
   }
   g.drawImage(this.art.rocks,i*200,0,200,200,x-100,y-100,200,200)
   if(ok){leaf(g,x+40,y+28,.45,1.24);leaf(g,x+55,y+40,1.6,.82)}
   if(dec)leaf(g,x-68,y-25,-1,1.46)
  })
 },
 // BAKE
 artwork({make,ctx,save,rnd}){
  make(640,672,1.45);let g=ctx()
  rect(g,14,18,612,649,45,'#935d3c')
  rect(g,14,8,612,649,45,lin(g,0,0,640,600,'#b26a34','#d69051','#b16c43','#f6ca85'),'#734833',4)
  for(let i=0;i<4;i++)rect(g,17+i*4,12+i*4,606-i*8,640-i*8,43-i*4,null,i%2?'#ffe6a883':'#74342349',1.3)
  rect(g,33,26,574,611,28,lin(g,0,30,350,670,'#e7c78d','#ffedb9','#f9de9e'),'#773d27',5)
  for(let i=0;i<52;i++){
   g.beginPath()
   for(let x=48;x<595;x+=5)g.lineTo(x,49+i*11+Math.sin(x*.019+i*.17)*5)
   paint(g,null,'#b7875535',3)
  }
  for(let i=0;i<40500;i++){g.fillStyle=i%2?'#96572734':'#fffffaf0';g.fillRect(44+rnd()*549,39+rnd()*586,rnd()*2,1)}
  for(let p of [[501,82,-.4,1.65],[532,88,1.2,1.1],[486,496,.3,.8],[449,541,-.72,1.2],[391,577,1.3,.84],[85,290,2,.72]])leaf(g,...p)
  save('garden')
  make(600,200);g=ctx()
  for(let n=0;n<3;n++){
   g.save();g.translate(100+n*200,100);g.rotate([-.29,.73,-1.21][n])
   oval(g,3,12,69,54,0,'#82633858')
   for(let [x,y,r] of [[-39,32,21],[-57,12,16],[40,-26,13],[3,45,17]]){
    circ(g,x,y,r,'#556d28')
    for(let j=0;j<70;j++){
     let a=rnd()*T,d=r*rnd()
     circ(g,x+Math.sin(a)*d,y+Math.cos(a)*d,1+rnd()*4,['#8b962f','#a9ae33','#435b23','#c6c554'][j%4])
    }
   }
   g.beginPath();g.moveTo(-62,4);g.quadraticCurveTo(-62,-34,-19,-51)
   g.quadraticCurveTo(27,-68,60,-15);g.quadraticCurveTo(82,28,12,47);g.quadraticCurveTo(-48,62,-62,4)
   paint(g,rad(g,-24,-32,93,'#939b8a','#535a50','#303832','#1c2322'))
   oval(g,-15,-18,35,19,-.4,'#dfe6d21f')
   for(let i=0;i<520;i++){
    let a=rnd()*T,r=Math.sqrt(rnd())
    circ(g,Math.cos(a)*r*56,Math.sin(a)*r*43,rnd()*1.6,i%2?'#ffffff26':'#19242442')
   }
   g.restore()
  }
  save('rocks')
 },
 cover(g){
  this.stones.forEach(s=>s.ok=true)
  this.paths.push(Array.from({length:76},(_,i)=>({x:60+i*6.28,y:589+99*Math.sin(i*.078-2)+.97*i,a:PI/2+Math.cos(i*.078-2)*.73})))
  this.paint(g)
 }
 // END
}
