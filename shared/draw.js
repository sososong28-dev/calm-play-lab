export const PI=Math.PI,T=PI*2,clamp=(n,l,h)=>Math.min(h,Math.max(l,n))
export function circ(g,x,y,r,f,b,w=1){
 g.beginPath();g.arc(x,y,r,0,T);paint(g,f,b,w)
}
export function paint(g,c,s,w){if(c){g.fillStyle=c;g.fill()}if(s){g.lineWidth=w;g.strokeStyle=s;g.stroke()}}
export function rect(g,x,y,w,h,r,f,s,l=1){
 r=Math.min(w/2,h/2,r)
 g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();paint(g,f,s,l)
}
export function line(g,x,y,u,v,w,c){g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.lineCap='round';paint(g,null,c,w)}
export function oval(g,x,y,a,b,angle,c,s,w=1){g.beginPath();g.ellipse(x,y,a,b,angle,0,T);paint(g,c,s,w)}
export function star(g,x,y,r,c){
 g.beginPath();g.moveTo(x,y-r*1.28)
 for(let [a,b] of [[1,0],[0,1],[-1,0],[0,-1]])g.quadraticCurveTo(x,y,x+a*r,y+b*r*1.28)
 paint(g,c)
}
export function gradient(grad,cols){cols.forEach((k,i)=>grad.addColorStop(i/(cols.length-1),k));return grad}
export function rad(g,x,y,r,...cols){return gradient(g.createRadialGradient(x,y,0,x,y,r),cols)}
export function lin(g,x,y,u,v,...cols){return gradient(g.createLinearGradient(x,y,u,v),cols)}
export function txt(g,font,msg,x,y,size,c,shadow){
 g.textAlign='center';g.textBaseline='middle';g.font='bold '+size+'px '+font
 if(shadow){g.fillStyle=shadow;g.fillText(msg,x,y+3)}
 g.fillStyle=c;g.fillText(msg,x,y)
}
export function samples(a,b,step,fun){
 let d=Math.max(1,Math.ceil(Math.hypot(b.x-a.x,b.y-a.y)/step))
 for(let i=1;i<=d;i++)fun(a.x+(b.x-a.x)*i/d,a.y+(b.y-a.y)*i/d)
}
