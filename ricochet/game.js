'use strict';
const $=id=>document.getElementById(id);
const WEAPONS=[
 {
  "name": "Pulse pistol",
  "desc": "Precise pulses. Three clean ricochets.",
  "detail": "Balanced 22-damage pulses with three wall reflections.",
  "damage": 22,
  "rate": 0.4,
  "speed": 440,
  "bounce": 3,
  "count": 1,
  "color": "#67e8ff",
  "glyph": "╾━╤━"
 },
 {
  "name": "Scattergun",
  "desc": "Ten pellets in a sweeping fan.",
  "detail": "Ten pellets per volley. Each deals 20 damage and ricochets twice.",
  "damage": 20,
  "rate": 1.05,
  "speed": 390,
  "bounce": 2,
  "count": 10,
  "spread": 0.105,
  "color": "#ffc77d",
  "glyph": "╾═╦═"
 },
 {
  "name": "Gatling gun",
  "desc": "High-speed rotary micro-rounds.",
  "detail": "Fires every 0.07 seconds with alternating barrel offsets and a narrow spread.",
  "damage": 6,
  "rate": 0.07,
  "speed": 650,
  "bounce": 1,
  "count": 1,
  "spread": 0.035,
  "color": "#c4ff61",
  "glyph": "╾┿━━"
 },
 {
  "name": "Sniper",
  "desc": "A long-range penetrating precision shot.",
  "detail": "100-damage high-speed slugs pierce enemies along a 1,250-unit firing lane.",
  "damage": 100,
  "rate": 1.5,
  "speed": 1200,
  "bounce": 1,
  "count": 1,
  "pierce": true,
  "range": 1250,
  "color": "#f1f7ff",
  "glyph": "╾════"
 },
 {
  "name": "Photon laser",
  "kind": "laser",
  "desc": "Instant beam · 30 damage every 0.5s.",
  "detail": "Instant 1,800-unit piercing beam. Deals 30 damage every half-second and stops at walls.",
  "damage": 30,
  "rate": 0.5,
  "speed": 0,
  "bounce": 0,
  "count": 1,
  "range": 1800,
  "color": "#c5a1ff",
  "glyph": "╾━━━━"
 },
 {
  "name": "Phase rocket launcher",
  "kind": "rocket",
  "desc": "Wall-phasing rockets. Huge blast radius.",
  "detail": "Rockets fly through walls and burst for 85 direct damage plus a 170-unit splash. Blasts penetrate nearby walls.",
  "damage": 85,
  "rate": 1.7,
  "speed": 340,
  "bounce": 0,
  "count": 1,
  "blast": 170,
  "radius": 6,
  "throughWalls": true,
  "range": 1000,
  "color": "#ffae70",
  "glyph": "╾━➤"
 },
 {
  "name": "Bankshot",
  "desc": "Heavy ricochets trigger impact blasts.",
  "detail": "Oversized rounds bounce twelve times. Each wall impact triggers a small 55-unit explosion.",
  "damage": 30,
  "rate": 0.75,
  "speed": 400,
  "bounce": 12,
  "count": 1,
  "radius": 9,
  "bounceBlast": 55,
  "color": "#ffe077",
  "glyph": "╾━◉"
 },
 {
  "name": "Frog caster",
  "kind": "frog",
  "desc": "Hopping hunters pursue your enemies.",
  "detail": "Launches two small frogs that leap along maze routes, chase enemies, and deal 35 contact damage.",
  "damage": 35,
  "rate": 1.5,
  "speed": 0,
  "bounce": 0,
  "count": 2,
  "color": "#86f69b",
  "glyph": "╾━♧"
 },
 {
  "name": "Seeker",
  "desc": "Guided missiles curve into the fight.",
  "detail": "Homing rounds turn toward nearby enemies and ricochet three times.",
  "damage": 50,
  "rate": 0.8,
  "speed": 300,
  "bounce": 3,
  "count": 1,
  "homing": true,
  "color": "#ffaa66",
  "glyph": "╾━⌖"
 },
 {
  "name": "Chain lightning",
  "kind": "chain",
  "desc": "One strike. Three electrical jumps.",
  "detail": "Instant lightning strikes a target then jumps three times to nearby enemies, losing 20% damage per jump.",
  "damage": 36,
  "rate": 1.1,
  "speed": 0,
  "bounce": 3,
  "count": 1,
  "range": 550,
  "color": "#a6c4ff",
  "glyph": "╾━ϟ"
 },
 {
  "name": "Curling proximity mines",
  "kind": "mines",
  "desc": "Six sliding mines. Ten-hit armor.",
  "detail": "Deploys six homing mines. Enemy contact triggers a large splash. Incoming bullets trigger smaller retaliatory blasts; the tenth hit detonates the mine. Maximum twelve active mines per pilot.",
  "damage": 70,
  "rate": 5,
  "speed": 0,
  "bounce": 0,
  "count": 6,
  "color": "#ffd783",
  "glyph": "╾━✦"
 },
 {
  "name": "Spike",
  "kind": "spike",
  "desc": "Six extending blades. Close-range havoc.",
  "detail": "Six blades extend and retract around the pilot, dealing 45 contact damage per target per thrust.",
  "damage": 45,
  "rate": 1.1,
  "speed": 0,
  "bounce": 0,
  "count": 6,
  "range": 100,
  "color": "#e5f9ff",
  "glyph": "╾━✶"
 },
 {
  "name": "Serious Consecutive Punching Gloves",
  "kind": "gloves",
  "hidden": true,
  "desc": "Rapid punches hit nearby enemies.",
  "detail": "Automatically punches nearby enemies for 60 damage, 2.5 times per second. Every 10th punch is a wall-breaking serious punch dealing 300 damage.",
  "damage": 60,
  "rate": 0.4,
  "speed": 0,
  "bounce": 0,
  "count": 1,
  "range": 1000,
  "color": "#ff8e71",
  "glyph": "✊"
 }
];
const ITEMS=[
 {name:'Medkit',glyph:'✚',desc:'Restore 40 hull integrity.'},
 {name:'Armor plate',glyph:'▣',desc:'Add 40 armor that absorbs incoming damage.'},
 {name:'Repair drone',glyph:'♧',desc:'Restore 6 hull per second for 15 seconds.'},
 {name:'EMP charge',glyph:'ϟ',desc:'Stun and reveal nearby enemies for 6 seconds; disarm nearby mines and traps.'},
 {name:'Blast charge',glyph:'✹',desc:'Deal 120 damage to every enemy within 240 units.'},
 {name:'Phase anchor',glyph:'⌘',desc:'Teleport safely to the sector entrance.'},
 {name:'Decoy beacon',glyph:'♙',desc:'Draw enemy movement and fire for 12 seconds.'},
 {name:'Recon chip',glyph:'⌖',desc:'Reveal enemies on the map and expose cloaked stalkers for 30 seconds.'},
 {name:'Overclock cell',glyph:'▥',desc:'Reset dash cooldown and trigger 10 seconds of rapid fire.'},
 {name:'Hull core',glyph:'♥',desc:'Permanently add 10 maximum hull and heal 25.'}
];
const POWERS=[
 {name:'Rapid fire',desc:'Doubles your fire rate for 15 seconds.',color:'#ffe077'},
 {name:'Overdrive',desc:'Move 50% faster for 15 seconds.',color:'#67e8ff'},
 {name:'Aegis',desc:'Become immune to damage for 10 seconds.',color:'#a1b7ff'},
 {name:'Double damage',desc:'All weapons deal double damage for 15 seconds.',color:'#ff8d73'},
 {name:'Ghost rounds',desc:'Shots penetrate enemies for 15 seconds.',color:'#e3b5ff'},
 {name:'Ricochet boost',desc:'Every shot gains eight reflections for 20 seconds.',color:'#ffe99c'},
 {name:'Magnet',desc:'Pull supplies from 200 units away for 20 seconds.',color:'#ffa0d2'},
 {name:'Regeneration',desc:'Heal 4 hull per second for 15 seconds.',color:'#c4ff61'},
 {name:'Time warp',desc:'Slow enemies and hostile bullets by 55% for 12 seconds.',color:'#8acfff'},
 {name:'Vampire',desc:'Restore 5 hull per kill for 20 seconds.',color:'#ff6085'}
];
const ENEMIES=[
 {name:'Scout',hp:35,speed:84,rate:1.8,color:'#ff7185',desc:'Agile scout. Shares sightings, dodges incoming fire, and flanks with its squad.',glyph:'◇'},
 {name:'Sentry',hp:70,speed:58,rate:1.3,color:'#ffbc6b',desc:'Mobile squad anchor. Hunts your signal, relocates between bursts, and covers flanking allies with a three-shot fan.',glyph:'▣'},
 {name:'Stalker',hp:50,speed:105,rate:2.2,color:'#c291ff',desc:'Cycles true invisibility to infiltrate and flank. Firing, damage, close proximity, EMP, or recon reveals it.',glyph:'♠'},
 {name:'Gunner',hp:65,speed:48,rate:.5,color:'#ff6987',desc:'Suppresses your position while allies flank. Leads moving targets, strafes, and retreats when wounded.',glyph:'╬'},
 {name:'Sniper',hp:40,speed:40,rate:2.8,color:'#f5dd8b',desc:'Predicts movement and relocates to range. A red sight line warns of heavy shots.',glyph:'⌖'},
 {name:'Bulwark',hp:170,speed:34,rate:2.0,color:'#8aaeff',desc:'Screens the squad from the front and draws fire. Front armor reduces damage; flank it.',glyph:'▦'},
 {name:'Bomber',hp:55,speed:58,rate:2.4,color:'#ff985e',desc:'Lobs explosives and lays proximity mines. Shoot mines or use EMP; a flashing ring warns before detonation.',glyph:'✹'},
 {name:'Splitter',hp:70,speed:64,rate:2.1,color:'#8cda8e',desc:'Dodges and flanks with spread fire, then splits into two scouts on death.',glyph:'⧉'},
 {name:'Medic',hp:55,speed:46,rate:1.9,color:'#5ddac7',desc:'Seeks wounded allies and repairs them through a visible beam. Walls interrupt healing; wounded squadmates retreat toward it.',glyph:'✚'},
 {name:'Warden',hp:110,speed:40,rate:2.4,color:'#e37dff',desc:'Lays slowing snare traps and fires ricocheting rings. Shoot traps, disarm with EMP, or dash clear.',glyph:'✳'}
];
const BOSSES=STAGES.map(p=>({name:p.boss,hp:p.hp,color:p.color,desc:p.desc}));
const NAMES=STAGES.map(p=>p.name);
const canvas=$('game'),ctx=canvas.getContext('2d'),mini=$('minimap').getContext('2d');
const TILE=88,COLS=43,ROWS=33,TAU=Math.PI*2;
let grid=[],floor=[],enemies=[],bullets=[],drops=[],particles=[],player,sector=1,score=0,mode='ready',weapon=0,selectedItem=0;
let keys={},mouse={x:0,y:0,down:false,inside:false},camera={x:0,y:0},time=0,last=0,flow=[],flowTimer=0,uid=0,shake=0;
let powers={},inventory=Array(10).fill(0),toastTimer=0,decoy=null,guideResume=false,boss=null,hiddenWeaponUnlocked=false;
const rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)],clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function availableWeaponIndices(){return WEAPONS.map((_,i)=>i).filter(i=>!WEAPONS[i].hidden||hiddenWeaponUnlocked)}
function cycleWeaponIndex(current){const list=availableWeaponIndices(),i=list.indexOf(current);return list[(i+1)%list.length]}
function updateSecretGearTabs(){const w=document.querySelector('[data-tab="weapons"]'),m=document.querySelector('[data-tab="modules"]');if(w)w.textContent='Weapons / '+availableWeaponIndices().length;if(m)m.textContent='Modules / '+(modules.has(10)?11:10)}
function isBossSector(){return true}
function spawn(type,pos,small=false){let t=ENEMIES[type];const e={id:++uid,type,x:pos.x,y:pos.y,r:type===5?14:11,hp:t.hp*(1+(sector-1)*.1),maxHp:t.hp*(1+(sector-1)*.1),cd:rnd(.7,2),angle:0,slow:0,stun:0,heal:0,small};if(small){e.hp=e.maxHp=25;e.r=8}configureEnemy(e);enemies.push(e);return e;}
function initSector(){generate();bullets=[];particles=[];enemies=[];drops=[];boss=null;decoy=null;flow=[];flowTimer=0;resetTactics();resetSupport();resetArsenal();resetCampaign();wrecks=[];finale=null;
 player.x=3.5*TILE;player.y=3.5*TILE;player.invuln=2;player.cd=0;player.dash=0;
 let available=floor.filter(p=>Math.hypot(p.x-player.x,p.y-player.y)>400&&dist(p,player)<1250);const count=36+(sector-1)*6;
 let squadAnchor=null;for(let i=0;i<count;i++){if(i%4===0)squadAnchor=pick(available);const nearby=available.filter(p=>dist(p,squadAnchor)<250),p=pick(nearby.length?nearby:available);available=available.filter(q=>dist(p,q)>45);spawn(i<[...new Set(STAGES[sector-1].roster)].length?[...new Set(STAGES[sector-1].roster)][i]:stageEnemyType(i,count),p)}
 applyStageBudget();
 for(let i=0;i<10;i++){drops.push({...pick(floor.filter(p=>dist(p,player)>160)),kind:'item',type:i});drops.push({...pick(floor.filter(p=>dist(p,player)>180)),kind:'power',type:i});}
 for(let i=1;i<6;i++)if(!modules.has(i))drops.push({...pick(floor.filter(p=>dist(p,player)>120)),kind:'module',type:i});for(let i=0;i<team().length*3-team().reduce((n,p)=>n+(p.sidekickCount||0),0);i++)drops.push({...i<2?{x:player.x+(i?48:-48),y:player.y+30}:pick(floor.filter(p=>dist(p,player)>120)),kind:'module',type:0});
 for(const pilot of team())for(let type=6;type<MODULES.length;type++)if(type!==10&&!pilot.wingTypes.includes(type))drops.push({...pick(floor.filter(p=>dist(p,player)>140)),kind:'module',type});
 if(sector===5&&!hiddenWeaponUnlocked){const gloveSpot=floor.find(p=>p.x===.5*TILE&&p.y===.5*TILE);if(gloveSpot)drops.push({...gloveSpot,kind:'secretWeapon',hidden:true});}if(sector===1&&!modules.has(10)){const counterSpot=floor.find(p=>p.x===42.5*TILE&&p.y===32.5*TILE);if(counterSpot)drops.push({...counterSpot,kind:'module',type:10,hidden:true});}
 drops.push({x:player.x+48,y:player.y,kind:'item',type:0},{x:player.x,y:player.y+48,kind:'power',type:0});
 regroupTeam();$('sector').textContent=String(sector).padStart(2,'0');$('mapCaption').textContent=NAMES[sector-1];$('bossHud').hidden=!boss;if(boss)$('bossName').textContent=BOSSES[boss.type].name;
 $('objective').textContent='CLEAR HOSTILES · THEN BOSS';toast('SECTOR '+String(sector).padStart(2,'0')+' / '+NAMES[sector-1]);updateSecretGearTabs();updateHUD();
}
function newGame(){soundtrack.unlock();soundtrack.fx('start');runDifficulty=rnd(.88,1.12);resetSupport(true);sector=startingLevel;keys={};score=0;powers={};inventory=Array(10).fill(0);inventory[0]=2;inventory[1]=1;selectedItem=0;weapon=0;hiddenWeaponUnlocked=false;player={x:0,y:0,r:10,hp:100,maxHp:100,armor:0,cd:0,dash:0,dashing:0,invuln:0,repair:0,recon:0};initCoop();initSector();updateWeapon();updateInventory();mode='playing';$('overlay').hidden=true;updateHUD();window.scrollTo?.(0,0);canvas.focus({preventScroll:true});}
function addBullet(origin,a,w,friendly=true){if(!friendly&&!origin.boss){origin.shotSerial=(origin.shotSerial||0)+1;if(origin.shotSerial%2===0)return;}if(bullets.filter(b=>b.friendly===friendly).length>160)return;const b={id:++uid,x:origin.x+Math.cos(a)*(origin.r+5),y:origin.y+Math.sin(a)*(origin.r+5),vx:Math.cos(a)*w.speed,vy:Math.sin(a)*w.speed,r:w.radius||3,damage:w.damage*(friendly&&powers[3]>0?2:1),bounces:w.bounce+(friendly&&powers[5]>0?8:0),life:w.bounce>5?5:3.5,color:friendly?w.color:'#ff765c',owner:origin.tag||'P1',friendly,pierce:w.pierce||(friendly&&powers[4]>0),blast:w.blast||0,slow:w.slow,homing:w.homing,hit:new Set(),throughWalls:!!w.throughWalls,bounceBlast:w.bounceBlast||0,kind:w.kind};if(!b.throughWalls&&(blocked(b.x,b.y,b.r)||!lineClear(origin,b))){b.x=origin.x;b.y=origin.y}bullets.push(b)}
function shootPlayer(){fireActor(player,weapon)}
function enemyShoot(e,target){spatialFX('enemy',e,{boss:e.boss});const a=Math.atan2(target.y-e.y,target.x-e.x)+(e.boss?0:rnd(-1,1)*(e.aimError||.05));e.angle=a;
 if(e.boss){bossAttack(e,target);return}
 const t=ENEMIES[e.type];let count=e.type===1||e.type===7?3:e.type===9?8:e.type===2?2:1;for(let i=0;i<count;i++)addBullet(e,e.type===9?i*TAU/count+time*.2:a+(i-(count-1)/2)*.14,{speed:e.type===4?520:e.type===6?150:230,damage:(e.type===4?24:e.type===6?22:10)*(1+(sector-1)*.035),bounce:e.type===9?5:2,color:t.color,radius:e.type===6?6:3,blast:e.type===6?55:0},false);e.cd=t.rate*1.15*rnd(.85,1.15)/(e.skill||1);e.shots=(e.shots||0)+1;if(e.shots>=(e.burstSize||4)){e.cd+=e.burstRest||.5;e.shots=0;}
}
function hurtEnemy(e,damage,b){if(e.hp<=0)return;spatialFX('hit',e);impactFX(e);e.reveal=1.3;let amount=damage;if(e.type===5&&!e.boss&&b){const incoming=Math.atan2(-b.vy,-b.vx);if(Math.cos(incoming-e.angle)>.4)amount*=.3}e.hp-=amount;if(b?.slow)e.slow=3;sparks(e.x,e.y,e.boss?BOSSES[e.type].color:ENEMIES[e.type].color,4);if(e.hp<=0){wreckFX(e);score+=e.boss?3000:(e.type+1)*30;shake=Math.max(shake,e.boss?12:2);sparks(e.x,e.y,e.boss?BOSSES[e.type].color:ENEMIES[e.type].color,e.boss?60:15);if(powers[9]>0){const ally=nearestPlayer(e);if(ally.hp>0)ally.hp=Math.min(ally.maxHp,ally.hp+5);}if(e.type===7&&!e.boss&&!e.small){for(let i=0;i<2;i++)spawn(0,{x:e.x+rnd(-6,6),y:e.y+rnd(-6,6)},true)}if(Math.random()<.3||e.boss)drops.push({x:e.x,y:e.y,kind:Math.random()<.5?'item':'power',type:Math.floor(rnd(0,10))});spatialFX('explosion',e,{boss:e.boss});}}
function hurtPlayer(damage){hurtActor(player,damage)}
function explosion(b){if(b.friendly)weaponFX.push({kind:"blast",x:b.x,y:b.y,r:b.blast,life:.35,maxLife:.35,color:friendlyColor({tag:b.owner})});spatialFX('explosion',b);sparks(b.x,b.y,b.color,20);if(b.friendly){for(const e of enemies)if(e.hp>0&&dist(e,b)<b.blast&&(b.throughWalls||lineClear(b,e)))hurtEnemy(e,b.damage*.65,b)}else for(const actor of livingTeam())if(dist(actor,b)<b.blast&&lineClear(b,actor))hurtActor(actor,b.damage*.65)}
function tickBullets(dt){repelCounterBullets();const slices=Math.max(1,Math.ceil(Math.max(0,...bullets.map(b=>Math.hypot(b.vx,b.vy)))*dt/4)),slice=dt/slices,allies=bullets.filter(b=>b.friendly),hostiles=bullets.filter(b=>!b.friendly);for(let frame=0;frame<slices;frame++)for(const b of bullets){if(b.life<=0)continue;if(frame===0&&b.friendly){b.trail??=[];b.trail.push({x:b.x,y:b.y});if(b.trail.length>4)b.trail.shift();}b.life-=slice;if(b.life<=0){if(b.friendly&&b.kind==='rocket')explosion(b);continue;}const stepTime=slice*(!b.friendly&&powers[8]>0?.45:1);if(b.homing){const target=enemies.filter(e=>e.hp>0&&!cloaked(e)&&dist(e,b)<330).sort((a,c)=>dist(a,b)-dist(c,b))[0];if(target){let a=Math.atan2(b.vy,b.vx),want=Math.atan2(target.y-b.y,target.x-b.x),diff=Math.atan2(Math.sin(want-a),Math.cos(want-a));a+=clamp(diff,-stepTime*3,stepTime*3);let speed=Math.hypot(b.vx,b.vy);b.vx=Math.cos(a)*speed;b.vy=Math.sin(a)*speed}}
 const steps=Math.max(1,Math.ceil(Math.hypot(b.vx,b.vy)*stepTime/4));for(let s=0;s<steps&&b.life>0;s++){let dx=b.vx*stepTime/steps,dy=b.vy*stepTime/steps;let hitWall=false;
 if(!b.throughWalls&&blocked(b.x+dx,b.y,b.r)){b.vx*=-1;hitWall=true}else b.x+=dx;
 if(!b.throughWalls&&blocked(b.x,b.y+dy,b.r)){b.vy*=-1;hitWall=true}else b.y+=dy;
 if(hitWall){if(b.bounceBlast)arsenalBlast(b,b.bounceBlast,b.damage*.45);spatialFX('ricochet',b);sparks(b.x,b.y,b.color,2);if(b.bounces--<=0){b.life=0;break}}
 if(!b.friendly&&interceptMine(b))break;
 const intercept=(b.friendly?hostiles:allies).find(other=>other.life>0&&dist(other,b)<=other.r+b.r+1&&lineClear(b,other));if(intercept){b.life=0;intercept.life=0;sparks((b.x+intercept.x)/2,(b.y+intercept.y)/2,'#dffaff',3);break;}
 if(b.friendly){for(const h of hazards){if(h.life>0&&dist(h,b)<h.r+b.r){h.life=0;b.life=0;sparks(h.x,h.y,'#ffe077',10);spatialFX('explosion',h);break}}if(b.life<=0)break;for(const e of enemies){if(e.hp<=0||b.hit.has(e.id)||dist(e,b)>e.r+b.r)continue;b.hit.add(e.id);hurtEnemy(e,b.damage,b);if(b.blast)explosion(b);if(!b.pierce){b.life=0;break}}}else if(livingTeam().some(p=>dist(p,b)<p.r+b.r)){const victim=livingTeam().find(p=>dist(p,b)<p.r+b.r);hurtActor(victim,b.damage);if(b.blast)explosion(b);b.life=0;}else if(decoy&&dist(decoy,b)<12){b.life=0;sparks(b.x,b.y,'#67e8ff',3)}
 }}bullets=bullets.filter(b=>b.life>0);if(bullets.length>1300)bullets.splice(0,bullets.length-1300);}
