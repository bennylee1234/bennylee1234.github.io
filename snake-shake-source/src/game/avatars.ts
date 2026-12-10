export type Avatar = { name:string; base:string; accent:string; eye:string; feature:string };

export const AVATARS:Avatar[] = [
 {name:'Comet',base:'#46e7bd',accent:'#d4fff2',eye:'#123348',feature:'flame'},
 {name:'Ember',base:'#ff7a62',accent:'#ffd16c',eye:'#552336',feature:'horns'},
 {name:'Nimbus',base:'#73beff',accent:'#e4f7ff',eye:'#173b5a',feature:'cloud'},
 {name:'Violet',base:'#ba8aff',accent:'#f1d9ff',eye:'#322250',feature:'crown'},
 {name:'Bolt',base:'#f9d45a',accent:'#fff7a3',eye:'#5e4a11',feature:'bolt'},
 {name:'Moss',base:'#8de37b',accent:'#d9ffae',eye:'#294b28',feature:'leaf'},
 {name:'Coral',base:'#ff93b7',accent:'#ffdfeb',eye:'#5a2441',feature:'fin'},
 {name:'Frost',base:'#8deaf2',accent:'#eaffff',eye:'#204866',feature:'crystal'},
 {name:'Orbit',base:'#6b8cff',accent:'#d7dfff',eye:'#243675',feature:'antenna'},
 {name:'Ruby',base:'#eb5d85',accent:'#ffc0d0',eye:'#68243c',feature:'gem'},
 {name:'Saffron',base:'#ffad55',accent:'#ffeb9a',eye:'#673c22',feature:'sun'},
 {name:'Minty',base:'#6de8ae',accent:'#d8fff0',eye:'#1b5941',feature:'heart'},
 {name:'Pixel',base:'#91a8ff',accent:'#d7e0ff',eye:'#26335c',feature:'visor'},
 {name:'Luna',base:'#bba8f5',accent:'#f5eaff',eye:'#42335f',feature:'moon'},
 {name:'Tiger',base:'#f5aa62',accent:'#fff0bf',eye:'#623b25',feature:'stripes'},
 {name:'Bubbles',base:'#7cdae3',accent:'#d9ffff',eye:'#20515d',feature:'bubbles'},
 {name:'Royal',base:'#f6b8da',accent:'#fff1cb',eye:'#64415e',feature:'diadem'},
 {name:'Cinder',base:'#ee7b9a',accent:'#ffd6bb',eye:'#622e4b',feature:'spikes'},
 {name:'Zephyr',base:'#8de2c2',accent:'#e2fff7',eye:'#215a4d',feature:'wings'},
 {name:'Cosmo',base:'#9e8bea',accent:'#f6c7ff',eye:'#3b2d68',feature:'stars'},
];

