import {samples,clamp,star} from '../shared/draw.js'
const W=58,H=60,K=W*H
const routes=[[[28,9],[28,49]],[[12,9],[45,30],[45,49]],[[12,9],[12,19],[45,32],[12,49]]]
function rock(n,x,y){
 if(x<=0||x>=57||y>=59)return true
 if(n===0)return y>=28&&y<=30&&(x<20||x>36)
 if(n===1)return y>=26&&y<=28&&x<36
 return (y>=16&&y<=18&&x>18)||(y>=31&&y<=33&&x<39)||(y>=47&&y<=48&&x>19)
}
function block(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
function rim(g,x,y,w,h,c){
 block(g,x+15,y,w-30,h,c);block(g,x,y+15,w,h-30,c)
 block(g,x+6,y+6,w-12,h-12,c)
}
function arrow(g,x,y,color){
 for(let j=0;j<4;j++)block(g,x-20+j*5,y+j*6,40-j*10,7,color)
}
export const game={
 title:'像素沙盒',coverText:'挖沙引水',bg:['#48c5fc','#81efff','#fffac6','#00a1b2'],logo:['#143755','#fffde4','#fff46e','#ff922a'],ink:'#fffbe6',accent:'#ffdb45',buttonInk:'#163345',shade:'#163048',shadow:'#0e273b75',soft:'#294e61',
 assets:['soil0','soil1','soil2'],
 reset(n){
  this.level=n;this.done=this.free=false;this.cells=new Uint8Array(K);this.wet=new Uint8Array(K)
  this.gaps=[];this.wave=[];this.pool=0;this.clock=0;this.low=9;this.started=false
  const way=routes[n];this.source=way[0][0];this.target=way[way.length-1][0]
  for(let i=0;i<K;i++){
   const x=i%W,y=Math.floor(i/W)
   this.cells[i]=rock(n,x,y)?2:1
   if(Math.abs(x-this.source)<10&&y<=9&&y>=3){
    this.cells[i]=0;this.wet[i]=1;this.gaps.push(i)
   }
   if(Math.abs(x-this.target)<10&&y>=49&&y<58){
    this.cells[i]=0;this.gaps.push(i)
   }
  }
 },
 caption(){return ['直落溪谷','转弯河道','峡谷回环'][this.level]},
 ratio(){return (this.low-9)/40*.84+this.pool*.16},
 progress(){return this.free?'引水成功，随心挖沙':this.done?'水池装满啦':(this.level+1)+' / 3  ·  '+(this.low>=49?'蓄水 '+Math.floor(this.pool*100)+'%':'水流深度 '+Math.floor((this.low-9)*2.5)+'%')},
 feedHint(){return '点掉黄沙，让水往下流'},
 detailHint(){return '划开黄沙，引水到小池'},
 cta(){return this.free?'从头再来':'下一条河道'},
 input(a,b,type){
   let cut=0
   const size=type==='tap'?5.4:3.65
   samples(a,b,11,(u,v)=>{
     const x=Math.floor((u-30)/10),y=Math.floor((v-251)/10)
     for(let j=Math.max(3,y-6);j<=Math.min(y+6,57);j++)for(let k=Math.max(1,x-6);k<=Math.min(x+6,56);k++){
      if((k-x)**2+(j-y)**2>size*size)continue
      let i=j*W+k
      if(this.cells[i]===1){
       this.cells[i]=0;this.gaps.push(i);cut++
      }
     }
   })
   if(cut){
    this.started=true;this.fx.cue(Math.floor(b.y*.01)%3);if(cut>36){this.fx.burst(b.x,b.y,6,'#ffdb52');this.fx.vibrate()}
    this.wave=[]
    for(let i of this.gaps)if(this.wet[i])this.wave.push(i)
   }
 },
 flow(){
  const front=[]
  for(let i of this.wave)for(let j of [i+W,i-1,i+1,i-W]){
   if(this.cells[j]||this.wet[j]||j<W*3)continue
   const y=Math.floor(j/W)
   if(y>=49&&Math.abs(j%W-this.target)<10){this.low=49;continue}
   this.wet[j]=1;front.push(j);this.low=Math.max(this.low,Math.min(48,y))
  }
  this.wave=front
 },
 tick(dt){
   this.clock+=dt
   while(this.clock>.018){this.clock-=.018;if(this.wave.length)this.flow()}
   if(!this.done&&this.low===49){
    this.pool=Math.min(1,this.pool+dt*1.12)
    if(this.pool===1){
     this.done=true;this.free=this.level===2;this.fx.finish(this.level+1)
     this.fx.burst(this.target*10+35,772,18,'#9ff9ff')
    }
   }
   return true
 },
 paint(g,t){
   g.drawImage(this.art['soil'+this.level],0,215,640,680)
   const a=t*8
   for(let i of this.gaps){
     const x=i%W,y=Math.floor(i/W),u=30+x*10,v=251+y*10
     if(y>=49&&Math.abs(x-this.target)<10)continue
     if(!this.wet[i]){
      block(g,u,v,10.25,10.25,this.cells[i-W]?'#6a392b':'#91512e')
     }else{
      const rim=!this.wet[i-W]&&y<=9,s=this.cells[i-1]===1
      block(g,u,v,10.25,10.25,rim?'#8fffff':s?'#1265cc':(x+Math.floor(y-a)+570)%7<2?'#15c1ff':'#0f9af9')
      if(rim||((x*17+y*15-Math.floor(a*15)+100000)%53===0))block(g,u,v,9,4,'#effff9')
     }
   }
   const bx=this.target*10+35
   if(this.pool>0){
    let h=this.pool*88
    block(g,bx-94,831-h,188,h,'#0d99f8');block(g,bx-94,831-h,188,6,'#adfff9')
    for(let j=0;j<7;j++)block(g,bx-81+j*24,831-h*.4+Math.sin(j+a)*3,13,3,'#8ff8ff')
   }else{
    arrow(g,bx,772,'#142d48');arrow(g,bx,766,'#ffe865')
   }
   if(!this.started){
     const y=315+Math.round(5*Math.sin(t*3))
     arrow(g,this.source*10+35,y+6,'#102854');arrow(g,this.source*10+35,y,'#ffffff')
   }
   if(this.done){
    for(let j of [-1,0,1])star(g,bx+49*j,780,15,'#fff371')
   }
 },
 // BAKE
 artwork({make,ctx,save,rnd}){
  for(let n=0;n<3;n++){
   make(640,680);let g=ctx()
   rim(g,13,19,614,644,'#20394f');rim(g,20,26,600,626,'#7e5740')
   for(let y=0;y<60;y++)for(let x=0;x<W;x++){
    const u=30+x*10,v=36+y*10
    if(rock(n,x,y)){
     block(g,u,v,10,10,'#253d55');block(g,u,v,9,8,['#415675','#4c6581','#5f6f8e'][Math.floor(rnd()*3)])
     if(!rock(n,x,y-1))block(g,u,v,10,3,'#9eacc5')
    }else if(y<3){
     block(g,u,v,10,10,y===0?'#caff49':y===1?'#72c836':'#469934')
     if(rnd()<.29)block(g,u,v+5,8,12,'#4b9b32')
    }else{
     let s=Math.floor(y/7+Math.sin(x*.18+y*.08)*.44)
     block(g,u,v,10,10,['#ffe26a','#ffc355','#ffcf54','#ffbc46','#f6ab41','#ffbe4d','#f9a744','#f8993a','#ed8839'][s])
     if(rnd()<.32)block(g,u+2,v+2,4+rnd()*4,4,rnd()<.4?'#c66a34':'#ffeb88')
    }
   }
   const target=routes[n].slice(-1)[0][0]*10+35
   block(g,target-105,526,210,100,'#21384a');block(g,target-95,526,190,90,'#183a52')
   block(g,target-105,526,10,100,'#91e1ca');block(g,target+95,526,10,100,'#91e1ca')
   block(g,target-105,616,210,10,'#35d8cb')
   for(let i=0;i<38;i++){
    let x=Math.floor(rnd()*54)*10+45,y=23
    block(g,x,y,6,20,'#2e853a');block(g,x+6,y-3,5,12,'#9bd624')
    if(i%4===0)block(g,x-4,y-7,14,13,i%8?'#ffe841':'#ff6558')
   }
   save('soil'+n)
  }
 },
 cover(g){
  this.reset(2)
  for(let [a,b,c,d] of [[155,342,155,446],[155,446,485,578],[485,578,270,700]]){
   this.input({x:a,y:b},{x:c,y:d},'move')
   for(let i=0;i<100;i++)this.flow()
  }
  this.paint(g,.3)
  for(let j=0;j<19;j++){
    let x=257+Math.sin(j*7)*91,y=695+Math.cos(j*5)*56
    block(g,x+3,y+6,14,13,'#ac552c');block(g,x,y,14,13,'#ffe96a')
  }
 }
 // END
}