function tick(dt){time+=dt;toastTimer-=dt;$('toast').style.opacity=toastTimer>0?1:0;shake=Math.max(0,shake-dt*22);for(const p of particles){p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt}particles=particles.filter(p=>p.life>0);if(mode!=='playing')return;tickDrama(dt);if(stagePhase==='arrival'){tickArrival(dt);updateHUD();return;}withActor(teamAnchor(),()=>regroupSurvivors(dt));if(stagePhase==='dying'){tickFinale(dt);updateHUD();return;}
 for(const k of Object.keys(powers)){powers[k]-=dt;if(powers[k]<=0)delete powers[k]}tickPilots(dt);if(decoy){decoy.life-=dt;if(decoy.life<=0)decoy=null}flowTimer-=dt;if(flowTimer<=0){flowTimer=.4;updateFlow()}tickEnemies(dt);tickArsenal(dt);tickBullets(dt);tickHazards(dt);if(mode==='playing')withActor(teamAnchor(),()=>tickSupport(dt));if(mode==='playing')tickEncounter(dt);
 for(const drop of drops){const collector=drop.kind==='module'&&drop.type===0?livingTeam().filter(p=>(p.sidekickCount||0)<3).sort((a,b)=>dist(a,drop)-dist(b,drop))[0]:nearestPlayer(drop);if(!collector)continue;let d=dist(drop,collector);if(powers[6]>0&&d<200&&!wall(drop.x,drop.y)){let a=Math.atan2(collector.y-drop.y,collector.x-drop.x);move({...drop,r:3},0,0);let nx=drop.x+Math.cos(a)*dt*160,ny=drop.y+Math.sin(a)*dt*160;if(!blocked(nx,ny,4)){drop.x=nx;drop.y=ny}}if(d<24){drop.collected=true;if(drop.kind==='module'){drop.collected=addModule(drop.type,collector);if(drop.collected&&drop.type===10)updateSecretGearTabs()}else if(drop.kind==='secretWeapon'){hiddenWeaponUnlocked=true;weapon=WEAPONS.findIndex(w=>w.hidden);primaryPlayer.weapon=weapon;toast('SERIOUS CONSECUTIVE PUNCHING GLOVES UNLOCKED');updateWeapon();updateSecretGearTabs()}else if(drop.kind==='item'){inventory[drop.type]++;toast(ITEMS[drop.type].name+' collected · select in inventory, F to use');updateInventory()}else{powers[drop.type]=drop.type===2?10:drop.type===8?12:[5,6,9].includes(drop.type)?20:15;toast(POWERS[drop.type].name+' activated')}soundtrack.fx('pickup')}}drops=drops.filter(d=>!d.collected);
 if(mode==='playing'&&!enemies.length&&stagePhase==='hunt')beginBoss();else if(mode==='playing'&&!enemies.length&&stagePhase==='boss'){stagePhase='clear';mode='clear';soundtrack.fx('clear');if(sector===10)showOverlay('ZERO CORE<br><em>OFFLINE.</em>','All ten sectors cleared. The grid is yours.<br>Final score: '+String(score).padStart(6,'0'),'PLAY AGAIN',newGame);else showOverlay('SECTOR<br><em>CLEARED.</em>','Hull repaired +25. Next: '+NAMES[sector]+'<br>Your weapons and supplies carry forward.','NEXT SECTOR',()=>{sector++;player.hp=Math.min(player.maxHp,player.hp+25);initSector();mode='playing';$('overlay').hidden=true;canvas.focus({preventScroll:true})})}updateHUD();
}
function sparks(x,y,color,n){for(let i=0;i<n;i++){let a=rnd(0,TAU),s=rnd(20,130);particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:rnd(.12,.5),color})}}
function useItem(){if(mode!=='playing'||player.hp<=0)return;const i=selectedItem;if(!inventory[i]){toast('No '+ITEMS[i].name.toLowerCase()+' in inventory');return}inventory[i]--;switch(i){case 0:player.hp=Math.min(player.maxHp,player.hp+40);break;case 1:player.armor+=40;break;case 2:player.repair=15;break;case 3:for(const e of enemies)if(dist(e,player)<420){e.stun=6;e.reveal=6}hazards=hazards.filter(h=>dist(h,player)>=420);break;case 4:for(const e of [...enemies])if(dist(e,player)<240)hurtEnemy(e,120);sparks(player.x,player.y,'#ffe077',45);break;case 5:for(const pilot of team()){pilot.x=(pilot===player2?4:3.5)*TILE;pilot.y=3.5*TILE;pilot.invuln=2;}break;case 6:decoy={x:player.x,y:player.y,life:12};break;case 7:player.recon=30;break;case 8:player.dash=0;powers[0]=10;break;case 9:player.maxHp+=10;player.hp=Math.min(player.maxHp,player.hp+25);break}toast(ITEMS[i].name+' used');updateInventory();soundtrack.fx('item')}
function dash(){const gloveEquipped=WEAPONS[weapon]?.kind==='gloves';if(mode!=='playing'||player.hp<=0||(player.dash>0&&!gloveEquipped))return;player.dash=gloveEquipped?0:1;player.dashing=.19;soundtrack.fx('dash')}
function updateWeapon(){soundtrack.fx('switch');let w=WEAPONS[weapon];$('weaponName').textContent=w.name;$('weaponDesc').textContent=w.desc;const slots=availableWeaponIndices();$('weaponIndex').textContent=String(slots.indexOf(weapon)+1).padStart(2,'0')+' / '+slots.length;$('bounces').textContent=w.bounce;$('damage').textContent=w.damage;$('weaponGlyph').textContent=w.glyph;$('weaponGlyph').style.color=w.color}
function updateInventory(){$('inventory').innerHTML=ITEMS.map((it,i)=>`<button class="slot ${selectedItem===i?'selected ':''}${!inventory[i]?'empty-slot':''}" data-item="${i}" title="${it.name}: ${it.desc} Select, then F to use." aria-label="${it.name}, ${inventory[i]} available" aria-pressed="${selectedItem===i}">${it.glyph}<small>${inventory[i]}</small></button>`).join('');$('itemName').textContent=ITEMS[selectedItem].name.toUpperCase();$('itemHelp').textContent='AUTO USE · '+inventory[selectedItem]+' AVAILABLE';}
function updateHUD(){updateCoopHUD();$('hpLabel').textContent=Math.ceil(player.hp)+' / '+player.maxHp+(player.armor?' +'+Math.ceil(player.armor)+' AR':'');$('hpBar').style.width=(player.hp/player.maxHp*100)+'%';$('hpBar').style.background=player.hp<30?'#ff6987':'#c4ff61';$('score').textContent=String(score).padStart(6,'0');$('enemies').textContent=String(enemies.length).padStart(2,'0');$('status').textContent=mode==='playing'?'COMBAT ACTIVE':mode==='paused'?'COMBAT PAUSED':'SYSTEM READY';$('dashBar').style.width=(1-player.dash)*100+'%';$('dashText').textContent=player.dash>0?player.dash.toFixed(1)+'s · RECHARGING':'SPACE · READY';let entries=Object.entries(powers);$('powerCount').textContent=String(entries.length).padStart(2,'0');$('powerList').innerHTML=entries.length?entries.map(([i,t])=>`<div class="power-row" style="color:${POWERS[i].color}"><span>${POWERS[i].name}</span><span>${Math.ceil(t)}s</span></div>`).join(''):'<p class="empty">Collect a power-up<br>to change the fight.</p>';if(boss){$('bossBar').style.width=Math.max(0,boss.hp/boss.maxHp*100)+'%';$('bossHud').hidden=boss.hp<=0;}}
function toast(t){$('toast').textContent=t;toastTimer=3.5}
function spatialFX(kind,source,options={}){const d=dist(source,player);if(d>750)return;soundtrack.fx(kind,{pan:clamp((source.x-player.x)/420,-1,1),volume:Math.max(.08,1-d/800),...options})}
function showOverlay(title,desc,label,action){mouse.down=false;$('overlay').hidden=false;$('overlay').innerHTML=`<div class="overlay-inner"><span class="eyebrow">RICOCHET / SECTOR ${String(sector).padStart(2,'0')}</span><h1>${title}</h1><p>${desc}</p><button class="primary" id="continue">${label} <span>↗</span></button></div>`;$('continue').onclick=action;}
function pause(){if(mode==='playing'){mode='paused';keys={};showOverlay('HOLD<br><em>POSITION.</em>','Take a breath. The machines can wait.','RESUME',resume)}else if(mode==='paused')resume();updateHUD()}
function resume(){soundtrack.unlock();mode='playing';$('overlay').hidden=true;canvas.focus({preventScroll:true})}
function drawEntity(e,isPlayer=false){const x=Math.round(e.x-camera.x),y=Math.round(e.y-camera.y);if(x<-120||y<-120||x>canvas.clientWidth+120||y>canvas.clientHeight+120)return;ctx.save();ctx.translate(x,y);if(e.recoil>0)ctx.scale(1+e.recoil*.5,1-e.recoil*.7);
 const color=e.flash>0?'#ffffff':isPlayer?(e===player2?'#c4ff61':'#72eeff'):e.boss?BOSSES[e.type].color:ENEMIES[e.type].color;
 if(!isPlayer&&cloaked(e)){ctx.restore();return;}
 ctx.shadowColor=color;ctx.shadowBlur=8;ctx.fillStyle=color;let s=e.boss?3:1;
 if(e.boss){drawBossSprite(e);ctx.restore();return;}
 // Pixel-grid combat sprites keep silhouettes legible while moving.
 const patterns=isPlayer?['001100','011110','110011','111111','010010','110011']:[['010010','111111','101101','111111','010010'],['111111','101101','111111','001100','011110'],['001100','011110','110011','011110','010010'],['110011','111111','101101','111111','110011'],['001000','011100','111110','011100','001000'],['111111','110011','110011','111111','101101'],['001100','011110','111111','111111','010010'],['101101','111111','010010','111111','101101'],['001100','001100','111111','001100','001100'],['101101','011110','110011','011110','101101']][e.type];
 const px=e.boss?6:e.small?2:3;for(let yy=0;yy<patterns.length;yy++)for(let xx=0;xx<patterns[yy].length;xx++)if(patterns[yy][xx]==='1')ctx.fillRect((xx-3)*px,(yy-3)*px,px,px);
 if(isPlayer){ctx.rotate((e.angle||0));ctx.fillStyle='#eefaff';ctx.fillRect(7,-2,13,4);ctx.rotate(-(e.angle||0));if(powers[2]>0||e.invuln>0||e.armor>0){ctx.strokeStyle=powers[2]>0?'#c4ff61':'#5de4ff';ctx.lineWidth=1;ctx.beginPath();ctx.arc(0,0,17,0,TAU);ctx.stroke();}}
 else if(e.hp<e.maxHp){ctx.shadowBlur=0;ctx.fillStyle='#222d3b';ctx.fillRect(-13,-23,26,3);ctx.fillStyle=color;ctx.fillRect(-13,-23,26*e.hp/e.maxHp,3)}ctx.restore();
}
function render(){const w=canvas.clientWidth,h=canvas.clientHeight;if(canvas.width!==Math.floor(w)||canvas.height!==Math.floor(h)){canvas.width=Math.floor(w);canvas.height=Math.floor(h)}
 camera.x=clamp((finale?finale.x:teamCamera().x)-w/2,0,COLS*TILE-w);camera.y=clamp((finale?finale.y:teamCamera().y)-h/2,0,ROWS*TILE-h);ctx.fillStyle='#060a11';ctx.fillRect(0,0,w,h);ctx.save();if(shake)ctx.translate(rnd(-shake,shake),rnd(-shake,shake));
 drawMaze();drawRegroup();drawTactics();drawSupport();drawArsenal();drawEncounter();
 ctx.font='10px monospace';ctx.fillStyle='#294051';ctx.fillText('ENTRY // '+String(sector).padStart(2,'0'),2*TILE-camera.x,2*TILE-camera.y);
 for(const d of drops){if(d.hidden&&dist(d,player)>92&&player.recon<=0)continue;let x=d.x-camera.x,y=d.y-camera.y;if(x<-20||y<-20||x>w+20||y>h+20)continue;let c=d.kind==='module'?MODULES[d.type].color:d.kind==='secretWeapon'?'#ff8e71':d.kind==='item'?'#c4ff61':POWERS[d.type].color;ctx.save();ctx.translate(x,y);ctx.strokeStyle=c;ctx.fillStyle=c;ctx.shadowColor=c;ctx.shadowBlur=7;if(d.kind==='module'){ctx.beginPath();for(let i=0;i<=6;i++){const a=i*TAU/6;ctx.lineTo(Math.cos(a)*14,Math.sin(a)*14)}ctx.stroke();ctx.font='bold 12px monospace';ctx.textAlign='center';ctx.fillText(MODULES[d.type].glyph,0,4)}else if(d.kind==='secretWeapon'){ctx.strokeRect(-10,-10,20,20);ctx.font='bold 14px monospace';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('?',0,0)}else if(d.kind==='power'){ctx.rotate(Math.PI/4);ctx.strokeRect(-8,-8,16,16);ctx.fillRect(-2,-2,4,4)}else{ctx.strokeRect(-10,-10,20,20);ctx.font='bold 14px monospace';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(ITEMS[d.type].glyph,0,0)}ctx.restore();drawPickupName(d,x,y,c)}
 if(decoy){ctx.strokeStyle='#67e8ff';ctx.beginPath();ctx.arc(decoy.x-camera.x,decoy.y-camera.y,15+Math.sin(time*8)*3,0,TAU);ctx.stroke()}
 for(const e of enemies){if(e.type===4&&!e.boss&&e.cd<.65&&lineClear(e,player)){ctx.strokeStyle='#ff657c44';ctx.setLineDash([4,6]);ctx.beginPath();ctx.moveTo(e.x-camera.x,e.y-camera.y);ctx.lineTo(player.x-camera.x,player.y-camera.y);ctx.stroke();ctx.setLineDash([])}drawEntity(e)}
 for(const b of bullets)drawProjectile(b);ctx.shadowBlur=0;
 for(const pilot of team()){drawEntity(pilot,true);pilotLabel(pilot);}for(const p of particles){ctx.globalAlpha=Math.min(1,p.life*3);ctx.fillStyle=p.color;ctx.fillRect(p.x-camera.x,p.y-camera.y,3,3)}ctx.globalAlpha=1;
 if(false){ctx.strokeStyle='#e1f7fd';ctx.lineWidth=1;const x=mouse.x,y=mouse.y;ctx.beginPath();ctx.moveTo(x-9,y);ctx.lineTo(x-4,y);ctx.moveTo(x+4,y);ctx.lineTo(x+9,y);ctx.moveTo(x,y-9);ctx.lineTo(x,y-4);ctx.moveTo(x,y+4);ctx.lineTo(x,y+9);ctx.stroke();ctx.strokeRect(x-1,y-1,2,2)}ctx.restore();drawDrama();drawMap();
}
function drawMap(){const mw=mini.canvas.width,mh=mini.canvas.height,sx=mw/COLS,sy=mh/ROWS;mini.fillStyle='#080d16';mini.fillRect(0,0,mw,mh);if(stagePhase!=='boss'){mini.strokeStyle='#466cff';mini.lineWidth=.8;mini.beginPath();for(const w of wallSegments){mini.moveTo(w.x1/TILE*sx,w.y1/TILE*sy);mini.lineTo(w.x2/TILE*sx,w.y2/TILE*sy)}mini.stroke()}for(const d of drops){if(d.hidden&&dist(d,player)>92&&player.recon<=0)continue;mini.fillStyle=d.kind==='item'?'#82a949':'#619bad';mini.fillRect(d.x/TILE*sx,d.y/TILE*sy,2,2)}for(const e of enemies)if(!cloaked(e)&&(player.recon>0||dist(e,player)<300||e.boss)){mini.fillStyle=e.boss?'#ffe077':'#ff657c';mini.fillRect(e.x/TILE*sx-1,e.y/TILE*sy-1,e.boss?5:3,e.boss?5:3)}mini.strokeStyle='#67e8ff44';mini.strokeRect(camera.x/TILE*sx,camera.y/TILE*sy,canvas.clientWidth/TILE*sx,canvas.clientHeight/TILE*sy);for(const p of team()){mini.fillStyle=p===player2?'#c4ff61':'#73f1ff';mini.fillRect(p.x/TILE*sx-2,p.y/TILE*sy-2,4,4)}}
function guideTab(tab){document.querySelectorAll('[data-tab]').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab));const data={weapons:WEAPONS.filter(w=>!w.hidden||hiddenWeaponUnlocked),items:ITEMS,powers:POWERS,enemies:ENEMIES,bosses:BOSSES,modules:MODULES.filter((_,i)=>i<10||modules.has(10))}[tab];$('guideContent').innerHTML=data.map((d,i)=>`<div class="guide-row"><span>${String(i+1).padStart(2,'0')}</span><strong>${d.name}</strong><p>${d.detail||d.desc}</p></div>`).join('')}
window.addEventListener('keydown',handleCoopKey);window.addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
canvas.addEventListener('pointermove',e=>{const r=canvas.getBoundingClientRect();mouse.x=e.clientX-r.left;mouse.y=e.clientY-r.top;mouse.inside=true});canvas.addEventListener('pointerdown',e=>{if(e.button!==0)return;mouse.down=true;mouse.inside=true;const r=canvas.getBoundingClientRect();mouse.x=e.clientX-r.left;mouse.y=e.clientY-r.top;canvas.focus({preventScroll:true})});window.addEventListener('pointerup',()=>mouse.down=false);canvas.addEventListener('pointerleave',()=>{mouse.inside=false;mouse.down=false});canvas.addEventListener('contextmenu',e=>e.preventDefault());window.addEventListener('blur',()=>{keys={};mouse.down=false;if(mode==='playing')pause()});document.addEventListener('visibilitychange',()=>{if(document.hidden&&mode==='playing')pause()});
$('start').onclick=newGame;$('playerSelect').onchange=e=>selectPlayerCount(Number(e.target.value));$('levelSelect').onchange=e=>selectStartingLevel(Number(e.target.value));$('startSelected').onclick=newGame;$('pause').onclick=pause;$('sound').onclick=()=>{const on=soundtrack.toggle();$('sound').textContent=on?'SOUND ON':'SOUND OFF';$('sound').setAttribute('aria-pressed',String(on))};$('inventory').onclick=e=>{const b=e.target.closest('[data-item]');if(b){selectedItem=Number(b.dataset.item);updateInventory()}};
$('guide').onclick=()=>{guideResume=mode==='playing';if(guideResume)pause();guideTab('weapons');$('manual').showModal()};$('closeGuide').onclick=()=>$('manual').close();$('manual').addEventListener('close',()=>{if(guideResume&&mode==='paused')resume();guideResume=false});document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>guideTab(b.dataset.tab));
player={x:168,y:168,r:10,hp:100,maxHp:100,armor:0,cd:0,dash:0,dashing:0,invuln:0,repair:0,recon:0};initCoop();initSector();updateWeapon();updateInventory();toastTimer=0;function frame(stamp){let dt=Math.min((stamp-last)/1000||.016,.035);last=stamp;tick(dt);soundtrack.update({mode:stagePhase==='dying'?'finale':mode,boss:stagePhase==='arrival'||!!boss&&boss.hp>0,sector,intensity:Math.min(1,enemies.filter(e=>dist(e,player)<400).length/6)});render();requestAnimationFrame(frame)}requestAnimationFrame(frame);

