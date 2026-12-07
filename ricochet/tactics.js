'use strict';
let squads=new Map(),hazards=[],healBeams=[],tacticalClock=0;
function resetTactics(){squads.clear();hazards=[];healBeams=[];tacticalClock=0;player.snared=0;player.vx=0;player.vy=0;}
function configureEnemy(e){e.squad=Math.floor(enemies.length/4);e.role=e.type===8?'medic':e.type===5?'shield':[3,4,1].includes(e.type)?'suppress':e.id%2?'flank-left':'flank-right';e.think=rnd(0,.3);e.memory=0;e.lastSeen=null;e.goal=null;e.dodgeTime=0;e.dodgeCD=rnd(.2,.6);e.reveal=0;e.cloakPhase=rnd(0,8);e.trapCD=rnd(2,5);e.heal=0;e.healTarget=null;e.skill=rnd(.72,1.22)*runDifficulty;e.reaction=rnd(.16,.46)/e.skill;e.aimError=rnd(.025,.13)/e.skill;e.aggression=rnd(.75,1.3);e.strafeRate=rnd(.8,2.1);e.strafePhase=rnd(0,TAU);e.burstSize=Math.floor(rnd(2,6));e.burstRest=rnd(.25,.85);e.vx=0;e.vy=0;return e;}
function cloaked(e){if(e.boss)return bossIsCloaked(e);return !e.boss&&e.type===2&&e.reveal<=0&&e.cloakPhase%9<5.5&&!livingTeam().some(p=>p.recon>0||dist(e,p)<=65);}
function squadFor(e){if(!squads.has(e.squad))squads.set(e.squad,{lastSeen:null,memory:0,spotter:null});return squads.get(e.squad)}
function tacticalPoint(e,target,kind){const direction=Math.atan2(e.y-target.y,e.x-target.x),side=e.role==='flank-left'?1:-1;let angle=direction,radius=190;
 if(kind==='flank'){angle+=side*1.35;radius=160}else if(kind==='cover')radius=260;else if(kind==='shield')radius=85;
 const desired={x:target.x+Math.cos(angle)*radius,y:target.y+Math.sin(angle)*radius};const choices=floor.filter(p=>dist(p,target)<380&&dist(p,target)>65);let best=null,value=Infinity;for(const p of choices){const cover=kind==='cover'&&lineClear(p,target)?350:0,occupied=enemies.some(o=>o!==e&&o.goal&&dist(o.goal,p)<40)?100:0,v=dist(p,desired)+dist(p,e)*.12+cover+occupied;if(v<value){value=v;best=p}}return best||target;
}
function chooseGoal(e,target,visible){const allies=enemies.filter(o=>o!==e&&!o.boss&&o.hp>0&&o.squad===e.squad);
 if(e.type===8){const wounded=enemies.filter(o=>o!==e&&o.hp>0&&o.hp<o.maxHp&&dist(o,e)<600).sort((a,b)=>a.hp/a.maxHp-b.hp/b.maxHp)[0];e.healTarget=wounded||null;e.goal=wounded||tacticalPoint(e,target,'cover');e.action=wounded?'REPAIR':'SUPPORT';return;}
 if(e.hp<e.maxHp*.35){const medic=allies.find(o=>o.type===8);e.goal=medic||tacticalPoint(e,target,'cover');e.action='RETREAT';return;}
 if(e.role.startsWith('flank')&&allies.some(o=>o.role==='suppress'||o.role==='shield')){e.goal=tacticalPoint(e,target,'flank');e.action='FLANK';}
 else if(e.type===5){e.goal=tacticalPoint(e,target,'shield');e.action='SCREEN';}
 else if(e.role==='suppress'&&visible){e.goal=tacticalPoint(e,target,dist(e,target)<140?'cover':'flank');e.action='COVER FIRE';}
 else{e.goal=target;e.action='PURSUE';}
}
function tryDodge(e){if(e.dodgeCD>0||ENEMIES[e.type].speed===0)return false;let threat=null,soon=.48;
 for(const b of bullets){if(!b.friendly||b.life<=0||dist(e,b)>260||!lineClear(e,b))continue;const speed2=b.vx*b.vx+b.vy*b.vy,t=((e.x-b.x)*b.vx+(e.y-b.y)*b.vy)/speed2;if(t<.08||t>soon)continue;const miss=Math.hypot(b.x+b.vx*t-e.x,b.y+b.vy*t-e.y);if(miss<e.r+b.r+10){threat=b;soon=t}}
 if(!threat)return false;const a=Math.atan2(threat.vy,threat.vx)+Math.PI/2;for(const sign of [e.id%2?1:-1,e.id%2?-1:1]){const dx=Math.cos(a)*sign,dy=Math.sin(a)*sign;if(!blocked(e.x+dx*30,e.y+dy*30,e.r)&&lineClear(e,{x:e.x+dx*30,y:e.y+dy*30})){e.dodgeX=dx;e.dodgeY=dy;e.dodgeTime=.19;e.dodgeCD=rnd(.75,1.5)/(e.skill||1);e.action='EVADE';return true}}return false;
}
function layHazard(e){if(hazards.length>=45||hazards.some(h=>dist(h,e)<80)||blocked(e.x,e.y,10))return;hazards.push({id:++uid,x:e.x,y:e.y,kind:e.type===6?'mine':'snare',arm:1.15,fuse:null,life:32,r:9});e.trapCD=e.type===6?6:8;spatialFX('switch',e);}
function tickHazards(dt){for(const h of hazards){h.life-=dt;h.arm-=dt;if(h.life<=0||h.arm>0)continue;if(h.fuse===null&&livingTeam().some(p=>dist(h,p)<(h.kind==='mine'?48:30)&&lineClear(h,p))){h.fuse=h.kind==='mine'?.48:.22;toast('HAZARD TRIGGERED · MOVE AWAY');continue;}if(h.fuse!==null){h.fuse-=dt;if(h.fuse<=0){h.life=0;sparks(h.x,h.y,'#ff985e',16);spatialFX('explosion',h);for(const p of livingTeam())if(dist(h,p)<(h.kind==='mine'?88:55)&&lineClear(h,p)){if(h.kind==='mine')hurtActor(p,32);else if(p.dashing<=0&&!(powers[2]>0))p.snared=2.5;}}}}hazards=hazards.filter(h=>h.life>0);}
function tickEnemies(dt){const enemyDt=dt*(powers[8]>0?.45:1),target=decoy||teamAnchor();tacticalClock+=enemyDt;healBeams=[];huntPulse-=enemyDt;if(huntPulse<=0){huntPulse=1.5;huntSignal={x:target.x,y:target.y};}
 for(const s of squads.values())s.memory=Math.max(0,s.memory-enemyDt);
 // Sightings are shared only within the squad, and expire without renewed contact.
 for(const e of enemies){if(e.hp<=0||e.boss||e.stun>0)continue;const target=decoy||nearestPlayer(e);if(dist(e,target)<650&&enemySees(e,target)){const s=squadFor(e);s.lastSeen={x:target.x,y:target.y,vx:target.vx||0,vy:target.vy||0};s.memory=7;s.spotter=e.id;e.lastSeen=s.lastSeen;e.memory=7;}}
 for(const e of [...enemies]){if(e.hp<=0)continue;const target=decoy||nearestPlayer(e);e.slow=Math.max(0,e.slow-dt);e.stun=Math.max(0,e.stun-dt);e.reveal=Math.max(0,(e.reveal||0)-dt);if(e.stun>0)continue;e.cd-=enemyDt;const d=dist(e,target),visible=d<750&&enemySees(e,target);e.angle=Math.atan2(target.y-e.y,target.x-e.x);
 if(e.boss){tickBoss(e,enemyDt,target);continue;}
 e.cloakPhase+=enemyDt;e.dodgeCD-=enemyDt;e.dodgeTime=Math.max(0,e.dodgeTime-enemyDt);e.think-=enemyDt;e.trapCD-=enemyDt;const s=squadFor(e),known=s.memory>0?s.lastSeen:huntSignal;
 if(e.think<=0){e.think=e.reaction;tryDodge(e);if(known){if(!visible&&d>350){e.goal=known;e.action='HUNT'}else chooseGoal(e,known,visible);}else if(!e.goal||dist(e,e.goal)<20){e.goal=pick(floor.filter(p=>dist(e,p)<350));e.action='PATROL';}}
 let speed=ENEMIES[e.type].speed*e.aggression*(enemies.filter(o=>!o.boss).length<=3?1.3:1)*(e.slow>0?.4:1);
 if(e.dodgeTime>0){move(e,e.dodgeX*speed*2.2*enemyDt,e.dodgeY*speed*2.2*enemyDt);}
 else if(e.goal&&dist(e,e.goal)>(e.type===8&&e.healTarget?95:15))humanNavigate(e,speed,enemyDt,e.goal);
 else if(visible){const a=e.angle+Math.PI/2,sign=Math.sin(tacticalClock*e.strafeRate+e.strafePhase)>0?1:-1;move(e,Math.cos(a)*speed*.6*enemyDt*sign,Math.sin(a)*speed*.6*enemyDt*sign);}
 // Keep squad members from piling up in the same firing position.
 if(speed)for(const o of enemies)if(o!==e&&o.hp>0&&dist(e,o)<e.r+o.r+8&&dist(e,o)>.1){const a=Math.atan2(e.y-o.y,e.x-o.x);move(e,Math.cos(a)*32*enemyDt,Math.sin(a)*32*enemyDt);}
 if(e.type===2&&cloaked(e)&&d<125&&visible)e.reveal=.85;
 if(visible&&d<(e.type===4?750:530)&&e.cd<=0&&!cloaked(e)){const lead=Math.min(.55,d/(e.type===4?520:230))*clamp(.55+(e.skill-1)*.5,.3,.85),aim={x:target.x+(target.vx||0)*lead,y:target.y+(target.vy||0)*lead};enemyShoot(e,lineClear(e,aim)?aim:target);e.reveal=Math.max(e.reveal,.8);}
 if(e.type===8){const wounded=e.healTarget;if(wounded&&wounded.hp>0&&wounded.hp<wounded.maxHp&&dist(e,wounded)<180&&lineClear(e,wounded)){wounded.hp=Math.min(wounded.maxHp,wounded.hp+12*enemyDt);healBeams.push({from:e,to:wounded});e.action='REPAIR';}}
 if((e.type===6||e.type===9)&&known&&d>100&&d<600&&e.trapCD<=0)layHazard(e);
 if(d<e.r+player.r+3&&!decoy){e.reveal=1;hurtActor(target,8);}
 }enemies=enemies.filter(e=>e.hp>0);
}
function drawTactics(){for(const h of hazards){const x=h.x-camera.x,y=h.y-camera.y;if(x<-100||y<-100||x>canvas.clientWidth+100||y>canvas.clientHeight+100)continue;ctx.save();ctx.translate(x,y);ctx.strokeStyle=h.kind==='mine'?'#ff985e':'#e37dff';ctx.fillStyle=ctx.strokeStyle;ctx.globalAlpha=h.arm>0?.4:1;ctx.lineWidth=1.5;ctx.strokeRect(-7,-7,14,14);ctx.fillRect(-2,-2,4,4);ctx.beginPath();ctx.arc(0,0,h.fuse!==null?(h.kind==='mine'?88:55):12+Math.sin(time*5)*2,0,TAU);ctx.stroke();if(h.fuse!==null){ctx.globalAlpha=.12;ctx.fill();}ctx.restore();}
 for(const beam of healBeams){ctx.strokeStyle='#5ddac7';ctx.lineWidth=2;ctx.setLineDash([5,4]);ctx.beginPath();ctx.moveTo(beam.from.x-camera.x,beam.from.y-camera.y);ctx.lineTo(beam.to.x-camera.x,beam.to.y-camera.y);ctx.stroke();ctx.setLineDash([]);}
}

function humanNavigate(e,speed,dt,target){const x=e.x,y=e.y;navigate(e,speed,dt,target);const desiredX=(e.x-x)/dt,desiredY=(e.y-y)/dt;e.x=x;e.y=y;const blend=Math.min(1,dt*12);e.vx+=(desiredX-e.vx)*blend;e.vy+=(desiredY-e.vy)*blend;move(e,e.vx*dt,e.vy*dt);}

