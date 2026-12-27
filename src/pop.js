import {T,PI,circ,rect,line,oval,star,rad,lin,samples,paint} from '../shared/draw.js'
const hue=[['#ffaad7','#fa4f9f','#b42388'],['#ffed86','#ffac39','#e96634'],['#78f5fc','#25badf','#2662c5'],['#d3bfff','#9a74ed','#6938b0'],['#99ffe0','#26ce9d','#1394ac']]
// BAKE
function bead(g,x,y,r,k,popped,magic){
 const [light,base,dark]=hue[k]
 g.save();g.translate(x,y);g.scale(r/64,r/64)
 circ(g,0,3,65,'#ffffffbb')
 circ(g,0,0,63,lin(g,0,-63,0,63,dark,light), '#72499444',2)
 if(popped){
   circ(g,0,1,59,rad(g,12,19,83,'#fff9fada',light+'cc',dark+'bb'))
   for(let j=0;j<9;j++){
    g.rotate(T/9);g.beginPath();g.moveTo(-16,-51);g.lineTo(3,-22-j%3*5);g.lineTo(12,-43);paint(g,j%2?'#ffffff76':dark+'28')
   }
   oval(g,8,17,23,12,-.4,'#ffffff84')
 }else{
   circ(g,0,3,57,dark)
   circ(g,-1,-2,57,rad(g,-12,-26,81,'#fffaff',light,base,dark))
   circ(g,0,0,55,rad(g,10,24,68,light+'bf','#ffffff00'))
   g.beginPath();g.arc(0,0,49,.46,2.02);g.lineCap='round';paint(g,null,light,5)
   oval(g,-22,-33,19,8,-.61,'#fff')
   circ(g,-40,-12,5,'#ffffffdf');oval(g,34,25,9,4,-.99,'#ffffff9c')
   if(magic){star(g,2,4,31,dark);star(g,2,1,27,'#fffde6');star(g,26,-22,8,'#fff')}
 }
 g.restore()
}
// END
export const game={
 assets:["gel"],
 title:'无限泡泡纸',coverText:'一戳连爆',bg:['#a5ddff','#e4d8ff','#fdd1f1','#ffadb8'],logo:['#582481','#fff','#ff76ca','#df3290'],ink:'#502560',accent:'#b82682',buttonInk:'#fff',shadow:'#63378540',soft:'#fff7fd',shade:'#ffffffa0',
 reset(n){
   this.level=n;this.done=false;this.cells=[];this.count=0
   let cols=[4,4,5][n],rows=[4,5,6][n],d=Math.min(572/cols,618/rows)
   for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
    let x=320+d*(i-(cols-1)/2),y=551+d*(j-(rows-1)/2)
    let h=Math.floor(j*3/rows),m=j===Math.ceil(h*rows/3)&&i===[1,cols-1,0][h]
    this.cells.push({x,y,h,r:d*.457,k:(h+n*2)%5,star:m,on:true,t:0})
   }
 },
 caption(){return ['桃子汽水','薄荷软糖','海盐冰沙'][this.level]},
 feedHint(){return '点泡泡，星星能连爆'},detailHint(){return '滑动连戳，星星爆一片'},
 ratio(){return this.count/this.cells.length},progress(){return this.done?'第 '+(this.level+1)+' 张全戳完啦':(this.level+1)+' / 3  ·  还剩 '+(this.cells.length-this.count)+' 颗'},
 cta(){return this.level===2?'再来三张':'换下一张'},
 pop(p,delay){
   if(!p.on)return
   p.on=false;p.t=.26+delay;this.count++
 },
 input(a,b){
  samples(a,b,24,(x,y)=>{
   const c=this.cells.find(p=>p.on&&Math.hypot(p.x-x,p.y-y)<p.r*1.11)
   if(!c)return
   this.fx.burst(c.x,c.y,8);this.fx.vibrate();this.fx.cue(c.h)
   this.pop(c,0)
   if(c.star)for(let p of this.cells)if(p.h===c.h)this.pop(p,Math.hypot(p.x-c.x,p.y-c.y)*.00051)
   if(this.count===this.cells.length&&!this.done){this.done=true;this.fx.finish(this.level+1)}
  })
 },
 tick(dt){
   let on=false
   for(let c of this.cells)if(c.t>0){let t=c.t;c.t-=dt;on=true;if(t>.26&&c.t<=.26){this.fx.burst(c.x,c.y,4);this.fx.cue(c.k%3)}}
   return on
 },
 paint(g,t){
   let h=this.cells[0].y-this.cells[0].r-21
   rect(g,17,h+9,606,1102-2*h,59,'#af5d9d6b')
   rect(g,17,h,606,1102-2*h,59,'#fff6fc','#fff',6)
   for(let c of this.cells){
    const r=c.r*(c.t>0&&c.t<.26?1-.24*Math.sin(c.t/.26*PI):1)
    g.drawImage(this.art.gel,212*c.k,212*(!c.on&&c.t<=.26?2:c.star?1:0),212,212,c.x-r*1.09,c.y-r*1.09,r*2.18,r*2.18)
   }
 },
 // BAKE
 artwork({make,ctx,save}){
  make(1060,636);let g=ctx()
  for(let i=0;i<5;i++)for(let j=0;j<3;j++)bead(g,106+212*i,106+212*j,96,i,j===2,j===1)
  save('gel')
 },
 cover(g){
  this.cells[0].on=false;this.cells[6].on=false;this.cells[13].on=false
  this.paint(g,0)
  for(let [x,y,r] of [[34,315,21],[456,410,27],[622,706,23],[461,465,11]]){star(g,x,y,r+4,'#fff');star(g,x,y,r,'#ffe95b')}
 }
 // END
}
