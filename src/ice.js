import {T,PI,circ,oval,line,star,paint,rad,lin,samples,clamp} from '../shared/draw.js'

const side=552,left=44,top=274,chip=160,animals=['小企鹅','小狐狸','小鲸鱼']
function polygon(g,v,c,s,w){
 g.beginPath()
 for(let i=0;i<v.length;i++){const [x,y]=v[i];if(i)g.lineTo(x,y);else g.moveTo(x,y)}
 g.closePath();paint(g,c,s,w)
}
// BAKE
function shape(g,c,...v){
 g.beginPath();g.moveTo(...v.shift())
 for(const args of v){
  if(args.length===6)g.bezierCurveTo(...args)
  else if(args.length===4)g.quadraticCurveTo(...args)
  else g.lineTo(...args)
 }
 g.closePath();paint(g,c)
}
function eye(g,x,y,r){
 oval(g,x,y,r,r*1.22,0,'#182542','#f8fbff',2)
 oval(g,x+2,y+r*.49,r*.73,r*.51,0,'#344572')
 circ(g,x-r*.31,y-r*.45,r*.34,'#fff')
 circ(g,x+r*.27,y+r*.28,r*.15,'#d4feff')
}
function blush(g,x,y,w){
 oval(g,x,y,w,w*.46,0,'#ff8b91b8')
 for(let j=-1;j<=1;j++)line(g,x+j*10-3,y+4,x+j*10+2,y-4,3,'#ffdde5')
}
function reflect(g,fn){
 for(let sign of [1,-1]){g.save();g.scale(sign,1);fn();g.restore()}
}
function scarf(g,y,c,d){
 g.save();g.translate(0,y)
 g.save();g.translate(70,4);g.rotate(-.33)
 for(let i=-2;i<=2;i++)line(g,i*11,81,i*11,104,7,c)
 shape(g,lin(g,-35,40,35,40,d,c,d),[-26,0],[31,0],[23,54,36,81],[8,97,-24,88],[-38,23,-26,0])
 for(let k of [55,68])line(g,-23,k,25,k-3,7,'#ffe6ae')
 g.restore()
 shape(g,lin(g,0,-22,0,47,d,c,c,d),[-142,-18],[-106,-39,0,8,137,-18],[159,-15,162,13,129,26],[77,47,-88,57,-140,21],[-155,11,-160,-7,-142,-18])
 shape(g,'#ffffff63',[-129,-9],[-10,17,97,-3,121,-7],[72,14,-86,24,-129,-9])
 g.restore()
}
function penguin(g){
 const midnight=rad(g,-64,-121,273,'#458dd1','#28518a','#152c5f')
 reflect(g,()=>{
   oval(g,84,199,58,32,-.18,lin(g,0,175,0,228,'#ffd45b','#ff842d'))
   oval(g,162,76,42,91,-.48,lin(g,0,0,0,158,'#37619c','#172853'))
   oval(g,174,75,12,37,-.46,'#80dcff3d')
 })
 oval(g,0,53,164,160,0,midnight)
 oval(g,0,92,134,119,0,rad(g,-31,77,146,'#fff','#fff9e5','#b5daff'))
 oval(g,0,-61,182,147,0,midnight)
 reflect(g,()=>{
   shape(g,lin(g,0,-151,0,90,'#ebf9ff','#fffdf2','#fff2db'),[-1,-86],[32,-182,151,-122,152,-23],[157,32,81,75,-1,72])
   blush(g,98,1,28);eye(g,73,-35,19)
 })
 shape(g,'#dd5b23',[-32,-9],[0,43,32,-9],[0,-35,-32,-9])
 shape(g,lin(g,0,-26,0,2,'#ffef91','#ffac24'),[-33,-9],[-21,-35,22,-35,33,-9],[7,4,-7,4,-33,-9])
 scarf(g,58,'#fd5b50','#ba253e')
 g.save();g.rotate(-.14)
 shape(g,lin(g,-153,-184,145,-184,'#f65349','#ff9458','#de2541'),[-135,-149],[-99,-246,40,-266,103,-193],[119,-175,130,-154,139,-128],[-15,-154,-135,-149])
 for(let x=-100;x<=100;x+=26){
   g.beginPath();g.moveTo(x,-152);g.quadraticCurveTo(x*.87,-193,x*.51,-217);paint(g,null,'#ba293838',6)
 }
 shape(g,lin(g,0,-180,0,-110,'#fff8db','#fff5e1','#d6eaff'),[-142,-149],[-68,-185,44,-176,142,-143],[168,-132,151,-90,130,-99],[29,-129,-63,-135,-132,-105],[-161,-100,-166,-134,-142,-149])
 circ(g,-38,-223,33,rad(g,-47,-236,42,'#fff','#fff4dd','#bce3ff'))
 g.restore()
}
function fox(g){
 const fur=rad(g,-48,-113,268,'#ffda76','#ff9346','#dc492d'),snow=lin(g,0,-32,0,131,'#fffdf1','#ffeac8')
 shape(g,fur,[64,175],[160,65,224,76,205,-32],[290,32,265,208,95,202])
 shape(g,snow,[202,-33],[251,2,259,47,254,78],[240,57],[238,77],[216,56],[202,69],[182,56],[213,15,202,-33])
 oval(g,0,83,134,134,0,fur)
 oval(g,0,126,84,85,0,snow)
 reflect(g,()=>{
  oval(g,85,187,52,38,.14,'#8d4138')
  oval(g,84,183,46,28,.14,'#bc5837')
  shape(g,fur,[51,-135],[105,-209,150,-241,168,-229],[185,-204,178,-91,149,-48])
  shape(g,'#964643',[97,-148],[130,-191,149,-207,155,-205],[160,-183,158,-133,141,-100])
  shape(g,'#ffb495',[118,-139],[151,-184],[154,-159,151,-139,139,-110])
 })
 shape(g,fur,[-187,-14],[-160,-142,-119,-170,0,-173],[119,-170,160,-142,187,-14],[172,109,-172,109,-187,-14])
 reflect(g,()=>{
   shape(g,snow,[-1,16],[72,-31,131,0,190,-35],[184,-6,172,3],[196,0],[169,28,173,32],[185,30],[155,66,76,84,-1,78])
   eye(g,75,-26,19);blush(g,113,11,30)
   oval(g,70,-70,17,6,-.15,'#fff2b9')
   g.beginPath();g.moveTo(0,29);g.quadraticCurveTo(12,47,27,33);paint(g,null,'#6e3c37',4)
 })
 shape(g,'#44293c',[-20,13],[-22,0,22,0,20,13],[14,32,-1,33,0,33],[-12,31,-19,21,-20,13])
 oval(g,-6,12,7,3,-.1,'#fff8')
 scarf(g,78,'#18c8bc','#0a788b')
}
function whale(g){
 g.save();g.rotate(-.12)
 const blue=rad(g,-85,-51,284,'#65e2ff','#348ddb','#4844b4')
 shape(g,blue,[94,46],[187,16,188,-50,178,-80],[208,-83,225,-58,219,-10],[222,96,137,149,40,155])
 shape(g,blue,[184,-54],[143,-65,130,-108,143,-153],[188,-139,207,-117,199,-70],[206,-110,239,-106,262,-102],[247,-60,229,-41,184,-54])
 oval(g,-44,31,189,147,0,blue)
 shape(g,lin(g,0,61,0,177,'#ffffff','#c4f9ff','#9acfff'),[-225,73],[-153,123,-34,78,23,97],[104,119,154,76,178,67],[111,204,-175,245,-225,73])
 oval(g,114,103,39,73,-.82,lin(g,0,44,0,173,'#2a69bd','#2dbee5','#2d5cbb'))
 oval(g,102,95,10,38,-.83,'#d5ffff80')
 for(let [x,y,w] of [[-110,-62,40],[-158,-44,11],[52,-52,13],[74,-26,8],[97,-12,10]])oval(g,x,y,w,w*.52,x<0?-.38:.46,'#c3faff99')
 for(let x of [-166,-7]){eye(g,x,30,18);blush(g,x+(x<-50?-11:11),65,25)}
 g.beginPath();g.moveTo(-113,51);g.quadraticCurveTo(-87,77,-62,51);paint(g,null,'#183878',7)
 for(let [x,y,d] of [[-147,-154,-.9],[-59,-204,0],[33,-164,.9]]){
   g.save();g.translate(x,y);g.rotate(d)
   shape(g,lin(g,0,-30,0,32,'#fff','#48d5f3','#218cd9'),[0,40],[-46,-18,-15,-35,0,-35],[18,-35,38,-19,0,40])
   oval(g,-9,-19,7,10,.3,'#fff');g.restore()
 }
 g.restore()
}
function pet(g,n){
 oval(g,0,258,277,45,0,rad(g,0,256,280,'#235f93a0','#4492c50a'))
 oval(g,0,245,260,40,0,'#54b7df')
 oval(g,0,232,264,39,0,lin(g,0,196,0,274,'#b4e8ff','#fff','#c5faff'))
 oval(g,0,229,158,23,0,'#4288c246')
 for(let [x,y,r] of [[-209,-157,17],[212,-166,22],[229,-206,8],[-240,135,15],[174,188,12]]){
   star(g,x,y,r+5,'#fff');star(g,x,y,r,'#ffcb44')
 }
 g.lineCap='round'
 ;[penguin,fox,whale][n](g)
}
function pane(g,x,y,i,j,n,idx){
 const v=(a,b)=>[(a-i)*128+(a===0||a===n?0:Math.sin(49*a+32*b)*13),(b-j)*128+(b===0||b===n?0:Math.sin(23*b+7*a)*12)]
 const pts=[v(i,j),v(i+1,j),v(i+1,j+1),v(i,j+1)],p=[]
 for(let k=0;k<4;k++){
  const [u,v]=pts[k],corner=(u===0||u===128)&&(v===0||v===128)
  if(!corner)p.push(pts[k])
  else for(const a of [pts[(k+3)%4],pts[(k+1)%4]])p.push([u+(a[0]-u)*.27,v+(a[1]-v)*.27])
 }
 g.save();g.translate(x+16,y+16);g.lineJoin='round'
 polygon(g,p,lin(g,0,0,34,131,'#f0ffff93','#67d9ff68','#208fd388'),'#1677b7b0',4)
 let mid=[63+Math.cos(idx*5)*17,59+Math.sin(idx)*19]
 const inner=p.map(([u,v])=>[u*.72+mid[0]*.28,v*.72+mid[1]*.28])
 for(let a=0;a<p.length;a++){
   let b=(a+1)%p.length
   polygon(g,[p[a],p[b],inner[b],inner[a]],['#ffffffaf','#b8fbff55','#047bcd48','#c8ffff7c'][a%4])
   polygon(g,[inner[a],inner[b],mid],['#ffffff24','#fff0','#1365de18','#ffffff44'][(a+idx)%4])
 }
 polygon(g,p,null,'#e4ffffce',1.7)
 line(g,inner[0][0],inner[0][1],inner[1][0],inner[1][1],2.5,'#ffffffba')
 if(idx%3===1)star(g,32,36,12,'#fff')
 for(let k=0;k<3;k++)circ(g,88+Math.sin(idx+k*5)*11,86+k*8,1.5+((k+idx)%4),'#ebffff91','#fff',.8)
 g.restore()
}
// END
export const game={
 centered:true,
 title:'咔嚓碎冰',coverText:'敲冰救伙伴',bg:['#78c5f3','#d5fbff','#a7e4ff','#d3f4ff'],logo:['#144474','#fff','#56dbff','#0877c5'],ink:'#103e67',accent:'#086397',buttonInk:'#ffffff',shadow:'#174e8466',soft:'#ebffff',shade:'#ffffffca',
 assets:['friends','frost'],
 reset(n){
  this.level=n;this.done=false;this.count=0;this.spray=[];this.bounce=0;this.cells=[]
  this.cols=n+4;this.size=side/this.cols
  for(let i=0;i<this.cols**2;i++)this.cells.push({x:left+(i%this.cols+.5)*this.size,y:top+(Math.floor(i/this.cols)+.5)*this.size,id:[0,16,41][n]+i,solid:true})
 },
 caption(){return ['冰湖小企鹅','雪原小狐狸','深海小鲸鱼'][this.level]},
 progress(){return this.done?animals[this.level]+'获救啦':(this.level+1)+' / 3  ·  还剩 '+(this.cells.length-this.count)+' 块冰'},
 feedHint(){return '点冰块，救出'+animals[this.level]},detailHint(){return '沿冰缝滑，两边一起碎'},
 cta(){return this.level===2?'再救一次':'下一位伙伴'},
 ratio(){return this.count/this.cells.length},
 input(a,b){
  samples(a,b,21,(x,y)=>{
    if(this.done||x<left-20||x>left+side+20||y<top-20||y>top+side+20)return
    const pos=(v,start)=>clamp(Math.floor((v-start)/this.size),0,this.cols-1)
    // A fingertip has area. Sliding along a seam touches both exposed edges.
    const r=Math.min(this.size*.23,26)
    for(let j=pos(y-r,top);j<=pos(y+r,top);j++)for(let i=pos(x-r,left);i<=pos(x+r,left);i++){
     const c=this.cells[i+j*this.cols]
     const dx=Math.max(0,Math.abs(c.x-x)-this.size/2),dy=Math.max(0,Math.abs(c.y-y)-this.size/2)
     if(c.solid&&dx*dx+dy*dy<=r*r)this.crack(c)
    }
  })
 },
 crack(c){
    c.solid=false;this.count++
    this.fx.burst(c.x,c.y,5,'#fff');this.fx.vibrate();this.fx.cue(c.id%3)
    for(let i=0;i<7;i++){
     const ang=T*(i+Math.random()*.45)/7,speed=114+Math.random()*183
     this.spray.push({x:c.x,y:c.y,vx:Math.cos(ang)*speed,vy:Math.sin(ang)*speed-122,ang,r:this.size*(.09+.11*Math.random()),t:0})
    }
    if(this.spray.length>35)this.spray.splice(0,this.spray.length-35)
    if(this.count===this.cells.length){this.bounce=.64;this.done=true;this.fx.finish(this.level+1)}
 },
 tick(dt){
  const active=this.spray.length>0||this.bounce>0
  this.bounce=Math.max(0,this.bounce-dt)
  for(let p of this.spray){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=1040*dt;p.ang+=dt*8;p.t+=dt}
  if(this.spray.length)this.spray=this.spray.filter(p=>p.t<.415)
  return active
 },
 paint(g){
  const dy=24*Math.sin(PI*this.bounce/.64)
  g.drawImage(this.art.friends,600*this.level,0,600,600,20,250-dy,600,600)
  const w=this.size/128
  for(const c of this.cells)if(c.solid){
   g.drawImage(this.art.frost,c.id%11*chip,Math.floor(c.id/11)*chip,chip,chip,c.x-w*80,c.y-w*80,w*chip,w*chip)
  }
  for(const p of this.spray){
   g.save();g.translate(p.x,p.y);g.rotate(p.ang);let r=p.r*(1-p.t/.415)
   polygon(g,[[-r,0],[-r*.38,-r],[r,r*.12],[0,r*.69]],'#80e7ff','#fff',2)
   polygon(g,[[-r,0],[-r*.38,-r],[r,r*.12]],'#d7ffff')
   g.restore()
  }
 },
 // BAKE
 artwork({make,ctx,save}){
  make(1800,600);let g=ctx()
  for(let i=0;i<3;i++){g.save();g.translate(300+i*600,300);pet(g,i);g.restore()}
  save('friends')
  make(11*chip,7*chip);g=ctx()
  let id=0
  for(let n=4;n<=6;n++)for(let j=0;j<n;j++)for(let i=0;i<n;i++){
   pane(g,id%11*chip,Math.floor(id/11)*chip,i,j,n,id);id++
  }
  save('frost')
 },
 // END
}
