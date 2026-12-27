import {T,PI,circ,rect,line,oval,star,rad,lin,paint,clamp} from '../shared/draw.js'
const colors=['#ef4970','#ff8640','#ffda4a','#8adb55','#12cbc0','#1388e8','#7543cf','#ec52ce']
function width(level,y){
 let v=(y-333)/452
 if(y<347)return 69
 if(level==0)return Math.max(69,225*Math.sqrt(Math.max(0,1-((y-571)/235)**2)))
 if(level==1)return Math.min(218,69+v*260)-Math.max(0,v-.87)**2*2850
 return 67+128*Math.pow(Math.sin(v*PI*1.48),2)+36*v
}
export const game={
 title:'彩虹流沙瓶',coverText:'把彩虹装满',bg:['#57d8e6','#b6f6f0','#fff3cd','#ffd199'],logo:['#285976','#fff','#ffb539','#f04458'],ink:'#1a4854',accent:'#a53a54',buttonInk:'#ffffff',shadow:'#28467741',soft:'#ffffef',shade:'#fff2d0b0',
 assets:['glass0','glass1','glass2','sand0','sand1','sand2'],
 reset(n){
   this.level=n;this.fill=0;this.done=false;this.drain=false;this.hold=false;this.pulse=0;this.aim=320;this.poured=false;this.timer=0
 },
 ratio(){return this.fill},
 caption(){return ['日落圆瓶','海风花瓶','葫芦许愿瓶'][this.level]},
 progress(){return this.done?'第 '+(this.level+1)+' 瓶收集完成':this.drain?'彩沙流走啦':(this.level+1)+' / 3  ·  已装 '+Math.floor(this.fill*100)+'%'},
 feedHint(){return this.fill>=1?'点瓶底的木塞放空':this.drain?'看彩沙慢慢流走':'点按瓶子，撒下彩沙'},
 detailHint(){return this.fill>=1?'点瓶底的木塞放空':this.drain?'看彩沙慢慢流走':'按住撒沙，左右滑动'},
 cta(){return this.level===2?'再装三瓶':'换个瓶子'},
 release(){this.hold=false},
 pour(v){
  let prev=this.fill;this.fill=Math.min(1,this.fill+v)
  if(this.fill>=1&&prev<1){this.hold=false;this.fx.cue(2);this.fx.burst(320,328,15);this.fx.vibrate()}
 },
 input(a,b,type){
  if(this.drain||type==='end')return
  if(this.fill===1){
   if((type==='tap'||type==='start')&&b.y>714&&Math.abs(b.x-320)<133){
     this.drain=true;this.fx.burst(320,815);this.fx.vibrate();this.fx.cue(1)
   }
   return
  }
  if(type==='tap'||type==='start'){
   this.hold=type==='start';this.pulse=.47;this.poured=true;this.fx.cue(0)
   this.pour(type==='tap'?.335:.075)
  }
  this.aim=clamp(b.x,207,433)
 },
 tick(dt){
  this.timer-=dt;this.pulse-=dt
  if(this.drain){
   this.fill=Math.max(0,this.fill-dt*1.45)
   if(this.fill<=0){this.drain=false;this.done=true;this.fx.finish(this.level+1)}
  }else if(this.hold)this.pour(dt*.166)
  if((this.hold||this.drain)&&this.timer<=0){this.timer=.34;this.fx.cue(Math.floor(this.fill*12)%3)}
  return this.hold||this.pulse>0||this.drain||(!this.poured&&!this.done)
 },
 paint(g,t){
   const n=this.level,j=785-Math.round(this.fill*457)
   oval(g,320,832,223,23,0,'#934c371c')
   if(this.fill>0)g.drawImage(this.art['sand'+n],0,j-220,600,786-j,20,j,600,786-j)
   if(!this.done&&(this.hold||this.pulse>0||!this.poured)&&this.fill<1){
    for(let i=0;i<90;i++){
     const f=(i*.613+t*1.53)%1,y=227+(j-227)*f
     const d=clamp((y-399)/200,0,1),edge=Math.max(0,width(n,y)-21),w=clamp(d*(this.aim-320),-edge,edge)
     circ(g,320+w+Math.cos(i*32.7)*(12+7*f),y,2+(i%4),colors[(i+Math.floor(this.fill*8))%8])
    }
   }
   g.drawImage(this.art['glass'+n],20,220,600,660)
   if(this.drain){
    for(let i=0;i<42;i++)circ(g,320+Math.sin(i*4.2)*17,794+(i*7+t*316)%95,2+i%5,colors[i%8])
   }else if(!this.done){
    const open=this.fill===1
    rect(g,284,785,72,41,9,'#985031','#734232',4)
    rect(g,263,810,114,32,12,open?'#f96437':'#ce793b','#76383a',4)
    line(g,275,818,364,818,4,'#ffd289')
    for(let i=0;i<5;i++)line(g,294+i*13,794,294+i*13,801,4,'#d5894a')
    if(open){
     for(let sign of [-1,1]){
      const x=320+sign*95
      line(g,x,824,x+sign*30,824,9,this.accent)
      for(let k of [-1,1])line(g,x,824,x+sign*14,824+k*15,9,this.accent)
     }
    }
   }
 },
 // BAKE
 artwork({make,ctx,save,rnd}){
  for(let n=0;n<3;n++){
   make(600,660);let g=ctx()
   g.translate(300,-220)
   for(let y=328;y<=785;y++){
    let r=width(n,y)
    for(let x=-Math.floor(r);x<r;x++){
      let h=y>387?(y-387)/393:0
      let value=(y-319)/61+(.31*Math.sin(x*.018+y*.016)+.26*Math.sin(x*.027-y*.006)+x*.0013)*Math.min(1,h*7)+.035*rnd()
      g.fillStyle=colors[(Math.floor(value)+n*3+8)%8];g.fillRect(x,y,1,1)
      g.fillStyle=rnd()>.47?'#ffffff30':'#8c183220';if(rnd()<.44)g.fillRect(x,y,1,1)
    }
   }
   save('sand'+n);make(600,660);g=ctx();g.translate(300,-220)
   let path=()=>{g.beginPath();for(let y=307;y<=785;y+=2)g.lineTo(-width(n,y),y)
    g.lineTo(width(n,785),785);for(let y=785;y>=307;y-=2)g.lineTo(width(n,y),y);g.closePath()}
   g.lineJoin='round'
   path();paint(g,lin(g,-230,0,230,0,'#31abd490','#ffffff18','#ffffff08','#0059ae28','#ffffff99'),'#287291',20)
   path();paint(g,null,'#a4efee',12);path();paint(g,null,'#f8ffff',5)
   for(let [s,u,v,w] of [[-1,396,625,14],[1,516,682,7],[-1,648,688,10]]){
    g.beginPath();for(let y=u;y<v;y++)g.lineTo(s*(width(n,y)-22),y)
    g.lineCap='round';paint(g,null,'#ffffffbc',w)
   }
   rect(g,-93,287,186,39,15,lin(g,-86,287,86,287,'#7dd6da','#fff','#9ce9eb','#5fc4da'),'#267193',5)
   oval(g,0,289,88,16,0,'#4092ad','#f5ffff',6)
   oval(g,0,290,64,8,0,'#226381')
   for(let [x,y,r] of [[-148,409,19],[187,575,17],[213,556,7],[-215,666,11]])star(g,x,y,r,'#fff')
   save('glass'+n)
  }
 },
 cover(g){this.fill=.73;this.pulse=.42;this.paint(g,.1)}
 // END
}