export function createAvatarCanvas(index:number,blink=false):HTMLCanvasElement {
 const a=AVATARS[index%AVATARS.length],canvas=document.createElement('canvas');canvas.width=96;canvas.height=96;const c=canvas.getContext('2d')!;
 const disc=(x:number,y:number,r:number,color:string)=>{c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();};
 const poly=(pts:number[],color:string)=>{c.fillStyle=color;c.beginPath();c.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);c.closePath();c.fill();};
 const line=(pts:number[],color:string,w:number)=>{c.strokeStyle=color;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);c.stroke();};
 c.shadowColor=a.accent;c.shadowBlur=16;const g=c.createRadialGradient(36,27,4,48,48,42);g.addColorStop(0,a.accent);g.addColorStop(.48,a.base);g.addColorStop(1,a.eye);disc(48,48,35,g as unknown as string);c.shadowBlur=0;
 c.strokeStyle='#ffffffaa';c.lineWidth=3;c.beginPath();c.arc(48,48,34,0,Math.PI*2);c.stroke();
 c.fillStyle='#ffffff45';c.beginPath();c.ellipse(36,30,18,8,-.5,0,Math.PI*2);c.fill();
 // Every avatar has a distinct silhouette or forehead ornament.
 switch(a.feature){
  case 'flame':poly([17,27,11,7,30,18,30,3,42,18],a.accent);line([17,25,12,10,31,20],a.base,4);break;
  case 'horns':poly([24,24,12,3,35,19],a.accent);poly([52,17,54,0,68,22],a.accent);break;
  case 'cloud':for(const [x,y,r] of [[21,19,11],[34,13,12],[48,18,10]])disc(x,y,r,a.accent);break;
  case 'crown':poly([18,23,17,5,31,14,40,2,51,16,62,8,59,28],a.accent);disc(40,12,3,'#fff');break;
  case 'bolt':poly([19,2,40,15,29,22,49,33,24,28,33,18],a.accent);break;
  case 'leaf':c.fillStyle=a.accent;c.beginPath();c.ellipse(31,12,20,9,-.7,0,Math.PI*2);c.fill();line([22,23,42,5],a.eye,2);break;
  case 'fin':poly([16,36,1,20,22,18,28,27],a.accent);poly([31,14,39,0,52,14],a.accent);break;
  case 'crystal':poly([18,26,22,2,36,10,40,28],a.accent);poly([40,16,49,1,59,18],a.accent);break;
  case 'antenna':line([30,19,23,4],a.accent,4);line([48,16,54,2],a.accent,4);disc(22,5,6,'#fff0a9');disc(54,3,5,a.accent);break;
  case 'gem':poly([25,20,31,4,47,5,54,20,41,29],a.accent);poly([31,6,41,27,47,6],'#ffffff88');break;
  case 'sun':for(let i=0;i<7;i++){const t=i*Math.PI/7;line([48+Math.cos(t)*26,48-Math.sin(t)*26,48+Math.cos(t)*45,48-Math.sin(t)*45],a.accent,5);}break;
  case 'heart':poly([21,16,14,8,9,15,22,31,35,15,29,8],a.accent);break;
  case 'visor':poly([12,32,17,18,67,18,78,33,70,42,18,41],a.eye);line([19,28,66,28],a.accent,4);break;
  case 'moon':c.fillStyle=a.accent;c.beginPath();c.arc(32,15,15,0,Math.PI*2);c.fill();disc(38,10,13,a.base);break;
  case 'stripes':line([20,19,35,29],a.eye,5);line([34,12,44,26],a.eye,5);line([47,15,53,27],a.eye,4);break;
  case 'bubbles':disc(18,15,9,'#e8ffffbb');disc(39,5,6,'#e8ffffbb');disc(57,15,4,'#e8ffffbb');break;
  case 'diadem':poly([21,23,25,7,41,18,55,6,61,23],a.accent);disc(41,19,5,'#fff');break;
  case 'spikes':for(let i=0;i<4;i++)poly([16+i*12,25,11+i*12,5,25+i*12,23],a.accent);break;
  case 'wings':poly([17,31,0,13,7,40,0,52,22,46],a.accent);poly([52,17,59,3,68,19],a.accent);break;
  case 'stars':for(const [x,y] of [[22,14],[42,8],[56,19]]){poly([x,y-7,x+2,y-2,x+7,y,x+2,y+2,x,y+7,x-2,y+2,x-7,y,x-2,y-2],a.accent);}break;
 }
 // Muzzle, two expressive eyes, moving blink state and tiny cheek highlights.
 c.fillStyle='#ffffff55';c.beginPath();c.ellipse(67,51,15,13,0,0,Math.PI*2);c.fill();
 for(const ey of [35,58]){if(blink){line([51,ey,67,ey],a.eye,3);}else{disc(57,ey,9,'#f7ffff');disc(61,ey,5,a.eye);disc(63,ey-2,2,'#fff');}}
 disc(75,52,3,a.eye);disc(33,62,4,'#ffffff55');
 c.strokeStyle=a.eye;c.lineWidth=2;c.beginPath();c.arc(66,61,7,.1,1.3);c.stroke();
 return canvas;
}

