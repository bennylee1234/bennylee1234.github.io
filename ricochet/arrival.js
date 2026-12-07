'use strict';
let arrivalTime=0,regroupTimer=0,regroupMarks=[];
function beginBoss(){if(stagePhase!=='hunt')return;stagePhase='arrival';arrivalTime=1.8;bullets=[];hazards=[];regroupMarks=[];mouse.down=false;$('arrival').hidden=false;$('arrivalBoss').textContent=STAGES[sector-1].boss;player.invuln=3;soundtrack.fx('start');soundtrack.signature(sector-1,'finale');}
function tickArrival(dt){arrivalTime-=dt;if(arrivalTime<=0){$('arrival').hidden=true;spawnBoss();}}
function regroupSurvivors(dt){if(stagePhase!=='hunt')return;const survivors=enemies.filter(e=>!e.boss&&e.hp>0);if(survivors.length<1||survivors.length>=7){regroupMarks=[];return;}regroupTimer-=dt;
 for(const mark of regroupMarks){mark.delay-=dt;if(mark.delay<=0&&mark.enemy.hp>0){const e=mark.enemy;let p=mark.pos;if(dist(p,player)<85||dist(p,player)>320||blocked(p.x,p.y,e.r))p=findRegroupSpot(e);if(p){sparks(e.x,e.y,ENEMIES[e.type].color,12);e.x=p.x;e.y=p.y;e.cd=Math.max(e.cd,1);e.reveal=2;e.vx=e.vy=0;e.goal={x:player.x,y:player.y};e.think=0;sparks(e.x,e.y,ENEMIES[e.type].color,15);}}}regroupMarks=regroupMarks.filter(m=>m.delay>0&&m.enemy.hp>0);
 if(regroupTimer<=0&&!regroupMarks.length){regroupTimer=4;for(const e of survivors)if(dist(e,player)>280||!lineClear(e,player)&&fieldFor(player)[Math.floor(e.y/TILE)][Math.floor(e.x/TILE)]>4){const p=findRegroupSpot(e);if(p)regroupMarks.push({enemy:e,pos:p,delay:.8});}if(regroupMarks.length)toast('FINAL HOSTILES · TELEPORT INCOMING');}}
function findRegroupSpot(e){const f=fieldFor(player);return pick(floor.filter(p=>dist(p,player)>=110&&dist(p,player)<=260&&!blocked(p.x,p.y,e.r)&&f[Math.floor(p.y/TILE)][Math.floor(p.x/TILE)]<=4&&!enemies.some(o=>o!==e&&o.hp>0&&dist(o,p)<35)&&!regroupMarks.some(m=>dist(m.pos,p)<35)));}
function drawRegroup(){ctx.save();ctx.strokeStyle='#ff9e77';ctx.lineWidth=2;for(const m of regroupMarks){ctx.beginPath();ctx.arc(m.pos.x-camera.x,m.pos.y-camera.y,12+m.delay*16,0,TAU);ctx.stroke();}ctx.restore();}

