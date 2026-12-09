import { WORLD, type Snake } from './config';

const clamp=(v:number,a:number,b:number)=>Math.max(a,Math.min(b,v));
const angleDiff=(a:number,b:number)=>Math.atan2(Math.sin(b-a),Math.cos(b-a));
export function chooseAI(s:Snake, snakes:Snake[], foods:{x:number;y:number}[], now:number) {
 if(now<s.thinkAt)return;
 s.thinkAt=now+210+s.personality*85+Math.random()*230;
 let best={x:s.points[0].x+Math.cos(s.angle)*250,y:s.points[0].y+Math.sin(s.angle)*250}, value=-Infinity;
 for(let i=0;i<foods.length;i+=Math.max(1,Math.floor(foods.length/100))){const f=foods[i],dx=f.x-s.points[0].x,dy=f.y-s.points[0].y,d=Math.hypot(dx,dy);let danger=0;
  for(const o of snakes){if(!o.alive||o.id===s.id)continue;const h=o.points[0],hd=Math.hypot(h.x-s.points[0].x,h.y-s.points[0].y);if(hd<300) danger+=Math.max(0,260-hd)*(o.size>s.size?1.25:.42);}
  const wall=Math.min(f.x,WORLD.width-f.x,f.y,WORLD.height-f.y);const v=(Math.random()*45+100)/(d+80)-danger/(d+200)+Math.min(wall,180)/3600;
  if(v>value){value=v;best={x:f.x,y:f.y};}}
 const nearWall=Math.min(s.points[0].x,WORLD.width-s.points[0].x,s.points[0].y,WORLD.height-s.points[0].y);
 if(nearWall<300){best.x=clamp(best.x,WORLD.width*.18,WORLD.width*.82);best.y=clamp(best.y,WORLD.height*.18,WORLD.height*.82);}
 if(s.personality%5===1&&Math.random()<.3){best.x+=Math.random()*450-225;best.y+=Math.random()*450-225;}
 s.target=best;
}
export function aimAI(s:Snake){s.desiredAngle=Math.atan2(s.target.y-s.points[0].y,s.target.x-s.points[0].x);}
export {angleDiff};

