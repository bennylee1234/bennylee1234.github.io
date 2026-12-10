export const WORLD = { width: 3600, height: 2600, aiCount: 18, foodCount: 650, step: 8, baseSpeed: 600, turnRate: 24 };
export const AI_NAMES = ['Milo','Nova','Jasper','Cleo','Finn','Maple','Theo','Luna','Oscar','Ivy','Archie','Zara','Benny','Poppy','Leo','Hazel','Otis','Mia'];
export const COLORS = [0x55e6a5,0xff718d,0x70b7ff,0xffc857,0xb98cff,0x41d9d0,0xff9361,0xf06cc7,0x9fe36b,0xf39fdd,0x78e0ff,0xffe17a,0x91a7ff,0xff7768,0x4ce1a0,0xffbc70,0x8be1ee,0xd69cff];
export type UpgradeKind = 'boost'|'shield'|'magnet'|'growth'|'clone'|'phase'|'bubble'|'shock'|'decoy'|'comet';
export interface Powerup { x:number; y:number; kind:UpgradeKind; sprite:Phaser.GameObjects.Arc; }
export interface Snake {
 id:number; name:string; color:number; human:0|1|2; alive:boolean; score:number; size:number; angle:number; desiredAngle:number;
 points:{x:number;y:number}[]; head:Phaser.GameObjects.Arc; body:Phaser.GameObjects.Arc[]; personality:number; thinkAt:number; target:{x:number;y:number}; boostUntil:number; shieldUntil:number; magnetUntil:number; cloneUntil:number; cloneParts:Phaser.GameObjects.Arc[]; held?:UpgradeKind; active:Partial<Record<UpgradeKind,number>>; keys?:Record<string,Phaser.Input.Keyboard.Key>;
}

