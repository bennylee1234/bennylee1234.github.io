'use strict';
// Original adaptive score and synthesis. No downloaded recordings or sample licenses.
class RicochetAudio {
 constructor(){this.enabled=true;this.levels={master:.7,music:.55,sfx:.8};this.scene={mode:'ready',intensity:0,boss:false,sector:1};this.voices=0;this.lastFX={};this.step=0;this.next=0;this.timer=null;this.ctx=null;}
 async unlock(){try{if(!this.ctx)this.build();if(this.ctx.state==='suspended')await this.ctx.resume();if(!this.timer){this.next=this.ctx.currentTime+.06;this.timer=setInterval(()=>this.schedule(),25)}this.mix();}catch(err){console.warn('Audio unavailable:',err.message);}}
 build(){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;const c=this.ctx=new C({latencyHint:'interactive'});
 this.master=c.createGain();this.music=c.createGain();this.sfx=c.createGain();this.music.connect(this.master);this.sfx.connect(this.master);
 const limiter=c.createDynamicsCompressor();limiter.threshold.value=-7;limiter.knee.value=5;limiter.ratio.value=12;limiter.attack.value=.003;limiter.release.value=.18;this.master.connect(limiter);limiter.connect(c.destination);
 const reverb=c.createConvolver(),duration=2.25,buffer=c.createBuffer(2,Math.floor(c.sampleRate*duration),c.sampleRate);
 for(let ch=0;ch<2;ch++){const data=buffer.getChannelData(ch);let smooth=0;for(let i=0;i<data.length;i++){smooth=.55*smooth+.45*(Math.random()*2-1);data[i]=smooth*Math.pow(1-i/data.length,3)*.7;}}
 reverb.buffer=buffer;this.verb=c.createGain();this.verb.gain.value=.24;this.verb.connect(reverb);reverb.connect(this.music);
 this.echo=c.createDelay(1);this.echo.delayTime.value=.375;const feedback=c.createGain();feedback.gain.value=.23;const tone=c.createBiquadFilter();tone.type='lowpass';tone.frequency.value=3200;this.echo.connect(tone);tone.connect(feedback);feedback.connect(this.echo);const wet=c.createGain();wet.gain.value=.19;tone.connect(wet);wet.connect(this.music);
 this.noise=c.createBuffer(1,c.sampleRate*2,c.sampleRate);const nd=this.noise.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
 this.mix();}
 mix(){if(!this.ctx)return;const now=this.ctx.currentTime;this.master.gain.setTargetAtTime(this.enabled?this.levels.master:0,now,.035);const active=this.scene.mode==='playing';this.music.gain.setTargetAtTime(this.levels.music*(this.scene.mode==='finale'?.75:active?.62:.23),now,.3);this.sfx.gain.setTargetAtTime(this.levels.sfx*.72,now,.03);}
 toggle(){this.enabled=!this.enabled;this.unlock();return this.enabled}
 volume(bus,value){this.levels[bus]=value;this.mix()}
 update(scene){const changed=scene.mode!==this.scene.mode;if(scene.boss&&!this.scene.boss)this.step=0;this.scene=scene;if(changed)this.mix()}
 frequency(midi){return 440*Math.pow(2,(midi-69)/12)}
 voice({at,dur=.2,freq=220,end=freq,type='sine',gain=.1,attack=.003,pan=0,filter=12000,noise=false,bus='sfx',reverb=0,echo=false,detune=0}){
 if(!this.ctx||this.voices>190)return;const c=this.ctx,t=Math.max(at??c.currentTime,c.currentTime),source=noise?c.createBufferSource():c.createOscillator(),amp=c.createGain(),lp=c.createBiquadFilter(),panner=c.createStereoPanner();
 if(noise){source.buffer=this.noise;source.loop=true}else{source.type=type;source.frequency.setValueAtTime(Math.max(15,freq),t);source.frequency.exponentialRampToValueAtTime(Math.max(15,end),t+dur);source.detune.value=detune}
 lp.type='lowpass';lp.frequency.value=filter;lp.Q.value=.7;panner.pan.value=Math.max(-1,Math.min(1,pan));amp.gain.setValueAtTime(.0001,t);amp.gain.exponentialRampToValueAtTime(Math.max(.0002,gain),t+attack);amp.gain.exponentialRampToValueAtTime(.0001,t+dur);
 source.connect(lp);lp.connect(amp);amp.connect(panner);panner.connect(this[bus]);let send;if(reverb){send=c.createGain();send.gain.value=reverb;panner.connect(send);send.connect(this.verb)}if(echo)panner.connect(this.echo);
 this.voices++;source.onended=()=>{this.voices--;source.disconnect();lp.disconnect();amp.disconnect();panner.disconnect();if(send)send.disconnect()};source.start(t,noise?Math.random():0);source.stop(t+dur+.02);
 }
 note(midi,at,dur,gain=.04,opts={}){this.voice({freq:this.frequency(midi),at,dur,gain,bus:'music',...opts})}
 drum(kind,at,level=1){if(kind==='kick'){this.voice({at,dur:.35,freq:135,end:38,gain:.48*level,bus:'music'});this.voice({at,dur:.025,noise:true,filter:1400,gain:.09*level,bus:'music'})}
 else if(kind==='snare'){this.voice({at,dur:.19,noise:true,filter:6500,gain:.16*level,bus:'music',reverb:.35});this.voice({at,dur:.13,freq:180,end:95,gain:.12*level,bus:'music'})}
 else if(kind==='hat')this.voice({at,dur:.035,noise:true,filter:10500,gain:.023*level,bus:'music',pan:at%1>.5?.3:-.3});
 else{this.voice({at,dur:.58,freq:83,end:31,gain:.32*level,bus:'music',reverb:.65});this.voice({at,dur:.14,noise:true,filter:1700,gain:.16*level,bus:'music',reverb:.6})}}
 schedule(){if(!this.ctx||this.ctx.state!=='running')return;const now=this.ctx.currentTime;if(this.next<now-.25)this.next=now+.025;if(!this.enabled||document.hidden){this.next=now+.05;return}while(this.next<now+.13){if(this.scene.mode!=='finale')this.scoreStep(this.step++,this.next);this.next+=60/(this.scene.boss?144:120)/4}}
 scoreStep(step,at){const {mode,boss,intensity,sector}=this.scene,active=mode==='playing',six=step%16,bar=Math.floor(step/16),phrase=bar%16;
 // D minor / B-flat / F / C, with a second phrase that resolves through A.
 const roots=[38,34,41,36,38,34,43,33],root=roots[Math.floor(phrase/2)],isMajor=[34,41,36,43,33].includes(root),chord=[root,root+(isMajor?4:3),root+7,root+12];
 if(six===0){for(let i=0;i<3;i++)for(const detune of [-5,5])this.note(chord[i]+12,at,4.25,.022,{type:'triangle',attack:.45,filter:1800,reverb:.85,detune,pan:(i-1)*.55});
 if(active&&(phrase%4===0||boss))this.drum('low',at,boss?1:.65);}
 if(!active){if(six===0||six===10)this.note(chord[(bar+six)%3]+24,at,1.7,.028,{type:'sine',attack:.018,reverb:1,echo:true,pan:six===0?-.4:.4});return;}
 const drive=Math.min(1,.22+intensity*.55+(boss?.3:0)+(sector-1)*.02);
 if(six%4===0||drive>.6&&[7,14].includes(six))this.drum('kick',at,six%4===0?.8:.5);
 if(six===4||six===12)this.drum('snare',at,.8);if(six%2===0||drive>.65)this.drum('hat',at,six%4===2?1:.65);
 if(six%2===0){const offset=[0,0,12,0,0,7,0,12][six/2];this.note(root+offset,at,.20,.095,{type:'sawtooth',filter:450+drive*750});this.note(root-12,at,.24,.09,{type:'sine'});}
 const arp=[0,2,1,3,2,1,3,2];if(six%2===0){let m=chord[arp[six/2]]+24;this.note(m,at,.22,.024+drive*.018,{type:'triangle',filter:2800,echo:true,pan:Math.sin(step*.9)*.55});}
 // A composed four-bar motif, varied across the 32-second musical form.
 const melody=[[0,7,10,7],[3,7,12,10],[7,5,3,0],[2,5,7,2]][bar%4];if(phrase>=4&&six%4===0){this.note(62+melody[six/4]+(phrase>=12?12:0),at,.58,.026,{type:'triangle',attack:.035,filter:2400,reverb:.7,echo:true,pan:.15});}
 if(boss&&(six===0||six===8)){for(const n of [root+12,root+19])this.note(n,at,.8,.06,{type:'sawtooth',attack:.06,filter:1000,reverb:.8,detune:-3});}
 if(boss&&six%2===1)this.note(root+24+[0,7,12,7][Math.floor(six/4)],at,.16,.045,{type:'sawtooth',filter:1600,pan:six%4===1?-.4:.4});if(boss&&six===0)this.drum('low',at,.8);
 if(boss&&phrase%4===3&&six>=12)this.drum('low',at,.35+(six-12)*.1);
 }
 fx(kind,{weapon=0,pan=0,volume=1,boss=false}={}){if(!this.ctx||!this.enabled||this.ctx.state!=='running')return;const t=this.ctx.currentTime;
 const spacing={ricochet:.045,enemy:.08,hit:.065,explosion:.09}[kind]||0;if(t-(this.lastFX[kind]??-10)<spacing)return;this.lastFX[kind]=t;
 const v=(o)=>this.voice({at:t,pan,...o,gain:(o.gain??.1)*volume});
 if(kind==='shot'){
 const body=[180,86,290,64,390,55,250,760,105,44,74,310,105][weapon],duration=[.16,.34,.075,.65,.23,.65,.23,.38,.44,.75,.25,.24,.12][weapon];
 v({freq:body*2.3,end:body*.6,dur:duration,type:weapon===7?'sine':'triangle',gain:weapon===2?.09:.22});
 v({noise:true,dur:weapon===1?.19:.035,gain:weapon===1?.32:.075,filter:weapon===7?8500:3500});
 if(weapon===12)v({noise:true,dur:.05,gain:.16,filter:900});
 if([1,3,5,9].includes(weapon))v({freq:80,end:28,dur:.33,gain:.29});
 if([0,2,4,6,7].includes(weapon))v({freq:body*4,end:body*.9,dur:.10,type:'sine',gain:.055});
 if(weapon===3)v({noise:true,dur:.48,filter:1800,gain:.16,reverb:.35});
 if(weapon===4)for(let i=0;i<3;i++)v({at:t+i*.015,freq:720+i*190,end:240,dur:.21,gain:.04,pan:pan+(i-1)*.3});
 if(weapon===5||weapon===9)v({freq:48,end:24,dur:.7,gain:.19,type:'sawtooth',filter:260});
 if(weapon===8)v({freq:140,end:820,dur:.32,gain:.06,type:'sawtooth',filter:1200});
 }else if(kind==='ricochet'){v({freq:1600+Math.random()*1200,end:700,dur:.10,gain:.05});v({noise:true,dur:.019,gain:.045,filter:6000});}
 else if(kind==='enemy'){v({freq:boss?95:210,end:55,dur:boss?.3:.1,gain:boss?.16:.055,type:'sawtooth',filter:1200});}
 else if(kind==='hit'){v({noise:true,dur:.08,filter:2600,gain:.1});v({freq:180,end:55,dur:.08,gain:.08});}
 else if(kind==='explosion'){v({noise:true,dur:boss?1.7:.55,filter:1100,gain:boss?.45:.23,reverb:.3});v({freq:100,end:23,dur:boss?1.4:.55,gain:boss?.42:.28});v({noise:true,dur:.08,filter:5500,gain:.13});}
 else if(kind==='hurt'){v({freq:78,end:28,dur:.3,gain:.25});v({noise:true,dur:.16,filter:1300,gain:.13});}
 else if(kind==='dash'){v({noise:true,dur:.21,attack:.035,filter:3600,gain:.12});v({freq:150,end:950,dur:.19,gain:.06,type:'triangle'});}
 else if(kind==='pickup'||kind==='item'){[74,81,86].forEach((n,i)=>v({at:t+i*.07,freq:this.frequency(n),dur:.28,gain:.055,reverb:.35}));}
 else if(kind==='switch'){v({noise:true,dur:.022,gain:.065,filter:4000});v({freq:550,end:260,dur:.055,gain:.04});}
 else if(kind==='start'){[38,50,57,62].forEach((n,i)=>v({at:t+i*.11,freq:this.frequency(n),dur:1.1,attack:.025,gain:.075,type:'triangle',reverb:.6}));}
 else if(kind==='clear'){[62,65,69,74,77,81].forEach((n,i)=>v({at:t+i*.12,freq:this.frequency(n),dur:1.25,gain:.07,type:'triangle',reverb:.8}));}
 else if(kind==='death'){v({freq:220,end:24,dur:1.7,gain:.15,type:'sawtooth',filter:950,reverb:.5});v({noise:true,dur:1.2,gain:.11,filter:1600});}
 }
}
const soundtrack=new RicochetAudio();

