import {T,PI,circ,rect,oval,star,line,lin,rad,paint,clamp,samples} from '../shared/draw.js'
const X=56,Y=265,W=528,H=564,cell=4,cols=W/cell,rows=H/cell
// BAKE
function outline(g,c,b,w,...p){
 g.beginPath();g.moveTo(...p[0])
 for(let a of p.slice(1))if(a.length===2)g.lineTo(...a);else if(a.length===4)g.quadraticCurveTo(...a);else g.bezierCurveTo(...a)
 g.closePath();paint(g,c,b,w)
}
function pet(g,i){
 const bunny=i===1,pup=i===2,ink=['#7a3624','#965567','#61382c'][i],fur=['#fda14b','#fff2d8','#da823d'][i],rim=['#cf5f20','#e7b39b','#99452c'][i],pink='#ff9c99',milk='#fff4d9'
 const furLight=lin(g,0,-142,0,128,milk,fur,fur,rim)
 oval(g,0,212,192,157,0,furLight,ink,6)
 oval(g,0,199,108,132,0,milk)
 for(let s of [-1,1]){
  g.save();g.scale(s,1)
  if(bunny){
   oval(g,84,-147,54,142,.32,furLight,ink,6)
   oval(g,86,-154,28,110,.32,pink)
  }else{
   outline(g,furLight,ink,6,[43,-107],[89,-167,154,-197,165,-178],[181,-131,185,-75,156,-19])
   outline(g,pink,rim,4,[79,-96],[114,-136,148,-158],[168,-97,147,-55])
  }
  g.restore()
 }
 oval(g,0,0,189,150,0,furLight,ink,6)
 if(!bunny&&!pup){
  for(let s of [-1,0,1]){
   let x=s*54,y=-144+Math.abs(s)*7
   outline(g,'#d86223',null,0,[x-19,y],[x,y-5,x+18,y],[x*.89,-72,x*.79,-72],[x*.79,-72,x-19,y])
  }
 }
 for(let s of [-1,1]){
  g.save();g.scale(s,1)
  if(pup)oval(g,75,-67,27,13,-.24,milk)
  if(!bunny&&!pup)for(let j=0;j<2;j++)outline(g,'#db6923',null,0,[180,-43+j*31],[128,-24+j*31],[184,-21+j*31])
  oval(g,72,92,85,50,-.36,milk)
  oval(g,45,61,54,45,.1,milk)
  oval(g,124,47,29,15,.04,'#fe7377a1')
  if(!bunny)for(let j=0;j<3;j++)line(g,123,70+j*10,219,54+j*29,4,'#ffe5bd')
  const x=76,y=1
  oval(g,x,y,39,47,0,'#fff9df',ink,4)
  oval(g,x-4,y,33,42,0,lin(g,0,-8,0,42,'#292033',['#7ba544','#a15b3f','#b66833'][i]),'#402432',3)
  oval(g,x-6,y-6,23,34,0,'#251735')
  circ(g,x-14,y-18,11,'#fff')
  circ(g,x+11,y+8,5,'#fff6f3')
  g.restore()
 }
 outline(g,pup?'#492731':'#ff8581',ink,3,[-17,46],[-19,35,18,35,17,46],[11,63,-2,67],[-13,59,-17,46])
 outline(g,'#ff94a3',ink,4,[-17,77],[0,66,17,77],[12,109,-11,110,-17,77])
 for(let s of [-1,1]){
  g.beginPath();g.moveTo(0,59);g.quadraticCurveTo(10*s,84,38*s,70);paint(g,null,ink,4)
 }
 for(let s of [-1,1]){
  const high=s===(bunny?-1:1)
  g.save();g.translate(s*161,high?91:210);g.rotate(s*.29)
  oval(g,0,50,71,95,0,furLight,ink,5)
  oval(g,0,18,71,63,0,milk,ink,4)
  for(let j=-1;j<=1;j++){
   oval(g,40*j,-19+12*Math.abs(j),28,36,j*.44,milk)
   oval(g,38*j,-17+12*Math.abs(j),14,20,j*.42,pink)
  }
  oval(g,0,35,33,22,0,pink)
  circ(g,0,24,21,pink)
  g.restore()
 }
}
function landscape(g,i,rnd){
 rect(g,0,0,W,H,0,lin(g,0,0,0,H,...[['#204168','#ffb174','#37776b'],['#7763ad','#ffbaa8','#73a1aa'],['#0c3d63','#5a91c8','#ffc494']][i]))
 const moon=[130,412,132][i]
 circ(g,moon,93,95,rad(g,moon,93,95,'#fff9c7','#ffb45900'))
 circ(g,moon,93,41,'#fff4bf')
 for(let j=0;j<110;j++)circ(g,rnd()*W,rnd()*236,1+2*rnd(),'#ffffc9aa')
 for(let j=0;j<2;j++){
  g.beginPath();g.moveTo(0,H)
  for(let x=0;x<W+10;x+=8)g.lineTo(x,154+44*j+32*Math.cos(x/78+j))
  g.lineTo(W,H);paint(g,['#255771','#1f5454'][j])
 }
 g.save();g.translate(i===1?73:427,161)
 rect(g,-84,0,168,119,6,'#ab5939','#392a36',5)
 outline(g,'#984036','#442035',7,[-109,7],[0,-99],[110,7],[80,11],[0,-58],[-75,11])
 outline(g,'#80372b',null,0,[-74,1],[0,-65],[74,1])
 circ(g,0,-20,17,'#fff1a5','#4c3037',6)
 for(let x of [-46,46]){
  rect(g,x-26,18,52,69,4,lin(g,x,16,x,84,'#ffe392','#ffa338'),'#4c3037',5)
  line(g,x,19,x,87,4,'#804226');line(g,x-25,46,x+25,46,4,'#804226')
  circ(g,x,54,82,rad(g,x,54,82,'#ffff8999','#ffb96300'))
 }
 g.restore()
 g.beginPath();g.moveTo(-30,22);g.quadraticCurveTo(242,151,568,-20);paint(g,null,'#29343b',4)
 for(let j=0;j<11;j++){
  let x=13+j*50,y=29+x*.36-.00084*x*x
  line(g,x,y,x,y+19,3,'#4a3523')
  circ(g,x,y+20,29,rad(g,x,y+20,29,'#ffe884ce','#ffc45200'))
  oval(g,x,y+20,7,10,0,'#fff6af')
 }
 for(let p=0;p<155;p++){
  let x=rnd()*W,y=211+rnd()*338
  oval(g,x,y,10+rnd()*10,20+rnd()*23,rnd()*PI,['#327963','#0c4e50','#478d59','#849151'][p%4])
  if(p%3===0)circ(g,x,y,rnd()*8+3,['#ffba58','#ff8d91','#e8a8ea'][i])
 }
 g.save();g.translate(248,i===1?337:315);g.rotate([-.11,.08,.12][i]);pet(g,i);g.restore()
 for(let s of [-1,1])for(let j=0;j<6;j++){
  const x=s<0?18:510
  oval(g,x+s*4,560-j*13,17,68,(.35+j*.21)*s,j%2?'#58a77f':'#236c68','#194c50',3)
 }
}
function glass(g,rnd){
 rect(g,0,0,W,H,0,lin(g,0,0,W,H,'#4e7e9b','#b7e4e5','#7fb7c7','#296386'))
 for(let n=0;n<78;n++){
  let x=rnd()*W,y=rnd()*H,r=rnd()*112+22
  circ(g,x,y,r,rad(g,x,y,r,['#ffe0b265','#fbfcd541','#258b993d'][n%3],'#efffff00'))
 }
 for(let n=0;n<28;n++){
  let x=rnd()*W,y=rnd()*H
  line(g,x,y,x+2,y+45+rnd()*113,2+rnd()*5,'#2963771e')
 }
 for(let n=0;n<460;n++){
  let x=rnd()*W,y=rnd()*H,r=1.5+11*rnd()**4
  oval(g,x,y,r,r*1.29,-.08,lin(g,x,y-r,x,y+r,'#3877939c','#58909b40','#e4fffba5'),'#386c8888',1)
  oval(g,x-.34*r,y-r*.73,r*.38,r*.21,-.4,'#fbffff')
 }
 for(let x of [159,200,404])line(g,x,0,x-226,H,x===200?12:54,'#ffffff16')
}
// END
export const game={
 centered:true,
 title:'擦亮小窗',assets:['scenes','mist','trim'],bg:['#0a2d49','#286271','#114762','#092c45'],logo:['#182f35','#b56b34','#fffed5','#ffcd74'],
 ink:'#fff7da',shade:'#0b2d3d',accent:'#ffe08a',soft:'#267477',buttonInk:'#493022',shadow:'#061e37a8',
 caption(){return ['雨夜 · 橘猫','花园 · 白兔','小镇 · 柴犬'][this.level]},
 feedHint(){return '点水雾，找小伙伴'},detailHint(){return '滑动擦掉窗上的水雾'},
 progress(){return this.done?['小猫在打招呼','白兔探出头啦','小伙伴都找到啦'][this.level]:'擦亮了 '+Math.floor(this.ratio()*100)+'%'},
 cta(){return this.level===2?'再擦一轮':'下一扇窗'},
 ratio(){return this.done?1:this.count/this.goal},
 reset(n){
  this.level=n;this.done=false;this.wet=new Uint8Array(cols*rows)
  this.r=[87,79,72][n];this.glint=0;this.count=0
  this.rub(268,278,65);this.rub(206,312,58);this.rub(329,262,50)
  const initial=this.count;this.count=0
  this.goal=Math.round((cols*rows-initial)*[.53,.48,.64][n]);this.rebuild()
 },
 rub(x,y,r){
  const u=Math.max(Math.floor((x-r)/cell),0),v=Math.min(Math.ceil((x+r)/cell),cols)
  for(let j=Math.max(0,Math.floor((y-r)/cell));j<Math.min(rows,(y+r)/cell);j++){
   const s=(cell*j+2-y)**2
   for(let i=u;i<v;i++){
    let q=j*cols+i
    if(!this.wet[q]&&(i*cell+2-x)**2+s<r*r){this.wet[q]=1;this.count++}
   }
  }
 },
 rebuild(){
  const strips=[]
  let last={}
  for(let j=0;j<rows;j++){
   const now={}
   for(let i=0;i<cols;){
    if(this.wet[j*cols+i]){i++;continue}
    const u=i++
    while(i<cols&&!this.wet[j*cols+i])i++
    const k=u*cols+i
    if(last[k]){now[k]=last[k];last[k][3]+=cell}
    else{const s=[u*cell,cell*j,(i-u)*cell,cell];now[k]=s;strips.push(s)}
   }
   last=now
  }
  this.strips=strips
 },
 input(a,b,t){
  let before=this.count
  samples(a,b,16,(x,y)=>this.rub(x-X,y-Y,this.r))
  if(this.count===before)return
  this.rebuild();this.fx.cue(this.level)
  if(t==='start'||t==='tap')this.fx.vibrate()
  this.cursor=b;this.glint=.4
  if(this.count>=this.goal){
   this.done=true;this.glint=0;this.fx.finish(this.level+1)
  }
 },
 tick(dt){if(!this.glint)return false;this.glint=Math.max(0,this.glint-dt);return true},
 paint(g){
  g.drawImage(this.art.scenes,W*this.level,0,W,H,X,Y,W,H)
  if(!this.done)for(let [x,y,w,h] of this.strips)g.drawImage(this.art.mist,x,y,w,h,X+x,Y+y,w+.6,h+.6)
  if(this.glint>0){
   const p=this.cursor,f=this.glint/.4
   g.globalAlpha=f
   for(let i=0;i<5;i++){
    let a=i*T/5,r=(1.2-.3*f)*this.r,x=p.x+Math.cos(a)*r,y=p.y+Math.sin(a)*r
    if(x>X&&x<X+W&&y>Y&&y<Y+H)star(g,x,y,10,'#fffde2')
   }
   g.globalAlpha=1
  }
  g.drawImage(this.art.trim,16,225,608,644)
 },
 // BAKE
 artwork({make,ctx,save,rnd}){
  make(W*3,H);let g=ctx()
  for(let i=0;i<3;i++){
   g.save();g.translate(i*W,0);g.beginPath();g.rect(0,0,W,H);g.clip()
   landscape(g,i,rnd);g.restore()
  }
  save('scenes')
  make(W,H);glass(ctx(),rnd);save('mist')
  make(608,644);g=ctx()
  rect(g,2,12,604,632,52,'#112e40b0')
  rect(g,3,2,602,634,52,lin(g,0,0,0,634,'#ffdeb0','#925030','#5a3027','#df8647'),'#402939',5)
  rect(g,11,10,586,615,46,lin(g,0,0,0,624,'#d68f56','#ffc179','#c76839','#b35832'),'#f9cd8f',3)
  for(let i=0;i<90;i++){
   const y=i%2===0?14+rnd()*13:606+rnd()*17,x=rnd()*457+51
   line(g,x,y,x+rnd()*55,y+rnd()*2,1.6,'#823a238a')
  }
  rect(g,27,27,554,589,29,'#693827','#813a24',6)
  rect(g,32,32,544,579,24,'#264453','#ffde95',3)
  g.save();g.globalCompositeOperation='destination-out';rect(g,41,41,W-2,H-2,17,'#fff');g.restore()
  for(let x of [26,582])for(let y of [30,611]){
   circ(g,x,y,11,lin(g,x,y-11,x,y+11,'#ffe792','#eea449','#7a402a'),'#79401e',2)
   line(g,x-4,y+5,x+4,y-5,3,'#70412e')
  }
  save('trim')
 },
 // END
}
