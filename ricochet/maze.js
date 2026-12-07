'use strict';
let vertical=[],horizontal=[],wallSegments=[],fieldCache=new Map();
const WALL_HALF=1.5;
function openEdge(x,y,nx,ny){if(nx>x)vertical[y][nx]=false;else if(nx<x)vertical[y][x]=false;else if(ny>y)horizontal[ny][x]=false;else horizontal[y][x]=false;}
function passage(x,y,nx,ny){if(nx<0||ny<0||nx>=COLS||ny>=ROWS)return false;if(nx>x)return !vertical[y][nx];if(nx<x)return !vertical[y][x];if(ny>y)return !horizontal[ny][x];return !horizontal[y][x];}
function generate(){
 vertical=Array.from({length:ROWS},()=>Array(COLS+1).fill(true));horizontal=Array.from({length:ROWS+1},()=>Array(COLS).fill(true));
 const seen=Array.from({length:ROWS},()=>Array(COLS).fill(false)),stack=[[3,3]];seen[3][3]=true;
 while(stack.length){const [x,y]=stack[stack.length-1],next=[[1,0],[-1,0],[0,1],[0,-1]].map(([dx,dy])=>[x+dx,y+dy]).filter(([nx,ny])=>nx>=0&&ny>=0&&nx<COLS&&ny<ROWS&&!seen[ny][nx]);if(!next.length){stack.pop();continue}const [nx,ny]=pick(next);openEdge(x,y,nx,ny);seen[ny][nx]=true;stack.push([nx,ny]);}
 // Alternate routes allow flanking; every cell is playable floor.
 for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){if(x<COLS-1&&Math.random()<STAGES[sector-1].loops)vertical[y][x+1]=false;if(y<ROWS-1&&Math.random()<STAGES[sector-1].loops)horizontal[y+1][x]=false;}
 for(const [cx,cy,r] of [[3,3,2],[13,9,sector%3+1],[27,23,sector%2+2],[37,5,2],[21,17,5],...Array.from({length:sector%4+2},()=>[Math.floor(rnd(5,COLS-5)),Math.floor(rnd(5,ROWS-5)),sector%2+1])])for(let y=cy-r;y<=cy+r;y++)for(let x=cx-r;x<=cx+r;x++){if(x<cx+r)vertical[y][x+1]=false;if(y<cy+r)horizontal[y+1][x]=false;}
 grid=Array.from({length:ROWS},()=>Array(COLS).fill(0));floor=[];wallSegments=[];fieldCache.clear();
 for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++)floor.push({x:(x+.5)*TILE,y:(y+.5)*TILE});
 for(let y=0;y<ROWS;y++)for(let x=0;x<=COLS;x++)if(vertical[y][x])wallSegments.push({x1:x*TILE,y1:y*TILE,x2:x*TILE,y2:(y+1)*TILE});
 for(let y=0;y<=ROWS;y++)for(let x=0;x<COLS;x++)if(horizontal[y][x])wallSegments.push({x1:x*TILE,y1:y*TILE,x2:(x+1)*TILE,y2:y*TILE});
}
function blocked(x,y,r){
 const reach=r+WALL_HALF;if(stagePhase==='boss')return x<reach||y<reach||x>COLS*TILE-reach||y>ROWS*TILE-reach; if(x<reach||y<reach||x>COLS*TILE-reach||y>ROWS*TILE-reach)return true;
 for(let yy=Math.max(0,Math.floor((y-reach)/TILE));yy<=Math.min(ROWS-1,Math.floor((y+reach)/TILE));yy++)for(let xx=Math.max(0,Math.ceil((x-reach)/TILE));xx<=Math.min(COLS,Math.floor((x+reach)/TILE));xx++)if(vertical[yy][xx]){const dy=Math.max(yy*TILE-y,0,y-(yy+1)*TILE);if((x-xx*TILE)**2+dy*dy<=reach*reach)return true;}
 for(let yy=Math.max(0,Math.ceil((y-reach)/TILE));yy<=Math.min(ROWS,Math.floor((y+reach)/TILE));yy++)for(let xx=Math.max(0,Math.floor((x-reach)/TILE));xx<=Math.min(COLS-1,Math.floor((x+reach)/TILE));xx++)if(horizontal[yy][xx]){const dx=Math.max(xx*TILE-x,0,x-(xx+1)*TILE);if((y-yy*TILE)**2+dx*dx<=reach*reach)return true;}
 return false;
}
function wall(x,y){return blocked(x,y,0)}
function destroyWallsAlongPunch(a,b,radius=56){if(stagePhase!=='hunt')return 0;const dx=b.x-a.x,dy=b.y-a.y,len=dx*dx+dy*dy||1,distance=(x,y)=>{const t=clamp(((x-a.x)*dx+(y-a.y)*dy)/len,0,1);return Math.hypot(x-(a.x+t*dx),y-(a.y+t*dy));};let removed=0;wallSegments=wallSegments.filter(w=>{const verticalWall=w.x1===w.x2,gx=Math.round(w.x1/TILE),gy=Math.round(w.y1/TILE);if(verticalWall&&(gx===0||gx===COLS)||!verticalWall&&(gy===0||gy===ROWS))return true;const mx=(w.x1+w.x2)/2,my=(w.y1+w.y2)/2;if(distance(mx,my)>radius+TILE/2)return true;if(verticalWall){const row=Math.floor(Math.min(w.y1,w.y2)/TILE);if(vertical[row]?.[gx]){vertical[row][gx]=false;removed++;}}else{const col=Math.floor(Math.min(w.x1,w.x2)/TILE);if(horizontal[gy]?.[col]){horizontal[gy][col]=false;removed++;}}return false;});if(removed){fieldCache.clear();flow=[];flowTimer=0;}return removed;}
function move(e,dx,dy){const steps=Math.max(1,Math.ceil(Math.max(Math.abs(dx),Math.abs(dy))/4));for(let i=0;i<steps;i++){if(!blocked(e.x+dx/steps,e.y,e.r))e.x+=dx/steps;if(!blocked(e.x,e.y+dy/steps,e.r))e.y+=dy/steps;}}
function lineClear(a,b){const dx=b.x-a.x,dy=b.y-a.y;if(stagePhase==='boss')return true;
 if(a.x<0||a.y<0||b.x<0||b.y<0||a.x>COLS*TILE||b.x>COLS*TILE||a.y>ROWS*TILE||b.y>ROWS*TILE)return false;
 if(Math.abs(dx)>1e-8)for(let x=Math.ceil(Math.min(a.x,b.x)/TILE);x<=Math.floor(Math.max(a.x,b.x)/TILE);x++){const t=(x*TILE-a.x)/dx;if(t<0||t>1)continue;const y=(a.y+dy*t)/TILE,iy=Math.floor(y);if(vertical[iy]?.[x]||Math.abs(y-Math.round(y))<1e-7&&vertical[iy-1]?.[x])return false;}
 if(Math.abs(dy)>1e-8)for(let y=Math.ceil(Math.min(a.y,b.y)/TILE);y<=Math.floor(Math.max(a.y,b.y)/TILE);y++){const t=(y*TILE-a.y)/dy;if(t<0||t>1)continue;const x=(a.x+dx*t)/TILE,ix=Math.floor(x);if(horizontal[y]?.[ix]||Math.abs(x-Math.round(x))<1e-7&&horizontal[y]?.[ix-1])return false;}
 return true;
}
function fieldFor(target){const x=clamp(Math.floor(target.x/TILE),0,COLS-1),y=clamp(Math.floor(target.y/TILE),0,ROWS-1),key=x+','+y;if(fieldCache.has(key))return fieldCache.get(key);const field=Array.from({length:ROWS},()=>Array(COLS).fill(9999)),queue=[[x,y]];field[y][x]=0;
 for(let head=0;head<queue.length;head++){const [cx,cy]=queue[head];for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=cx+dx,ny=cy+dy;if(passage(cx,cy,nx,ny)&&field[ny][nx]===9999){field[ny][nx]=field[cy][cx]+1;queue.push([nx,ny]);}}}
 if(fieldCache.size>90)fieldCache.clear();fieldCache.set(key,field);return field;
}
function updateFlow(){flow=fieldFor(decoy||player)}
function travelClear(a,b,r){if(blocked(b.x,b.y,r))return false;const pad=r+WALL_HALF;return [[0,0],[-pad,-pad],[-pad,pad],[pad,-pad],[pad,pad]].every(([x,y])=>lineClear({x:a.x+x,y:a.y+y},{x:b.x+x,y:b.y+y}));}
function navigate(e,speed,dt,target){if(!target||speed===0)return;let tx=target.x,ty=target.y;
 // Waypoint routing uses the same edges as physical collision.
 const x=clamp(Math.floor(e.x/TILE),0,COLS-1),y=clamp(Math.floor(e.y/TILE),0,ROWS-1),f=fieldFor(target);
 if(!travelClear(e,target,e.r)){let best={x,y,v:f[y][x]};for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy;if(passage(x,y,nx,ny)&&f[ny][nx]<best.v)best={x:nx,y:ny,v:f[ny][nx]};}tx=(best.x+.5)*TILE;ty=(best.y+.5)*TILE;
 if(best.x!==x&&Math.abs(e.y-(y+.5)*TILE)>3){tx=(x+.5)*TILE;ty=(y+.5)*TILE}else if(best.y!==y&&Math.abs(e.x-(x+.5)*TILE)>3){tx=(x+.5)*TILE;ty=(y+.5)*TILE}}
 const distance=Math.hypot(tx-e.x,ty-e.y);if(distance<2)return;const step=Math.min(Math.abs(speed)*dt,distance)*Math.sign(speed);move(e,(tx-e.x)/distance*step,(ty-e.y)/distance*step);
}
function drawMaze(){ctx.fillStyle='#142035';for(let y=Math.floor(camera.y/TILE);y<=Math.min(ROWS-1,Math.ceil((camera.y+canvas.clientHeight)/TILE));y++)for(let x=Math.floor(camera.x/TILE);x<=Math.min(COLS-1,Math.ceil((camera.x+canvas.clientWidth)/TILE));x++)ctx.fillRect((x+.5)*TILE-camera.x,(y+.5)*TILE-camera.y,1,1);
 if(stagePhase==='boss')return;
 ctx.strokeStyle=STAGES[sector-1].color;ctx.lineWidth=WALL_HALF*2;ctx.beginPath();for(const w of wallSegments){if(w.x2<camera.x||w.y2<camera.y||w.x1>camera.x+canvas.clientWidth||w.y1>camera.y+canvas.clientHeight)continue;ctx.moveTo(w.x1-camera.x,w.y1-camera.y);ctx.lineTo(w.x2-camera.x,w.y2-camera.y);}ctx.stroke();
}

