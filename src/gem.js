import {PI,T,star,line,rect,circ,oval,rad,lin,paint} from '../shared/draw.js'

const N=6,STEP=94,ORIGIN_X=85,ORIGIN_Y=315,SPRITE=224,NOVA=5
const X=i=>ORIGIN_X+(i%N)*STEP,Y=i=>ORIGIN_Y+Math.floor(i/N)*STEP
const targets=[26,34,42]
const flashes=['#57dcff','#ff7080','#36f4ad','#ffcb4b','#df8aff','#fff6cb']

// BAKE
// Each stone has a different profile, crown and table, including a concave heart.
const profiles=[
 [[-46,-72],[46,-72],[89,-20],[0,85],[-89,-20]],
 [[0,-51],[32,-78],[65,-68],[87,-29],[71,16],[0,84],[-71,16],[-87,-29],[-65,-68],[-32,-78]],
 [[-41,-85],[41,-85],[70,-56],[70,56],[41,85],[-41,85],[-70,56],[-70,-56]],
 [[0,-92],[76,0],[0,92],[-76,0]],
 [[0,-88],[74,-44],[74,44],[0,88],[-74,44],[-74,-44]]
]
const hue=[
 ['#edffff','#8ef9ff','#09c8ff','#1873fe','#2934cc','#131870'],
 ['#fff1c8','#ffa7aa','#ff4358','#f00846','#ac094f','#660f54'],
 ['#eeffe0','#a4ffed','#37f5b7','#01bf96','#05718a','#113569'],
 ['#fffecf','#fff38c','#ffca28','#ff8624','#dc403a','#7d2044'],
 ['#fff4ff','#f69fff','#d054fb','#963fff','#5c2bc4','#381776']
]
function poly(g,v,c,s,w=1){
 g.beginPath()
 for(let i=0;i<v.length;i++)if(i)g.lineTo(...v[i]);else g.moveTo(...v[i])
 g.closePath();paint(g,c,s,w)
}
function jewel(g,k){
 const vertices=profiles[k],h=hue[k]
 const table=vertices.map(([x,y])=>[x*.57,y*.53-5])
 poly(g,vertices.map(([x,y])=>[x,8+y]),h[5],'#080934',6)
 poly(g,vertices,h[3],h[1],5)
 for(let i=0;i<vertices.length;i++){
  const next=(i+1)%vertices.length,a=vertices[i],b=vertices[next],c=table[next],d=table[i]
  const u=(a[0]+b[0])/2,v=(a[1]+b[1])/2,light=v+.55*u<0
  const mid=[.91*u,.91*v]
  poly(g,[a,b,mid],light?h[0]:h[2],h[1]+'be',1.5)
  poly(g,[a,d,mid],lin(g,...a,...d,light?h[1]:h[4],h[i%2?3:5]),h[1]+'9a',1)
  poly(g,[mid,d,c],lin(g,...mid,...c,light?h[0]:h[3],light?h[2]:h[5]),h[1]+'ab',1)
  poly(g,[mid,b,c],lin(g,...b,...c,h[1],h[light?2:3]),h[1]+'c4')
 }
 poly(g,table,lin(g,-25,-50,18,45,h[1],h[2],h[3],h[2]),'#ffffffae',2)
 g.save();g.clip()
 poly(g,[[-65,-60],[67,-60],[-62,30]],'#ffffff4a')
 poly(g,[[43,-17],[90,60],[-80,60]],'#ffffff2c')
 poly(g,[[4,-32],[81,30],[11,57]],h[4]+'42')
 g.restore()
 poly(g,vertices,null,lin(g,-50,-75,20,75,h[0],h[2],h[1]),3)
 star(g,-37,k===3?-31:-47,12,'#fff')
 circ(g,-22,k===3?-41:-53,3,'#ffffffca')
}
function nova(g){
 const p=[]
 for(let i=0;i<16;i++){
  const a=T*i/16,r=i%2?53:i%4?78:88
  p.push([r*Math.sin(a),-r*Math.cos(a)])
 }
 poly(g,p,'#ffcf48','#80442b',12)
 poly(g,p,'#ffbe47','#ffef96',7)
 for(let i=0;i<p.length;i++){
  const a=p[i],b=p[(i+1)%16],c=flashes[Math.floor(i/3)%5]
  poly(g,[[0,0],a,b],lin(g,0,0,...a,i%2?'#fffdec':'#ffdf85',c,i%2?'#ffb733':'#fff'),i%2?'#fff6a7':'#ffffffa5',1.5)
 }
 circ(g,0,0,45,lin(g,-25,-40,26,44,'#fffdd6','#ffd363','#bf5c23'),'#fffcbd',3)
 circ(g,0,0,36,rad(g,-11,-20,61,'#fff5c4','#ffab1a','#f04650'))
 star(g,0,0,30,'#fffdf4')
}
function panel(g,rnd){
 const edge=lin(g,0,232,0,862,'#fff4bc','#ba793e','#ffd56a','#8f5540','#fbdd87')
 rect(g,14,245,612,618,43,'#060926bf')
 rect(g,18,240,604,614,40,lin(g,20,243,581,758,'#624597','#171357','#433173'),edge,6)
 rect(g,30,255,580,586,32,'#0d1349','#bca3ff8a',2)
 for(let i=0;i<N*N;i++){
  const x=X(i),y=Y(i)
  rect(g,x-45,y-45,90,90,18,(i+Math.floor(i/N))%2?'#20205a':'#18174d','#726bd450',1.5)
  circ(g,x,y,44,rad(g,x,y,44,'#040928bc','#10143608'))
 }
 for(let i=0;i<5;i++)for(let j=0;j<5;j++){
  const x=132+94*i,y=362+94*j
  star(g,x,y,4,'#9f9ed99f')
 }
 for(let i=0;i<240;i++){
  const x=48+rnd()*540,y=281+rnd()*536
  circ(g,x,y,rnd()*1.6+.4,'#fff7fa44')
 }
 for(const y of [247,848]){
  for(const side of [-1,1]){
   for(let i=0;i<3;i++){
    const x=320+side*(34+15*i)
    star(g,x,y,7-i,edge)
   }
   line(g,320+side*79,y,320+side*228,y,2,'#ffd974')
   for(const x of [320+side*250,320+side*263])circ(g,x,y,3,'#ffeba6')
  }
  poly(g,[[320,y-16],[344,y],[320,y+16],[296,y]],edge,'#fffbbe',2)
  poly(g,[[320,y-10],[335,y],[320,y+10],[305,y]],lin(g,320,y-9,320,y+10,'#afffff','#28bfe4','#1661d9'))
 }
}
// END