for(const bus of ['master','music','sfx']){$('mix-'+bus).addEventListener('input',e=>{soundtrack.volume(bus,Number(e.target.value)/100);$('mix-'+bus+'-value').textContent=e.target.value+'%';soundtrack.unlock()})}


function drawProjectile(b){const x=b.x-camera.x,y=b.y-camera.y;if(x<-70||y<-70||x>canvas.clientWidth+70||y>canvas.clientHeight+70)return;ctx.save();
 if(b.kind==='rocket'){ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(b.vy,b.vx));ctx.fillStyle=b.owner==='P2'?'#c4ff61':'#65f4ff';ctx.beginPath();ctx.moveTo(10,0);ctx.lineTo(-7,-5);ctx.lineTo(-7,5);ctx.closePath();ctx.fill();ctx.fillStyle='#fff';ctx.fillRect(-3,-1,8,2);ctx.fillStyle='#ffc77d';ctx.fillRect(-12,-2,5,4);ctx.restore();ctx.restore();return;}if(!b.friendly){ctx.fillStyle=b.color;ctx.shadowColor=b.color;ctx.shadowBlur=7;ctx.fillRect(x-b.r,y-b.r,b.r*2,b.r*2);ctx.restore();return;}
 // One team signature across every weapon: ribbon, cyan diamond, white core.
 const trail=b.trail||[];ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle=b.color;ctx.lineWidth=Math.max(2,b.r);ctx.shadowColor='#65f4ff';ctx.shadowBlur=6;
 for(let i=1;i<trail.length;i++){ctx.globalAlpha=.12+.42*i/trail.length;ctx.beginPath();ctx.moveTo(trail[i-1].x-camera.x,trail[i-1].y-camera.y);ctx.lineTo(trail[i].x-camera.x,trail[i].y-camera.y);ctx.stroke();}
 if(trail.length){ctx.globalAlpha=.65;ctx.beginPath();ctx.moveTo(trail[trail.length-1].x-camera.x,trail[trail.length-1].y-camera.y);ctx.lineTo(x,y);ctx.stroke();}
 ctx.globalAlpha=1;const r=b.r+3;ctx.strokeStyle=b.owner==='P2'?'#c4ff61':'#65f4ff';ctx.lineWidth=1.5;ctx.fillStyle='#082934';ctx.beginPath();ctx.moveTo(x,y-r);ctx.lineTo(x+r,y);ctx.lineTo(x,y+r);ctx.lineTo(x-r,y);ctx.closePath();ctx.fill();ctx.stroke();
 ctx.shadowBlur=3;ctx.fillStyle='#ffffff';const core=Math.max(2,b.r*.65);ctx.fillRect(x-core,y-core,core*2,core*2);ctx.restore();}