function runs(c){
 const hit=new Set()
 for(let i=0;i<c.length;i++){
  const k=c[i]
  if(k===NOVA)continue
  for(const stride of [1,N]){
   if(stride===1&&i%N>N-3)continue
   if(c[i+stride]===k&&c[i+2*stride]===k){
    hit.add(i);hit.add(i+stride);hit.add(i+2*stride)
   }
  }
 }
 return [...hit]
}
function switched(c,a,b){
 const next=c.slice();next[a]=c[b];next[b]=c[a];return next
}
function possible(c){
 let best=null,weight=0
 for(let i=0;i<c.length;i++){
  for(let j of [i+N,i%N===N-1?N*N:i+1]){
   if(j>=c.length||c[i]===NOVA||c[j]===NOVA||c[i]===c[j])continue
   const n=runs(switched(c,i,j)).length
   if(n>weight){weight=n;best=[i,j]}
  }
 }
 return best
}
function cross(i){
 const out=[]
 for(let j=0;j<N*N;j++)if(j%N===i%N||Math.floor(j/N)===Math.floor(i/N))out.push(j)
 return out
}

export const game={
 centered:true,
 title:'宝石瀑布',coverText:'璀璨连消',assets:['prism','casket'],
 bg:['#161446','#302070','#181848','#0b113c'],logo:['#100b48','#935c2c','#fffddd','#ffbc41'],
 ink:'#fff2cb',accent:'#ffd566',buttonInk:'#2d1c59',soft:'#6750a0',shadow:'#0402289d',shade:'#251344d0',
 random(max){this.seed=(Math.imul(1664525,this.seed)+1013904223)>>>0;return Math.floor(this.seed/4294967296*max)},
 reset(n){
  this.level=n;this.count=0;this.done=false;this.seed=[21672,22501,23339][n];this.selected=-1;this.anim=[];this.release();this.deal()
 },
 deal(){
  // First two rows carry a guaranteed legal vertical swap. Never retry randomly.
  const c=[],k=this.level
  for(let i=0;i<N*N;i++){
   if(i<3){c.push(i===1?k+1:k);continue}
   if(i===N+1){c.push(k);continue}
   if(i===N*2+2){c.push(NOVA);continue}
   const allowed=[]
   for(let col=0;col<(k?5:4);col++){
    if(i%N>=2&&col===c[i-1]&&col===c[i-2])continue
    if(i>=2*N&&col===c[i-N]&&col===c[i-2*N])continue
    allowed.push(col)
   }
   c.push(allowed[this.random(allowed.length)])
  }
  this.cells=c;this.hint=possible(c)
 },
 caption(){return ['蓝晶泉','虹光溪','星钻瀑布'][this.level]},
 feedHint(){return '点任意宝石，十字连爆'},
 detailHint(){return '滑动换位，星石可点'},
 ratio(){return this.count/targets[this.level]},
 progress(){return this.done?'收集了 '+this.count+' 颗宝石':(this.level+1)+' / 3  ·  再消 '+(targets[this.level]-this.count)+' 颗'},
 cta(){return this.level===2?'再来一轮':'继续探宝'},
 release(){this.down=-1;this.moved=false},
 index(p){
  const x=Math.round((p.x-ORIGIN_X)/STEP),y=Math.round((p.y-ORIGIN_Y)/STEP)
  return x>=0&&x<N&&y>=0&&y<N?y*N+x:-1
 },
 input(a,b,type){
  if(type==='tap'){
   const i=this.index(b)
   if(i>=0){this.selected=-1;this.anim=[];this.resolve(cross(i))}
  }else if(type==='start'){
   this.down=this.index(b);this.start=b;this.moved=false
   if(this.down>=0)this.anim=[]
  }else if(this.down>=0&&!this.moved){
   const i=this.down,dx=b.x-this.start.x,dy=b.y-this.start.y
   if(Math.max(Math.abs(dx),Math.abs(dy))>=25){
    this.moved=true;this.selected=-1
    const horizontal=Math.abs(dx)>Math.abs(dy)
    if(horizontal&&((dx>0&&i%N===N-1)||(dx<0&&i%N===0)))return
    const j=i+(horizontal?Math.sign(dx):Math.sign(dy)*N)
    if(j>=0&&j<N*N)this.swap(i,j)
   }else if(type==='end'){
    const j=this.selected
    this.selected=-1
    if(this.cells[i]===NOVA)this.resolve(cross(i))
    else if(j>=0&&Math.abs(X(j)-X(i))+Math.abs(Y(j)-Y(i))===STEP)this.swap(j,i)
    else if(i!==j)this.selected=i
   }
  }
 },
 swap(i,j){
  const c=this.cells,next=switched(c,i,j)
  const hit=c[i]===NOVA?cross(j):c[j]===NOVA?cross(i):runs(next)
  this.anim.push({c,i,j,t:0,d:hit.length?.11:.25,back:!hit.length})
  if(!hit.length){this.fx.cue(0);return}
  this.cells=next
  this.resolve(hit)
 },
 resolve(hit){
  this.fx.vibrate()
  // Consume a minimum of three stones on each wave and cap the visual chain.
  for(let wave=0;hit.length&&wave<6;wave++){
   const c=this.cells,after=c.slice(),fall=Array(N*N).fill(0),mask=Array(N*N).fill(false)
   for(const i of hit)mask[i]=true
   const fresh=[]
   for(let x=0;x<N;x++){
    let d=(N-1)*N+x
    for(let i=d;i>=0;i-=N){
     if(mask[i])continue
     after[d]=c[i];fall[d]=(d-i)/N;d-=N
    }
    const height=1+Math.floor(d/N)
    for(;d>=0;d-=N){
     fresh.push(d);after[d]=this.random(this.level?5:4);fall[d]=height
    }
   }
   if((hit.length>=4||wave>0)&&hit.length<N*2-1&&!after.includes(NOVA)){
    after[fresh[Math.floor(fresh.length/2)]]=NOVA
   }
   this.anim.push({c,after,mask,fall,hit,wave,t:0,d:.28})
   this.cells=after
   this.count+=hit.length
   if(this.count>=targets[this.level]){
    this.done=true;this.fx.finish(this.level+1);this.hint=null;return
   }
   hit=runs(after)
  }
  this.hint=possible(this.cells)
  if(hit.length||!this.hint)this.deal()
 },
 tick(dt){
  const f=this.anim[0]
  if(!f)return false
  if(f.hit&&f.t===0){
   this.fx.cue(Math.min(2,f.wave+(f.hit.length>3?1:0)))
   for(const i of f.hit)this.fx.burst(X(i),Y(i),4,flashes[f.c[i]])
  }
  f.t+=dt
  if(f.t>=f.d)this.anim.shift()
  return true
 },
 paint(g){
  g.drawImage(this.art.casket,0,224,640,652)
  const f=this.anim[0],p=f?f.t/f.d:0
  const draw=(k,x,y,size=104)=>{
   const top=y-size/2,cut=Math.max(0,256-top)
   if(size<=cut)return
   const source=SPRITE*cut/size
   g.drawImage(this.art.prism,k*SPRITE,source,SPRITE,SPRITE-source,x-size/2,top+cut,size,size-cut)
  }
  g.save()
  for(let i=0;i<N*N;i++){
   const x=X(i),y=Y(i)
   if(!f){
    if(i===this.selected||(i===this.down&&!this.moved))rect(g,x-45,y-45,90,90,19,'#ffe38355','#fff1a7',3)
    draw(this.cells[i],x,y)
   }else if(!f.hit){
    if(i!==f.i&&i!==f.j){draw(f.c[i],x,y);continue}
    const j=i===f.i?f.j:f.i,u=f.back?Math.sin(p*PI):p
    draw(f.c[i],x+(X(j)-x)*u,y+(Y(j)-y)*u)
   }else if(p<.37){
    if(f.mask[i]){
     const u=p/.37
     draw(f.c[i],x,y,104*(1-u*u))
     star(g,x,y,38*Math.sin(PI*u),'#fffec5')
    }else draw(f.c[i],x,y)
   }else{
    const u=(p-.37)/.63
    draw(f.after[i],x,y-STEP*f.fall[i]*(1-u*u))
   }
  }
  if(!f&&this.hint&&!this.done&&this.down<0&&this.selected<0){
   const [a,b]=this.hint
   for(const i of this.hint)rect(g,X(i)-45,Y(i)-45,90,90,18,null,'#ffdf79',3)
   g.save();g.translate((X(a)+X(b))/2,(Y(a)+Y(b))/2)
   if(b-a===N)g.rotate(PI/2)
   for(let s of [-1,1]){
    for(const w of [10,5]){
     const c=w===10?'#5b2f41':'#fff8bb'
     line(g,s*6,-8,s*15,0,w,c);line(g,s*6,8,s*15,0,w,c)
    }
   }
   g.restore()
  }
  g.restore()
 },
 // BAKE
 artwork({make,ctx,save,rnd}){
  make(SPRITE*6,SPRITE)
  for(let k=0;k<=NOVA;k++){
   const g=ctx();g.save();g.translate(SPRITE*(k+.5),SPRITE/2)
   circ(g,0,0,110,rad(g,0,0,110,flashes[k]+'8a',flashes[k]+'42',flashes[k]+'00'))
   if(k===NOVA)nova(g);else jewel(g,k)
   g.restore()
  }
  save('prism')
  make(640,652,1.5)
  const g=ctx();g.translate(0,-224);panel(g,rnd);save('casket')
 },
 cover(g){this.paint(g)}
 // END
}
