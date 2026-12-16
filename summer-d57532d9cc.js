'use strict';
window.scripts = {};
const routes = {
 shen:{id:'shen_zhixu',name:'沈知许',roman:'Shen Zhixu',club:'摄影社',scene:'darkroom',cg:'film',title:'被遗忘的底片',
 quote:'照片留住了光，却未必留得住时间。',bio:'他记得每一卷胶片放在哪个抽屉里。说话前总会停一停，给人留出改主意的时间。',clues:['双号晒印单','接片位置图'],key:'底片边码「06·20 / 窗」',color:'#ffddb1'},
 chen:{id:'chen_xiaoman',name:'陈小满',roman:'Chen Xiaoman',club:'校园广播站',scene:'radio',cg:'tape',title:'无人收听的广播',
 quote:'总有一些声音，值得被时间留下。',bio:'口袋里常有两颗汽水糖，一颗自己吃，另一颗给第一次站在话筒前的人。他最怕冷场。',clues:['五分钟场记单','蓝铅笔回执'],key:'录音尾声「向西，等到放学铃」',color:'#ffc697'},
 jiang:{id:'jiang_lin',name:'江凛',roman:'Jiang Lin',club:'美术社',scene:'studio',cg:'paint',title:'未完成的画作',
 quote:'有些留白，不是遗憾，而是未来。',bio:'他在天台画过一百种云，唯独没有一朵留在正中央。没课的时候，常能在画架背面找到他的冷笑话。',clues:['三孔装裱卡','双色校样'],key:'旧草图「校史室第三格」',color:'#a4e6f9'}
};
const cast=Object.keys(routes);
const places={gate:'临川中学校门',corridor:'旧校舍走廊',classroom:'普通教室',storage:'旧校舍储物室',darkroom:'摄影社暗房',radio:'校园广播站',studio:'美术社画室',archive:'校史资料室',after:'雨后校园',roof:'学校天台',hall:'毕业展展厅',letter:'无名信',film:'窗前的底片',tape:'最后五分钟',paint:'晴空的留白',plane:'写给后来的人',summer:'临川中学'};
const cgNames=['letter','film','tape','paint','hall','plane'];
const endings={
 shen_good:['光落在底片上','film','那两格之间，刚好够一个夏天跑过去。'],
 shen_normal:['留白的相册','corridor','他把空着的那一页，也编进了页码。'],
 chen_good:['最后一期广播','tape','五分钟过去，门外还有人在等，想和他们说说放学路上的事。'],
 chen_normal:['雨声频道','after','雨已经停了。有人把耳机递过来，分给她另一边的雨。'],
 jiang_good:['空白属于未来','paint','门开了一次，又一次。每个经过的人，都带来了一片新的天空。'],
 jiang_normal:['一幅未完成的画','studio','一张空白的纸，也可以是一扇暂时关着的门。'],
 truth_good:['夏天没有落款','plane','那封信没有寄走。后来的人知道去哪里找它。']
};
const routeTitle=r=>routes[r]?.title||(r==='truth'?'夏天没有落款':'夏天的来信');
const endType=id=>id==='truth_good'?'真结局':id.endsWith('good')?'完整结局':'普通结局';
const asset=path=>window.embedded?.[path]||'public/assets/'+path;
const sceneURL=id=>asset((['letter','film','tape','paint','plane'].includes(id)?'cg/':'backgrounds/')+id+'.webp');
const posterURL=id=>asset('posters/'+(routes[id]?.id||'ensemble')+'.webp');

const clipPaths={};
const frameSizes={shen:[409,665],chen:[442,663],jiang:[452,663]};
;
(() => {
  'use strict';
  const clamp = (v, min, max) => Math.min(max, Math.max(min, Number(v) || 0));
  const hz = n => 440 * 2 ** ((n - 69) / 12);

  const pitch = { v:57, w:59, x:61, 1:62, 2:64, 3:66, 4:67, 5:69, 6:71, 7:73, a:74, b:76, c:78, d:79, e:81 };
  const chords = {
    D:[38,45,54,57,62,64], F:[42,50,57,62,64,66], B:[35,42,50,57,62,66],
    G:[43,50,54,59,62,69], E:[40,47,55,59,62,66], A:[45,52,57,61,64,71],
    S:[45,52,55,59,62,64], M:[42,49,52,57,61,64]
  };
  const theme = 'G5---ab-- Fc--5---- E6---54-3 A2-----.. D3-5-a--b B5----3-- G4--3-2-- S2---..v-';
  const returnHome = 'G1---35-- A6---7--b Mc---a--5 B6-----.. E4-3-21-- S2---5-4- D3---1--- D....5-6-';
  const summer = 'D5---3--- F..2-1--- G6--5-3-- A2-----.. B3---5--6 F5---2-1- G2---3--- A....v---';
  const letter = 'G1---2-3- D5------. E4-3-2--1 S2---.... B3---2-1- G...1-2-- A2-----3- D1---....';
  const film = 'B3-----2- G1---w--- D..1-2-3- A2-----.. E4---3-2- F1--v-5-- G3---2--- S..1-2---';
  const shade = 'B5---ab-- M7-----5- Ga---6--- F5---.... E4----3-- B2---1--- Gw-1-2--- S......v-';
  const radio = 'D..3-5--3 A2--v-2-- G1--3-5-- F3----1-- E4---36-- A5--2-3-- D1---..v- D..1-2---';
  const sun = 'G6--5-3-- A5--2-5-- Mc---a-7- B6--5-3-- G..1-3--6 S5--4-2-- D3---1--- A..v-2---';

  const studio = 'G1---3- D5---a- Eb--6-- A5---.. F3---2- B1---v- G2--3-- S5-----';
  const sky = 'G6---5- Fc---a- E6---4- A5---.. B3-2-1- G2---3- A2---v- D1---..';
  const scores = {
    menu:[76, [theme,returnHome,summer,returnHome]],
    common:[74, [summer,letter,summer,film]],
    shen:[66, [film,shade,film,letter]],
    chen:[91, [radio,sun,summer,sun]],
    jiang:[79, [studio,sky,studio,sky]],
    truth:[72, [shade,returnHome,theme,letter]],
    ending:[74, [returnHome,theme,shade,letter]],

    pv:[60, ['D5---a-b-', 'G6---3---', 'B3---21-- F5---..', 'G6--5-3-- A5--2--',
      'D3---5-a- Eb---6-', 'S5-4-2---', 'D1-----']]
  };
  function arrange(name) {
    const [bpm, parts] = scores[name], unit = 30 / bpm, events = [];
    let time = 0, bar = 0;
    for (const [part, music] of parts.entries()) {
      for (const row of music.split(' ')) {
        const chord = chords[row[0]], tune = row.slice(1), duration = unit * tune.length;
        const closing = name === 'pv' && part === 6;
        const add = (offset, n, vol, hold, voice) => events.push({at: time + offset, n, vol, hold, voice});

        for (let i = 0; i < tune.length; i++) {
          const note = pitch[tune[i]];
          if (!note) continue;
          let end = i + 1;
          while (tune[end] === '-') end++;
          const length = (end - i) * unit;
          const accent = i === 0 ? 1 : (i % 2 ? .79 : .9);
          const offset = i * unit + .016 + .009 * Math.sin(bar + 2 * i);
          add(offset, note, .31 * accent, length + .38, 'lead');
          if (part === 3 && i === 0 && name !== 'pv' && bar % 2 === 0)
            add(offset + .027, note - 12, .12, length + .32, 'keys');
        }
        add(0, chord[0], .195, duration * .87, 'bass');
        const figure = name === 'chen' ? [[2,2],[3,3],[5,1],[6,4]]
          : name === 'jiang' ? [[2,2],[4,3]]
          : bar % 2 === 0 ? [[2,1],[3,2],[5,3],[7,2]] : [[2,2],[4,3],[6,4]];
        for (const [beat, degree] of figure) {
          if (beat >= tune.length || closing || (name === 'shen' && beat % 2) ||
              (part === 2 && name !== 'pv' && beat > 4)) continue;
          const delay = beat * unit + .012 * (1 + Math.sin(beat + bar));
          add(delay, chord[degree], degree > 2 ? .102 : .13, 3 * unit, 'keys');
        }
        if (closing) add(.028, chord[2], .18, 3, 'keys');
        if (name === 'pv' || part === 1 || part === 3 || name === 'ending') {
          add(.03, chord[2], .038, duration, 'bow');
          add(.08, chord[3], .028, duration - .09, 'bow');
        }
        time += duration;
        bar++;
      }
    }
    return { events:events.sort((a,b) => a.at - b.at), length:time };
  }
  const music = Object.fromEntries(Object.keys(scores).map(id => [id, arrange(id)]));

  function piano(ctx, midi) {
    const sr = 24000, duration = midi < 54 ? 5.9 : 4.5;
    const buffer = ctx.createBuffer(1, Math.ceil(duration * sr), sr);
    const data = buffer.getChannelData(0), root = hz(midi);
    const amplitudes = [1,.49,.27,.155,.071,.051,.025,.023,.015,.008];
    for (let i = 0; i < amplitudes.length; i++) {
      const h = i + 1, f = root * h * Math.sqrt(1 + .000105 * h * h);
      if (f > sr * .43) break;
      const life = (3.15 - (midi - 35) * .027) / (1 + .32 * i + .13 * i * i);
      const decay = Math.exp(-3.1 / (sr * life));

      for (const cents of i < 4 ? [0, 2.3] : [0]) {
        const omega = 2 * Math.PI * f * 2 ** (cents / 1200) / sr;
        const a = 2 * decay * Math.cos(omega), b = decay * decay;
        let prev = 0, cur = Math.sin(omega) * amplitudes[i] * (cents ? .144 : .335);
        const limit = Math.min(data.length, Math.ceil(life * 2.45 * sr));
        for (let j = 0; j < limit; j++) {
          data[j] += cur;
          const next = a * cur - b * prev;
          prev = cur;
          cur = next;
        }
      }
    }
    for (let j=0; j<1350; j++) {
      data[j] *= 1 - Math.exp(-j / 62);
      data[j] += .012 * (Math.random() - .5) * Math.exp(-j / 240);
      data[data.length - 1 - j] *= j / 1350;
    }
    return buffer;
  }
  function makeNoise(ctx, room) {
    const sr = ctx.sampleRate, channels = room ? 2 : 1;
    const buffer = ctx.createBuffer(channels, Math.round(sr * (room ? 1.85 : 5.37)), sr);
    for (let i=0; i<channels; i++) {
      const data = buffer.getChannelData(i);
      let last=0;
      for (let j=0; j<data.length; j++) {
        const x = Math.random() * 2 - 1;
        last = .68 * last + .32 * x;
        data[j] = room ? last * (j < .019 * sr ? 0 : (1 - j/data.length) ** 3.8) : x;
      }
    }
    return buffer;
  }
  function smooth(param, value, now, seconds = .04) {
    if (param.cancelAndHoldAtTime) param.cancelAndHoldAtTime(now);
    else { const old = param.value; param.cancelScheduledValues(now); param.setValueAtTime(old, now); }
    param.linearRampToValueAtTime(value, now + seconds);
  }
  class Sound {
    constructor() {
      this.track='menu'; this.sceneId='menu'; this.weather='sun'; this.offset=0;
      this.m=50; this.f=45; this.muted=false; this.paused=false;
      this.keys=new Map(); this.lastEffect=Object.create(null);
    }
    gain(output, value=1) {
      const node=this.ctx.createGain();
      node.gain.value=value;
      node.connect(output);
      return node;
    }
    unlock() {
      const Audio=window.AudioContext || window.webkitAudioContext;
      if (!Audio) return false;
      if (!this.ctx) {
        let ctx;
        try { ctx=new Audio(); } catch { return false; }
        this.ctx=ctx;
        const limiter=ctx.createDynamicsCompressor();
        limiter.threshold.value=-10; limiter.knee.value=7; limiter.ratio.value=5;
        limiter.attack.value=.008; limiter.release.value=.18;
        limiter.connect(ctx.destination);
        this.master=this.gain(limiter, 0);
        this.music=this.gain(this.master, this.m/100); this.fx=this.gain(this.master, this.f/100);
        this.noise=makeNoise(ctx,false);
        this.room=ctx.createConvolver(); this.room.buffer=makeNoise(ctx,true);
        this.room.connect(this.gain(this.music,.29));
        this.bow=ctx.createPeriodicWave(new Float32Array(9),
          new Float32Array([0,1,.39,.25,.17,.096,.054,.025,.012]));
        this.changeSong(); this.changeAmbience();
        this.levels(this.m,this.f,this.muted);
        if (this.paused) ctx.suspend().catch(()=>{});
      }
      if (!this.paused) this.run();
      return true;
    }
    run() {
      if (!this.timer) {
        this.tick();
        this.timer=setInterval(()=>this.tick(),90);
      }
      if (this.ctx.state==='suspended' || this.ctx.state==='interrupted')
        this.ctx.resume().catch(()=>{});
    }
    pause(value) {
      this.paused=Boolean(value);
      if (!this.ctx) return;
      if (this.paused) {
        clearInterval(this.timer); this.timer=null;
        if (this.ctx.state!=='closed') this.ctx.suspend().catch(()=>{});
      } else this.run();
    }
    levels(music, fx, muted) {
      this.m=clamp(music,0,100); this.f=clamp(fx,0,100); this.muted=Boolean(muted);
      if (!this.ctx) return;
      const now=this.ctx.currentTime;
      smooth(this.music.gain,this.m/100,now);
      smooth(this.fx.gain,this.f/100,now);
      smooth(this.master.gain,this.muted?0:1,now);
    }
    scene(sceneId, weather, track) {
      const bgChanged=this.sceneId!==sceneId || this.weather!==weather;
      this.sceneId=sceneId; this.weather=weather;
      const next=Object.hasOwn(music,track)?track:'common';
      if (this.track!==next) {
        this.track=next; this.offset=0;
        if (this.ctx) this.changeSong();
      }
      if (bgChanged && this.ctx) this.changeAmbience();
    }
    seek(seconds) {
      this.offset=clamp(seconds,0,music[this.track].length);
      if (this.ctx) this.changeSong(true);
    }

    group(old, out, fade) {
      const now=this.ctx.currentTime;
      if (old) {
        old.retired=true;
        smooth(old.node.gain,0,now,fade);
        old.sources.forEach(s=>s.stop(now+fade+.01));
        if (!old.sources.size) old.node.disconnect();
      }
      const node=this.gain(out,0);
      smooth(node.gain,1,now,fade);
      return { node, sources:new Set(), retired:false };
    }
    play(src, dest, start, end, group, offset=0) {
      src.connect(dest);
      if (group) group.sources.add(src);
      src.onended=()=>{
        src.disconnect();
        if (!group) return;
        group.sources.delete(src);
        if (group.retired && !group.sources.size) group.node.disconnect();
      };
      if (src.buffer) src.start(start,offset);
      else src.start(start);
      if (end!==Infinity) src.stop(end);
    }
    changeSong(seeking=false) {
      const ctx=this.ctx, score=music[this.track], now=ctx.currentTime;
      const song=this.song=this.group(this.song,this.music,seeking?.035:(this.track==='pv'?.17:.62));
      song.node.connect(this.room);
      song.start=now+.015-this.offset; song.score=score; song.index=0;
      song.once=this.track==='pv';
      song.pan={};
      for (const [part,pan] of Object.entries({lead:.115,bass:-.16,keys:-.23,bow:.23})) {
        if (!ctx.createStereoPanner) {song.pan[part]=song.node;continue;}
        const p=ctx.createStereoPanner(); p.pan.value=pan; p.connect(song.node); song.pan[part]=p;
      }
      while (song.index<score.events.length && score.events[song.index].at<this.offset-1.6) song.index++;
      if (this.offset>=score.length) song.index=score.events.length;
      if (!this.paused && this.ambient) this.tick();
    }
    note(song, event, when) {
      const ctx=this.ctx, elapsed=Math.max(0,ctx.currentTime-when);
      const {voice,hold,n,vol}=event;
      const start=when+elapsed;
      if (elapsed>hold-.035) return;
      const amp=this.gain(song.pan[voice],0);
      if (voice==='bow') {
        const ends=when+hold+.33;
        amp.gain.setValueAtTime(0,start);
        amp.gain.linearRampToValueAtTime(vol,Math.min(when+hold-.02,start+.67));
        amp.gain.linearRampToValueAtTime(vol*.62,when+hold-.01);
        amp.gain.linearRampToValueAtTime(0,ends);
        for (const drift of [-3.7,3.7]) {
          const src=ctx.createOscillator(); src.setPeriodicWave(this.bow);
          src.frequency.value=hz(n); src.detune.value=drift;
          this.play(src,amp,start,ends+.01,song);
        }
      } else {
        const key=Math.round(n/4)*4;
        if (!this.keys.has(key)) this.keys.set(key,piano(ctx,key));
        const src=ctx.createBufferSource(); src.buffer=this.keys.get(key);
        const rate=2**((n-key)/12); src.playbackRate.value=rate;
        const end=when+Math.min(hold+.32,src.buffer.duration/rate);
        if (end<=start+.02) return;
        amp.gain.setValueAtTime(0,start);
        amp.gain.linearRampToValueAtTime(vol,start+.009);
        amp.gain.setValueAtTime(vol,Math.max(start+.01,end-.30));
        amp.gain.linearRampToValueAtTime(0,end);
        this.play(src,amp,start,end+.01,song,elapsed*rate);
      }
    }
    tick() {
      if (!this.song || this.paused) return;
      const song=this.song, now=this.ctx.currentTime, {events,length}=song.score;
      if (!song.once && now>song.start+length) {
        song.start+=length*Math.floor((now-song.start)/length); song.index=0;
      }
      for (;;) {
        if (song.index>=events.length) {
          if (song.once) break;
          song.start+=length; song.index=0;
        }
        const e=events[song.index], when=song.start+e.at;
        if (when>now+.28) break;
        song.index++;
        if (this.m>0 && !this.muted) this.note(song,e,when);
      }
      if (this.ambient && now>=this.ambient.next) this.detail(now);
    }
    changeAmbience() {
      const ctx=this.ctx, now=ctx.currentTime;
      const group=this.ambient=this.group(this.ambient,this.fx,.72);
      const outdoor=['gate','roof','after','menu','plane'].includes(this.sceneId);
      const radio=['radio','tape'].includes(this.sceneId), rain=this.weather==='rain';
      const airy=this.weather==='wind' || outdoor;
      const bed=(freq, q, vol)=>{
        const src=ctx.createBufferSource(); src.buffer=this.noise; src.loop=true;
        const filter=ctx.createBiquadFilter(); filter.type='bandpass';
        filter.frequency.value=freq; filter.Q.value=q;
        const envelope=this.gain(group.node,vol); filter.connect(envelope);
        const lfo=ctx.createOscillator(); lfo.frequency.value=.074+Math.random()*.087;
        this.play(lfo,this.gain(envelope.gain,.17*vol),now,Infinity,group);
        this.play(src,filter,now,Infinity,group,Math.random()*4);
      };
      bed(airy ? 365 : 245, .78, airy ? .057 : .024);
      if (rain) { bed(1230,.61,.049); bed(4200,1,.021); }
      if (radio) {
        bed(2660,.88,.016);
        const hum=ctx.createOscillator(); hum.frequency.value=100;
        this.play(hum,this.gain(group.node,.009),now,Infinity,group);
      }
      group.kind=rain?'rain':(outdoor?'outside':'indoor');
      group.next=now+(rain?.34:3+Math.random()*5);
    }
    detail(t) {
      const g=this.ambient, rain=g.kind==='rain';
      g.next=t+(rain?.14+Math.random()*.73:8+Math.random()*16);
      if (this.muted || !this.f) return;
      if (rain) {
        const f=640+Math.random()*1100;
        this.tone(t,f,f*1.34,.047,.008,g);
      } else if (g.kind==='outside') {
        const f=2240+Math.random()*625;
        this.tone(t,f*.87,f,.12,.009,g);
        this.tone(t+.18,f*1.08,f*.85,.16,.007,g);
      }
    }
    tone(t, from, to, span, level, group) {
      const src=this.ctx.createOscillator(), a=this.gain(group?group.node:this.fx,0);
      src.frequency.setValueAtTime(from,t); src.frequency.exponentialRampToValueAtTime(to,t+span);
      a.gain.setValueAtTime(0,t); a.gain.linearRampToValueAtTime(level,t+Math.min(.012,span*.1));
      a.gain.exponentialRampToValueAtTime(.00001,t+span);
      this.play(src,a,t,t+span+.01,group);
    }
    brush(t,from,to,span,vol) {
      const ctx=this.ctx, src=ctx.createBufferSource(), f=ctx.createBiquadFilter();
      src.buffer=this.noise; f.type='bandpass'; f.Q.value=1.18;
      f.frequency.setValueAtTime(from,t); f.frequency.exponentialRampToValueAtTime(to,t+span);
      const amp=this.gain(this.fx,0); f.connect(amp);
      amp.gain.setValueAtTime(0,t); amp.gain.linearRampToValueAtTime(vol,t+span*.29);
      amp.gain.exponentialRampToValueAtTime(.00001,t+span);
      this.play(src,f,t,t+span+.01,null,Math.random()*4);
    }
    effect(name) {
      if (!this.ctx || !this.f || this.muted || this.paused) return;
      const t=this.ctx.currentTime;
      const gap={click:.06,page:.12,scene:.45,clue:.5,bell:.9,shutter:.22}[name];
      if (!gap || t-this.lastEffect[name]<gap) return;
      this.lastEffect[name]=t;
      switch (name) {
        case 'click':
          this.tone(t,1080,690,.055,.057); this.brush(t,2800,1200,.043,.061); break;
        case 'page':
          this.brush(t,920,5800,.17,.071); this.brush(t+.078,3910,1550,.19,.047); break;
        case 'scene':
          this.brush(t,465,1320,.67,.056); break;
        case 'clue':
          [78,81,86].forEach((n,i)=>this.tone(t+i*.095,hz(n),hz(n),1.07,.09-i*.013)); break;
        case 'bell':
          [74,69].forEach((n,i)=>{
            const h=hz(n); this.tone(t+i*.51,h,h,2.45,.127);
            this.tone(t+i*.51,h*2.01,h*2.01,1.54,.032);
            this.tone(t+i*.51,h*3.87,h*3.87,.67,.022);
          }); break;
        case 'shutter':
          this.brush(t,5100,1200,.075,.25); this.brush(t+.11,2150,790,.095,.29);
          this.tone(t+.09,310,124,.15,.102); break;
      }
    }
  }
  window.sound=new Sound();
})();
;
'use strict';
const $=s=>document.querySelector(s);
const app=$('#app'),overlay=$('#overlay'),viewer=$('#viewer'),ask=$('#ask');
const icons={
 start:'M2 5h20v14H2z M2 5l10 8 10-8M2 19l7-8m13 8-7-8',
 continue:'M3 11a9 9 0 1 1 2 7M3 5v6h6m3-4v6l3 2',
 load:'M2 7V5h7l3 3h10l-2 12H3L2 7Zm1 4h17',
 profile:'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0M4 21v-2a8 5 0 0 1 16 0v2',
 gallery:'M2 4h20v16H2z M2 17l6-6 5 5 3-3 6 6M18 9a2 2 0 1 1-4 0 2 2 0 0 1 4 0',
 ends:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 settings:'M4 3v7m0 5v6M12 3v2m0 5v11M20 3v10m0 5v3 M6.5 12a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M14.5 7.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M22.5 15.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0',
 pv:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M10 8l6 4-6 4z',
 credits:'M4 3h16v18H4z M8 8h8m-8 4h8m-8 4h5',
 music:'M3 10v4M7 6v12M12 2v20M17 7v10M21 9v6',
 mute:'M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6',
 full:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
 close:'M5 5l14 14M5 19 19 5',back:'M21 12H3L11 4M3 12l8 8',
 next:'M9 5l7 7-7 7',auto:'M6 3v18l14-9z',pause:'M8 4v16m8-16v16',
 fast:'M2 5v14l9-7zm10 0v14l10-7z',
 save:'M5 3h14v18l-7-5-7 5z',hide:'M1 12Q12-4 23 12 12 28 1 12z M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
 home:'M2 11l10-9 10 9m-18-2v12h6v-7h4v7h6V9',
 lock:'M4 10h16v11H4z M7 10V7a5 5 0 0 1 10 0v3m-5 4v3',check:'M4 12l5 5L20 6',
 pin:'M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
 camera:'M2 7h5l2-3h6l2 3h5v13H2z M16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
 mic:'M8 6a4 4 0 1 1 8 0v5a4 4 0 1 1-8 0zM4 11a8 8 0 0 0 16 0m-8 8v3',
 brush:'M7 14 18 3q4-2 3 2L10 17m-3-3q-4 0-4 4l-1 3q9 1 8-4z',
 replay:'M4 11a8 8 0 1 1 1 6M4 4v7h7'
};
const ic=name=>`<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[name]}"/></svg>`;
const btn=(action,title,ico=action,cls='',only=false)=>`<button data-act="${action}" class="${cls}" title="${title}" aria-label="${title}">${ico?ic(ico):''}${only?'':`<span>${title}</span>`}</button>`;
const logo=()=>`<div class="logo"><img src="${asset('logo.webp')}" alt="未寄出的夏日"><div class="en">Summer, Unsent</div></div>`;
const dust=()=>'<div class="dust">'+Array.from({length:16},(_,i)=>`<i style="left:${i*31%97}%;top:${i*17%87}%;animation-delay:-${i*.87}s"></i>`).join('')+'</div>';
let toastClock;
function toast(msg){
 const el=$('#toast');el.textContent=msg;el.className='show';clearTimeout(toastClock);
 if(!el.matches(':popover-open')&&el.showPopover){el.popover='manual';el.showPopover()}
 toastClock=setTimeout(()=>{el.className='';if(el.hidePopover)el.hidePopover()},2450)
}
function confirmAction(title,text,yes,callback){
 ask.innerHTML=`<h2>${title}</h2><p>${text}</p><div class="answer"><button id="no">取消</button><button class="solid" id="yes">${yes}</button></div>`;
 $('#no').onclick=()=>ask.close();$('#yes').onclick=()=>{ask.close();callback()};ask.showModal()
}
function menu(){
 mode='menu';halt();sceneKey='';activeActor='';
 sound.pause(false);sound.scene('menu','sun','menu');
 app.className='menu';
 app.innerHTML=`<div class="summer" style="background-image:url('${sceneURL('summer')}')"></div>
 <div class="sunbeam"></div>${dust()}
 <div class="menuBody">${logo()}<nav aria-label="主菜单">
 ${[['start','开始游戏'],['continue','继续游戏'],['load','读取存档'],['profile','人物档案'],['gallery','CG 鉴赏'],['ends','结局收藏']].map(([a,b])=>btn(a,b)).join('')}
 </nav></div>
 <div class="tools">${btn('mute',prefs.muted?'打开声音':'静音',prefs.muted?'mute':'music','circle',true)}${btn('full','切换全屏','full','circle',true)}</div>
 <footer>${btn('pv','宣传 PV')}<i></i>${btn('settings','设置')}<i></i>${btn('credits','制作人员')}</footer>
 <small class="version">Ver. 1.0</small>`;
 if(storeGame.volatile())toast('当前浏览器存储不可用，进度只在本次打开期间有效')
}
;
'use strict';

const boys={
 shen:{flower:'绣球',icon:'camera',color:'#ba8f57',lines:['林夏，今天的光刚刚好。要一起拍张照吗？','别看镜头，看我。嗯，就这样。','想带你去个地方。离这里很近，走慢一点就远了。','你一笑，我就忘了数到三。'],
 text:['底片洗出来了。猜猜有谁？',['拍了好久的那棵树？','它在。还有树底下等我放学的你。'],['不会连打哈欠都拍下来了吧？','我有那么坏吗？……那张我锁进自己的相册了。']],
 invitation:'照片背后有个日期，是我们第一次见面。明年的那天，还能请你做我的模特吗？',
 finale:[['以后照片里也要有你。','光落在底片上','沈知许把相机架好，跑到她身边。倒数第二秒，林夏悄悄牵住了他的手。','这张我洗两份。明年，也一起拍。'],['先把暑假的第一天留给我吧。','留白的相册','林夏抽走了相册里那张风景照。第一页，留给他们第一次去海边的夏天。','好。我带相机。你负责挑一片喜欢的海。']]},
 chen:{flower:'橙花',icon:'mic',color:'#da8056',lines:['林夏，三二一！今天的好心情，开始放送。','你一来，我刚背好的开场白全忘了。','我数过啦，跑到车站还来得及。陪我再听半首？','嘘，别告诉别人。刚刚那首歌是给你点的。'],
 text:['紧急征集！明天的开场白还差一句。',['今天也一起回家吧。','这个不播。我现在就想回答你。好啊！'],['小满同学，下课别跑。','收到。你看窗外，那个挥两只手的就是我。']],
 invitation:'最后一期节目结束了。我还想点首歌，给一个每次听见她的名字就会忘词的人。猜到是谁了吗？',
 finale:[['你喜欢我。我也喜欢你。','最后一期广播','陈小满摘下耳机，先看了一眼话筒开关，才敢笑出声来。','还好关了。不然全校都要听见我有多开心了。'],['明天也说给我听吧。','雨声频道','林夏把一只耳机塞回他耳边。录音里，下课铃、雨和两个人的笑声挤在了一起。','那就明天见。带上你喜欢的汽水，我来带歌。']]},
 jiang:{flower:'雏菊',icon:'brush',color:'#518cac',lines:['林夏，替这朵云挑个颜色吧。','画了一下午，最满意的是你刚来那一笔。','天台风大。我拿了两个发夹，选一个？','别动。你睫毛上有一小块夕阳。'],
 text:['发现了一件怪事。我这本速写只剩一页了。',['最后一页画什么？','想画你。前面画过好多次，这次想让你看着我画。'],['要不要一起去挑本新的？','好。校门口等你。先去吃冰，再挑本子。']],
 invitation:'江凛把画转向林夏。那幅画里，晚风穿过两把空椅子。他把铅笔放进她手里。',
 finale:[['画上我们两个。','空白属于未来','林夏画了两个挨在一起的小人。江凛认真看了半天，在他们交叠的手上添了几笔。','我本来打算先说喜欢你的。你画得比我快。'],['给明天留一点空。','一幅未完成的画','她在两把椅子中间写了「明天，五点」。他添了一朵小小的云，把画纸折好。','不见不散。要是下雨，我们就搬去窗边。']]}
};
const catalog=[
 ['shen1','对焦那一秒','窗边合影','拍摄三次','取景框','我拍惯了别人。林夏，今天能不能换你拍我？','快门响了三次。他只看着她，连姿势都忘了换。',['最后一张最好看。','嗯。那时候你在笑。'],['还有一张，站过来呀。','好。给我十秒钟，设个倒计时。'],'那张合照，我能夹在学生证里吗？'],
 ['shen2','半边晴天','雨中同行','接住雨滴','伞下细雨','再往我这边走一点，伞沿还在滴水。','走到路口，林夏才发现他的左肩已经湿了一片。',['把伞往他那边推。','那我们一人一半。别再推了，会淋到你。'],['再靠近一点吧。','……好。其实，我也正想这么说。'],'那天雨停了，我们谁都没收伞。'],
 ['shen3','藏在第七格','暗房显影','擦亮底片','复古胶片','这一格我留了很久。你猜，里面是什么？','相纸上的轮廓渐渐清晰。是林夏第一次走进摄影社的侧影。',['你那时候就注意到我了？','嗯。你走了以后，暗房的门我忘了关。'],['下一格让我拍你。','那我得练习一下。看见你，我总是忍不住笑。'],'第七格已经装进纸袋了。收件人写的是你。'],
 ['shen4','落日寄件人','黄昏拼图','拼回照片','相纸留影','这张夕阳被我裁成了四张书签。帮我把它们放回去吧。','照片背面的四段字合在一起，刚好拼出「周六有空吗」。',['有空，想去哪里？','去桥上。那里的夕阳，能看两次。水里还有一次。'],['今晚的夕阳也很好。','那就现在去。书包给我吧，我替你拿画筒。'],'书签我留了两张，你的两张要亲手交给你。'],
 ['chen1','只为你开麦','午后直播','跟拍开麦','声波脉冲','林夏，借我一只手打节拍。咱们合播一次！','开麦灯亮了，陈小满却只顾着说「她来了」。',['主持人，你忘词啦。','听众朋友们，今天请允许我紧张三秒。'],['凑过去接上开场白。','救命，搭档这么厉害，以后我怎么舍得一个人播。'],'下期节目的片头，我偷偷留了你数拍子的声音。'],
 ['chen2','倒带到心跳','录音间','调好混音','磁带转动','这盘带子有三条音轨。帮我听听，哪条太响了？','脚步和雨声慢慢低下去。藏在歌里的那句「等我一起」终于听清了。',['故意把那句话循环。','好好好，我认。那天追了两层楼才赶上你。'],['下次直接喊我的名字。','林夏！……先练习一下。放学一定叫你。'],'这盘带子给你，B 面还空着，留给我们下次录。'],
 ['chen3','橘子味加时','操场汽水','点破气泡','橘子气泡','跑完最后一圈，奖品只有一瓶。一起分？','橘子汽水冒了出来，溅了陈小满一鼻尖。他还在护着那两个纸杯。',['把大半杯推给他。','这么偏心我啊？那最后一颗橘子糖归你。'],['拿纸巾替他擦掉。','等一下……糟糕，我的脸是不是比跑完还红？'],'校门口那家小店进新口味了。放学一起去尝？'],
 ['chen4','左耳的秘密','晚霞点歌','复弹旋律','耳畔音符','给你左边。我刚写了几小节，想听你弹一遍。','一人一只耳机，线太短。他朝她挪了半张椅子。',['就叫《左边》吧。','有道理。以后你一叫我，我就往左看。'],['你再唱一遍给我听。','先说好，唱跑调你可以笑，但耳机别摘。'],'曲子写完了！最后一个音，还是你弹的那个。'],
 ['jiang1','一小块天蓝','画室调色','调出新色','水彩流光','找了半天，你站的地方才是我想画的蓝。帮我调一调？','江凛低头给新颜色起名。色卡上工整地写着「林夏」。',['这是要付署名费的。','先付一支冰棍。剩下的，放学慢慢谈。'],['那我也给你调一种。','别用灰色。你来之后，我用得最多的是晴天那一格。'],'颜料干了，比刚调出来的时候更像你。'],
 ['jiang2','借一阵风','天台试飞','引导纸飞机','纸飞机','风刚好往操场吹。试试看，它能不能飞过那棵树。','纸飞机绕了半圈，落在林夏脚边。机翼上有一行铅笔字。',['念出「一起去看海」。','反正你都念了。那就算我们约好了？'],['在旁边画两张车票。','去程我收着。回程你保管，免得我舍不得回来。'],'那架飞机我捡回来了，等你签个名。'],
 ['jiang3','雏菊练习册','花间速写','一起涂色','花瓣来信','花瓣留给你。随便涂，花又不会来找我们理论。','他把小雏菊折进书页，铅笔勾的两只手刚好挨在一起。',['在旁边添一朵。','行。现在它们也有伴了。'],['替他别在衣领上。','好看吗？……你来之前，我还嫌这件外套太素。'],'画里的花开得很好。明天要来看看吗？'],
 ['jiang4','星星的连线','天台观星','连出星座','星夜微光','那几颗星要是连起来，你觉得会像什么？','最后一颗星亮起。江凛在纸上写下他们两个人名字的首字母。',['像一封没寄出的信。','不寄了。想给的人就在我旁边。'],['像我们回家的路。','那就绕点远。今晚我还不太想走。'],'给那片星空取好名字了吗？我想把它写在画背面。']
].map(([id,title,place,task,effect,start,beat,a,b,after],i)=>({id,title,place,task,effect,start,beat,choices:[a,b],after,boy:id.slice(0,-1),no:String(i+1).padStart(2,'0')}));
const cardById=Object.fromEntries(catalog.map(c=>[c.id,c]));
const deckFor=k=>catalog.filter(c=>c.boy===k);
const dateArt=id=>asset('dates/'+id+'.webp');
const duration=seconds=>[Math.floor(seconds/60),Math.floor(seconds)%60].map(n=>String(n).padStart(2,'0')).join(':');
;
'use strict';

(() => {
 const dates = [
 ['shen5','夹在扉页的光','旧书店','循号找书','书页飘落',
  '林夏，我把三本书放回了架上。你照借书单找找，里面夹了东西。',
  '每一本的扉页里都有一张小照片。拼在一起，是书店门口两个人的影子。',
  ['你一个人在门口蹲那么久，就为拍这个？','嗯。两道影子挨到一起，只花了十秒。我等你挑完书，等了四十分钟。'],
  ['把照片夹进她的书里。','刚才还想问你喜不喜欢。现在知道了。'],
  '书翻到哪一页了？我刚读到他们在书店遇见的那一段。'],
 ['shen6','绕湖多一圈','湖畔骑行','穿过林道','湖光碎金',
  '岔路有点多，今天让你领骑。我在后面，听见铃声就知道我跟上了。',
  '抵达白色栈桥时，身后那串车铃忽然停了。沈知许架好相机，指着桥上的倒影。',
  ['把两辆车挨着停好。','这样正好。等水面平一点，就有四辆了。'],
  ['回去的路换你带我吧。','行。不过我认识的那条路，绕湖多走一圈。'],
  '修车铺说铃铛没坏。怪我，一路上按得太勤了。'],
 ['shen7','月亮的另一边','星台寻光','校准望远镜','星河流转',
  '慢一点转，先找北边那颗亮星。它旁边还有一颗，贴得很近。',
  '林夏借着望远镜看了好一会儿。她退开时，沈知许还替她挡着旁边的灯光。',
  ['换你看，我来挡光。','谢谢。……刚好能看见两颗。'],
  ['把两颗都拍下来吧。','好。你来按快门，今晚这张照片署我们两个人的名字。'],
  '下次观星，我带两把椅子。今天你垫着书坐了半天，腿还麻吗？'],
 ['shen8','一盏一盏亮起','夏夜灯会','点亮灯阵','灯影摇曳',
  '这排灯共用几个开关。最后一盏亮起来时，记得抬头。',
  '灯下挂着一卷冲好的小照片。最末一张是林夏的背影，旁边写着「请她回头」。',
  ['回头，朝他比了个剪刀手。','等一下，先别动。……好了，这一张放在最前面。'],
  ['回过头，伸手去拿相机。','你拍我啊？那让我先把这盏灯扶正。'],
  '相纸背面那行字，我写了三遍。第一次写的是「想和你再来一次」。'],
 ['chen5','奶油上的句号','草莓工坊','装饰蛋糕','糖霜飞雪',
  '烤箱叮了！图纸归你，奶油归我。先说好，草莓不许在半路失踪。',
  '最后一颗草莓放好了。陈小满把装着一大勺奶油的碟子悄悄推到她手边。',
  ['你从哪儿知道我爱吃奶油的？','上回你把纸杯上那圈都刮干净啦。我观察得还挺仔细吧？'],
  ['把草莓分他一半。','这一半我可以吃了吧？我从打蛋的时候就盯着它了！'],
  '今天的蛋糕有个小问题。下次想吃，还得请林夏同学来当总设计师。'],
 ['chen6','篮圈以外','傍晚球场','两次投篮','球场倒数',
  '投近的，再投远的。篮板下就交给我，今天我给你捡球！',
  '球穿过篮网，陈小满双手拢在嘴边，把林夏的名字喊得整座球场都听见了。',
  ['喊他的名字，跟他击掌。','哇，我好像知道进球的人为什么总往看台上找了。'],
  ['轻声提醒他，旁边有人。','收到！我调到耳语频道。林夏，刚才那一球真漂亮。'],
  '你走了之后我练了好几球。周五要是路过球场，能不能也替我加个油？'],
 ['chen7','黄昏试音','街角琴行','辨别走音','和弦共鸣',
  '这把吉他昨天刚换了弦。帮我听听哪根跑偏了？我给你留了第一排。',
  '和弦落下，橱窗外有小孩跟着打起拍子。陈小满把谱子翻到背面，那里手写着林夏的名字。',
  ['第一排怎么就我一个人？','还有窗外那位小朋友。嘘，他站的是第二排。'],
  ['要不我给你和声？','好啊！我给你挪点地方。咱俩从头来。'],
  '刚坐上公交就想到一句新词。你到家了我再发，走路别分心。'],
 ['chen8','离地八十米','乐园之巅','转轮取景','摩天轮',
  '刚才底下的阿姨说，转到最上面能看见学校。来，帮我找找合适的拍照时机。',
  '升到最高点时，陈小满对着远处的旧楼挥了挥手，又往林夏这边偷偷看了一眼。',
  ['你在跟广播站道别吗？','嗯。还想谢谢它。要是没去修那只话筒，那天就碰不到你了。'],
  ['举起手机，邀他合个影。','等一下，眼睛看哪里？我刚刚一直在看你。'],
  '查到啦，最高点离地八十米。难怪我今天半分钟都说不出一句话。'],
 ['jiang5','掌心的弧度','手作陶坊','塑出花瓶','青瓷釉色',
  '花瓶的样子我画好了。肩膀宽一点，瓶口收一些，歪了也有我陪你。',
  '转盘停下来。江凛把自己的那只搬过来，两个小瓶口恰好都朝着对方歪了一点。',
  ['这两只像在说悄悄话。','那别凑太近。估计在商量怎么从咱俩手里逃出去。'],
  ['等烧好了，我们交换吧。','好。我已经在底下刻了你的名字。'],
  '釉色选了你说的那种青。老师说下周能取，一起去？'],
 ['jiang6','池塘里的港口','锦鲤池畔','折一只船','锦鲤水波',
  '借你一张画纸。等船折好，试试看能不能把这朵花送到我这儿。',
  '小船绕过锦鲤，停在江凛掌边。他捞起花，也把湿透的船仔细收进了空画盒。',
  ['船还能救回来吗？','能。晾干，展开，水痕就是一张现成的地图。'],
  ['问他，回程捎点什么？','捎一张画。你趴在池边等它靠岸的样子。'],
  '那张纸干了，折痕刚好穿过池心。下次给这条航线取个名字吧。'],
 ['jiang7','风把海画歪了','港边写生','找出画中差异','海鸥掠影',
  '同一座小港，我画了两遍。找找看，哪三处画得不一样？',
  '林夏圈完最后一处。江凛翻开下一张，海岸线上多了一个头发被吹乱的女孩。',
  ['这一张的风是不是大了点？','尽力了。你头顶这绺头发，我擦了三次。'],
  ['在她旁边添一个拿笔的人。','嗯，这回人齐了。落个款吧，林画家。'],
  '画纸背面沾了点沙子。我决定留着，摸起来像今天的海滩。'],
 ['jiang8','天台调色盘','远望烟火','编排花火','绚夏烟火',
  '远处的烟火快开始了。在这张夜景速写上，替我排一排颜色吧。',
  '最后一簇光落下，林夏转头去看画板。江凛画的是玻璃上两个人并肩的倒影。',
  ['烟火画到哪里去了？','在这儿。看你的眼睛，我留了两个小亮点。'],
  ['把刚才的配色涂在画角。','挺好。过几年再看，还记得这天的天空是什么颜色。'],
  '刚才那张画，我把日期写在背面了。正面想留给你签名。']
 ];
 for (const [id,title,place,task,effect,start,beat,a,b,after] of dates) {
   const card = {id,title,place,task,effect,start,beat,choices:[a,b],after,boy:id.slice(0,-1),no:String(catalog.length+1).padStart(2,'0')};
   catalog.push(card);
   cardById[id] = card;
 }
})();
;
'use strict';
const KEY='summer.unsent.dates.v2';
const freshDates=()=>({v:3,fest:null,social:{},current:'shen',cards:{},ends:[],effects:{},read:{},replies:{},night:{},liked:[],saved:0});
let volatile=false;
function readJSON(key,fallback){
 try{return JSON.parse(localStorage.getItem(key))??fallback}catch{volatile=true;return fallback}
}
const data=readJSON(KEY,freshDates());
const prefs=readJSON(KEY+'.prefs',{music:36,fx:55,muted:false,animate:true});
function put(key,obj){
 try{localStorage.setItem(key,JSON.stringify(obj))}catch{volatile=true}
}
function persist(){data.saved=Date.now();put(KEY,data)}
function options(){put(KEY+'.prefs',prefs);document.body.classList.toggle('noanim',!prefs.animate);sound.levels(prefs.music,prefs.fx,prefs.muted)}
const who=()=>data.current,owned=k=>deckFor(k).filter(c=>data.cards[c.id]);
const remain=k=>deckFor(k).filter(c=>!data.cards[c.id]);
const finished=id=>Number.isInteger(data.cards[id]?.answer);
const bond=k=>Math.min(100,owned(k).filter(c=>finished(c.id)).length*25);
const hasEnd=k=>data.ends.includes(k+'0')||data.ends.includes(k+'1');
const allEnded=()=>cast.every(hasEnd);
const addEnd=id=>{if(!data.ends.includes(id))data.ends.push(id);persist()};
const newChat=k=>!data.read[k]||owned(k).some(c=>finished(c.id)&&!data.read[c.id]);
const anyMessage=()=>cast.some(newChat);

function shuffleUnseen(k){
 const cards=remain(k);
 for(let i=cards.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));
  [cards[i],cards[j]]=[cards[j],cards[i]];
 }
 return cards
}
function receive(id){
 const c=cardById[id];
 if(!c||c.boy!==who()||data.cards[id])return false;
 data.cards[id]={drawn:Date.now(),passed:false,answer:null,seen:[]};data.effects[who()]=id;persist();return true
}
function reply(id,index){
 const o=data.cards[id];
 if(!o?.passed||![0,1].includes(index))return false;
 const gained=!finished(id);
 if(!o.seen.includes(index))o.seen.push(index);
 o.answer=index;o.completed=Date.now();delete data.read[id];if(window.Fest)Fest.sync();persist();
 return gained
}
;
(() => {
  'use strict';
  const games = window.dateGames || (window.dateGames = {});
  const svg = (body, box = '0 0 24 24') =>
    `<svg viewBox="${box}" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  const camera = svg('<path d="M3 7h4l2-3h6l2 3h4v13H3Z"/><circle cx="12" cy="13" r="4"/>');
  const check = svg('<path d="m5 12 5 5L20 7"/>');
  const rotate = svg('<path d="M20 9a8.5 8.5 0 1 0 0 6M14 9h6V3"/>');
  const clamp = (n, lo, hi) => Math.max(lo, Math.min(n, hi));
  const photo = '<img class="sz-photo" draggable="false" alt="">';

  function mount(root, done, ctx, instruction, markup) {
    const controller = new AbortController();
    const timers = new Set();
    const animate = ctx.motion !== false && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let closed = false;
    root.innerHTML = `<section class="sz-game${animate ? '' : ' sz-still'}">
      <div class="sz-head"><p class="sz-tip">${instruction}</p>
        <span class="sz-count" role="status" aria-atomic="true"></span></div>
      ${markup}</section>`;
    const box = root.querySelector('.sz-game');
    const q = s => box.querySelector(s);
    const all = s => Array.from(box.querySelectorAll(s));
    for (const image of all('.sz-photo')) image.src = ctx.image;
    const report = text => { q('.sz-count').textContent = text; };
    const on = (el, type, fn) => el.addEventListener(type, e => {
      if (!closed) fn(e);
    }, {signal:controller.signal});
    const later = (fn, delay) => {
      const id = setTimeout(() => { timers.delete(id); fn(); }, delay);
      timers.add(id);
    };
    const cleanup = () => {
      closed = true;
      controller.abort();
      timers.forEach(id => clearTimeout(id));
      timers.clear();
    };
    const finish = () => {
      if (closed) return;
      closed = true;
      box.inert = true;
      box.classList.add('sz-won');
      later(() => { cleanup(); done(); }, animate ? 540 : 0);
    };

    on(box, 'click', e => e.stopPropagation());
    const drag = (area, receive) => {
      let active = null;
      const position = (e, start) => {
        const b = area.getBoundingClientRect();
        if (b.width && b.height) receive(
          clamp((e.clientX - b.left) / b.width, 0, 1),
          clamp((e.clientY - b.top) / b.height, 0, 1), start);
      };
      on(area, 'pointerdown', e => {
        if (active !== null || e.button !== 0) return;
        active = e.pointerId;
        if (e.isTrusted) area.setPointerCapture(active);
        position(e, true);
      });
      on(area, 'pointermove', e => { if (active === e.pointerId) position(e, false); });
      for (const type of ['pointerup','pointercancel','lostpointercapture']) {
        on(area, type, e => { if (active === e.pointerId) active = null; });
      }
    };
    return {box, q, all, on, report, drag, animate, finish, cleanup, later};
  }

  games.shen1 = (root, done, ctx) => {
    const m = mount(root,done,ctx,'把滑块移到金线处，合焦后按快门。',`
      <div class="sz-field sz-finder">
        ${photo}
        <div class="sz-sight" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
        <span class="sz-lens"></span><span class="sz-focus-state"></span>
      </div>
      <div class="sz-bar">
        <label class="sz-rail"><input class="sz-focus" type="range" min="0" max="100" value="4" step="1" aria-label="调节焦环"></label>
        <button class="sz-btn sz-af" type="button">自动对焦</button>
        <button class="sz-btn sz-solid sz-fire" type="button">${camera}快门</button>
      </div>`);
    const finder = m.q('.sz-finder'), focus = m.q('.sz-focus'), shutter = m.q('.sz-fire');
    const targets = [28,78,50], lenses = [35,50,85];
    let shots = 0, sharp = false;
    function adjust() {
      const delta = targets[shots] - Number(focus.value);
      const ready = Math.abs(delta) <= 6;
      if (ready && !sharp) ctx.fx('click');
      sharp = ready;
      const hint = ready ? '已合焦' : delta > 0 ? '向右调焦' : '向左调焦';
      focus.setAttribute('aria-valuetext', `${focus.value}，目标 ${targets[shots]}，${hint}`);
      m.q('.sz-focus-state').textContent = hint;
      finder.classList.toggle('sz-sharp',ready);
      finder.style.setProperty('--sz-blur',clamp((Math.abs(delta)-6) * .22,0,6) + 'px');
      shutter.disabled = !ready;
    }
    function next() {
      m.q('.sz-lens').textContent = lenses[shots] + ' mm';
      finder.style.setProperty('--sz-zoom',String([1.05,1.19,1.34][shots]));
      m.q('.sz-rail').style.setProperty('--sz-target',targets[shots] + '%');
      adjust();
    }
    m.on(focus,'input',adjust);
    m.on(m.q('.sz-af'),'click',() => { focus.value = targets[shots]; adjust(); });
    m.on(shutter,'click',() => {
      if (!sharp) return;
      ctx.fx('shutter');
      finder.classList.add('sz-flashed');
      m.later(() => finder.classList.remove('sz-flashed'),180);
      shots++;
      m.report(`${shots} / 3 张`);
      if (shots === targets.length) return m.finish();
      if (shutter.matches(':focus-visible')) focus.focus({preventScroll:true});
      next();
    });
    m.report('0 / 3 张');
    next();
    return m.cleanup;
  };

  games.shen2 = (root, done, ctx) => {
    const umbrella = svg(`<path d="M55 2v47c0 10-12 10-12 2" stroke-width="2.5"/>
      <path d="M3 33C9 15 26 6 55 5c26 0 44 10 52 28q-13-9-25 0-13-9-27 0-14-9-27 0Q15 24 3 33Z" fill="#d5f6ff" fill-opacity=".62"/>
      <path d="M28 33Q30 14 55 5q24 10 27 28M55 5v28M13 23q9-10 25-12" />`,'0 0 110 60');
    const drop = svg('<path d="M12 2C10 6 5 11 5 15a7 7 0 1 0 14 0c0-4-5-9-7-13Z" fill="#8ed7f4"/><path d="M8.5 14a4 4 0 0 0 2 4"/>');
    const labels = ['左边','中间','右边'];
    const m = mount(root,done,ctx,'拖动雨伞或点方向，接住三滴雨。',`
      <div class="sz-field sz-rain" aria-hidden="true">
        <img class="sz-garden" alt="" draggable="false">
        <div class="sz-stream"><span class="sz-drop">${drop}</span></div>
        <div class="sz-umbrella">${umbrella}</div>
      </div>
      <div class="sz-bar">${labels.map(label => `<button type="button" class="sz-btn sz-lane">${label}</button>`).join('')}</div>`);
    const area = m.q('.sz-rain'), stream = m.q('.sz-stream'), lanes = m.all('.sz-lane');
    const positions = [.17,.50,.83], order = [2,0,1];
    let caught = 0, x = .5, landed = false, waiting = false;
    m.q('.sz-garden').src = ctx.scene('after');
    function tryCatch() {
      if (waiting || !landed || Math.abs(x - positions[order[caught]]) > .105) return;
      waiting = true;
      area.classList.add('sz-caught');
      ctx.fx('clue');
      caught++;
      m.report(`${caught} / 3 滴`);
      if (caught === order.length) return m.finish();
      if (m.animate) m.later(launch,240);
      else launch();
    }
    function launch() {
      landed = false;
      waiting = false;
      area.classList.remove('sz-caught');
      const lane = order[caught];
      stream.style.left = positions[lane] * 100 + '%';
      lanes.forEach((button,i) => {
        button.setAttribute('aria-label', '把伞移到' + labels[i] + (i === lane ? '，有雨滴' : ''));
      });
      if (m.animate) {
        m.q('.sz-drop').style.animation = 'none';
        void stream.offsetHeight;
        m.q('.sz-drop').style.animation = '';
        m.later(() => { landed = true; tryCatch(); }, 880);
      } else {
        landed = true;
        tryCatch();
      }
    }
    function move(value) {
      x = clamp(value,.14,.86);
      m.q('.sz-umbrella').style.left = x * 100 + '%';
      lanes.forEach((button,i) => button.setAttribute('aria-pressed', Math.abs(positions[i]-x) <= .105 ? 'true' : 'false'));
      tryCatch();
    }
    lanes.forEach((button,i) => m.on(button,'click',() => move(positions[i])));
    m.drag(area,move);
    m.report('0 / 3 滴');
    move(x);
    launch();
    return m.cleanup;
  };


  games.shen3 = (root, done, ctx) => {
    const m = mount(root,done,ctx,'轻擦相纸，让七成画面显影。',`
      <div class="sz-field sz-darkroom">
        ${photo}<canvas class="sz-emulsion" width="480" height="240" aria-hidden="true"></canvas>
      </div>
      <div class="sz-bar"><progress class="sz-meter" aria-label="显影面积" value="0" max="70"></progress>
        <button class="sz-btn sz-row" type="button">帮我擦一行</button></div>`);
    const canvas = m.q('.sz-emulsion'), g = canvas.getContext('2d',{willReadFrequently:true});
    const w = canvas.width, h = canvas.height;
    const wash = g.createLinearGradient(0,0,w,h);
    wash.addColorStop(0,'rgba(70,35,27,.92)');
    wash.addColorStop(.48,'rgba(145,71,38,.84)');
    wash.addColorStop(1,'rgba(46,30,28,.94)');
    g.fillStyle = wash;
    g.fillRect(0,0,w,h);
    g.globalCompositeOperation = 'destination-out';
    const rows = [0,0,0,0];
    let lastX = 0, lastY = 0, percent = -1;
    function wipe(x,y,start) {
      if (start) { lastX=x; lastY=y; }
      const steps = Math.max(1,Math.ceil(Math.hypot(x-lastX,y-lastY)/12));
      for (let j=1;j<=steps;j++) {
        const cx = lastX+(x-lastX)*j/steps, cy = lastY+(y-lastY)*j/steps;
        const brush = g.createRadialGradient(cx,cy,31,cx,cy,45);
        brush.addColorStop(0,'#000');
        brush.addColorStop(1,'transparent');
        g.fillStyle = brush;
        g.fillRect(cx-45,cy-45,90,90);
      }
      lastX=x; lastY=y;
    }
    function measure() {
      const pixels = g.getImageData(0,0,w,h).data;
      let clear = 0, total = 0;
      rows.fill(0);
      for (let y=3;y<h;y+=6) for (let x=3;x<w;x+=6) {
        if (pixels[4*(y*w+x)+3] < 100) clear++;
        else rows[Math.floor(y/60)]++;
        total++;
      }
      const value = Math.min(70,Math.floor(clear/total*100));
      if (value === percent) return;
      percent = value;
      m.q('.sz-meter').value = percent;
      m.report(percent + '% / 70%');
      if (percent >= 70) { ctx.fx('clue'); m.finish(); }
    }
    m.drag(canvas,(x,y,start) => {
      if (start) ctx.fx('page');
      wipe(w*x,h*y,start);
      measure();
    });
    m.on(m.q('.sz-row'),'click',() => {
      const y = rows.indexOf(Math.max(...rows))*60 + 30;
      ctx.fx('page');
      wipe(0,y,true);
      wipe(w,y,false);
      measure();
    });
    measure();
    return m.cleanup;
  };

  games.shen4 = (root, done, ctx) => {
    const labels = ['左上角','右上角','左下角','右下角'];
    const turns = [3,1,2,3];
    const m = mount(root,done,ctx,'点相片顺时针旋转，拼好四角。',`
      <div class="sz-table">
        <div class="sz-puzzle">${labels.map((_,i) => `
          <button type="button" class="sz-tile">
            <span class="sz-piece" style="--sz-col:${i%2};--sz-row:${Math.floor(i/2)}">${photo}</span>
            <span class="sz-mark" aria-hidden="true"></span>
          </button>`).join('')}</div>
        <div class="sz-reference"><span>原片</span>${photo}
          <button type="button" class="sz-btn sz-hints" aria-pressed="false">提示次数</button>
        </div>
      </div>`);
    const tiles = m.all('.sz-tile'), hints = m.q('.sz-hints');
    let show = false;
    function draw() {
      let fixed = 0;
      tiles.forEach((button,i) => {
        const left = 4-turns[i];
        if (!left) fixed++;
        button.style.setProperty('--sz-angle',turns[i]*90+'deg');
        button.setAttribute('aria-disabled',String(!left));
        button.setAttribute('aria-label',labels[i]+(left ? `，还需顺时针旋转${left}次` : '，已拼好'));
        button.querySelector('.sz-mark').innerHTML = left ? (show ? left+' 次' : rotate) : check;
      });
      m.report(`${fixed} / 4 角`);
      if (fixed === 4) { ctx.fx('clue'); m.finish(); }
    }
    m.on(hints,'click',() => {
      show = !show;
      hints.setAttribute('aria-pressed',String(show));
      hints.textContent = show ? '收起提示' : '提示次数';
      draw();
    });
    tiles.forEach((tile,i) => m.on(tile,'click',() => {
      if (turns[i] >= 4) return;
      turns[i]++;
      ctx.fx('page');
      draw();
    }));
    draw();
    return m.cleanup;
  };
})();
;
(() => {
  'use strict';
  const games = window.dateGames || (window.dateGames = {});
  const list = (n, render) => Array.from({ length: n }, (_, i) => render(i)).join('');
  const icon = (path) => `<svg class="cx-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" aria-hidden="true">${path}</svg>`;
  const mic = icon('<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3M9 22h6"/>');
  const headphones = icon('<path d="M3 14v-2a9 9 0 0 1 18 0v2M3 14h4v7H5a2 2 0 0 1-2-2zM21 14h-4v7h2a2 2 0 0 0 2-2z"/>');
  const record = icon('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4" fill="currentColor"/>');

  function mount(root, done, ctx, variant, instruction, body) {
    const controller = new AbortController();
    const timers = new Set();
    let frame = null, active = true, locked = false;
    const motion = ctx.motion !== false && !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    root.innerHTML = `<div class="cx-game cx-${variant}${motion ? '' : ' cx-still'}">
      <div class="cx-heading"><p class="cx-help">${instruction}</p><span class="cx-count" aria-live="polite" aria-atomic="true"></span></div>
      ${body}
    </div>`;
    const find = (name) => root.querySelector('.cx-' + name);
    const all = (name) => [...root.querySelectorAll('.cx-' + name)];
    const on = (target, fn, event = 'click') => {
      (typeof target === 'string' ? find(target) : target).addEventListener(event, ev => {
        if (active && !locked) fn(ev);
      }, { signal: controller.signal });
    };
    function later(ms, fn) {
      const id = setTimeout(() => {
        timers.delete(id);
        if (active) fn();
      }, ms);
      timers.add(id);
    }
    function cleanup() {
      if (!active) return;
      active = false;
      controller.abort();
      if (frame !== null) cancelAnimationFrame(frame);
      timers.forEach(clearTimeout);
      timers.clear();
    }
    const finish = (wait = 0) => {
      if (!active || locked) return;
      locked = true;
      find('game').classList.add('cx-finished');
      const commit = () => { cleanup(); done(); };
      if (motion && wait) later(wait, commit);
      else commit();
    };
    const count = (n, total, unit) => { find('count').textContent = `${unit} ${n} / ${total}`; };
    const message = text => { find('message').textContent = text; };
    const note = (midi, duration = .3) => { if (active) ctx.note(midi, duration); };
    const animate = fn => {
      if (!active || locked) return;
      if (frame !== null) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(t => { frame = null; if (active && !locked) fn(t); });
    };
    return { find, all, on, later, count, message, note, animate, finish, cleanup, motion };
  }

  games.chen1 = (root, done, ctx) => {
    const g = mount(root, done, ctx, 'broadcast', '点「开麦」，指针进入橙色区时跟拍五次。', `
      <div class="cx-meter" aria-hidden="true">
        <div class="cx-band"></div>
        <div class="cx-wave">${list(57, i => `<i style="height:${12 + Math.abs(Math.cos(i*.56) * Math.sin(i*.27)) * 80}%"></i>`)}</div>
        <div class="cx-needle"></div>
      </div>
      <div class="cx-beatrow" aria-hidden="true">${list(5, () => '<i></i>')}</div>
      <div class="cx-message" role="status"></div>
      <div class="cx-actions">
        <button type="button" class="cx-alt cx-assist" aria-pressed="false">等我跟拍</button>
        <button type="button" class="cx-main cx-tap">${mic}<span class="cx-taplabel">开麦</span></button>
      </div>`);
    let running = false, assist = !g.motion, hits = 0, start = 0, last = -1, cue = -1;
    const duration = 1300, notes = [60, 64, 67, 69, 72];
    const ticks = g.find('beatrow').children;
    const needle = g.find('needle'), meter = g.find('meter');
    const aid = g.find('assist'), tap = g.find('tap');
    function signal(ready) {
      meter.classList.toggle('cx-lit', ready);
      tap.classList.toggle('cx-lit', ready);
    }
    function draw(now) {
      if (!running || assist) return;
      const time = Math.max(0, now - start) / duration;
      const beat = Math.floor(time), f = time - beat;
      needle.style.left = (beat % 2 ? 1 - f : f) * 100 + '%';
      const ready = f >= .31 && f <= .69 && beat !== last;
      signal(ready);
      if (ready && cue !== beat) {
        cue = beat;
        if (!document.hidden) g.note(48, .12);
        g.message('现在，跟拍！');
      } else if (!ready && f > .69 && cue === beat && last !== beat) {
        cue = -1;
        g.message('等指针折回来，还有下一拍');
      }
      g.animate(draw);
    }
    function mode() {
      aid.setAttribute('aria-pressed', String(assist));
      aid.textContent = assist ? '等拍已开' : '等我跟拍';
      needle.style.left = assist ? '50%' : '0%';
      signal(assist && running);
      if (!running) {
        g.message(assist ? '开麦后，指针会停在中间等你' : '需要多一点时间？试试「等我跟拍」');
      } else if (assist) {
        g.message('指针停在橙色区了，按自己的节奏跟拍');
      } else {
        start = performance.now(); last = cue = -1;
        g.message('看好橙色区，听见低音就跟拍');
        g.animate(draw);
      }
    }
    if (!g.motion) {
      aid.hidden = true;
      g.find('help').textContent = '点「开麦」，按自己的节奏跟拍五次。';
    }
    g.on(aid, () => { assist = !assist; mode(); });
    g.on(tap, () => {
      if (!running) {
        running = true;
        g.find('taplabel').textContent = '跟拍';
        mode();
        return;
      }
      const time = (performance.now() - start) / duration;
      const beat = Math.floor(time), f = time - beat;
      if (!assist && (last === beat || f < .31 || f > .69)) {
        g.message(last === beat ? '这一拍已经录好了，等下一拍' : '再靠近中间一点，刚才的拍子都还在');
        return;
      }
      last = beat;
      g.note(notes[hits]);
      ticks[hits].classList.add('cx-filled');
      g.count(++hits, notes.length, '合拍');
      if (!assist) signal(false);
      g.message(hits === 5 ? '开场刚刚好！' : assist ? '接住了，下一拍由你来' : '合上了！等下一次折返');
      if (hits === notes.length) g.finish(320);
    });
    g.count(0, notes.length, '合拍');
    mode();
    return g.cleanup;
  };

  games.chen2 = (root, done, ctx) => {
    const tracks = [
      { label: '小满', goal: 7, initial: 3, midi: 60 },
      { label: '林夏', goal: 6, initial: 9, midi: 64 },
      { label: '钢琴', goal: 3, initial: 5, midi: 67 }
    ];
    const g = mount(root, done, ctx, 'mix', '把三条推子调到橙色刻度，再点「收录」。', `
      <div class="cx-tracks">${tracks.map(t => `<div class="cx-track">
        <span class="cx-channel">${t.label}</span>
        <button type="button" class="cx-step cx-less" aria-label="降低${t.label}">−</button>
        <div class="cx-slider">
          <div class="cx-strip" style="--cx-target:${10*t.goal}%" aria-hidden="true"><i></i></div>
          <input class="cx-level" aria-label="${t.label}，目标 ${t.goal}" type="range" min="0" max="10" step="1" value="${t.initial}">
        </div>
        <button type="button" class="cx-step cx-more" aria-label="提高${t.label}">+</button>
        <span class="cx-value"></span>
      </div>`).join('')}</div>
      <div class="cx-actions">
        <button type="button" class="cx-alt cx-listen">${headphones}试听</button>
        <button type="button" class="cx-main cx-commit" disabled>${record}收录</button>
      </div>`);
    const sliders = g.all('level'), rows = g.all('track'), readouts = g.all('value');
    function update() {
      let aligned = 0;
      tracks.forEach(({ goal }, i) => {
        const value = +sliders[i].value;
        const match = value === goal;
        aligned += Number(match);
        rows[i].classList.toggle('cx-aligned', match);
        rows[i].style.setProperty('--cx-volume', `${value * 10}%`);
        readouts[i].textContent = `${value} / ${goal}`;
        sliders[i].setAttribute('aria-valuetext', `当前 ${value}，目标 ${goal}${match ? '，已对齐' : ''}`);
      });
      g.count(aligned, tracks.length, '对齐');
      g.find('commit').disabled = aligned !== tracks.length;
    }
    function adjust(i, by) {
      const old = +sliders[i].value;
      const value = Math.min(10, Math.max(0, old + by));
      if (old === value) return;
      sliders[i].value = value;
      update();
      if (tracks[i].goal === value) g.note(tracks[i].midi);
    }
    sliders.forEach((slider, i) => {
      g.on(slider, update, 'input');
      g.on(slider, () => { if (+slider.value === tracks[i].goal) g.note(tracks[i].midi); }, 'change');
      g.on(g.all('less')[i], () => adjust(i, -1));
      g.on(g.all('more')[i], () => adjust(i, 1));
    });

    function sample() {
      tracks.forEach((t, i) => {
        const value = +sliders[i].value;
        if (value) g.note(t.midi, .08 + value * .085);
      });
    }
    g.on('listen', sample);
    g.on('commit', () => {
      if (!tracks.every((t, i) => +sliders[i].value === t.goal)) return;
      sample();
      g.finish(340);
    });
    update();
    return g.cleanup;
  };

  games.chen3 = (root, done, ctx) => {
    const names = ['林夏', '小满'];
    const g = mount(root, done, ctx, 'soda', '每杯点破三颗大气泡，再碰杯。', `
      <div class="cx-glasses">${names.map((name, side) => `<div class="cx-drink">
        <div class="cx-straw"></div><div class="cx-orange"></div>
        <div class="cx-cup">${list(3, i => `<button type="button" class="cx-bubble" aria-label="${name}杯里的气泡 ${i+1}" style="--cx-lag:-${(side*3+i)*.61}s"><span></span></button>`)}</div>
        <span class="cx-nameplate">${name}</span>
      </div>`).join('')}</div>
      <div class="cx-actions">
        <button type="button" class="cx-alt cx-freeze" aria-pressed="false">固定气泡</button>
        <button type="button" class="cx-main cx-cheers" disabled>碰杯</button>
      </div>`);
    const glasses = g.find('glasses'), labels = g.all('nameplate');
    const freeze = g.find('freeze'), cheers = g.find('cheers');
    const counts = [0, 0], notes = [72, 76, 79, 74, 77, 81];
    function refresh() {
      labels.forEach((label, j) => { label.textContent = `${names[j]}　${counts[j]} / 3`; });
      g.count(counts[0]+counts[1], 6, '气泡');
      cheers.disabled = counts.some(count => count !== 3);
    }
    g.all('bubble').forEach((b, i) => g.on(b, () => {
      if (b.disabled) return;
      b.disabled = true;
      b.classList.add('cx-popped');
      counts[Math.floor(i/3)]++;
      g.note(notes[i], .14);
      refresh();
    }));
    g.on('freeze', () => {
      const frozen = glasses.classList.toggle('cx-frozen');
      freeze.setAttribute('aria-pressed', String(frozen));
      freeze.textContent = frozen ? '气泡浮动' : '固定气泡';
    });
    if (!g.motion) freeze.hidden = true;
    g.on('cheers', () => {
      if (counts.some(n => n !== 3)) return;
      glasses.classList.add('cx-toast');
      g.note(76, .34);
      if (g.motion) g.later(180, () => g.note(84, .38));
      g.finish(560);
    });
    refresh();
    return g.cleanup;
  };

  games.chen4 = (root, done, ctx) => {
    const melody = [3, 5, 2, 3, 1], pitch = [60, 62, 64, 65, 67];
    const g = mount(root, done, ctx, 'echo', '先听小满弹一遍，等琴键亮完，按顺序弹回五个音。', `
      <div class="cx-score" aria-hidden="true">${list(melody.length, () => '<i></i>')}</div>
      <div class="cx-keys">${list(5, i => `<button type="button" class="cx-key" aria-label="音符 ${i+1}" disabled>${i+1}</button>`)}</div>
      <div class="cx-message" role="status">随时可以打开「看谱」，也可以重听</div>
      <div class="cx-actions">
        <button type="button" class="cx-alt cx-guide" aria-pressed="false">看谱</button>
        <button type="button" class="cx-main cx-play">${headphones}<span class="cx-playlabel">听小满弹</span></button>
      </div>`);
    const keys = g.all('key'), score = [...g.find('score').children], guide = g.find('guide');
    let played = false, demo = false, revealed = false, step = 0, example = -1;
    const next = () => revealed ? `第 ${step+1} 个音，按 ${melody[step]}` : '轮到你了，按记忆弹一遍';
    function paint() {
      g.count(step, melody.length, '回音');
      g.find('play').disabled = demo;
      g.find('playlabel').textContent = demo ? '小满在弹' : played ? '再听一次' : '听小满弹';
      keys.forEach((k, i) => {
        k.disabled = !played || demo;
        k.classList.toggle('cx-sounding', demo && melody[example] === i+1);
        k.classList.toggle('cx-hint', !demo && revealed && played && melody[step] === i+1);
      });
      score.forEach((slot, i) => {
        slot.textContent = revealed || i < step || (demo && i <= example) ? melody[i] : '·';
        slot.classList.toggle('cx-answered', i < step);
        slot.classList.toggle('cx-sounding', demo && i === example);
      });
    }
    g.on('guide', () => {
      revealed = !revealed;
      guide.setAttribute('aria-pressed', String(revealed));
      guide.textContent = revealed ? '收起谱' : '看谱';
      paint();
      if (!demo) g.message(!played ? (revealed ? '旋律　'+melody.join('、') : '点「听小满弹」开始') : next());
    });
    function show(n) {
      if (n === melody.length) {
        demo = false; played = true; example = -1;
        paint(); g.message(next());
        return;
      }
      example = n;
      paint();
      g.note(pitch[melody[n]-1], .42);
      g.message(`第 ${n+1} 个音　${melody[n]}`);
      g.later(530, () => show(n + 1));
    }
    g.on('play', () => { if (!demo) { demo = true; show(0); } });
    keys.forEach((key, i) => g.on(key, () => {
      if (!played || demo) return;
      g.note(pitch[i], .36);
      if (i + 1 !== melody[step]) {
        g.message(`第 ${step+1} 个音，再试试 ${melody[step]}`);
        return;
      }
      step++;
      paint();
      if (step === melody.length) {
        g.message('两边耳机里，响起了同一段旋律');
        g.finish(410);
      } else g.message(revealed ? next() : '对了，继续下一音');
    }));
    paint();
    return g.cleanup;
  };
})();
;
(() => {
  'use strict';
  const games = window.dateGames ||= {};
  const svg = (box, body, cls = '') => '<svg class="jl-canvas ' + cls + '" viewBox="0 0 ' + box + '" xmlns="http://www.w3.org/2000/svg">' + body + '</svg>';
  const star = '<path d="M0 -10 Q1 -2 8 0 Q1 2 0 10 Q-1 2 -8 0 Q-1 -2 0 -10Z" fill="currentColor"/>';
  function session(root, done, ctx, title, total, inside) {
    const events = new AbortController(), find = s => root.querySelector(s);
    let finished = false, timer = 0, frame = 0;
    root.innerHTML = '<div class="jl-game' + (ctx.motion ? ' jl-motion' : '') + '">' +
      '<div class="jl-head"><span>' + title + '</span><output class="jl-score" aria-live="polite"></output></div>' + inside + '</div>';
    const score = find('.jl-score');
    const ui = {
      find,
      on(el, type, action) {
        el.addEventListener(type, event => {
          if (!finished) action(event);
        }, {signal:events.signal});
      },
      progress(n) {
        score.textContent = n + ' / ' + total;
        if (n !== total || finished) return;
        finished = true;
        find('.jl-game').classList.add('jl-finished');
        ctx.fx('clue');
        timer = setTimeout(() => {
          if (!events.signal.aborted && root.contains(score)) done();
        }, ctx.motion ? 780 : 240);
      },
      animate(duration, draw) {
        cancelAnimationFrame(frame);
        if (!ctx.motion) { draw(1); return; }
        const start = performance.now();
        function update(t) {
          const p = Math.max(0, Math.min(1,(t-start)/duration));
          draw(p);
          if (p < 1) frame = requestAnimationFrame(update);
        }
        frame = requestAnimationFrame(update);
      },
      cleanup() {
        events.abort();
        clearTimeout(timer);
        cancelAnimationFrame(frame);
      }
    };
    ui.progress(0);
    return ui;
  }

  function trace(ui, board, selector, draw) {
    let pointer = null;
    const at = e => {
      const el = board.ownerDocument.elementFromPoint(e.clientX,e.clientY)?.closest(selector);
      return el && board.contains(el) ? el : null;
    };
    ui.on(board,'pointerdown',e=>{
      if (pointer !== null || e.button !== 0) return;
      pointer = e.pointerId;
      board.setPointerCapture(pointer);
      const el = at(e);
      if (el) draw(el,false);
    });
    ui.on(board,'pointermove',e=>{
      if (pointer !== e.pointerId) return;
      const el = at(e);
      if (el) draw(el,false);
    });
    for (const name of ['pointerup','pointercancel','lostpointercapture']) {
      ui.on(board,name,e=>{ if (e.pointerId === pointer) pointer=null; });
    }
    ui.on(board,'keydown',e=>{
      if (!['Enter',' '].includes(e.key)) return;
      const el = e.target.closest(selector);
      if (!el) return;
      e.preventDefault(); e.stopPropagation();
      if (!e.repeat) draw(el,true);
    });
    ui.on(board,'click',e=>{

      const el = e.target.closest(selector);
      if (el && e.detail===0) draw(el,true);
    });
  }

  games.jiang1 = (root,done,ctx) => {
    const pigments = [['朱红','#d66f61'],['藤黄','#e8b53e'],['湖蓝','#579abc']];
    const recipes = [
      {pair:[0,1],name:'杏橙',paint:'#e79852'},
      {pair:[1,2],name:'叶绿',paint:'#7ea376'},
      {pair:[0,2],name:'藤紫',paint:'#9b82b6'}
    ];
    const ui = session(root,done,ctx,'每次点两种不同的颜料，调齐三张色样。',3,
      '<div class="jl-samples">' + recipes.map((r,i) =>
        '<span class="jl-sample" data-sample="'+i+'" style="--jl-ink:'+r.paint+'"><i></i>'+r.name+'</span>').join('') +
      '</div><div class="jl-palette">' + pigments.map(([name,color],i)=>
        '<button type="button" class="jl-pigment" aria-pressed="false" data-pigment="'+i+'" style="--jl-ink:'+color+'"><i></i>'+name+'</button>').join('') +
      '<span class="jl-equal">=</span><span class="jl-well" aria-hidden="true"></span></div>' +
      '<div class="jl-foot"><span class="jl-result" role="status">先蘸一种颜色。</span><button class="jl-action jl-recipe" type="button">看配方</button></div>');
    const mixed = new Set(), buttons = [...root.querySelectorAll('.jl-pigment')];
    const well = ui.find('.jl-well'), text = ui.find('.jl-result');
    let first = -1;
    function hint() {
      const next = recipes.find(r=>!mixed.has(r) && r.pair.includes(first)) || recipes.find(r=>!mixed.has(r));
      if (!next) return;
      if (first !== -1 && !next.pair.includes(first)) {
        first=-1; well.style.removeProperty('--jl-ink');
        buttons.forEach(b=>b.setAttribute('aria-pressed','false'));
      }
      text.textContent=next.name+' = '+next.pair.map(k=>pigments[k][0]).join(' ＋ ');
    }
    ui.on(ui.find('.jl-recipe'),'click',hint);
    buttons.forEach((b,i)=>ui.on(b,'click',()=>{
      ctx.fx('click');
      if (first===-1) {
        first=i; b.setAttribute('aria-pressed','true');
        text.textContent='蘸了'+pigments[i][0]+'，再选一色。';
        well.style.setProperty('--jl-ink',pigments[i][1]); return;
      }
      buttons[first].setAttribute('aria-pressed','false');
      if (first===i) {
        first=-1; well.style.removeProperty('--jl-ink'); text.textContent='画笔洗净了，可以重新选色。'; return;
      }
      const r=recipes.find(item=>item.pair.includes(i) && item.pair.includes(first));
      first=-1;
      well.style.setProperty('--jl-ink',r.paint);
      if (mixed.has(r)) { text.textContent=r.name+'已有了，试试别的搭配。'; return; }
      mixed.add(r);
      ui.find('[data-sample="'+recipes.indexOf(r)+'"]').classList.add('jl-made');
      text.textContent=mixed.size===3?'三张色样都调好了。':'调出了'+r.name+'。';
      ui.progress(mixed.size);
    }));
    return ui.cleanup;
  };

  games.jiang2 = (root,done,ctx) => {
    const levels=[1,0,1,2,2,1], x=i=>29+60*i, y=i=>26+45*levels[i];
    const actions=['上扬','平飞','下降'];
    const sky='<g fill="#fff" opacity=".62"><path d="M-6 48Q-1 35 14 38Q31 17 46 41Q53 38 68 48Z"/>' +
      '<path d="M217 34Q227 23 237 25Q253 2 272 25Q284 22 295 34Z"/></g>' +
      '<path d="M0 133L43 111L90 136L150 117L207 140L264 124L316 130L360 93V154H0Z" fill="#79a7ab" opacity=".24"/>' +
      '<path d="M0 133H37V125H57V132H157V120H164V127H203V135H320V113H344V130H360V154H0Z" fill="#6d96a2" opacity=".28"/>';
    const hoops=levels.map((_,i)=>i?'<g class="jl-ring" transform="translate('+x(i)+' '+y(i)+')"><circle r="14"/><circle r="10"/><circle r="2"/></g>':'').join('');
    const plane='<g class="jl-plane"><path d="M-19 -10L22 0L-15 12L-10 2Z" fill="#fff" stroke="#5a879d"/>'+
      '<path d="M-19 -10L-10 2L22 0L-6 5L-15 12L-10 2Z" fill="#9abed0"/><path d="M-10 2L22 0L-6 5Z" fill="#467897"/></g>';
    const ui=session(root,done,ctx,'选飞行方向，带纸飞机穿过五个光圈。',5,
      svg('360 148',sky+'<path class="jl-trail"/>'+hoops+plane,'jl-sky')+
      '<div class="jl-steer">'+actions.map((a,i)=>'<button class="jl-action jl-turn" type="button" data-turn="'+(i-1)+'">'+
        svg('20 20','<path d="M3 10H17M11 4L17 10L11 16" fill="none" stroke="currentColor" stroke-width="1.5" transform="rotate('+((i-1)*42)+' 10 10)"/>')+a+'</button>').join('')+
      '</div><span class="jl-tip" role="status"></span>');
    const turns=[...root.querySelectorAll('.jl-turn')], hoopsList=[...root.querySelectorAll('.jl-ring')];
    const craft=ui.find('.jl-plane'), trail=ui.find('.jl-trail'), tip=ui.find('.jl-tip');
    let step=0;
    const place=(px,py,angle=0)=>craft.setAttribute('transform','translate('+px+' '+py+') rotate('+angle+')');
    function update() {
      hoopsList.forEach((r,i)=>{
        r.classList.toggle('jl-passed',i<step); r.classList.toggle('jl-aim',i===step);
      });
      let path='M'+x(0)+' '+y(0);
      for(let i=1;i<=step;i++) path+=' Q'+(x(i)-30)+' '+((y(i)+y(i-1))/2-11)+' '+x(i)+' '+y(i);
      trail.setAttribute('d',path);
      tip.textContent=step===5?'纸飞机穿过了最后一道光。':'第 '+(step+1)+' 圈在'+['右上方','正前方','右下方'][levels[step+1]-levels[step]+1]+'。';
    }
    function steer(delta) {
      const need=levels[step+1]-levels[step], old=step;
      const hit=delta===need;
      ctx.fx(hit?'page':'click');
      if (hit) { step++; update(); ui.progress(step); }
      else tip.textContent='风把它送了回来，试试「'+actions[need+1]+'」。';
      ui.animate(hit?410:320,t=>{
        const p=hit ? 1-(1-t)**2 : Math.sin(Math.PI*t)*.37;
        place(x(old)+60*p,y(old)+45*delta*p-22*p*(1-p),delta*30*Math.sin(Math.PI*t));
      });
    }
    place(x(0),y(0)); update();
    turns.forEach((b,i)=>ui.on(b,'click',()=>steer(i-1)));
    ui.on(root,'keydown',e=>{
      const index=['ArrowUp','ArrowRight','ArrowDown'].indexOf(e.key);
      if (index!==-1) { e.preventDefault(); e.stopPropagation(); if (!e.repeat) steer(index-1); }
    });
    return ui.cleanup;
  };

  games.jiang3 = (root,done,ctx) => {
    const colors=[['鹅黄','#f0c158'],['鼠尾草绿','#83af8a'],['珊瑚红','#e3887e'],['晴空蓝','#84bad5'],['淡紫','#b2a2cf']];
    const area=(id,label,shape)=>'<path role="button" tabindex="0" class="jl-area" data-patch="'+id+'" data-part="'+label+'" aria-label="'+label+'，未涂色" '+shape+'/>';
    let drawing='<path d="M91 62Q83 126 97 173" stroke="#76937e" stroke-width="3" fill="none"/>';
    drawing+=area(0,'左叶','d="M89 150Q45 157 24 113Q68 104 89 150Z"');
    drawing+=area(1,'右叶','d="M89 136Q108 82 162 90Q143 137 89 136Z"');
    drawing+='<path d="M88 150L42 123M90 136L142 101" stroke="#839988" stroke-width="1.2" fill="none" pointer-events="none"/>';
    for(let i=0;i<8;i++) drawing+=area(i+2,'花瓣'+(i+1),'transform="rotate('+(i*45)+' 91 60)" d="M91 53 Q64 14 88 5 Q115 2 91 53Z"');
    drawing+=area(10,'花心','d="M107 60A16 16 0 1 1 75 60A16 16 0 1 1 107 60Z"');
    drawing+='<path d="M83 58h2M92 54h2M96 65h2M87 67h2" stroke="#aa8041" stroke-width="2" opacity=".48" stroke-linecap="round" pointer-events="none"/>';
    const ui=session(root,done,ctx,'选色后点或划过花瓣、花心和叶子。',11,
      '<div class="jl-book">'+svg('180 178',drawing,'jl-daisy')+'<div class="jl-crayons"><div class="jl-chips">'+
        colors.map(([name,c],i)=>'<button type="button" class="jl-chip" data-color="'+i+'" aria-label="'+name+'" aria-pressed="'+(i===0)+'" style="--jl-ink:'+c+'"></button>').join('')+
        '<button type="button" class="jl-chip jl-undo" aria-label="撤销上一笔" disabled>'+svg('22 22','<path d="M8 4L3 9L8 14M3 9H13A5 5 0 0 1 13 19H10" stroke="currentColor" stroke-width="1.65" fill="none"/>')+'</button></div>'+
        '<span class="jl-current" role="status">鹅黄</span><button class="jl-action jl-next-patch" type="button">涂下一处</button></div></div>');
    const patches=[...root.querySelectorAll('.jl-area')], undo=ui.find('.jl-undo'), history=[];
    let brush=0;
    function apply(el,idx) {
      if (idx==null) { delete el.dataset.ink; el.style.removeProperty('fill'); }
      else { el.dataset.ink=idx; el.style.fill=colors[idx][1]; }
      el.setAttribute('aria-label',el.dataset.part+'，'+(idx==null?'未涂色':colors[idx][0]));
      ui.progress(patches.filter(p=>p.hasAttribute('data-ink')).length);
      undo.disabled=!history.length;
    }
    function paint(el) {
      if (!el || el.dataset.ink===String(brush)) return;
      history.push([el,el.dataset.ink]); ctx.fx('click'); apply(el,brush);
    }
    trace(ui,ui.find('.jl-daisy'),'.jl-area',paint);
    ui.on(undo,'click',()=>{ if(history.length) apply(...history.pop()); });
    const chips=[...root.querySelectorAll('[data-color]')];
    chips.forEach((el,i)=>ui.on(el,'click',()=>{
      brush=i; chips.forEach(c=>c.setAttribute('aria-pressed',String(c===el)));
      ui.find('.jl-current').textContent=colors[i][0]; ctx.fx('click');
    }));
    ui.on(ui.find('.jl-next-patch'),'click',()=>paint(patches.find(p=>!p.hasAttribute('data-ink'))));
    return ui.cleanup;
  };

  games.jiang4 = (root,done,ctx) => {

    const points=[[28,64],[316,26],[213,145],[153,103],[99,146],[86,87]];
    const route=[5,0,1,2,3,4,5,1,3], position=i=>points[route[i]].join(' ');
    const specks=Array.from({length:53},(_,i)=>'<circle cx="'+((i*61+9)%344)+'" cy="'+((i*i*13+i*9+9)%170)+'" r="'+(.36+(i%4)*.22)+'" fill="white" opacity="'+(.26+(i%5)*.12)+'"/>').join('');
    const marks=points.map(([a,b],i)=>'<g transform="translate('+a+' '+b+')" class="jl-star" data-star="'+i+'" tabindex="-1" role="button" aria-label="星星'+(i+1)+'"><circle r="22" fill="transparent"/><circle class="jl-halo" r="15"/>'+star+'</g>').join('');
    const ui=session(root,done,ctx,'从亮星拖到光圈，或依次点光圈连成纸飞机。',8,
      svg('344 170',specks+'<path class="jl-link"/><path class="jl-guide"/>'+marks,'jl-night')+
      '<div class="jl-foot"><span class="jl-result" role="status"></span><button class="jl-action jl-back" type="button" disabled>退一笔</button></div>');
    const stars=[...root.querySelectorAll('.jl-star')], back=ui.find('.jl-back'), label=ui.find('.jl-result');
    let count=0;
    function redraw(keyboard) {
      const at=route[count], next=route[count+1];
      ui.find('.jl-link').setAttribute('d','M'+route.slice(0,count+1).map((_,i)=>position(i)).join(' L'));
      ui.find('.jl-guide').setAttribute('d',next===undefined?'':'M'+position(count)+' L'+position(count+1));
      stars.forEach((el,i)=>{
        el.classList.toggle('jl-now',at===i); el.classList.toggle('jl-target',next===i);
        el.classList.toggle('jl-lit',route.slice(0,count+1).includes(i));
        el.setAttribute('tabindex',next===i?'0':'-1');
        el.setAttribute('aria-label',next===i?'连接第 '+(count+1)+' 段星光':'星星'+(i+1));
      });
      if (keyboard && next!==undefined) stars[next].focus({preventScroll:true});
      back.disabled=!count;
      if (next===undefined) label.textContent='星星折成了一架纸飞机。';
      else {
        const [a,b]=points[at], [x,y]=points[next];
        label.textContent='往'+(x<a?'左':'右')+(y<b?'上':'下')+'方连。';
      }
      ui.progress(count);
    }
    trace(ui,ui.find('.jl-night'),'.jl-star',(el,keyboard)=>{
      if (+el.dataset.star!==route[count+1]) return;
      count++; ctx.fx('click'); redraw(keyboard);
    });
    ui.on(back,'click',()=>{ if (count) {count--; redraw(false);} });
    redraw(false);
    return ui.cleanup;
  };
})();
;
'use strict';
Object.assign(icons,{
 heart:'M12 21C-6 10 6-1 12 6c6-7 18 4 0 15z',
 cards:'M5 17l-4-12 10-3 1 3M8 6h13v16H8zM14.5 10q0 4 3.5 4-3.5 0-3.5 4 0-4-3.5-4 3.5 0 3.5-4z',
 calendar:'M3 5h18v16H3zM7 2v6m10-6v6M3 10h18M12 19c-8-5-2-9 0-5 2-4 8 0 0 5z',
 chat:'M21 12c0 5-4 8-10 8l-3-.4L3 22l1-5c-5-6-1-14 8-14 5 0 9 4 9 9zm-13 0h.3m3.7 0h.3m3.7 0h.3',
 spark:'M10 3Q9 12 2 12q7 1 8 9 1-8 8-9-7 0-8-9ZM19 2v6m-3-3h6M19 16v6m-3-3h6',
 show:'M4 4h5M4 4v5m16 0V4h-5M4 15v5h5m11-5v5h-5M10 12h4m-2-2v4',
 plane:'M2 10L22 3l-6 18-5-6-4 3 1-5 14-10-11 12z',
 gear:'M9 3l.9-1h4.2l.9 3 2 1 3-.8 2 3.6-2.2 2v2.4l2.2 2-2 3.6-3-.8-2 1-.9 3H10l-1-3-2-1-3 .8-2-3.6 2-2v-2.4l-2-2 2-3.6L7 6l2-1zM16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
 flower:'M12 9C4 0 20 0 12 9ZM15 12C24 4 24 20 15 12ZM12 15C4 24 20 24 12 15ZM9 12C0 4 0 20 9 12ZM14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0'
});
let mode='lobby',teardown=null,selected='',offer=[],lineIndex=0,filter='all',origin='home',zoomed=false;
const action=(id,txt,icon='',cl='')=>btn(id,txt,icon,cl);
const circle=(a,title,i)=>btn(a,title,i,'circle',true);
const art=(id,alt='',cls='')=>`<img draggable="false" class="${cls}" src="${cardById[id]?Fest.picture(id):dateArt(id)}" alt="${alt}">`;
const tally=k=>`<span class="tally">${ic('heart')} ${bond(k)}<small> / 100</small></span>`;
const head=(title,subtitle='',back='home')=>`<div class="screenTop">${circle(back,'返回','back')}<h2>${title}</h2><small>${subtitle}</small>${back!=='home'?circle('home','回到主页','home'):''}</div>`;
const fave=id=>`<button data-like="${id}" aria-label="收藏喜欢" class="like ${data.liked.includes(id)?'on':''}">${ic('heart')}</button>`;
const makeBG=id=>`<div class="artBG" style="background-image:url('${dateArt(id)}')"></div>`;
function music(k,pic=routes[k].scene,weather='sun',track=k){sound.scene(pic,weather,track)}
function dateScreen(name,html){
 if(teardown){teardown();teardown=null}
 const popup=$('#toast');
 clearTimeout(toastClock);popup.className='';
 if(popup.hidePopover&&popup.matches(':popover-open'))popup.hidePopover();
 delete app.dataset.card;
 mode=name;app.className=name;app.innerHTML=html;app.scrollTop=0;zoomed=false;
 document.documentElement.style.setProperty('--accent',boys[who()].color);
}
const avatars=(className)=>`<nav class="${className}" aria-label="切换角色">${cast.map(k=>`<button title="${routes[k].name}" data-boy="${k}" aria-pressed="${k===who()}" aria-label="${routes[k].name}">${art(k+'Sun')}<span>${routes[k].name}</span></button>`).join('')}</nav>`;
function fxLayer(id){
 if(!id)return '';
 if(+id.at(-1)>4)return `<div class="aura aura-${id}"><canvas class="photoFX"></canvas></div>`;
 const pieces=(n,body='')=>Array.from({length:n},(_,i)=>`<i style="--n:${i};--x:${(i*43+8)%99}%;--y:${(i*27+12)%90}%;--d:-${(i*1.358).toFixed(3)}s">${body}</i>`).join('');
 return `<div class="aura aura-${id}">${({
 shen1:'<b>AF　 35 mm</b><i></i>',shen2:pieces(60),shen3:'<i></i><b>06 · 17　K 400</b>',
 shen4:`<div>${art('shen4')}<small>Sunset, 06.19</small></div>`,
 chen1:pieces(44),chen2:'<div><i></i><span>SIDE A</span><i></i></div>',chen3:pieces(24),chen4:pieces(13,'♪'),
 jiang1:'<i></i><b></b>',jiang2:pieces(3,ic('plane')),jiang3:pieces(20),jiang4:pieces(36,'✦')
 })[id]}</div>`
}
function home(){
 const k=who(),b=boys[k],r=routes[k],id=data.effects[k],night=data.night[k]&&hasEnd(k);
 const full=remain(k).length===0, ready=bond(k)===100;
 const fan=[k+'7',k+'8',k+'5'];
 lineIndex=0;
 const line=night?b.finale[data.ends.includes(k+'0')?0:1][3]:b.lines[0];
 const nav=[['album','心动卡册','cards'],['dates','双人约会','calendar'],['messages','手机','chat'],['room','筹备室','home'],['endings','毕业纪念','ends']];
 dateScreen('lobby',`<div class="horizon"><div class="sky" style="background-image:url('${dateArt(k+(night?'Wish':'Sun'))}')"></div></div>${dust()}${fxLayer(id)}
 <div class="lobbyUI">
 <div class="brand">${logo()}</div>
 <div class="utilities">${circle('trailer','开场 PV','pv')}${circle('clean','欣赏画面','hide')}${circle('mute',prefs.muted?'开启声音':'静音',prefs.muted?'mute':'music')}${circle('full','全屏','full')}${circle('settings','设置','gear')}</div>
 ${avatars('switchers')}
 <button class="hit" data-act="talk" aria-label="和${r.name}说话"></button>
 <div class="greeting">
 <div class="sign">${ic(b.icon)}<span>${r.club}</span><i></i><em>${r.roman}</em></div>
 <button data-act="profile" class="hisName"><h1>${r.name}</h1>${tally(k)}${ic('next')}</button>
 <button class="chatter" data-act="talk"><span>${line}</span><i></i></button>
 </div>
 <div class="fesShort">
 <button data-act="map" class="summerMap" style="background-image:linear-gradient(90deg,#122a47e8 5%,#102e4ca3 54%,#28454b14),url('${asset('festival/map.webp')}')">
 <label>06.${17+Math.min(3,Math.floor(Fest.done()/3))}　·　${Fest.done()} / 12</label>
 <strong>毕业展制作 ${ic('next')}</strong><small>${missions[Fest.done()]?.name||'回看展品手记'}</small></button>
 <button data-act="gifts" class="boxLink">${ic('gallery')} 3D 纪念物</button></div>
 <div class="drawDock">
 <button class="fan" data-act="${full?'album':'draw'}" aria-label="${full?'查看卡册':'选择卡牌'}">
 ${fan.map((src,i)=>`<span>${art(i===2?'deck':src)}</span>`).join('')}<b>✦</b><b>✦</b></button>
 <button class="goldDraw" data-act="${!full?'draw':ready?'last':'dates'}">${ic(!full?'spark':ready?'start':'calendar')}<span>${!full?'抽取心动卡':ready?'毕业之约':'去赴约'}</span>${ic('next')}</button>
 <small>${full&&ready?'心意已满 · 赴最后的约定':'已收集　'+owned(k).length+' / 8　·　'+r.name}</small>
 </div>
 <nav class="dock" aria-label="主要功能">${nav.map(([a,t,i])=>action(a,t,i,(a==='messages'&&(anyMessage()||phoneUnread())||a==='room'&&roomReady()||a==='dates'&&owned(k).some(c=>!finished(c.id))||a==='endings'&&ready&&!hasEnd(k))?'notify':'')).join('')}</nav>
 </div><button data-act="clean" class="unclean" aria-label="恢复界面"></button>`);
 music(k,id==='chen2'?'tape':r.scene,id==='shen2'?'rain':id==='jiang2'?'wind':'sun',night?'ending':k);
 if(id&&$('.photoFX'))teardown=animatePhoto($('.photoFX'),id);
 if(volatile)toast('浏览器无法持久存储，请勿关闭本页')
}
function talk(){
 const lines=boys[who()].lines.concat(owned(who()).filter(c=>finished(c.id)).map(c=>c.choices[data.cards[c.id].answer][1]));
 const el=$('.chatter span');if(!el)return;
 el.textContent=lines[++lineIndex%lines.length];
 if(prefs.animate)el.animate([{opacity:0,transform:'translateY(5px)'},{opacity:1,transform:'none'}],350);
 if(data.effects[who()]==='shen1')sound.effect('shutter')
}
function draw(){
 const k=who();offer=shuffleUnseen(k);
 if(!offer.length)return album();
 dateScreen('pickingCards',makeBG(k+'Sun')+head('心动抽卡','SUMMER, UNSENT')+
 `<div class="drawBox">${avatars('tabs')}<h1>选择一封他的来信</h1>
 <p>${routes[k].name}　·　还剩 ${offer.length} 张未收集</p>
 <div class="deckRow ${offer.length>4?'many':''}" style="--count:${offer.length}">${offer.map((_,i)=>`<button class="seal" data-offer="${i}" style="--a:${(i-(offer.length-1)/2)*5}deg;--n:${i}" aria-label="翻开第 ${i+1} 张">${art('deck')}<i></i></button>`).join('')}</div>
 <div class="deckNote">✦　翻开一张，解锁专属约会　✦</div></div>`+dust());music(k)
}
function flip(i){
 if(mode!=='pickingCards'||!offer[i])return;
 const id=offer[i].id;offer=[];
 if(!receive(id))return;
 sound.effect('clue');origin='home';detail(id,true)
}
function frame(c){
 return `<div class="collectible">${data.cards[c.id]?`<small class="lvMark">${Fest.evolved(c.id)?"✦ ":""}Lv.${Fest.level(c.id)}</small>`:""}${art(c.id,c.title)}<div class="etch"></div>
 <div class="inscription"><em>${routes[c.boy].roman}</em><b>${c.title}</b><small>✦　${routes[c.boy].name}　✦</small></div><i class="glint"></i></div>`
}
function detail(id,isNew=false){
 const c=cardById[id];if(!c||!data.cards[id])return;
 selected=id;data.current=c.boy;persist();const done=finished(id),r=routes[c.boy];
 dateScreen(isNew?'reveal':'detail',makeBG(id)+head(isNew?'心动来信':'卡牌详情',isNew?'NEW MEMORY':'MEMORY '+c.no,origin)+
 `<div class="cardScene"><button data-view="${id}" class="bigCard" aria-label="欣赏卡面">${frame(c)}</button>
 <article class="received"><div class="kicker">✦　${isNew?'获得新卡':'心动卡　'+c.no}　·　${r.name}　${fave(id)}</div>
 <h1>${c.title}</h1><p>“${c.start}”</p>
 <section>${ic('calendar')}<span>${c.place}　·　${c.task}</span></section>
 <section>${ic('spark')}<span>主页特效　${c.effect}</span><button data-act="equip">${data.effects[c.boy]===id?'已启用　×':'启用'}</button></section>
 <section>${ic('flower')}<span>Lv.${Fest.level(id)}　${Fest.sheet[id][1]}</span><button data-act="train">培养</button><button data-act="photo">动态照片</button></section>
 <div class="actRow">${action('play',done?'重温约会':data.cards[id].passed?'继续回应':'开始约会','heart','ivory')}
 ${isNew&&remain(c.boy).length?action('draw','再抽一张','cards','glass'):done?action('memory','回看心动','ends','glass'):action('album','心动卡册','cards','glass')}</div></article></div>`+dust());
 app.dataset.card=id;music(c.boy);
 const frameEl=$('.bigCard .collectible');
 frameEl.insertAdjacentHTML('beforeend','<canvas class="photoFX"></canvas>');
 teardown=animatePhoto(frameEl.querySelector('canvas'),id)
}
;
'use strict';
function inkButton(name,title,icon='',cls=''){return action(name,title,icon,'paperButton '+cls)}
function pianoNote(midi,hold){
 if(!sound.ctx||!sound.song||prefs.muted||!prefs.fx)return;
 const f=440*2**((midi-69)/12);
 sound.tone(sound.ctx.currentTime,f,f,hold+.22,.22);
 sound.tone(sound.ctx.currentTime,2*f,2*f,hold,.06)
}
function episode(main,body,cls){
 const c=cardById[selected],k=c.boy;
 dateScreen(cls,makeBG(selected)+head(c.place,routes[k].name,'detail')+
 `<div class="encounter"><button class="still" data-view="${c.id}" aria-label="查看卡面">${art(c.id,c.title)}</button>
 <article class="sheet"><div class="meta">${ic(boys[k].icon)} ${routes[k].name} ${tally(k)}</div>
 <h2>${c.title}</h2><p class="says">${main}</p>${body}</article></div>`);
 music(k,routes[k].scene,c.id==='shen2'?'rain':'sun')
}
function play(restart=false){
 const id=selected,c=cardById[id];if(!data.cards[id])return;
 if(!restart&&data.cards[id].passed&&!finished(id))return respond();
 episode('“'+c.start+'”','<div class="mini" data-game="'+id+'"></div>','activity');
 const root=$('.mini');
 const done=()=>{
  if(mode!=='activity'||selected!==id||!root.isConnected)return;
  data.cards[id].passed=true;persist();sound.effect('clue');respond()
 };
 teardown=window.dateGames[id](root,done,{image:dateArt(id),scene:sceneURL,fx:n=>sound.effect(n),motion:prefs.animate,note:pianoNote});
}
function respond(){
 const c=cardById[selected],o=data.cards[selected];if(!o?.passed)return;
 episode(c.beat,`<div class="respond"><small>林夏的回应</small>
 ${c.choices.map((a,i)=>`<button class="replyChoice" data-answer="${i}">${a[0]}${ic(o.seen.includes(i)?'check':'next')}</button>`).join('')}</div>`,'response')
}
function result(first=false){
 if(!finished(selected))return;
 const c=cardById[selected],o=data.cards[selected],k=c.boy,full=bond(k)===100;
 episode('林夏　'+c.choices[o.answer][0],`<div class="rejoinder">“${c.choices[o.answer][1]}”</div>
 <div class="earned">${ic('heart')} ${first?(owned(k).filter(z=>finished(z.id)).length>4?'':'心动值 +25　·　')+'油墨 +5　·　收到简讯':'已经收录　·　'+o.seen.length+'/2 种回应'}</div>
 <div class="actRow">${inkButton(full?'last':remain(k).length?'draw':'dates',full?'毕业之约':remain(k).length?'再抽一张':'其他约会',full?'start':'cards','filled')}
 ${inkButton('again','换个回答','replay')}</div>${action('home','回到主页','home','textLink')}`,'result')
}
function album(){
 const visible=filter==='all'?catalog:filter==='liked'?catalog.filter(c=>data.liked.includes(c.id)):deckFor(filter);
 dateScreen('collection',makeBG(who()+'Sun')+head('心动卡册',Object.keys(data.cards).length+' / '+catalog.length)+
 `<button class="glass standBtn" data-act="showcase">${ic('gallery')}双面展台</button><div class="shelf"><nav class="filters">${['all',...cast,'liked'].map(id=>`<button data-filter="${id}" aria-pressed="${filter===id}">${routes[id]?.name||(id==='all'?'全部':'喜欢')}</button>`).join('')}</nav>
 <div class="gridCards">${visible.map(c=>{
 const own=!!data.cards[c.id];
 return `<div><button data-open="${c.id}" class="albumCard" title="${c.title}">${own?frame(c):art('deck','未解锁','unowned')}${own?'':'<b>'+ic('lock')+' '+routes[c.boy].name+'</b>'}</button>
 ${own?fave(c.id):''}<span>${own?finished(c.id)?'已赴约':'待赴约':c.title}　·　${c.task}</span></div>`
 }).join('')||'<p class="blank">点亮卡面上的爱心，就能在这里找到它。</p>'}</div></div>`)
}
function dates(){
 const k=who();dateScreen('dateList',makeBG(k+'Sun')+head('双人约会','RENDEZVOUS')+
 `<section class="dateBody">${avatars('tabs')}<div class="progressTitle">${routes[k].name} ${tally(k)}</div>
 <div class="dateGrid">${deckFor(k).map(c=>`<button data-date="${c.id}">${art(data.cards[c.id]?c.id:'deck')}
 <span>${c.place}<small>${c.task}</small></span><b>${!data.cards[c.id]?'去抽卡':finished(c.id)?'重温':'赴约'} ${ic('next')}</b></button>`).join('')}</div>
 ${bond(k)===100?action('last','毕业之约','start','ivory'):'<p>每张卡首次完成约会并回应，心动值增加 25。满 100 开启毕业之约。</p>'}</section>`);music(k)
}
function messages(){
 const k=who(),b=boys[k],t=b.text,sel=data.replies[k],list=owned(k).filter(c=>finished(c.id)).sort((a,b)=>data.cards[a.id].completed-data.cards[b.id].completed);
 data.read[k]=true;list.forEach(c=>data.read[c.id]=true);persist();
 const text=(s,me=false)=>`<div class="msg ${me?'me':''}">${me?'':art(k+'Sun')}<span>${s}</span></div>`;
 dateScreen('messages',makeBG(k+'Sun')+head('简讯','MESSAGES')+`<div class="chatSheet"><nav>${cast.map(key=>`<button class="${newChat(key)?'notify':''}" data-boy="${key}" aria-pressed="${key===k}">${art(key+'Sun')}${routes[key].name}</button>`).join('')}</nav>
 <div class="chatMain"><div class="bubbles">${text(t[0])}${sel?text(t[sel][0],true)+text(t[sel][1]):''}
 ${list.map(c=>`<p>${c.title} · 约会后</p>${text(c.after)}<button class="chatThumb" data-view="${c.id}">${art(c.id)}</button>`).join('')}</div>
 <div class="replies">${sel?action('rechat','重新选择回复','replay'):[1,2].map(i=>`<button data-chat="${i}">${t[i][0]}</button>`).join('')}</div></div></div>`);
 $('.bubbles').scrollTop=$('.bubbles').scrollHeight;music(k)
}
function last(){
 const k=who(),b=boys[k];if(bond(k)!==100)return dates();
 dateScreen('invitation',makeBG(k+'Wish')+head('毕业之约','06.20')+`<article class="letterBox"><small>${routes[k].name}　·　心动值 100</small>
 <p>${b.invitation}</p>${b.finale.map((v,i)=>`<button class="endingChoice" data-end="${k+i}">${v[0]} ${ic(data.ends.includes(k+i)?'check':'next')}</button>`).join('')}</article>`);
 music(k,'after','wind','ending')
}
function post(id){
 const group=id==='together',k=group?who():id.slice(0,-1);
 if(group?!allEnded():bond(k)!==100)return;
 const [_,title,line,say]=group?['','夏天没有落款','三件展品终于同框。六年前的学生把一封信藏进旧路牌，想请后来的人完成这场毕业展。林夏在回信上画了一架纸飞机。','“约定已经完成。下一次，换我们给夏天写信。”']:boys[k].finale[+id.at(-1)];
 if(!group){data.current=k;data.night[k]=true}
 addEnd(id);const image=group?'together':k+'Wish';
 dateScreen('postcard',makeBG(image)+head('毕业纪念','SUMMER, UNSENT')+`<article class="letterBox"><small>${group?'共同结局':routes[k].name+'　/　结局 0'+(+id.at(-1)+1)}</small>
 <h1>${title}</h1><p>${line}</p><b>${say}</b>
 <div class="actRow">${action('endings','纪念册','ends','ivory')}<button data-view="${image}" class="glass">${ic('gallery')}欣赏画面</button></div></article>`);
 app.classList.toggle('classPhoto',group);
 music(k,'hall','sun','ending');sound.effect('bell')
}
function endingsBook(){
 dateScreen('memories',makeBG(who()+'Sun')+head('毕业纪念','FINALE　 '+data.ends.length+' / 7')+
 `<div class="endList">${cast.map(k=>`<div class="endPair">${art(k+(hasEnd(k)?'Wish':'Sun'))}<h2>${routes[k].name} ${tally(k)}</h2>
 ${boys[k].finale.map((e,i)=>`<button data-route="${k+i}">${data.ends.includes(k+i)?e[1]:bond(k)===100?'选择结局 '+(i+1):'继续约会 '+(i+1)} ${ic(data.ends.includes(k+i)?'check':'next')}</button>`).join('')}</div>`).join('')}
 <button class="groupEnd glass" data-act="together">${ic(allEnded()?'gallery':'lock')} ${allEnded()?'夏天没有落款　·　查看毕业合照':'每人解锁一个结局，开启毕业合照　'+cast.filter(hasEnd).length+' / 3'}</button></div>`)
}
;
'use strict';


const OP_SECONDS=36;
const opPortrait={
 shen:['01','摄影社','别看镜头，看我。','今天，换你来拍我。','camera'],
 chen:['02','校园广播站','听见了吗？这首歌点给你。','一人一只，刚刚好。','mic'],
 jiang:['03','美术社','别动，你睫毛上有一小块夕阳。','风会把回信带到你身边。','brush']
};
const opPlane=()=>`<div class="opFlight"><svg viewBox="0 0 154 80" aria-hidden="true"><path fill="#fff7de" d="M1 17 153 2 32 46Z"/><path fill="#a6bdc6" d="m32 46 121-44L52 49 41 75Z"/><path fill="#6484a0" d="m41 75 12-27 36-12Z"/><path fill="#fffcf0" d="M52 48 153 2 93 74Z"/><path stroke="#fff" d="M32 46 153 2 52 48" fill="none"/></svg></div>`;
const opStill=(id,cls='')=>`<img class="opStill ${cls}" src="${places[id]?sceneURL(id):dateArt(id)}" alt="" draggable="false">`;
const opCaption=line=>`<div class="opCaption"><span>${line}</span></div>`;
const opSpark=(n=12)=>`<div class="opSpecks">${Array.from({length:n},(_,i)=>`<i style="left:${(i*39+5)%100}%;top:${18+(i*23)%78}%;--s:${.38+(i%7)/7};--j:${(i*.81)%3}"></i>`).join('')}</div>`;
const opWave=()=>`<div class="opWave">${Array.from({length:54},(_,i)=>`<i style="--b:${i};--wave:${(Math.sin(1.64*i)+2.2)*.28}"></i>`).join('')}</div>`;
const opOrbits=()=>`<svg class="opOrbits" viewBox="0 0 620 280" fill="none" aria-hidden="true">
 <path pathLength="1" d="M-12 233C126 285 549 164 560 68C573-49 115 83 58 173C20 233 198 248 347 194C463 152 559 85 583 35" stroke="currentColor"/>
 <path pathLength="1" d="M4 239C89 271 439 178 515 93" stroke="currentColor" stroke-width="2"/>
 <path d="M555 117q1 13 10 14-9 1-10 14-1-13-10-14 9-1 10-14M92 104q1 9 7 10-6 1-7 10-1-9-7-10 6-1 7-10" fill="currentColor"/></svg>`;
function opName(k){
 const r=routes[k],[n,job,text,,icon]=opPortrait[k];
 const letters=r.name.split('').map((c,i)=>`<span style="--i:${i}">${c}</span>`).join('');
 return `${opStill(k+'Sun')}<div class="opTone"></div><div class="opRay"></div>${opSpark()}
 <div class="opType">${opOrbits()}<div class="opRole">${ic(icon)} <b>${job}</b><i></i><small>${n}</small></div>
 <h1 aria-label="${r.name}">${letters}</h1>
 <em>${r.roman}</em><p>${text}</p></div>`
}
function opInsert(k){
 const cap=opCaption(opPortrait[k][3]);
 if(k==='shen')return `${opStill('film')}<div class="opTone"></div>
 <div class="opReel"><div class="opPerfs"></div>
 ${['darkroom','shen3','shen2','shen4','after'].map(id=>`<figure>${opStill(id)}</figure>`).join('')}
 <div class="opPerfs"></div></div>${cap}`;
 if(k==='chen')return `${opStill('radio')}<div class="opTone"></div>
 <div class="opRecord"><div class="opVinyl"><div>${opStill('tape')}</div></div>
 <div class="opCover">${opStill('chen4')}<div class="opTrack">${ic('heart')}<em>左耳的秘密</em><i>Side A</i></div></div></div>
 ${opWave()}${opSpark()}${cap}`;
 return `${opStill('roof')}<div class="opTone"></div><div class="opPrints">
 ${['jiang3','jiang2'].map((id,i)=>`<div class="opPrint">${opStill(id)}<em>${i?'June, 19':'Dear Summer'}</em></div>`).join('')}</div>
 ${opPlane()}${opSpark()}${cap}`
}
const opCuts=[
 [0,'window','summer',()=>`${opStill('summer')}<div class="opTone"></div>${opSpark(21)}
   <div class="opFirst">${logo()}<div class="opSchool">临川中学　 ·　 六月十七日</div></div><div class="opRay"></div>`],
 [2.9,'walk','corridor',()=>`${opStill('corridor')}${opPlane()}<div class="opRay"></div>`],
 [4,'mail','letter',()=>`${opStill('letter')}<div class="opTone"></div>
   <div class="opInvitation"><em>To Lin Xia</em><h2>林夏，</h2><p>放学后，等我一下。</p></div>
   <div class="opFan">${[0,1,2].map(i=>`<div class="opBack" style="--i:${i}">${opStill('deck')}</div>`).join('')}</div>${opSpark()}`],
 [8,'name shen','darkroom',()=>opName('shen')],
 [11.75,'insert film','film',()=>opInsert('shen'),'shutter'],
 [15,'name chen','radio',()=>opName('chen')],
 [18.75,'insert stereo','tape',()=>opInsert('chen')],
 [22,'name jiang','studio',()=>opName('jiang')],
 [25.75,'insert breeze','roof',()=>opInsert('jiang'),'page'],
 [29,'three','hall',()=>`<div class="opTogether">${['shen1','chen3','jiang4'].map((id,i)=>`<div style="--i:${i}">${opStill(id)}</div>`).join('')}</div>${opCaption('这个夏天，你想和谁一起走？')}`],
 [31.85,'fly','plane',()=>`${opStill('plane')}<div class="opRay"></div>${opSpark()}`],
 [33,'title','after',()=>`${opStill('after')}<div class="opTone"></div>${opSpark(22)}
   <div class="opLast">${logo()}${btn('enter','进入游戏','start','opEnter')}</div>`]
];
function prepareOpening(){

 const host=$('#screen');
 const frag=document.createDocumentFragment();
 const shots=opCuts.map(([start,style,scene,draw,fx],i)=>{
  const node=document.createElement('section');
  node.className='opCut '+style;node.hidden=i!==0;
  node.innerHTML=draw();frag.append(node);
  const span=(opCuts[i+1]?.[0]??OP_SECONDS)-start;
  return {start,span,scene,fx,node}
 });
 host.append(frag);
 return shots
}
function paintOpening(shots,t,previous,playEffects){
 const index=shots.findLastIndex(c=>c.start<=t);
 const shot=shots[index],local=t-shot.start;
 if(index!==previous){
  const wind=['plane','roof','after'].includes(shot.scene);
  sound.scene(shot.scene,wind?'wind':'sun','pv');
  if(playEffects&&shot.fx)sound.effect(shot.fx)
 }
 const blend=prefs.animate&&index?Math.min(1,local/(shot.fx==='shutter'?.115:.34)):1;
 for(let i=0;i<shots.length;i++){
  const s=shots[i],live=i===index||(i===index-1&&blend<1);
  if(s.node.hidden===live)s.node.hidden=!live;
  if(!live)continue;
  const p=Math.min(1,(t-s.start)/s.span);
  s.node.style.setProperty('--run',prefs.animate?p.toFixed(5):'0.62');
  s.node.style.setProperty('--sec',prefs.animate?(t-s.start).toFixed(4):'2.4');
  s.node.style.opacity=i===index?blend:1;
  s.node.inert=i!==index
 }
 const flash=shot.fx==='shutter'?.85:shot.start===33?.5:.19;
 shot.node.parentElement.style.setProperty('--flash',prefs.animate&&index&&local<.44?flash*(1-local/.44)**2:0);
 return index
}
;
'use strict';

let pvTime=0,pvFrame=0,pvCut=-1,pvPaused=false,pvLaunch=false,pvShots=[];
let pvStart=0,pvVisibilityHold=false;
function pvSoundText(){
 return sound.ctx&&!prefs.muted?'静音':'开启声音'
}
function paintSoundButton(){
 const button=$('.pv [data-act=pvSound]');if(!button)return;
 const audible=!!sound.ctx&&!prefs.muted;
 button.title=button.ariaLabel=pvSoundText();
 button.innerHTML=ic(audible?'music':'mute')+(!audible?'<span>开启声音</span>':'');
 button.classList.toggle('isQuiet',!audible)
}
function audioGesture(){
 const starting=!sound.ctx&&mode==='pv';
 if(starting)sound.seek(pvTime);
 sound.unlock();

 if(starting&&sound.ctx&&!pvPaused){
  const elapsed=(performance.now()-pvStart)/1000;
  if(Math.abs(elapsed-(sound.ctx.currentTime-sound.song.start))>.08)sound.seek(elapsed)
 }
 if(mode==='pv')paintSoundButton()
}
function pvToggleAudio(){
 if(!sound.ctx){prefs.muted=false;audioGesture()}else prefs.muted=!prefs.muted;
 options();paintSoundButton()
}
function openPV(launch=false){
 stopOpening();
 mode='pv';pvTime=0;pvCut=-1;pvPaused=false;pvLaunch=launch;
 sound.scene('summer','sun','pv');sound.pause(false);
 app.className='pv';app.dataset.opening=String(launch);
 app.innerHTML=`<div id="screen" aria-label="未寄出的夏日 · 开场动画"></div>
 <div class="opSound">${btn('pvSound','开启声音','mute','opPill')}</div>
 <div class="opSkip">${btn('skip','跳过','fast','opPill')}${launch?'':btn('return','回到主页','close','opPill',true)}</div>
 <div class="pvControls">${btn('pvPlay','暂停','pause','',true)}${btn('restart','重播','replay','',true)}
 <input aria-label="开场动画进度" id="seek" type="range" min="0" max="36" step="0.01" value="0">
 <time></time></div>`;
 pvShots=prepareOpening();
 paintSoundButton();
 $('#seek').oninput=e=>seekPV(+e.target.value);
 $('#screen').onclick=e=>{
  if(!e.target.closest('button')&&!sound.ctx)pvToggleAudio()
 };
 pvStart=performance.now();
 renderPV(false);
 if(document.hidden){pvVisibilityHold=true;pausePV(true)}
 else pvFrame=requestAnimationFrame(pvTick)
}
function pvTick(){
 if(mode!=='pv'||pvPaused)return;


 const elapsed=(performance.now()-pvStart)/1000;
 let position=elapsed;
 if(sound.track==='pv'&&sound.ctx?.state==='running'){
  const audio=sound.ctx.currentTime-sound.song.start;
  if(Math.abs(elapsed-audio)>.24)sound.seek(elapsed);
  else position=audio
 }
 pvTime=Math.max(pvTime,Math.min(OP_SECONDS,position));
 renderPV(true);
 if(pvTime>=OP_SECONDS){
  if(pvLaunch)flush();else pausePV(true);
  return
 }
 pvFrame=requestAnimationFrame(pvTick)
}
function pausePV(paused){
 if(mode!=='pv')return;
 cancelAnimationFrame(pvFrame);pvPaused=paused;app.classList.toggle('paused',paused);
 sound.pause(paused);
 const button=$('[data-act=pvPlay]');
 button.innerHTML=ic(paused?'auto':'pause');button.title=paused?'播放':'暂停';
 button.setAttribute('aria-label',button.title);
 pvStart=performance.now()-pvTime*1000;
 if(!paused)pvFrame=requestAnimationFrame(pvTick)
}
function seekPV(seconds){
 if(mode!=='pv')return;
 pvTime=Math.min(OP_SECONDS,Math.max(0,seconds));pvStart=performance.now()-pvTime*1000;
 renderPV(false);sound.seek(pvTime);
 if(pvTime===OP_SECONDS)pausePV(true)
}
function renderPV(effects){
 pvCut=paintOpening(pvShots,pvTime,pvCut,effects);
 const pos=$('#seek');
 pos.value=pvTime;pos.style.setProperty('--progress',pvTime/OP_SECONDS*100+'%');
 $('.pvControls time').textContent=duration(pvTime)+' / 00:36'
}
function stopOpening(){
 cancelAnimationFrame(pvFrame);
 pvShots=[];pvVisibilityHold=pvLaunch=pvPaused=false;
 delete app.dataset.opening;
}
function suspendOpening(){
 if(mode!=='pv'){sound.pause(document.hidden);return}
 if(document.hidden){
  pvVisibilityHold=!pvPaused;
  if(pvVisibilityHold)pausePV(true)
 }else if(pvVisibilityHold){pvVisibilityHold=false;pausePV(false)}
}
;
'use strict';

(() => {
  window.missions = [
    {
      name:'储物室的来信', scene:'storage', boy:'shen',
      brief:'旧楼二十号关门。林夏清点毕业展资料时，从引路牌里摸出一封信。',
      ask:'信封没有落款，只写了三个地点。怎样留下线索，又能把牌子还回去？',
      options:[
        ['抄下三个地点','地名抄好了，牌子上那朵褪色的花还得回头查。'],
        ['连同编号拍下信封原位','缺漆的蓝花下露出「19」，照片里连纸槽都看得清。'],
        ['画出引路牌的样子','轮廓画得很准，等颜料干透，才能再看清那个编号。']
      ], best:1,
      reply:'林夏，信封借我放一下。你抱着那么多本相册，腾得出手吗？',
      item:'蓝花十九号',
      memory:'「在最后一场夏雨之前，请替我们完成那个约定。」林夏读了两遍，把信封翻过来。暗房、广播站、画室。先去暗房。'
    },
    {
      name:'两张十六号', scene:'darkroom', boy:'shen',
      brief:'六年前的晒印单上，两张十六号只收了一份钱。林夏想找到原片。',
      ask:'甲卷拍到半扇窗，乙卷拍到一截窗影。怎样试试它们能否接上？',
      options:[
        ['把扫描件按齿孔对齐','窗影接上了，底片两边的小白点刚好拼出一行字。'],
        ['对比两张照片的亮度','太阳挪过位置，两张明暗不同。还得找别的参照。'],
        ['翻到两卷各自的下一格','两边都拍到了教室，可惜窗已经关上了。']
      ], best:0,
      reply:'你靠近一点看。嗯……放大镜我拿着，你指给我就好。',
      item:'双号晒印单',
      memory:'「06·20 / 窗」。一开一合的两格底片上，是今年毕业展的日期。沈知许把台灯偏过去，好让林夏的影子也落在窗边。'
    },
    {
      name:'等到放学铃', scene:'radio', boy:'chen',
      brief:'陈小满找到一盘从未播出的磁带。林夏在走廊试听，末尾几个字听不清。',
      ask:'老录音的脚步声被新的片尾曲盖住了，怎么让听众听见原来的尾声？',
      options:[
        ['调高走廊喇叭的音量','伴奏也跟着响了起来，隔壁班倒是听清了鼓点。'],
        ['请主持人跟着录音复述','人声清楚了，耳机里有人走远的声音却没跟过来。'],
        ['让片尾曲等脚步停了再进','五分钟不到，末尾那句轻声叮嘱终于传到了走廊。']
      ], best:2,
      reply:'刚才你朝我挥手，我就忘词了。下一遍，能不能也挥一下？',
      item:'试播场记单',
      memory:'「向西，等到放学铃。」林夏在路线图上画了个箭头。陈小满从门缝塞进一颗汽水糖，说这是走完全程的听众才有的。'
    },
    {
      name:'天台上的西窗', scene:'roof', boy:'jiang',
      brief:'第二天早上，林夏和江凛上天台写生，想认出旧长卷里那排朝西的窗。',
      ask:'树比六年前高了许多，画里只露出半截屋檐。拿什么来定位？',
      options:[
        ['量树梢和窗框的距离','枝叶长到了三楼。江凛干脆给速写多添了半页。'],
        ['比对楼梯转角和窗格的间距','拐角后第三扇窗。江凛在地图上给它画了圈蓝线。'],
        ['比一比屋檐下阴影的长度','一朵云飘过来，连阴影都一起带走了。']
      ], best:1,
      reply:'画里缺个站在窗前的人。你去试试？我在这儿画，五分钟就好。',
      item:'西窗速写',
      memory:'第三扇窗外能看见长长的车轮印。林夏记得刚转学那天，自己跟着运书车的水印找到了教室。她想让第一次来的人也有路可循。'
    },
    {
      name:'第一批相纸', scene:'darkroom', boy:'shen',
      brief:'沈知许印出了西窗照片。旧授权单上写着「可展窗影，请隐去姓名」。',
      ask:'窗边的点名册也拍进去了。怎样保留完整的光影，又不露出名字？',
      options:[
        ['在展出副本上遮去姓名','原片收进档案。遮挡处正好可以贴那一小行题注。'],
        ['选一张没有点名册的空镜','窗户拍得很清楚，拼好的那道长影还得另找去处。'],
        ['只放大窗框的上半部','名字避开了，地上那半道影子却也出了画。']
      ], best:0,
      reply:'相纸还有一张，留给我们吧。想拍什么？这回听你的。',
      item:'西窗接片',
      memory:'林夏在样片下别了一张蓝纸条，写上原作者的展出要求。沈知许替她把夹子挪开一点。两道影子终于连到了一起。'
    },
    {
      name:'两秒钟的投稿', scene:'radio', boy:'chen',
      brief:'毕业寄语开始征集。有人只愿意交文字，也有人录了两秒就停下。',
      ask:'怎样让每个人都能参加，也能自己决定哪一段可以播？',
      options:[
        ['约愿意开麦的同学来录音','直播间排起长队。一张只写了字的卡片还攥在门外。'],
        ['先选最长的几篇请作者确认','确认很顺利，两秒钟的那声「到」却没赶上。'],
        ['分设文字和录音栏，逐份确认','纸条有了朗读许可，两秒的应答也拿到了蓝勾。']
      ], best:2,
      reply:'你写的那张想找谁念？我先排个队。匿名也行，我认得你的字。',
      item:'蓝铅笔回执',
      memory:'有一段留言末尾空了六秒。陈小满把耳机递给林夏，两个人头挨着头，听见书页翻到了最后。林夏在那六秒旁画了颗星。'
    },
    {
      name:'藏在校样里', scene:'studio', boy:'jiang',
      brief:'十九号，旧社刊的两版校样送到。长卷末尾各有半行浅得看不清的字。',
      ask:'两版纸宽不同，页边都裁过。怎么把同一位置的笔迹拼在一起？',
      options:[
        ['让页码落在同一条线上','换版时页码也换了位置，两行笔迹刚好错开。'],
        ['照着相同的装裱孔透光叠看','三个孔套在一起，铅笔的细线连成了六个字。'],
        ['沿着裁过的纸边拼接','纸张严丝合缝，画里那棵树却多出半截树干。']
      ], best:1,
      reply:'手先别松。嗯，看清了。再等两秒，我想把你的侧影也描下来。',
      item:'双色校样',
      memory:'「校史室第三格」。林夏把这六个字写在地图的西窗旁。照片里的窗、磁带里的方向、画上的位置，终于可以画进同一张图里。'
    },
    {
      name:'雨落在伞面', scene:'corridor', boy:'chen',
      brief:'午后下雨。林夏撑着伞，陪陈小满补录一段从走廊通往校史室的脚步。',
      ask:'节目只剩十二秒，脚步要带出方向，末尾还得给旧录音留位置。',
      options:[
        ['让脚步由近及远，留出尾声','脚步轻下去的时候，六年前的那句话正好接上来。'],
        ['把整段路加速放完','时间刚刚好，听上去却像从走廊跑着去上课。'],
        ['请主持人报一遍沿途地名','路线交代得清楚，雨点和转弯的声音只能留在原带。']
      ], best:0,
      reply:'最后那声笑我想自己留一份，可以吗？每次一听，我也想跟着笑。',
      item:'十二秒雨声',
      memory:'雨停了，林夏沿着脚步声走到校史资料室西窗前。窗下有一排老展格。第三格上贴着一张小条，写的是「放学以后」。'
    },
    {
      name:'画室留两席', scene:'studio', boy:'jiang',
      brief:'第三格的手册提到一片留白。原作者回信同意续画，希望原稿完好。',
      ask:'明天谁都可以添一笔，怎样让每个人都看得出两届学生各画了什么？',
      options:[
        ['另开一本自由写生簿','原稿完整留下，来画画的同学得来回走几趟对照。'],
        ['展出原稿，把续画留给下次','旧画能从头看到尾，明天的观众少了动笔的机会。'],
        ['并排挂上标明年份的续页','两页的门框对上了，画里那扇门刚好通向下一张纸。']
      ], best:2,
      reply:'椅子我搬了两把。明天收工以后，肯不肯陪我画完这一页？',
      item:'长卷续页',
      memory:'林夏从手册里翻出三社合印的请柬。六年前，西楼临时腾给别的年级上课，展览只好取消。江凛在画中那扇门前添了两把椅子。'
    },
    {
      name:'展厅的第一站', scene:'hall', boy:'shen',
      brief:'二十号清晨，林夏要把无名信放在入口。还差一件证据，说明谁留下了它。',
      ask:'信封左侧有个高出一点的方孔。展柜里哪一件旧物最能验证它的来历？',
      options:[
        ['同一天拍的校园全景','窗户和今天一样，镜头里看不清当年的信封。'],
        ['三社当年装订的展品单','歪掉的方孔正好重合，末行写着「请后来办展的同学收」。'],
        ['封面也有蓝花的毕业相册','相册上有同样的蓝花，那一届每班都有一本。']
      ], best:1,
      reply:'名字写在这里吧。是你找到这封信的，我想让后来的人也认识你。',
      item:'歪孔展品单',
      memory:'三份展品单和信封原来订在一起。六年前筹办联展的同学，把约定留给了后来接手的人。林夏写完展签，郑重签下自己的名字。'
    },
    {
      name:'开门前五分钟', scene:'radio', boy:'chen',
      brief:'最后一次彩排，五分钟节目多出八秒。林夏要保住走向西窗的结尾。',
      ask:'既要播完获准的投稿，也要听见最后那声铃。哪一处能匀出八秒？',
      options:[
        ['撤下散场后才用的找路提示','时间刚好。要离场的同学还得再找一遍路线图。'],
        ['把主持人的整段朗读加快','秒表停在五分整，陈小满一口气差点念到打嗝。'],
        ['合并开头两遍重复的报幕','留下一遍清楚的校名，刚好空出那八秒。']
      ], best:2,
      reply:'林夏，开门那声倒数交给你啦。我能不能申请和你一起喊最后的「一」？',
      item:'五分钟节目单',
      memory:'彩排结束，陈小满又把话筒的开关按了一遍。确认小红灯灭了，他才凑到林夏旁边问，散场以后，她想先去哪里玩。'
    },
    {
      name:'给后来的人', scene:'hall', boy:'jiang',
      brief:'三社联展开门了。第一个小观众想在长卷上画出每天走的那条小路。',
      ask:'旧校舍今天就要关闭。怎样让明年第一次进新楼的同学也能接着画？',
      options:[
        ['和续页一起存入校史室，写明借法','借用栏空出一格，下一届的同学可以来领下一页。'],
        ['拍下整幅画做一张明信片','画能带回家，想续画的人还要找原件。'],
        ['把今天的留言誊进班级日记','小路记在了日记里，外班的同学得来借阅。']
      ], best:0,
      reply:'地图上这条近路我记住了。回去要不要绕点远的？今天还早。',
      item:'林夏的回信',
      memory:'放学铃响，林夏还了蓝花十九号，把回信折成纸飞机，留在西窗边。三只手一起替她撑住门。她小跑两步，赶上他们。'
    }
  ];
})();
;
'use strict';

const Fest=window.Fest=(()=>{
 const traits=['观察','表达','创意','执行'];
 const abilities=[
  [[17,8,11,10],'追光','观察为主时，制作 +10。','去看海的那天，得拍张我们都笑得很傻的照片。'],
  [[12,9,8,17],'并肩','现场方案最合适时，制作 +9。','路只有这么长，要不我们再走一遍？'],
  [[16,7,15,8],'显影','队里有两位不同社团的同学时，制作 +10。','在暗房里才发现，一束光里也可以藏一片森林。'],
  [[10,14,15,7],'余晖','展览第三、四天，制作 +12。','把今天的最后一格底片，留给林夏。'],
  [[8,18,9,11],'开场','表达为主时，制作 +10。','今晚这一首，我先唱给你听。'],
  [[13,16,10,7],'合奏','队里包含摄影社时，制作 +11。','耳机借你一边。另一边？当然是我来听。'],
  [[7,12,10,17],'加时','执行为主时，制作 +11。','先把书包放在我这儿。最后一球，你来投！'],
  [[10,15,14,7],'同频','刚好上阵两张卡时，制作 +16。','海风把那几个音吹得好远。下次换我坐靠窗。'],
  [[10,7,18,11],'点色','创意为主时，制作 +10。','别替我擦。明天要是还在，就当是你签的名。'],
  [[8,10,12,16],'顺风','三张卡同时上阵时，制作 +9。','风的方向变了。正好，借它把这封信送过来。'],
  [[14,9,16,7],'花语','队里包含广播站时，制作 +11。','这次画不完也没关系。花还会开，你也还会来。'],
  [[15,10,14,7],'星轨','三位同学都上阵时，制作 +16。','星星落下去之前，我把你许愿的样子记下来了。'],
  [[12,8,17,9],'页边笔记','副项为创意时，制作 +13。','刚刚你停在那一页，原来是喜欢这句话。'],
  [[13,8,7,18],'沿湖骑行','筹备前两天，制作 +12。','来时一路逆风。回去要不要跟我换个位置？'],
  [[18,7,10,11],'寻星','摄影社参与主理的关卡，制作 +12。','天上那颗星，我等过三次。今天你来了，它也来了。'],
  [[9,17,12,8],'灯影','队里有美术社时，制作 +11。','提灯太小，照不亮两边。我们靠近些走吧。'],
  [[8,12,9,17],'草莓印记','完成这张卡的约会后，制作 +11。','奶油沾到哪儿了？你一笑，我也跟着笑了。'],
  [[11,9,8,18],'压哨','方案未获最高评价时，制作 +14。','不打了，陪你看会儿天。今天的云像橘子汽水。'],
  [[9,18,11,8],'返场','广播站参与主理的关卡，制作 +13。','说好的最后一首，已经是第三次了。再听一首吗？'],
  [[10,11,17,8],'双人座','恰好两个社团上阵时，制作 +12。','我数错了！原来升到最高点，要两个人一起许愿。'],
  [[10,8,17,11],'釉色','美术社参与主理的关卡，制作 +13。','花瓶烧好了。剩下那团泥做了只小碗，拿来盛你的糖，刚好。'],
  [[17,9,8,12],'水纹','副项为观察时，制作 +14。','那条鱼跟了你的船一路。我替它把这段路画下来。'],
  [[12,14,13,7],'远帆','本卡达到 3 级时，制作 +12。','落日走得很快。好在一起看的人还在。'],
  [[7,13,16,10],'花火','毕业展当天，制作 +18。','你说烟花像什么？说慢点，我想把你说的也画下来。']
 ];
 const sheet=Object.fromEntries(catalog.map((c,i)=>[c.id,abilities[i]]));
 const goals=[28,56,78,98,111,124,139,151,164,176,187,201];
 const fields=[[0,3],[0,2],[1,3],[2,0],[3,0],[1,0],[2,3],[3,1],[2,1],[0,3],[1,2],[3,2]];
 const seed=()=>({ink:10,grades:{},trained:{},bloom:[],plain:[],facilities:{},claimed:[],dating:[],teams:{},attempts:0,bestPlan:{},exhibit:[]});
 function sync(){
  data.v=3;data.social??={};data.fest??=seed();
  for(const c of catalog)if(finished(c.id)&&!data.fest.dating.includes(c.id)){
   data.fest.dating.push(c.id);data.fest.ink+=5
  }
 }
 const db=()=>data.fest;
 const stars=()=>Object.values(db().grades).reduce((s,n)=>s+n,0);
 const done=()=>goals.filter((_,i)=>db().grades[i]>0).length;
 const rank=()=>1+Math.floor(stars()/6);
 const ink=()=>db().ink;
 const level=id=>db().trained[id]||1;
 const evolved=id=>db().bloom.includes(id);
 const cost=id=>[0,2,3,4,5,7][level(id)];
 const facility=k=>db().facilities[k]||1;
 const upCost=k=>[0,4,7,10,0][facility(k)];
 const open=i=>Number.isInteger(i)&&i>=0&&i<goals.length&&i<=done();
 const picture=id=>evolved(id)&&!db().plain.includes(id)?asset('festival/'+id+'.webp'):dateArt(id);
 function changeSkin(id){
  if(!evolved(id))return;
  db().plain=db().plain.includes(id)?db().plain.filter(v=>v!==id):[...db().plain,id];persist()
 }
 function grow(id){
  if(!data.cards[id]||evolved(id)||ink()<cost(id)||(level(id)===5&&!finished(id)))return false;
  db().ink-=cost(id);
  if(level(id)===5)db().bloom.push(id);else db().trained[id]=level(id)+1;
  persist();return true
 }
 function upgrade(k){
  if(!cast.includes(k)||facility(k)>=4||ink()<upCost(k))return false;
  db().ink-=upCost(k);db().facilities[k]=facility(k)+1;persist();return true
 }
 const stats=id=>sheet[id][0].map(n=>n+2*(level(id)-1)+(evolved(id)?5:0));
 function skill(id,ids,i,plan){
  const group=new Set(ids.map(c=>cardById[c].boy)),a=fields[i][0];
  const extra={
   shen1:a===0?10:0,shen2:plan===missions[i].best?9:0,shen3:group.size>=2?10:0,shen4:i>=6?12:0,
   chen1:a===1?10:0,chen2:group.has('shen')?11:0,chen3:a===3?11:0,chen4:ids.length===2?16:0,
   jiang1:a===2?10:0,jiang2:ids.length===3?9:0,jiang3:group.has('chen')?11:0,jiang4:group.size===3?16:0,
   shen5:fields[i][1]===2?13:0,shen6:i<6?12:0,shen7:missions[i].boy==='shen'?12:0,shen8:group.has('jiang')?11:0,
   chen5:finished(id)?11:0,chen6:plan!==missions[i].best?14:0,chen7:missions[i].boy==='chen'?13:0,chen8:group.size===2?12:0,
   jiang5:missions[i].boy==='jiang'?13:0,jiang6:fields[i][1]===0?14:0,jiang7:level(id)>=3?12:0,jiang8:i>=9?18:0
  };
  return extra[id]
 }
 function score(i,ids,plan){
  if(!open(i)||!Array.isArray(ids)||new Set(ids).size!==ids.length||ids.length>3||ids.some(id=>!data.cards[id]||!sheet[id])||![0,1,2].includes(plan))return null;
  const [a,b]=fields[i],base=missions[i].best===plan?20:6;
  const rows=ids.map(id=>{
   const v=stats(id),k=cardById[id].boy,pair=skill(id,ids,i,plan),bond=finished(id)?5:0,room=(facility(k)-1)*5;
   const trait=v[a]*2+v[b];
   return {id,trait,pair,room,bond,total:trait+pair+room+bond}
  });
  const value=base+rows.reduce((s,r)=>s+r.total,0),target=goals[i],cut=[target,Math.ceil(1.11*target),Math.ceil(1.23*target)];
  return {base,rows,value,target,cut,grade:cut.filter(n=>value>=n).length}
 }
 function recommend(i,plan){
  const list=Object.keys(data.cards).filter(id=>sheet[id]);let team=[],top=-1;
  function walk(ids,from){
   const s=score(i,ids,plan);if(!s)return;
   if(s.value>top){top=s.value;team=ids}
   if(ids.length===3)return;
   for(let j=from;j<list.length;j++)walk([...ids,list[j]],j+1)
  }
  walk([],0);return team
 }
 function produce(i,ids,plan){
  const s=score(i,ids,plan);
  if(!s||!ids.length)return null;
  const old=db().grades[i]||0,first=!old&&s.grade>0,improved=s.grade>old;
  const reward=s.grade===0?0:first?5+Math.floor(i/3)+s.grade*2:3+s.grade*2+Math.floor(i/3)+Math.max(0,s.grade-old)*2;
  if(improved){db().grades[i]=s.grade;db().bestPlan[i]=plan}
  if(first)db().exhibit.push(i);
  db().teams[i]=ids.slice();db().attempts++;db().ink+=reward;persist();
  return {...s,first,improved,reward,old}
 }
 return {sync,done,stars,rank,ink,level,facility,upCost,upgrade,evolved,cost,grow,stats,traits,fields,goals,open,score,produce,recommend,picture,changeSkin,sheet}
})();
Fest.sync();
;
'use strict';

(() => {
 const games=window.dateGames||(window.dateGames={});
 const list=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const btn=(key,text,on=false,attr='')=>`<button data-x="${key}" class="${on?'xd-on':''}" ${attr}>${text}</button>`;
 const path=(d,c,w=2,fill='none',extra='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${fill}" ${extra}/>`;
 const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
 const label=(x,y,s,c='#fff5d5',size=12)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" fill="${c}">${s}</text>`;
 const group=(x,y,s)=>`<g transform="translate(${x},${y})">${s}</g>`;
 const sky=list(48,i=>dot(i*91%320,i*43%148,i%4===0?1.35:.65,'#f9efd6'));
 const svg=(bg,s,h=146)=>`<svg aria-hidden="true" viewBox="0 0 320 ${h}" style="background:${bg}" stroke-linejoin="round" stroke-linecap="round">${s}</svg>`;
 const clamp=(n,m)=>Math.max(0,Math.min(m,n));
 const arrows=()=>btn('left','←')+btn('up','↑')+btn('down','↓')+btn('right','→');
 const delta={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};
 function game(id,tip,render){
   games[id]=(root,done,ctx)=>{
     let ended=false,timer;
     const data={step:0,marks:[],say:'',motion:ctx.motion&&!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,note:n=>ctx.note(n,.4),win(s){
       this.say=s;ended=true;timer=setTimeout(done,this.motion?(id==='jiang8'?1380:680):0);
     }};
     const paint=a=>{
       data.say='';
       const [board,controls,hint]=render(data,a);
       root.innerHTML=`<section class="xd ${ended?'xd-win':''}"><p>${tip}</p><div class="xd-stage">${board}</div><div class="xd-row">${controls}</div><p role="status">${data.say||hint}</p></section>`;
       if(ended)root.querySelector('.xd').inert=true;
     };
     const handle=e=>{
       const b=e.target.closest('[data-x]');
       if(!b||ended)return;
       const k=b.dataset.x,focus=b===document.activeElement;
       ctx.fx('click');paint(k);
       if(focus&&!ended)(root.querySelector('[data-x="'+k+'"]:enabled')||root.querySelector('[data-x]:enabled'))?.focus({preventScroll:true});
     };
     root.addEventListener('click',handle);paint('');
     return ()=>{ended=true;clearTimeout(timer);root.removeEventListener('click',handle)};
   };
 }

 game('shen5','按借书单的日期顺序，抽出藏着照片的书。',(g,a)=>{
   const books=['六月集','暮色','海与城','风铃','来日','城南'],numbers=['613','619','618','617','620','616'],order=[3,1,4];
   if(a){
     const i=+a.slice(1);
     if(order[g.step]===i){g.step++;g.note(62+g.step*3)}
     else g.say='书脊上的数字要和日期对应，再找找。';
     if(g.step===3)g.win('三张照片拼出了一对并肩的影子。');
   }
   return [`<div class="xd-books">${list(6,i=>{
     const found=order.slice(0,g.step).includes(i);
     return btn('b'+i,`<span>${books[i]}</span><b>${found?'✓':numbers[i]}</b>`,found,`style="--bc:${['#456975','#ae654a','#614451','#3d6554','#426183','#906443'][i]};height:${86+i*7%15}%" ${found?'disabled':''}`)
   })}</div>`,'',`借书单　${order.map((i,j)=>j<g.step?'✓':'6 月 '+numbers[i].slice(1)+' 日').join('　·　')}`]
 });

 game('shen6','沿着白色林道骑到右上角的栈桥。',(g,a)=>{
   if(!a)g.pos=8;
   const roads=[[8,4],[4,0],[0,1],[4,5],[5,6],[6,10],[10,11],[10,9],[6,2],[2,3],[3,7]];
   const x=i=>50+(i%4)*73,y=i=>24+Math.floor(i/4)*49;
   if(a){
     const [dx,dy]=delta[a],i=g.pos+dx+4*dy;
     if(Math.abs(x(g.pos)-x(i))<=73&&roads.some(p=>p.includes(g.pos)&&p.includes(i))){
       g.pos=i;g.note(68+i%5);
       if(i===3)g.win('车铃停了。两辆车并排靠在桥边。')
     }else g.say='这里没有路，沿着白色的小径走吧。'
   }
   const bike=group(x(g.pos),y(g.pos),`<g stroke="#283b44" stroke-width="2" fill="#fff3cf"><circle cx="-10" cy="4" r="7"/><circle cx="10" cy="4" r="7"/></g>`+path('M-10 4 -4 -7 1 4H-10M1 4 7 -6H-4M10 4 6 -10h5M-7 -8h6','#d36641',2.6));
   return [svg('#8fb89e',path('M-2 28Q110 23 110 92T330 44V150H-2Z','none',0,'#5b98aa')+
     list(32,i=>path('M'+(i*67%313)+' '+(118+i*7%26)+'h10','#b4dee3',1))+
     list(26,i=>dot(12+i*95%297,11+i*13%79,11,'#678e76'))+
     roads.map(([i,j])=>path(`M${x(i)} ${y(i)}L${x(j)} ${y(j)}`,'#fff6db',7)).join('')+
     list(12,i=>dot(x(i),y(i),5,'#fff6db'))+dot(x(3),y(3),14,'#ba5c42')+label(x(3),28,'桥')+bike),arrows(),'车铃响过林荫道　·　沿白线移动']
 });

 game('shen7','朝右下方的双星移动镜头，在两颗星都入圈时拍摄。',(g,a)=>{
   if(!a)g.x=g.y=0;
   if(delta[a]){g.x=clamp(g.x+delta[a][0],3);g.y=clamp(g.y+delta[a][1],2)}
   const ready=g.x===2&&g.y===1;
   if(a==='snap'){if(ready)g.win('双星同框，曝光完成。');else g.say='双星还没入镜，往两颗金色亮星移动。'}
   const x=55+g.x*70,y=28+g.y*45;
   return [svg('#132844',sky+list(12,i=>dot(55+i%4*70,28+Math.floor(i/4)*45,2,'#95b8ce'))+
    label(186,76,'✦','#ffe9a7',23)+label(204,81,'✦','#ffcf82',14)+
    group(x,y,`<circle r="22" fill="#fff" fill-opacity=".07" stroke="${ready?'#ffdc85':'#e0e9ee'}" stroke-width="2"/>`+path('M-25 0h8M17 0h8M0 -25v8M0 17v8','#fff'))),arrows()+btn('snap','拍摄',ready),ready?'两颗星都在镜头里了。':'用方向键调整取景框']
 });

 game('shen8','点一盏灯会同时切换它和左右邻灯。让五盏灯都亮起来。',(g,a)=>{
   if(!a||a==='reset')g.marks=[0,0,1,0,0];
   else {
     const j=+a.slice(1);
     g.marks=g.marks.map((n,i)=>Math.abs(i-j)<=1?1-n:n);
     g.step++;g.note(60+j*2)
   }
   if(a==='reset')g.step=0;
   if(g.marks.every(Boolean))g.win('灯亮了，记得抬头。');
   return [`<div class="xd-lamps">${g.marks.map((v,i)=>btn('l'+i,`<span>${'夏夜灯如星'[i]}</span>`,v,`aria-label="第${i+1}盏灯" aria-pressed="${!!v}"`)).join('')}</div>`,btn('reset','重新点灯'),g.step>4?'试试重置后，先点左边第二盏。':g.marks.reduce((s,v)=>s+v,0)+' / 5　盏灯已亮']
 });

 const berry=path('M-11 -5Q-10 -16 0 -10Q11 -14 11 -4Q8 10 0 13Q-8 10 -11 -5Z','#a4494d',1,'#d9545b')+path('M-6 -11L-2 -9 0 -14 2 -9 7 -11','#60865c',4)+dot(-4,-3,1,'#ffe293')+dot(3,3,1,'#ffe293');
 const leaf=path('M0 7Q-20 6 -11 -9Q3 -6 0 7Q0 -11 13 -9Q14 6 0 7Z','#65916c',1,'#83b885');
 game('chen5','从左至右，照图纸把草莓和薄荷放到奶油上。',(g,a)=>{
   const order=['berry','leaf','berry','berry'];
   if(a&&a===order[g.step]){g.step++;g.note(60+g.step*2)}
   else if(a)g.say='留给下一格吧。这一格要放'+(order[g.step]==='berry'?'草莓':'薄荷')+'。';
   if(g.step===4)g.win('刚好四格，草莓一颗都没少。');
   const row=n=>order.map((v,i)=>group(79+i*54,n,i<g.step||n===25?v==='leaf'?leaf:berry:`<circle r="14" fill="#fff5ea" stroke="#af8772" stroke-dasharray="3 4"/>`)).join('');
   return [svg('#f5ded5',label(32,29,'图纸','#83424d')+row(25)+path('M28 89H292V129H28Z','#ca9966',1,'#e4b67e')+path('M28 109H292','#b74550',5)+path('M28 115H292','#ffefd9',7)+path('M27 94H293','#fff9eb',15)+list(15,i=>dot(34+i*18,92,10,'#fff8e7'))+row(71)+path('M12 132H308','#908491',5)),btn('berry','草莓')+btn('leaf','薄荷'),g.step+' / 4　蛋糕装饰']
 });

 game('chen6','调整力度，让虚线落到篮圈上。投中近、远两球。',(g,a)=>{
   if(!a)g.power=1;
   if(a==='more')g.power=clamp(g.power+1,7);
   if(a==='less')g.power=clamp(g.power-1,7);
   const hoop=g.step===0?184:248,end=56+g.power*32;
   const arc=`M32 113 Q${(32+end)/2} -25 ${end} 70`;
   if(a==='shoot'){
     if(end===hoop){g.step++;g.note(65+g.step*3);if(g.step===2)g.win('空心入网！两球全中。');else g.say='第一球中了！下一球再远一些。'}
     else g.say=end<hoop?'再加一点力度。':'刚才力气太大了，轻一点。'
   }
   const hoop2=g.step?248:184,switched=hoop2!==hoop&&g.motion;
   return [svg('#dce7e4',dot(236,35,21,'#f4bd80')+list(14,i=>path(`M${i*24} 130v-${12+i*17%42}`,'#b2c5c9',23))+path('M0 138H320','#ac7754',16)+
    group(hoop2,70,(switched?'<animateTransform attributeName="transform" type="translate" values="184 70;184 70;248 70" keyTimes="0;.75;1" dur=".68s"/>':'')+path('M18 -29V60M18 -28V5','#365976',5)+path('M-14 0L-9 23H9L14 0M-11 12H11M-4 0L3 23M4 0L-3 23','#fff',2)+path('M-15 0H18','#b44332',4))+
    path(arc,'#4a7085',1.8,'none','stroke-dasharray="4 5"')+dot(end,70,3,'#b44c27')+
    (a==='shoot'&&g.motion?'<g>':'<g transform="translate(32 113)">')+dot(0,0,11,'#e17b3b')+path('M-10 0H10M0 -10V10M-8 -7Q2 -1 -8 7M8 -7Q-2 -1 8 7','#733e32',1.4)+
    (a==='shoot'&&g.motion?`<animateMotion path="${arc}" dur=".47s" fill="freeze"/>`:'')+'</g>'),
    btn('less','−')+'<b>力度 '+g.power+'</b>'+btn('more','＋')+btn('shoot','投篮',true),g.step+' / 2　'+(g.step?'远投':'近投')]
 });

 game('chen7','每轮点出偏离金色基准线的琴弦。调准三次后，扫弦试音。',(g,a)=>{
   const sequence=[1,4,2],notes=[40,45,50,55,59,64];
   if(a==='strum'&&g.step===3){[48,55,60,64].forEach(n=>g.note(n));g.win('六根弦的声音合到了一起。')}
   else if(a){
     const i=+a.slice(1);g.note(notes[i]);
     if(i===sequence[g.step])g.step++;else g.say='这根音准刚好，找那根偏开的弦。'
   }
   return [`<div class="xd-guitar">${list(6,i=>btn('s'+i,`<span>${['E','A','D','G','B','E'][i]}</span><i style="--bend:${sequence[g.step]===i?(i%2?13:-13):0}px"></i>`,false,`aria-label="第${i+1}弦"`))}</div>`,g.step===3?btn('strum','扫弦',true):'',g.step===3?'调音完成，试试合奏。':g.step+' / 3　已调准']
 });

 game('chen8','把指定的车厢转到最高点，再拍下照片。',(g,a)=>{
   const order=[2,5];
   if(a==='prev')g.step=(g.step+1)%8;
   if(a==='next')g.step=(g.step+7)%8;
   if(a==='snap'){
     if(g.step===order[g.marks.length]){g.marks.push(g.step);g.note(70);if(g.marks.length===2)g.win('两次快门，留住两座楼顶的夕阳。')}
     else g.say='等 '+(order[g.marks.length]+1)+' 号车厢转到金色框里再拍。'
   }
   return [svg('#304364',sky+path('M130 145 160 72 190 145','#ddc2a3',4)+
    list(8,i=>{
      const t=(i-g.step)*Math.PI/4,x=160+Math.sin(t)*54,y=72-Math.cos(t)*54;
      return path(`M160 72L${x} ${y}`,'#cebbe4',1.4)+dot(x,y,12,i===order[g.marks.length]?'#ffcb89':'#a3c7d2')+label(x,y+4,i+1,'#303d52')
    })+'<circle cx="160" cy="18" r="16" stroke="#f0c092" stroke-width="2" fill="none"/>'+dot(160,72,9,'#f0c092')+label(50,76,'目标','#f7d4ae')+label(50,102,(order[g.marks.length]??5)+1+' 号','#fff1d4',18)),btn('prev','↶ 左转')+btn('snap','拍摄',true)+btn('next','右转 ↷'),g.marks.length+' / 2　最高点合影']
 });

 game('jiang5','轻点瓶颈、瓶肩或瓶腹，调节宽度，让泥坯贴合虚线。',(g,a)=>{
   if(!a)g.width=[1,1,1];
   const target=[2,1,3];
   if(a.startsWith('v')){const i=+a.slice(1);g.width[i]=g.width[i]%3+1}
   const ready=g.width.join()===target.join();
   if(a==='fire'){
     if(ready)g.win('釉色一点点从陶土里浮出。');
     else g.say='离轮廓还差一点。再对照一下瓶口和肩膀。'
   }
   function silhouette(values){
     const [a,b,c]=values.map(v=>8+v*10);
     return `M${-a} 15H${a}Q${b-3} 32 ${b} 47C${b+2} 62 ${c} 63 ${c} 85Q${c} 105 21 122H-21Q${-c} 105 ${-c} 85C${-c} 63 ${-b-2} 62 ${-b} 47Q${-b+3} 32 ${-a} 15Z`
   }
   const vase=group(160,0,path(silhouette(g.width),'#965940',1,a==='fire'&&ready?'#739f9e':'#bf8965')+path(silhouette(target),'#653c39',2,'none','stroke-dasharray="4 4"')+path('M-67 126H67','#906452',8)+path('M-40 134H40','#ba9581',8));
   return [svg('#eee4d3',vase+list(3,i=>label(57,22+i*37,['颈','肩','腹'][i]+'　'+(g.width[i]===target[i]?'✓':g.width[i]<target[i]?'放宽':'收窄'),'#704635'))),list(3,i=>btn('v'+i,['瓶颈','瓶肩','瓶腹'][i]+' '+g.width[i],g.width[i]===target[i]))+btn('fire','上釉'),ready?'形状刚刚好，选「上釉」吧。':'宽度共三档，再点一次可从头调整。']
 });

 const boat=path('M-62 0H62L36 22H-36Z','#826e52',1,'#fff9e6')+path('M-31 0L0 -30 31 0Z','#826e52',1,'#ecd8ab')+path('M0 -30V0L36 22','#bba980',1);
 const koi=path('M-14 0Q-7 -15 16 0Q-6 13 -14 0M11 0L21 -6 20 6Z','none',0,'#f7eedb')+dot(-7,0,5,'#d97746')+dot(6,1,3,'#d97746');
 game('jiang6','照着画纸的虚线和箭头折叠，送小船去池塘对岸。',(g,a)=>{
   const stages=[
     ['沿竖向虚线对折',['折底边','左右对折','展开']],
     ['把左右两个上角向中线折',['折双角','展开','卷一圈']],
     ['捏住两边，向外轻轻拉开',['上下折','折一角','两边拉开']]
   ];
   const shapes=[
     path('M-66 -45H66V45H-66Z','#8a7757',1,'#fff6de')+path('M0 -44V44','#cc8558',2,'none','stroke-dasharray="4 3"')+label(0,7,'←','#875a43',27),
     path('M-38 -48H38V48H-38Z','#8a7757',1,'#fff6de')+path('M-37 -9L0 -47 37 -9','#cc8558',2,'none','stroke-dasharray="4 3"')+label(0,-22,'↘　↙','#875a43',16),
     path('M0 -48L49 7 0 47 -49 7Z','#856e58',1,'#fff6de')+path('M0 -48V47M-48 7H48L0 47Z','#ceae80',1,'#ecdaaf')+label(0,0,'←  →','#875a43',17),boat
   ];
   if(a==='sail')g.win('一朵小花，顺利靠岸。');
   else if(a){if(a==='f'+[1,0,2][g.step]){g.step++;g.note(58+g.step*3)}else g.say='再看看箭头，'+stages[g.step][0]+'。'}
   const pond=group(53,40,koi)+group(250,119,koi)+group(250,27,dot(0,0,20,'#648b73')+dot(2,-7,8,'#f3c1c0'))+
     list(14,i=>path('M'+(i*61%301)+' '+(i*29%129+7)+'h18','#c4dbd2',1));
   return [svg('#7fa4a0',pond+group(a==='sail'?232:160,74,shapes[g.step])),g.step===3?btn('sail','放船',true):stages[g.step][1].map((s,i)=>btn('f'+i,s)).join(''),stages[g.step]?.[0]||'小船折好了。']
 });

 function harbor(alt){
   const bird=path('M31 26q8 -9 18 1q10 -10 18 -1','#364f60',2);
   const sail=path('M140 64V28L116 60H140M144 36V60H162Z','#9f7450',1,'#fff2c5');
   const flag=path('M262 24V7H282L271 14 282 20H262','#9a4a3f',1,'#e18a5d');
   return svg('#b5d3d6',dot(204,22,15,'#ffe4b2')+path('M0 54L13 43 51 59 98 37 133 64 242 46 320 62V80H0Z','none',0,'#7da7a4')+
     path('M0 64H320V98H0Z','none',0,'#6797ac')+list(14,i=>path('M'+(i*57%310)+' '+(i*13%21+68)+'h12','#d5e4dd',1))+
     path('M245 64L250 28H274L279 64Z','#6d6a63',1,'#fff5e4')+path('M246 28H278L262 17Z','#a76043',1,'#ba7655')+
     path('M250 42H274','#b86f59',7)+path('M107 64H173L161 76H120Z','none',1,'#6f4e38')+
     (alt?flag:bird+sail),95)
 }
 game('jiang7','对比两幅港口速写，点出下图里三处变化。',(g,a)=>{
   if(a.startsWith('d')&&!g.marks.includes(a)){g.marks.push(a);g.note(64+g.marks.length*2)}
   else if(a)g.say='这一处已经看过了。找一找天空、帆船和塔尖。';
   if(g.marks.length===3)g.win('三处都找到了，翻到下一页看看。');
   const zones=['d1','u1','d3','u2','d2','u3'];
   return [`<div class="xd-harbor">${harbor(false)}<div>${harbor(true)}<div class="xd-zones">${zones.map((k,i)=>btn(k,g.marks.includes(k)?'✓':'',g.marks.includes(k),`aria-label="${['左上','中上','右上','左下','中下','右下'][i]}区域"`)).join('')}</div></div></div>`,'',g.marks.length+' / 3　处不同']
 });

 game('jiang8','选颜色，再点夜空上要画的位置。填满三处后播放烟火。',(g,a)=>{
   const palette={gold:['金','#ffd38a'],blue:['蓝','#a5e4fb'],rose:['粉','#ff9ebd']};
   if(palette[a])g.color=a;
   if(a.startsWith('sky')){
     if(!g.color)g.say='先在下方选一种喜欢的颜色。';
     else {g.marks[+a.slice(3)]=g.color;g.note(66+Number(a.slice(3))*3)}
   }
   const count=g.marks.filter(Boolean).length;
   if(a==='show'&&count===3)g.win('三朵烟火都开了。');
   const bursts=list(3,i=>{
     const c=palette[g.marks[i]]?.[1];
     return group(55+i*105,i===1?51:79,c?`<g class="xd-burst">${list(24,j=>path('M8 0H'+(j%2?30:42),c,2,'none',`transform="rotate(${j*15})"`))}${dot(0,0,4,'#fff')}</g>`:label(0,8,'＋','#fff3e1',25))
   });
   const stage=svg('#233350',sky+bursts+list(22,i=>path(`M${i*16} 148v-${14+i*17%24}`,'#172139',16)));
   return [`<div class="xd-sky">${stage}<div class="xd-zones">${list(3,i=>btn('sky'+i,'',false,`aria-label="第${i+1}朵烟火"`))}</div></div>`,
   Object.keys(palette).map(k=>btn(k,`<i style="background:${palette[k][1]}"></i>${palette[k][0]}`,g.color===k)).join('')+(count===3?btn('show','播放',true):''),count===3?'可以继续换色，也可以播放。':count+' / 3　朵烟火']
 });
})();
;
'use strict';


(() => {
  const moments = [
    ['shen', 'gate', '14:05', '门口那排树又长高了。去年能拍到整块校牌的位置，今年要往后退两步。',
      ['我来帮你看着路。', '好。再往后就是花坛了。'], ['给树也拍张毕业照吧。', '那就每年在同一个位置，给它拍一张。']],
    ['chen', 'radio', '14:21', '广播站新招了一位临时主持。站在窗外的树上，一口气唱了十七秒。',
      ['是上次那只麻雀吗？', '对！高音还是那么稳。'], ['它报的什么节目？', '《午睡到此结束》。全校都听见了。']],
    ['jiang', 'studio', '14:38', '有人把一块橡皮捏成了只猫。我现在下不去手擦画了。',
      ['我拿一块新橡皮过来。', '替猫谢谢你。'], ['给它画个窝？', '画好了。它现在住在画架的第三层。']],
    ['shen', 'storage', '16:20', '今天从储物室抬出六箱资料。最重那箱的标签上写着「轻拿轻放」。',
      ['那箱里都是相册。', '嗯。翻到一本，扉页上还贴着一朵小花。'], ['手还酸吗？', '好多了。谢谢你把最后一段接过去。']],
    ['shen', 'film', '16:55', '这卷底片睡了六年。第一格拍的，是一扇开了一半的窗。',
      ['认得出是哪间教室吗？', '等明天的光从同一个方向照进来，咱们去找。'], ['那时的人也喜欢坐窗边。', '我也喜欢。可以看见来找我的人。']],
    ['chen', 'corridor', '17:25', '试播结束。走廊尽头举着本子冲我挥手的那位同学，收到信号啦！',
      ['我在说话筒没关。', '啊？那我刚才想吃冰棍那句……也播了？'], ['最后一句再慢点。', '好！我在稿子上画个大大的逗号。']],
    ['jiang', 'roof', '08:35', '天台写生。画到一半，模特飘走了。',
      ['我帮你找一朵像的。', '最好是左边缺了一小块的。'], ['画风吧，它一直都在。', '这个好。借你飘起来的发带用一下。']],
    ['shen', 'darkroom', '11:28', '第一批照片晾好了。暗房里有点挤，开门时记得低头。',
      ['你刚撞上了吗？', '……我在门口留了一张提醒。'], ['给我留个夹子吧。', '靠窗那枚蓝的。已经写了你的名字。']],
    ['chen', 'tape', '16:39', '今天征集到最短的一段录音，只有两秒。是全班一起喊「到」。',
      ['谁点的名？', '班主任。一开口就叫了整个班的名字。'], ['这段我想再听一遍。', '耳机留了一边给你，过来吧。']],
    ['jiang', 'paint', '09:52', '校样送来，发现自己画的树比原稿多了片叶子。仔细看，是一只小飞蛾。',
      ['留它做个读者吧。', '已经读到第三页了。'], ['那树上画只鸟呢？', '饶了它吧。还没拿到自己的那本。']],
    ['chen', 'after', '15:25', '补录雨声时，有人一路替我撑伞。回放才发现，雨点在伞上敲了段鼓。',
      ['鼓手申请署名。', '通过！打击乐，林夏同学和她的蓝雨伞。'], ['保留最后那声笑。', '好啊。那是我们俩一起踩进水坑的时候。']],
    ['jiang', 'classroom', '17:04', '搬完最后两张桌子，窗边多出一块空地。下午的光正好落在这里。',
      ['摆一把椅子？', '摆两把吧。明天忙完，坐这儿歇一会儿。'], ['留给看画的人。', '好。椅子往后挪一点，小个子也能看清了。']],
    ['shen', 'archive', '08:14', '展厅门口的最后一张展签贴好了。余下的双面胶刚好够补一本旧相册。',
      ['哪一本？', '封面上有蓝花那本。翻到最后一页试试看。'], ['等我拿压纸板来。', '好，我在资料室窗边。']],
    ['chen', 'summer', '08:46', '最后一遍彩排，念到「欢迎来到临川」的时候，窗外刚好响起自行车铃。',
      ['门口的观众来啦。', '看见了！有个小朋友比我还着急。'], ['准备好了吗，主持人？', '还差一声。林夏，倒数交给你了！']],
    ['jiang', 'hall', '09:20', '展览开了。今天第一个看画的小朋友，认出了画里他每天经过的那级台阶。',
      ['带他去看原来的台阶吧。', '好。他还想给我们指一条近路。'], ['能把这句话记下来吗？', '他自己写进留言簿了。还画了只小脚印。']]
  ].map(([boy, image, time, text, a, b], i) => {
    const step = Math.max(0, i - 2);
    return {id: 'post' + i, boy, image, time, text, choices:[a,b], step, day: 17 + Math.floor(Math.max(0, step-1)/3)};
  });

  const stageMail = [
    [1, 'shen', '整理资料', '林夏，那张写着三个地点的信封，你收到哪里了？',
      ['在我的文件夹里。', '好。我找到了一个刚好装得下的透明袋，给你带过去。'], ['一起去核对一下？', '我正想提这件事。储物室见。']],
    [3, 'chen', '试播之后', '最后那段试播，你觉得从哪儿起比较好？',
      ['从开门那声响开始。', '我也喜欢那声吱呀，像有人在邀请大家进来。'], ['从你喊到三开始。', '那一二给你，三归我，行不行？']],
    [4, 'jiang', '天台写生', '收拾画板时捡到一张纸，左下角写了个夏。是你的吗？',
      ['是我的路线图！', '怪不得。上面那排小箭头画得挺好。'], ['翻过来看看。', '……原来你也画了我。能留给我吗？']],
    [6, 'chen', '录音征集', '我收到一段毕业寄语，末尾有六秒钟没人说话。你听见什么了吗？',
      ['听见了翻书声。', '对，还有翻到最后一页时拍桌子的声音。'], ['有人轻轻说了再见。', '我听了三遍才听出来。好想把这六秒留下来。']],
    [8, 'shen', '雨停之前', '窗台上晾着的几张相纸我收到柜子里了。你淋雨了吗？',
      ['鞋尖湿了一点。', '我这里有干报纸，塞进鞋里吸水很快。'], ['没事，我带伞啦。', '那就好。等你过来，一起挑最后两张。']],
    [9, 'jiang', '画室的灯', '画室还亮着一盏灯。是你落下东西了？',
      ['想再看一眼长卷。', '等我两分钟，我也想。'], ['给你留的，画笔忘拿了。', '看到了。谢了，明天第一张速写归你。']],
    [11, 'chen', '最后的彩排', '正式开始前，借我一句打气的话？刚才在空教室里都没这么紧张。',
      ['照平时跟我说话那样就好。', '好。那我在第一排找找你。'], ['三，二，一！', '欢迎来到临川！……哈哈，好多了。']],
    [12, 'shen', '联展开放', '林夏，忙得过来吗？展厅里刚好有一束光，和六年前那张照片上一样。',
      ['替我拍下来吧。', '拍好了，给你留了一份。'], ['我马上过去。', '看右边。光落在你昨天贴名字的地方。']]
  ];
  const letters = {
    shen5:['那枚银杏书签很薄。翻到扉页时小心些。',['你也有一枚吗？','嗯。同一枝上的两片。'],['是秋天捡的吗？','去年在校门口，刚好落在相机上。']],
    shen6:['相机包里多了瓶冰汽水。',['给骑在前面挡风的人。','那后面那位呢？到桥头一起喝吧。'],['你猜猜是什么味道。','闻到柠檬了。跟你书包里的糖一样。']],
    shen7:['今晚的星星，有一颗你可以带走。',['吊坠背面有字。','那是我们看到流星的时间。'],['明天也能看吗？','嗯，连阴天都可以。']],
    shen8:['沿河那排兔子灯，数到第几只了？',['第九只，耳朵歪的。','和你画在票根上的那只一样。'],['走着走着忘了。','那我们从桥的另一头再数回来。']],
    chen5:['奶油擦干净了吗？我指我的鼻子。',['照张相给我看。','好，这次保证不乱动。'],['还差一点点。','难怪路过橱窗，那只小猫追了我半条街！']],
    chen6:['刚才你在看台上喊的什么？',['我喊的是你的名字！','怪不得最后那一下，手特别稳。'],['毛巾要掉啦。','……它好像真落在长椅上了。']],
    chen7:['台下只有一个人举手要安可。',['我还举了两只手。','那得多唱两首。'],['那你想唱什么？','想唱那首你会跟着哼的。']],
    chen8:['你有没有拍到摩天轮上的晚霞？',['玻璃上倒映出一个你。','那我这边拍到的，刚好是你。'],['拍糊了。','下回我帮你稳着相机。']],
    jiang5:['窑开了。花瓶旁边还多烧了只碗，猜小鱼藏在哪儿？',['碗底。','嗯。盛上水就活了。'],['我画的水草旁边？','正冲着那边吐泡泡。']],
    jiang6:['荷叶居然真的能当伞。',['可你肩膀湿了。','嗯。伞偏向纸船那边了。'],['想看你画下这场雨。','好，记得带那张折船的纸来。']],
    jiang7:['今天那幅海，少了一只船。',['让它开到下一页吧。','下一页要画校门口。就让它停在树下。'],['画在画框边上？','好主意，框外正好是我桌上的水杯。']],
    jiang8:['烟花落下来时，听清我说什么了吗？',['没听清。','我说明年还来这儿。'],['你在约我明年再看一次。','耳朵真好。那就这么说定了。']],
    shen1:['那张定时拍的照片出来了。我的眼睛好像没看镜头。', ['那在看哪里？','你猜对了。'], ['我也没看。','那就算我们很有默契。']],
    shen2:['收伞的时候，有一片绣球花瓣粘在上面。', ['夹进相册里吧。','我把它和雨天那张放在一起了。'], ['是蓝色那片吗？','嗯。和你那天用的发夹一样。']],
    shen3:['找到了第七格的底片袋。背面有我当时写的一行小字。', ['念给我听？','「下次，记得问她的名字。」'], ['让我猜，曝光时间？','这次没顾得上记。只写了想再见你一面。']],
    shen4:['桥上的夕阳今天晚了两分钟。', ['你还真的计时了？','嗯。下次想把最好的那两分钟留给你。'], ['那我赶得上吗？','来得及。我就在桥头等。']],
    chen1:['我翻出第一次试播的录音了。猜我开头说了几次「喂」？', ['一口气五声？','太高估我了，第三声就笑场了！'], ['先说好，不许剪掉。','好，原版留着。你笑我的那段也留着。']],
    chen2:['磁带 B 面的第一段想录什么？', ['录咱们回去的路。','从哪儿开始？我提议从广播站那扇门开始！'], ['录你没说完的那句。','行。这回我一定慢慢说。']],
    chen3:['冰柜最下面还藏着一瓶橘子味的，我发现啦！', ['分我一小杯。','收到。这次带两个一样大的杯子！'], ['我们再跑一圈？','好，你定终点。校门口的小卖部就不错。']],
    chen4:['刚才把左耳机绕了三个结，解开的时候突然想到了副歌。', ['给我留一句和声。','好！我把谱上的小星星都留给你唱。'], ['发个歌名来。','《绕了点远路》，怎么样？']],
    jiang1:['调色盘上剩了一点蓝，画什么好？', ['画窗框里那小块天。','画好了。还有一点点，给窗玻璃添个倒影。'], ['画把伞。','好。伞柄朝你那边。']],
    jiang2:['纸飞机的机翼蹭破了一角。申请借个修理工。', ['我带胶带来。','好。工资是一张手绘车票。'], ['那就折一架新的。','旧的我收着。上面有你的签名。']],
    jiang3:['速写本里那朵花让我压平了。捏着像一枚邮票。', ['打算寄去哪儿？','隔壁教室。收件人正在回我消息。'], ['贴在明信片上吧。','行。正面画风景，背面留给你写。']],
    jiang4:['天台上那几颗星，今天挪了一点位置。', ['换个角度再画一张。','先空一页。等你来，坐昨天那边。'], ['连起来还像原来那样吗？','像。只是回家的路又长了一点。']]
  };
  const social = () => data.social || (data.social={});
  const unlocked = () => moments.filter(p=>p.step<=window.Fest.done()).reverse();
  const personal = k => {
    const mail=[];
    for(const [n,boy,title,text,a,b] of stageMail){
      if(k===boy && window.Fest.done()>=n)mail.push({id:'stage'+n,title,text,choices:[a,b]});
    }
    for(const c of deckFor(k)){
      if(!data.cards[c.id]||!window.Fest.evolved(c.id))continue;
      const [text,a,b]=letters[c.id];
      mail.push({id:'evo'+c.id,title:c.title+' · 升阶来信',text,choices:[a,b],photo:c.id});
    }
    return mail;
  };
  const freshMail = k => personal(k).some(m=>!data.social?.seen?.[m.id]);
  const freshFeed = k => unlocked().some(p=>(!k||p.boy===k)&&!data.social?.seen?.[p.id]);
  window.phoneUnread = () => freshFeed() || cast.some(freshMail);
  const portrait=k=>art(k+'Sun',routes[k].name,'ph-avatar');
  const photo=(src,label,style)=>`<button class="ph-photo ${style}" data-ph-zoom aria-label="查看${label}"><img src="${src}" alt="${label}">${ic('show')}</button>`;
  const bubble=(k,line,isMe=false)=>`<div class="ph-line${isMe?' ph-mine':''}">${isMe?'':portrait(k)}<p>${line}</p></div>`;
  const marker=title=>`<div class="ph-divider"><span>${title}</span></div>`;
  function conversation(k,mail){
    const b=boys[k],r=routes[k];
    const dated=owned(k).filter(c=>finished(c.id)).sort((a,b)=>data.cards[a.id].completed-data.cards[b.id].completed);
    const prompt=(id,choices,answer)=>{
      const old=id==='hello';
      if(answer===1||answer===2){
        const pair=choices[answer-1];
        return bubble(k,pair[0],true)+bubble(k,pair[1])+`<button class="ph-redo" data-ph-redo="${id}">${ic('replay')}重新选择回复</button>`;
      }
      return `<div class="ph-choices">${choices.map((pair,i)=>`<button ${old?'data-chat="'+(i+1)+'"':'data-ph-answer="'+id+'" data-ph-option="'+(i+1)+'"'}>${pair[0]}${ic('next')}</button>`).join('')}</div>`;
    };
    const special=mail.map(m=>`<section data-ph-letter="${m.id}">${marker(m.title)}${m.photo?photo(window.Fest.picture(m.photo),cardById[m.photo].title,'ph-print'):''}${bubble(k,m.text)}${prompt(m.id,m.choices,social().answers[m.id])}</section>`).join('');
    return `<section class="ph-chat">
      <div class="ph-banner">${art(k+'Sun',r.name)}<div><span>${r.roman.toUpperCase()}</span><h2>${r.name}</h2><p>${ic(b.icon)}${r.club}</p></div></div>
      <div class="ph-scroll ph-chatlog" role="log" aria-label="${r.name}的简讯">
      <section data-ph-letter="hello">${marker('六月十七日')}${bubble(k,b.text[0])}${prompt('hello',b.text.slice(1),data.replies[k])}</section>
      ${dated.map(c=>`<section>${marker(c.title+' · 约会后')}${bubble(k,c.after)}${photo(dateArt(c.id),c.title,'ph-print')}</section>`).join('')}
      ${special}
      </div>
    </section>`;
  }
  function timeline(posts){
    const s=social();
    return `<section class="ph-scroll ph-stream" aria-label="校园动态">${posts.map(p=>{
      const choice=p.choices[s.comments[p.id]-1],name=routes[p.boy].name;
      return `<article data-ph-post="${p.id}">
        <div class="ph-byline">${portrait(p.boy)}<strong>${name}</strong><time>06.${p.day}　${p.time}</time></div>
        <p class="ph-posttext">${p.text}</p>
        ${photo(sceneURL(p.image),places[p.image],'ph-wide')}
        <div class="ph-reactions"><span>${ic('pin')}${places[p.image]}</span>
          <button data-ph-like="${p.id}" aria-pressed="${!!s.likes[p.id]}">${ic('heart')}<span>${s.likes[p.id]?'已赞':'点赞'}</span></button>
          <button data-ph-comment="${p.id}" aria-expanded="false">${ic('chat')}${choice?'改评论':'评论'}</button></div>
        <div class="ph-choicebox" hidden>${p.choices.map(([line],i)=>`<button data-ph-pick="${p.id}" data-ph-option="${i+1}">${line}${ic('next')}</button>`).join('')}</div>
        ${choice?`<div class="ph-thread"><p><b>林夏</b>　${choice[0]}</p><p><b>${name}</b>　${choice[1]}</p></div>`:''}
      </article>`;
    }).join('')}</section>`;
  }
  window.phoneOpen=function(tab='chat'){
    const s=social();
    for(const group of ['seen','likes','comments','answers'])s[group]||={};
    let filter='',page=tab==='feed'?'feed':'chat';
    dateScreen('phone',makeBG(who()+'Sun')+head('手机','LINCHUAN')+'<div class="ph-shell"></div>');
    const root=app.querySelector('.ph-shell');
    function render(focus){
      const k=who(),feed=page==='feed',mail=personal(k);
      const posts=unlocked().filter(p=>!filter||p.boy===filter);
      if(feed){
        posts.forEach(p=>s.seen[p.id]=true);
      }else{
        data.read[k]=true;
        owned(k).filter(c=>finished(c.id)).forEach(c=>data.read[c.id]=true);
        mail.forEach(m=>s.seen[m.id]=true);
      }
      persist();
      const unread=cast.some(c=>newChat(c)||freshMail(c));
      const dot=active=>active?'<i class="ph-dot" aria-label="有新内容"></i>':'';
      const tabBtn=(id,label,icon,newContent)=>`<button data-ph-tab="${id}" aria-pressed="${page===id}">${ic(icon)}${label}${dot(newContent)}</button>`;
      const personBtn=c=>{
        const r=routes[c],active=feed?filter===c:c===k;
        const news=feed?freshFeed(c):newChat(c)||freshMail(c);
        const hint=feed?unlocked().filter(p=>p.boy===c).length+' 条动态':r.club;
        return `<button data-ph-boy="${c}" aria-pressed="${active}">${portrait(c)}<span>${r.name}<small>${hint}</small></span>${dot(news)}</button>`;
      };
      root.innerHTML=`<div class="ph-title"><span>${ic('flower')} 林夏 <i></i> 06.${17+Math.min(3,Math.floor(window.Fest.done()/3))}</span>
        <nav aria-label="手机功能">${tabBtn('chat','简讯','chat',unread)}${tabBtn('feed','校园动态','gallery',freshFeed())}</nav>
      </div>
      <div class="ph-layout"><nav class="ph-contacts" aria-label="${feed?'动态筛选':'联系人'}">
        ${feed?`<button data-ph-all aria-pressed="${!filter}">${ic('flower')}全部</button>`:''}
        ${cast.map(personBtn).join('')}
      </nav>${feed?timeline(posts):conversation(k,mail)}</div>`;
      if(!feed){
        const log=root.querySelector('.ph-chatlog');
        const target=focus&&root.querySelector('[data-ph-letter="'+focus+'"]');
        if(target)target.scrollIntoView({block:'nearest'});else log.scrollTop=log.scrollHeight;
      }
    }
    function onTap(e){
      const button=e.target.closest('button');
      if(!button||!root.contains(button))return;
      e.stopPropagation();
      const d=button.dataset,k=who();
      sound.effect('click');
      if(d.phZoom!==undefined){
        viewer.innerHTML=button.querySelector('img').outerHTML+circle('zoomOut','关闭大图','close');
        viewer.showModal();return;
      }
      if(d.phTab){page=d.phTab;filter='';return render()}
      if(d.phAll!==undefined){filter='';return render()}
      if(d.phBoy){
        data.current=d.phBoy;filter=page==='feed'?d.phBoy:'';
        music(d.phBoy);return render();
      }
      if(d.chat){data.replies[k]=+d.chat;return render('hello')}
      if(d.phAnswer){s.answers[d.phAnswer]=+d.phOption;return render(d.phAnswer)}
      if(d.phRedo){
        if(d.phRedo==='hello')delete data.replies[k];else delete s.answers[d.phRedo];
        return render(d.phRedo);
      }
      if(d.phLike){
        const liked=s.likes[d.phLike]=!s.likes[d.phLike];persist();
        button.setAttribute('aria-pressed',String(liked));
        button.querySelector('span').textContent=liked?'已赞':'点赞';return;
      }
      if(d.phComment){
        const box=button.closest('article').querySelector('.ph-choicebox');
        box.hidden=!box.hidden;button.setAttribute('aria-expanded',String(!box.hidden));
        if(!box.hidden)box.scrollIntoView({block:'nearest'});return;
      }
      if(d.phPick){
        const stream=root.querySelector('.ph-stream'),pos=stream.scrollTop;
        s.comments[d.phPick]=+d.phOption;render();
        root.querySelector('.ph-stream').scrollTop=pos;
        root.querySelector('[data-ph-post="'+d.phPick+'"] .ph-thread').scrollIntoView({block:'nearest'});
      }
    }
    render();music(who());
    root.addEventListener('click',onTap);
    teardown=()=>root.removeEventListener('click',onTap);
  };
})();
;
'use strict';
(() => {
  const stations = {
    shen: {title:'冲印台', x:19, y:61, note:[
      '试试把这盏灯往左移。看，窗影的边缘清楚多了。',
      '换了大一点的托盘。以后合照，也能多站几个人。',
      '那卷留给你的底片，我放在第一格了。',
      '还有一张空相纸。今天收工前，能一起拍张照吗？'
    ]},
    chen: {title:'调音台', x:53, y:55, note:[
      '嘘，戴上耳机。听得到我在纸上写你的名字吗？',
      '话筒试音，一、二、三……林夏同学，收到请回复！',
      '我把那段窗外的蝉鸣留下来了。像不像你们班的下课铃？',
      '这边还有个话筒。下次开场，咱们一起说好不好？'
    ]},
    jiang: {title:'绘画架', x:86, y:46, note:[
      '画架朝这边转一点，就能看见窗外的云了。',
      '笔洗换了新的。旧的给你插花，刚好配那只蓝瓶子。',
      '这张画纸够宽，容得下我们俩的笔迹。',
      '这幅的名字你来取吧。我已经用了三次「晴天」了。'
    ]}
  };
  const inkIcon = '<svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M12 1C10 5 4 11 4 15a8 8 0 0 0 16 0C20 11 14 5 12 1ZM7 14a1 1 0 0 1 2 0c0 2 1 3 3 4a1 1 0 1 1-1 2c-3-1-4-3-4-6Z"/></svg>';

  function tasks(){
    const cards=catalog.filter(c=>data.cards[c.id]), dated=cards.filter(c=>finished(c.id)).length;
    const desks=cast.filter(k=>Fest.facility(k)>1).length;
    const list=[
      ['first','收下第一张心动卡',cards.length,1,3,'draw'],
      ['club','收集三位同学的心动卡',cast.filter(k=>owned(k).length).length,3,4,'draw'],
      ['date','完成第一次双人约会',dated,1,4,'dates'],
      ['tools','升级任一工作台',desks,1,3,'room'],
      ['open','完成第一天的毕业展制作',Fest.done(),3,4,'map'],
      ['level','任一心动卡培养至 Lv.3',Math.max(0,...cards.map(c=>Fest.level(c.id))),3,4,'album'],
      ['allTools','三张工作台各升级一次',desks,3,5,'room'],
      ['invite','完成四场不同的约会',dated,4,5,'dates'],
      ['bloom','升阶一张心动卡',data.fest.bloom.length,1,6,'album'],
      ['letters','收集十二张心动卡',cards.length,12,5,'draw'],
      ['middle','完成前两天的毕业展制作',Fest.done(),6,5,'map'],
      ['fine','所有工作台升至 Lv.4',cast.filter(k=>Fest.facility(k)===4).length,3,7,'room'],
      ['collect','集齐全部心动卡',cards.length,catalog.length,7,'draw'],
      ['finish','完成毕业展全部制作',Fest.done(),Fest.goals.length,8,'map'],
      ['stars','收齐毕业展的星星',Fest.stars(),Fest.goals.length*3,8,'map'],
      ['summer','完成全部双人约会',dated,catalog.length,8,'dates']
    ];
    return list.map(([key,title,count,target,reward,to])=>({
      key,title,count:Math.min(count,target),target,reward,to,
      done:data.fest.claimed.includes(key),met:count>=target
    }))
  }
  const pending=t=>t.met&&!t.done;
  window.roomReady=()=>tasks().some(pending);

  window.roomOpen=function(){
    Fest.sync();
    let focus=who();
    dateScreen('room',`<div class="rm-scene" style="--rm-picture:url('${asset('festival/room.webp')}')">
        <div class="rm-art" role="img" aria-label="窗边的冲印台、调音台和画架"></div>
        ${dust()}
        <div class="rm-pins"></div>
      </div>
      <div class="rm-head">
        ${head('筹备室','SUMMER ATELIER')}
        <button class="rm-book" data-rm-book>${ic('ends')}任务手帐<span></span></button>
      </div>
      <div class="rm-meter">
        <span>${inkIcon}油墨 <b data-rm-ink></b></span>
        <span>${ic('spark')}制作星 <b>${Fest.stars()}</b><small>/ ${Fest.goals.length*3}</small></span>
      </div>
      <article class="rm-info"></article>`);
    music(who(),'classroom');

    function resources(){
      app.querySelector('[data-rm-ink]').textContent=Fest.ink();
      const unread=tasks().filter(pending).length;
      app.querySelector('.rm-book span').textContent=unread||''
    }
    function update(){
      resources();
      app.querySelector('.rm-pins').innerHTML=cast.map(k=>{
        const s=stations[k];
        return `<button data-rm-spot="${k}" aria-pressed="${focus===k}" aria-label="${routes[k].name}的${s.title}，等级 ${Fest.facility(k)}" style="--px:${s.x}%;--py:${s.y}%">
          <span>${ic(boys[k].icon)}${s.title} <small>Lv.${Fest.facility(k)}</small></span><i></i>
        </button>`
      }).join('');
      const s=stations[focus],name=routes[focus].name,level=Fest.facility(focus),cost=Fest.upCost(focus);
      const maxed=level===4,short=cost>Fest.ink();
      app.querySelector('.rm-info').innerHTML=`<div class="rm-voice">
        ${art(focus+'Sun',name)}
        <div><h3>${name}<small>${routes[focus].club}</small></h3>
        <p>${s.note[level-1]}</p></div>
      </div>
      <section class="rm-level">
        <h3>${s.title} <em>Lv.${level}</em><span>${[1,2,3,4].map(i=>`<i class="${i<=level?'lit':''}"></i>`).join('')}</span></h3>
        <p>${name}每张上阵卡　制作 <b>+${(level-1)*5}</b>${maxed?'':`<span> → +${level*5}</span>`}</p>
      </section>
      <div class="rm-actions">
        <button class="rm-up" data-rm-up="${focus}" ${maxed||short?'disabled':''}>${maxed?ic('check')+'已满级':`升级 ${inkIcon}${cost}`}</button>
        ${action('map',short?'制作赚油墨':'毕业展制作','next','rm-map')}
      </div>`
    }
    function book(){
      const list=tasks().sort((a,b)=>Number(pending(b))-Number(pending(a))||Number(a.done)-Number(b.done));
      panelBox('任务手帐',`<div class="rm-ledger">
        <div class="rm-total">
          <span>已领取　<b>${list.filter(t=>t.done).length}</b> / ${list.length}</span>
          <span>${inkIcon} 油墨　<b>${Fest.ink()}</b></span>
        </div>
        <p>完成约会、毕业展制作和手帐任务可获得油墨，用于培养心动卡或升级工作台。</p>
        ${list.map(t=>`<section class="rm-task ${t.done?'claimed':''}">
          <div><h3>${t.title}</h3><p>${t.count} / ${t.target}<span>${inkIcon} +${t.reward}</span></p></div>
          ${t.done?`<span>${ic('check')} 已领取</span>`:t.met?`<button data-rm-claim="${t.key}">领取</button>`:`<button data-rm-jump="${t.key}">前往 ${ic('next')}</button>`}
        </section>`).join('')}
      </div>`)
    }
    function handle(e){
      const b=e.target.closest('button');
      if(!b||b.disabled)return;
      const {rmSpot,rmBook,rmUp,rmClaim,rmJump}=b.dataset;
      if(!(rmSpot||rmBook!==undefined||rmUp||rmClaim||rmJump))return;
      e.stopPropagation();
      if(rmSpot&&cast.includes(rmSpot)){
        focus=rmSpot;
        sound.effect('click');update();
        app.querySelector('[data-rm-spot="'+focus+'"]').focus({preventScroll:true})
      }else if(rmBook!==undefined){
        sound.effect('click');book()
      }else if(rmUp===focus&&Fest.upgrade(focus)){
        sound.effect('clue');update();
        toast(stations[focus].title+'升至 Lv.'+Fest.facility(focus)+'　·　每张上阵卡再加 5 分')
      }else if(rmClaim||rmJump){
        const task=tasks().find(t=>t.key===(rmClaim||rmJump));
        if(!task||task.done)return;
        if(rmClaim&&task.met){
          data.fest.claimed.push(task.key);
          data.fest.ink+=task.reward;
          persist();sound.effect('clue');update();book();
          toast('已领取　油墨 +'+task.reward)
        }else if(rmJump&&!task.met){
          overlay.close();sound.effect('click');
          if(task.to==='room'){
            const n=Math.min(...cast.map(k=>Fest.facility(k)));
            focus=cast.find(k=>Fest.facility(k)===n);update();return
          }
          let to=task.to;
          if(to==='dates'){
            const k=cast.find(k=>owned(k).some(c=>!finished(c.id)));
            if(k)data.current=k;else to='draw'
          }
          if(to==='draw'){
            const k=cast.find(k=>!owned(k).length)||cast.find(k=>remain(k).length);
            if(k)data.current=k
          }
          persist();commands[to]()
        }
      }
    }
    app.addEventListener('click',handle);
    overlay.addEventListener('click',handle);
    teardown=()=>{app.removeEventListener('click',handle);overlay.removeEventListener('click',handle)};
    update()
  }
})();
;
'use strict';

(()=>{
 const days=['一封来信','记忆采集','旧楼阵雨','最后的联展'];
 const points=[[[18,74],[43,39],[79,56]],[[19,32],[44,64],[77,45]],[[28,64],[56,36],[80,66]],[[19,60],[53,43],[83,32]]];
 const num=n=>String(n).padStart(2,'0');
 const day=i=>Math.floor(i/3);
 const lit=n=>'★'.repeat(n)+'☆'.repeat(3-n);
 const stats=()=>`<aside class="campStats"><span>Lv. ${Fest.rank()}</span><span>★ ${Fest.stars()} / 36</span><span>油墨 ${Fest.ink()}</span></aside>`;
 function listen(fn){
  const tap=e=>{
   const b=e.target.closest('button');
   if(!b||b.disabled||b.dataset.act||!app.contains(b))return;
   sound.effect('click');fn(b.dataset,b)
  };
  app.addEventListener('click',tap);teardown=()=>app.removeEventListener('click',tap)
 }
 window.mapOpen=function(d=Math.min(3,day(Fest.done()))){
  const active=Fest.done(),start=3*d;
  dateScreen('campus',`<div class="fieldMap" style="background-image:url('${asset('festival/map.webp')}')"></div>
   ${head('毕业展制作','LINCHUAN　·　06 / '+(17+d))}
   <div class="stageTop">${stats()}<button class="glass" data-notes>${ic('ends')}展品手记　${active}/12</button></div>
   <nav class="mapDays">${days.map((n,j)=>`<button data-day="${j}" aria-pressed="${j===d}"><i>06.${17+j}</i>${j*3>active?ic('lock'):''}${n}</button>`).join('')}</nav>
   <div class="pins"><svg preserveAspectRatio="none" viewBox="0 0 100 100"><polyline fill="none" points="${points[d].map(([x,y])=>x+','+y).join(' ')}" stroke="#fffcde" stroke-width="4" stroke-dasharray="7 10" vector-effect="non-scaling-stroke"/></svg>
   ${points[d].map(([x,y],j)=>{
    const i=start+j,m=missions[i],open=Fest.open(i);
    return `<button data-stage="${i}" class="mapPin ${open?'':'fog'} ${i===active?'focus':''}" style="--x:${x}%;--y:${y}%">
     <span>${open?art(m.boy+'Sun'):ic('lock')}</span>
     <b>${num(i+1)}　${m.name}</b>
     <em>${i===active?'开始制作　›':lit(data.fest.grades[i]||0)}</em></button>`
   }).join('')}</div>
   <div class="mapBase">${action('room','筹备室','home','glass')}${action('album','心动卡册','cards','glass')}
    <button class="ivory" ${active===12?'data-notes':'data-stage="'+active+'"'}>${active===12?'联展完成 · 看手记':'继续　'+num(active+1)+' '+missions[active].name} ${ic('next')}</button></div>`);
  music(missions[start].boy,'gate','sun');
  listen(d=>{
   if(d.notes!==undefined)return notes();
   if(d.day!==undefined)return +d.day*3<=active?mapOpen(+d.day):toast('制作完成前一天的三个任务后开放');
   if(d.stage!==undefined)return Fest.open(+d.stage)?brief(+d.stage):toast('先完成前一个制作任务')
  })
 };
 function notes(){
  panelBox('展品手记',`<div class="cpNotes">${missions.map((m,i)=>`<section><img alt="" src="${sceneURL(m.scene)}"><div><small>06.${17+day(i)}　·　${num(i+1)}　${lit(data.fest.grades[i]||0)}</small>
   <h3>${data.fest.grades[i]?m.item:'待收录'}</h3>
   <p>${data.fest.grades[i]?m.memory:'完成「'+m.name+'」后收录。'}</p></div></section>`).join('')}</div>`)
 }
 function base(i,body,mode){
  const m=missions[i];
  dateScreen(mode,`<div class="cpBG" style="background-image:url('${sceneURL(m.scene)}')"></div>
   ${head(num(i+1)+'　'+m.name,'06.'+(17+day(i)),'map')}
   <div class="cpBody">${body}</div>`);
  music(m.boy,m.scene,i===7?'rain':'sun')
 }
 function brief(i){
  if(!Fest.open(i))return;
  const m=missions[i],k=m.boy;
  base(i,`<div class="cpBoard">
   <div class="cpMeet">${art(k+'Sun')}<span>${routes[k].name}<small>${routes[k].club}　·　现场协作</small></span></div>
   <p>${m.brief}</p><h2>${m.ask}</h2>
   ${m.options.map(([text],j)=>`<button class="cpOption" data-plan="${j}"><i>${'ABC'[j]}</i> ${text} ${ic('next')}</button>`).join('')}</div>`,'siteVisit');
  listen(d=>{if(d.plan!==undefined)team(i,+d.plan)})
 }
 function team(i,plan){
  const m=missions[i],cards=Object.keys(data.cards).filter(id=>Fest.sheet[id]),[a,b]=Fest.fields[i];
  let ids=(data.fest.teams[i]||[]).filter(id=>cards.includes(id));
  base(i,`<div class="teamBox">
   <div class="cpBrief"><div class="kicker">方案 +${m.best===plan?20:6}　·　${m.options[plan][0]}</div>
    <p>${m.options[plan][1]}</p><button data-repick>${ic('replay')} 重选方案</button></div>
   <div class="cpTools"><strong>${Fest.traits[a]} ×2　+　${Fest.traits[b]}</strong> <small>最多选 3 张卡</small>
    <button data-auto class="glass" ${cards.length?'':'disabled'}>${ic('spark')}一键推荐</button></div>
   <div class="cpLine"></div><div class="cpShelf">${cards.map(id=>`<button data-team="${id}">${art(id)}<i>Lv.${Fest.level(id)}</i>
    <b>${cardById[id].title}</b><small>${Fest.sheet[id][1]}　${2*Fest.stats(id)[a]+Fest.stats(id)[b]}</small></button>`).join('')||'<p>先抽一封心动来信，邀请他来一起办展。</p>'}</div>
   <div class="cpSubmit"></div></div>`,'teamUp');
  function refresh(){
   const s=Fest.score(i,ids,plan);
   app.querySelectorAll('[data-team]').forEach(el=>el.setAttribute('aria-pressed',ids.includes(el.dataset.team)));
   $('.cpLine').innerHTML=[0,1,2].map(j=>{
    const row=s.rows[j];
    return row?`<button data-team="${row.id}" title="点击移除　${Fest.sheet[row.id][2]}">${art(row.id)}<span>${Fest.sheet[row.id][1]} +${row.total}<small>技能 ${row.pair}　设施 ${row.room}　约会 ${row.bond}</small></span>×</button>`:'<span>＋　待选</span>'
   }).join('');
   $('.cpSubmit').innerHTML=`<div><b>${s.value} <small>/ ${s.target}</small>　${lit(s.grade)}</b><small> 二星 ${s.cut[1]}　三星 ${s.cut[2]}</small></div>
    ${action('draw','抽卡','cards','glass')}${cards.length?`<button data-produce class="ivory" ${ids.length?'':'disabled'}>开始制作 ${ic('next')}</button>`:''}`
  }
  refresh();
  listen(d=>{
   if(d.repick!==undefined)return brief(i);
   if(d.auto!==undefined){ids=Fest.recommend(i,plan);refresh();return}
   if(d.team){if(ids.includes(d.team))ids=ids.filter(v=>v!==d.team);else if(ids.length<3)ids.push(d.team);else return toast('队伍已满，点上方卡片移出');refresh()}
   if(d.produce!==undefined&&ids.length){
    const res=Fest.produce(i,ids,plan);
    if(res)finish(i,res,plan)
   }
  })
 }
 function finish(i,res,plan){
  const m=missions[i],success=res.grade>0;
  base(i,`<div class="cpBoard outcome"><div class="kicker">${success?res.first?'首次完成':res.improved?'最佳记录':'再次完成':'制作力不足'}　·　${res.value} / ${res.target}</div>
   <div class="cpStars">${[...lit(res.grade)].map((v,j)=>`<b style="--j:${j}">${v}</b>`).join('')}</div>
   <h2>${success?m.item:'再试一次'}</h2><p>${success?m.memory:'可以换个现场方案、抽取更多卡，或去卡册提升等级。重试没有消耗。'}</p>
   ${success?`<div class="cpMeet">${art(m.boy+'Sun')}<span>${routes[m.boy].name}<small>${m.reply}</small></span></div>
   <p>油墨 +${res.reward}　${res.first?'手机里有新动态':''}</p>`:''}
   <div class="actRow"><button data-retry class="glass">重新制作</button>
    ${success?i<11?'<button data-next class="ivory">下一关　›</button>':action('messages','看看手机','chat','ivory'):action('album','培养卡牌','cards','ivory')}</div>
   ${action('map','返回校园','pin','textLink')}</div>`,'cpResult');
  if(success)sound.effect(i===11?'bell':'clue');
  listen(d=>{if(d.retry!==undefined)team(i,plan);if(d.next!==undefined)brief(i+1)})
 }
})();
;
window.giftMeshes={"colors":[["edbc73",0.73,0.3],["ffdd9e",0.77,0.19],["a9713b",0.58,0.48],["fff0ce",0.1,0.29],["d8e3e4",0.83,0.21],["3e515f",0.6,0.32],["338686",0.23,0.24],["19212c",0.05,0.72],["284758",0.21,0.38],["cf4940",0.1,0.28],["293b70",0.34,0.13],["5ab4be",0.45,0.18],["c98748",0,0.48],["f1bd77",0,0.48],["874428",0,0.48],["62c4d6",0,0.48],["fff7dc",0,0.48],["3b9d93",0,0.48],["70dace",0,0.48],["245173",0,0.48],["ff957d",0,0.48],["ffc259",0,0.48]],"parts":{"shen":[[-15297,-4347,5303,-15544,-4594,6400,-15544,-4594,21200,-15297,-4347,22297,-15544,-3250,5056,-16100,-3250,6400,-16100,-3250,21200,-15544,-3250,22544,-15544,3250,5056,-16100,3250,6400,-16100,3250,21200,-15544,3250,22544,-15297,4347,5303,-15544,4594,6400,-15544,4594,21200,-15297,4347,22297,15297,-4347,5303,15544,-4594,6400,15544,-4594,21200,15297,-4347,22297,15544,-3250,5056,16100,-3250,6400,16100,-3250,21200,15544,-3250,22544,15544,3250,5056,16100,3250,6400,16100,3250,21200,15544,3250,22544,15297,4347,5303,15544,4594,6400,15544,4594,21200,15297,4347,22297,-14200,-4594,5056,14200,-4594,5056,-14200,-5150,6400,14200,-5150,6400,-14200,-5150,21200,14200,-5150,21200,-14200,-4594,22544,14200,-4594,22544,-14200,4594,5056,14200,4594,5056,-14200,5150,6400,14200,5150,6400,-14200,5150,21200,14200,5150,21200,-14200,4594,22544,14200,4594,22544,-14200,-3250,4500,-14200,3250,4500,14200,-3250,4500,14200,3250,4500,-14200,-3250,23100,-14200,3250,23100,14200,-3250,23100,14200,3250,23100,-15865,-4965,4535,-15983,-5083,5060,-15983,-5083,5340,-15865,-4965,5865,-15983,-4440,4417,-16250,-4440,5060,-16250,-4440,5340,-15983,-4440,5983,-15983,4440,4417,-16250,4440,5060,-16250,4440,5340,-15983,4440,5983,-15865,4965,4535,-15983,5083,5060,-15983,5083,5340,-15865,4965,5865,15865,-4965,4535,15983,-5083,5060,15983,-5083,5340,15865,-4965,5865,15983,-4440,4417,16250,-4440,5060,16250,-4440,5340,15983,-4440,5983,15983,4440,4417,16250,4440,5060,16250,4440,5340,15983,4440,5983,15865,4965,4535,15983,5083,5060,15983,5083,5340,15865,4965,5865,-15340,-5083,4417,15340,-5083,4417,-15340,-5350,5060,15340,-5350,5060,-15340,-5350,5340,15340,-5350,5340,-15340,-5083,5983,15340,-5083,5983,-15340,5083,4417,15340,5083,4417,-15340,5350,5060,15340,5350,5060,-15340,5350,5340,15340,5350,5340,-15340,5083,5983,15340,5083,5983,-15340,-4440,4150,-15340,4440,4150,15340,-4440,4150,15340,4440,4150,-15340,-4440,6250,-15340,4440,6250,15340,-4440,6250,15340,4440,6250,-15974,-5159,6311,-15990,-5175,6380,-15990,-5175,6520,-15974,-5159,6589,-15990,-5090,6295,-16025,-5090,6380,-16025,-5090,6520,-15990,-5090,6605,-15990,5090,6295,-16025,5090,6380,-16025,5090,6520,-15990,5090,6605,-15974,5159,6311,-15990,5175,6380,-15990,5175,6520,-15974,5159,6589,15974,-5159,6311,15990,-5175,6380,15990,-5175,6520,15974,-5159,6589,15990,-5090,6295,16025,-5090,6380,16025,-5090,6520,15990,-5090,6605,15990,5090,6295,16025,5090,6380,16025,5090,6520,15990,5090,6605,15974,5159,6311,15990,5175,6380,15990,5175,6520,15974,5159,6589,-15905,-5175,6295,15905,-5175,6295,-15905,-5210,6380,15905,-5210,6380,-15905,-5210,6520,15905,-5210,6520,-15905,-5175,6605,15905,-5175,6605,-15905,5175,6295,15905,5175,6295,-15905,5210,6380,15905,5210,6380,-15905,5210,6520,15905,5210,6520,-15905,5175,6605,15905,5175,6605,-15905,-5090,6260,-15905,5090,6260,15905,-5090,6260,15905,5090,6260,-15905,-5090,6640,-15905,5090,6640,15905,-5090,6640,15905,5090,6640,-15865,-4965,19885,-15983,-5083,20410,-15983,-5083,22990,-15865,-4965,23515,-15983,-4440,19767,-16250,-4440,20410,-16250,-4440,22990,-15983,-4440,23633,-15983,4440,19767,-16250,4440,20410,-16250,4440,22990,-15983,4440,23633,-15865,4965,19885,-15983,5083,20410,-15983,5083,22990,-15865,4965,23515,15865,-4965,19885,15983,-5083,20410,15983,-5083,22990,15865,-4965,23515,15983,-4440,19767,16250,-4440,20410,16250,-4440,22990,15983,-4440,23633,15983,4440,19767,16250,4440,20410,16250,4440,22990,15983,4440,23633,15865,4965,19885,15983,5083,20410,15983,5083,22990,15865,4965,23515,-15340,-5083,19767,15340,-5083,19767,-15340,-5350,20410,15340,-5350,20410,-15340,-5350,22990,15340,-5350,22990,-15340,-5083,23633,15340,-5083,23633,-15340,5083,19767,15340,5083,19767,-15340,5350,20410,15340,5350,20410,-15340,5350,22990,15340,5350,22990,-15340,5083,23633,15340,5083,23633,-15340,-4440,19500,-15340,4440,19500,15340,-4440,19500,15340,4440,19500,-15340,-4440,23900,-15340,4440,23900,15340,-4440,23900,15340,4440,23900,-15974,-5159,19161,-15990,-5175,19230,-15990,-5175,19370,-15974,-5159,19439,-15990,-5090,19145,-16025,-5090,19230,-16025,-5090,19370,-15990,-5090,19455,-15990,5090,19145,-16025,5090,19230,-16025,5090,19370,-15990,5090,19455,-15974,5159,19161,-15990,5175,19230,-15990,5175,19370,-15974,5159,19439,15974,-5159,19161,15990,-5175,19230,15990,-5175,19370,15974,-5159,19439,15990,-5090,19145,16025,-5090,19230,16025,-5090,19370,15990,-5090,19455,15990,5090,19145,16025,5090,19230,16025,5090,19370,15990,5090,19455,15974,5159,19161,15990,5175,19230,15990,5175,19370,15974,5159,19439,-15905,-5175,19145,15905,-5175,19145,-15905,-5210,19230,15905,-5210,19230,-15905,-5210,19370,15905,-5210,19370,-15905,-5175,19455,15905,-5175,19455,-15905,5175,19145,15905,5175,19145,-15905,5210,19230,15905,5210,19230,-15905,5210,19370,15905,5210,19370,-15905,5175,19455,15905,5175,19455,-15905,-5090,19110,-15905,5090,19110,15905,-5090,19110,15905,5090,19110,-15905,-5090,19490,-15905,5090,19490,15905,-5090,19490,15905,5090,19490,-15299,-4449,23626,-15330,-4480,23765,-15330,-4480,23835,-15299,-4449,23974,-15330,-4310,23595,-15400,-4310,23765,-15400,-4310,23835,-15330,-4310,24005,-15330,4310,23595,-15400,4310,23765,-15400,4310,23835,-15330,4310,24005,-15299,4449,23626,-15330,4480,23765,-15330,4480,23835,-15299,4449,23974,15299,-4449,23626,15330,-4480,23765,15330,-4480,23835,15299,-4449,23974,15330,-4310,23595,15400,-4310,23765,15400,-4310,23835,15330,-4310,24005,15330,4310,23595,15400,4310,23765,15400,4310,23835,15330,4310,24005,15299,4449,23626,15330,4480,23765,15330,4480,23835,15299,4449,23974,-15160,-4480,23595,15160,-4480,23595,-15160,-4550,23765,15160,-4550,23765,-15160,-4550,23835,15160,-4550,23835,-15160,-4480,24005,15160,-4480,24005,-15160,4480,23595,15160,4480,23595,-15160,4550,23765,15160,4550,23765,-15160,4550,23835,15160,4550,23835,-15160,4480,24005,15160,4480,24005,-15160,-4310,23525,-15160,4310,23525,15160,-4310,23525,15160,4310,23525,-15160,-4310,24075,-15160,4310,24075,15160,-4310,24075,15160,4310,24075,-3156,-3806,23944,-3292,-3942,24550,-3292,-3942,25050,-3156,-3806,25656,-3292,-3200,23808,-3600,-3200,24550,-3600,-3200,25050,-3292,-3200,25792,-3292,3200,23808,-3600,3200,24550,-3600,3200,25050,-3292,3200,25792,-3156,3806,23944,-3292,3942,24550,-3292,3942,25050,-3156,3806,25656,5556,-3806,23944,5692,-3942,24550,5692,-3942,25050,5556,-3806,25656,5692,-3200,23808,6000,-3200,24550,6000,-3200,25050,5692,-3200,25792,5692,3200,23808,6000,3200,24550,6000,3200,25050,5692,3200,25792,5556,3806,23944,5692,3942,24550,5692,3942,25050,5556,3806,25656,-2550,-3942,23808,4950,-3942,23808,-2550,-4250,24550,4950,-4250,24550,-2550,-4250,25050,4950,-4250,25050,-2550,-3942,25792,4950,-3942,25792,-2550,3942,23808,4950,3942,23808,-2550,4250,24550,4950,4250,24550,-2550,4250,25050,4950,4250,25050,-2550,3942,25792,4950,3942,25792,-2550,-3200,23500,-2550,3200,23500,4950,-3200,23500,4950,3200,23500,-2550,-3200,26100,-2550,3200,26100,4950,-3200,26100,4950,3200,26100,-1306,-4726,23764,-1350,-4770,23960,-1350,-4770,25360,-1306,-4726,25556,-1350,-4530,23720,-1450,-4530,23960,-1450,-4530,25360,-1350,-4530,25600,-1350,-4410,23720,-1450,-4410,23960,-1450,-4410,25360,-1350,-4410,25600,-1306,-4214,23764,-1350,-4170,23960,-1350,-4170,25360,-1306,-4214,25556,3706,-4726,23764,3750,-4770,23960,3750,-4770,25360,3706,-4726,25556,3750,-4530,23720,3850,-4530,23960,3850,-4530,25360,3750,-4530,25600,3750,-4410,23720,3850,-4410,23960,3850,-4410,25360,3750,-4410,25600,3706,-4214,23764,3750,-4170,23960,3750,-4170,25360,3706,-4214,25556,-1110,-4770,23720,3510,-4770,23720,-1110,-4870,23960,3510,-4870,23960,-1110,-4870,25360,3510,-4870,25360,-1110,-4770,25600,3510,-4770,25600,-1110,-4170,23720,3510,-4170,23720,-1110,-4070,23960,3510,-4070,23960,-1110,-4070,25360,3510,-4070,25360,-1110,-4170,25600,3510,-4170,25600,-1110,-4530,23620,-1110,-4410,23620,3510,-4530,23620,3510,-4410,23620,-1110,-4530,25700,-1110,-4410,25700,3510,-4530,25700,3510,-4410,25700,-922,-5017,24048,-934,-5029,24100,-934,-5029,25220,-922,-5017,25272,-934,-4965,24036,-960,-4965,24100,-960,-4965,25220,-934,-4965,25284,-934,-4895,24036,-960,-4895,24100,-960,-4895,25220,-934,-4895,25284,-922,-4843,24048,-934,-4831,24100,-934,-4831,25220,-922,-4843,25272,3322,-5017,24048,3334,-5029,24100,3334,-5029,25220,3322,-5017,25272,3334,-4965,24036,3360,-4965,24100,3360,-4965,25220,3334,-4965,25284,3334,-4895,24036,3360,-4895,24100,3360,-4895,25220,3334,-4895,25284,3322,-4843,24048,3334,-4831,24100,3334,-4831,25220,3322,-4843,25272,-870,-5029,24036,3270,-5029,24036,-870,-5055,24100,3270,-5055,24100,-870,-5055,25220,3270,-5055,25220,-870,-5029,25284,3270,-5029,25284,-870,-4831,24036,3270,-4831,24036,-870,-4805,24100,3270,-4805,24100,-870,-4805,25220,3270,-4805,25220,-870,-4831,25284,3270,-4831,25284,-870,-4965,24010,-870,-4895,24010,3270,-4965,24010,3270,-4895,24010,-870,-4965,25310,-870,-4895,25310,3270,-4965,25310,3270,-4895,25310,-7780,0,24060,-7886,808,24060,-8198,1560,24060,-8694,2206,24060,-9340,2702,24060,-10092,3014,24060,-10900,3120,24060,-11708,3014,24060,-12460,2702,24060,-13106,2206,24060,-13602,1560,24060,-13914,808,24060,-14020,0,24060,-13914,-808,24060,-13602,-1560,24060,-13106,-2206,24060,-12460,-2702,24060,-11708,-3014,24060,-10900,-3120,24060,-10092,-3014,24060,-9340,-2702,24060,-8694,-2206,24060,-8198,-1560,24060,-7886,-808,24060,-7780,0,25040,-7886,808,25040,-8198,1560,25040,-8694,2206,25040,-9340,2702,25040,-10092,3014,25040,-10900,3120,25040,-11708,3014,25040,-12460,2702,25040,-13106,2206,25040,-13602,1560,25040,-13914,808,25040,-14020,0,25040,-13914,-808,25040,-13602,-1560,25040,-13106,-2206,25040,-12460,-2702,25040,-11708,-3014,25040,-10900,-3120,25040,-10092,-3014,25040,-9340,-2702,25040,-8694,-2206,25040,-8198,-1560,25040,-7886,-808,25040,-7930,0,24765,-8031,769,24765,-8328,1485,24765,-8800,2100,24765,-9415,2572,24765,-10131,2869,24765,-10900,2970,24765,-11669,2869,24765,-12385,2572,24765,-13000,2100,24765,-13472,1485,24765,-13769,769,24765,-13870,0,24765,-13769,-769,24765,-13472,-1485,24765,-13000,-2100,24765,-12385,-2572,24765,-11669,-2869,24765,-10900,-2970,24765,-10131,-2869,24765,-9415,-2572,24765,-8800,-2100,24765,-8328,-1485,24765,-8031,-769,24765,-7930,0,25635,-8031,769,25635,-8328,1485,25635,-8800,2100,25635,-9415,2572,25635,-10131,2869,25635,-10900,2970,25635,-11669,2869,25635,-12385,2572,25635,-13000,2100,25635,-13472,1485,25635,-13769,769,25635,-13870,0,25635,-13769,-769,25635,-13472,-1485,25635,-13000,-2100,25635,-12385,-2572,25635,-11669,-2869,25635,-10900,-2970,25635,-10131,-2869,25635,-9415,-2572,25635,-8800,-2100,25635,-8328,-1485,25635,-8031,-769,25635,-9000,0,25480,-9065,492,25480,-9255,950,25480,-9556,1344,25480,-9950,1645,25480,-10408,1835,25480,-10900,1900,25480,-11392,1835,25480,-11850,1645,25480,-12244,1344,25480,-12545,950,25480,-12735,492,25480,-12800,0,25480,-12735,-492,25480,-12545,-950,25480,-12244,-1344,25480,-11850,-1645,25480,-11392,-1835,25480,-10900,-1900,25480,-10408,-1835,25480,-9950,-1645,25480,-9556,-1344,25480,-9255,-950,25480,-9065,-492,25480,-9000,0,26080,-9065,492,26080,-9255,950,26080,-9556,1344,26080,-9950,1645,26080,-10408,1835,26080,-10900,1900,26080,-11392,1835,26080,-11850,1645,26080,-12244,1344,26080,-12545,950,26080,-12735,492,26080,-12800,0,26080,-12735,-492,26080,-12545,-950,26080,-12244,-1344,26080,-11850,-1645,26080,-11392,-1835,26080,-10900,-1900,26080,-10408,-1835,26080,-9950,-1645,26080,-9556,-1344,26080,-9255,-950,26080,-9065,-492,26080,-8260,0,25600,-8330,121,25600,-8470,121,25600,-8540,0,25600,-8470,-121,25600,-8330,-121,25600,-8260,0,25720,-8330,121,25720,-8470,121,25720,-8540,0,25720,-8470,-121,25720,-8330,-121,25720,-8595,1250,25600,-8665,1371,25600,-8805,1371,25600,-8875,1250,25600,-8805,1129,25600,-8665,1129,25600,-8595,1250,25720,-8665,1371,25720,-8805,1371,25720,-8875,1250,25720,-8805,1129,25720,-8665,1129,25720,-9510,2165,25600,-9580,2286,25600,-9720,2286,25600,-9790,2165,25600,-9720,2044,25600,-9580,2044,25600,-9510,2165,25720,-9580,2286,25720,-9720,2286,25720,-9790,2165,25720,-9720,2044,25720,-9580,2044,25720,-10760,2500,25600,-10830,2621,25600,-10970,2621,25600,-11040,2500,25600,-10970,2379,25600,-10830,2379,25600,-10760,2500,25720,-10830,2621,25720,-10970,2621,25720,-11040,2500,25720,-10970,2379,25720,-10830,2379,25720,-12010,2165,25600,-12080,2286,25600,-12220,2286,25600,-12290,2165,25600,-12220,2044,25600,-12080,2044,25600,-12010,2165,25720,-12080,2286,25720,-12220,2286,25720,-12290,2165,25720,-12220,2044,25720,-12080,2044,25720,-12925,1250,25600,-12995,1371,25600,-13135,1371,25600,-13205,1250,25600,-13135,1129,25600,-12995,1129,25600,-12925,1250,25720,-12995,1371,25720,-13135,1371,25720,-13205,1250,25720,-13135,1129,25720,-12995,1129,25720,-13260,0,25600,-13330,121,25600,-13470,121,25600,-13540,0,25600,-13470,-121,25600,-13330,-121,25600,-13260,0,25720,-13330,121,25720,-13470,121,25720,-13540,0,25720,-13470,-121,25720,-13330,-121,25720,-12925,-1250,25600,-12995,-1129,25600,-13135,-1129,25600,-13205,-1250,25600,-13135,-1371,25600,-12995,-1371,25600,-12925,-1250,25720,-12995,-1129,25720,-13135,-1129,25720,-13205,-1250,25720,-13135,-1371,25720,-12995,-1371,25720,-12010,-2165,25600,-12080,-2044,25600,-12220,-2044,25600,-12290,-2165,25600,-12220,-2286,25600,-12080,-2286,25600,-12010,-2165,25720,-12080,-2044,25720,-12220,-2044,25720,-12290,-2165,25720,-12220,-2286,25720,-12080,-2286,25720,-10760,-2500,25600,-10830,-2379,25600,-10970,-2379,25600,-11040,-2500,25600,-10970,-2621,25600,-10830,-2621,25600,-10760,-2500,25720,-10830,-2379,25720,-10970,-2379,25720,-11040,-2500,25720,-10970,-2621,25720,-10830,-2621,25720,-9510,-2165,25600,-9580,-2044,25600,-9720,-2044,25600,-9790,-2165,25600,-9720,-2286,25600,-9580,-2286,25600,-9510,-2165,25720,-9580,-2044,25720,-9720,-2044,25720,-9790,-2165,25720,-9720,-2286,25720,-9580,-2286,25720,-8595,-1250,25600,-8665,-1129,25600,-8805,-1129,25600,-8875,-1250,25600,-8805,-1371,25600,-8665,-1371,25600,-8595,-1250,25720,-8665,-1129,25720,-8805,-1129,25720,-8875,-1250,25720,-8805,-1371,25720,-8665,-1371,25720,-16815,-1100,18600,-16815,-1063,18315,-16815,-953,18050,-16815,-778,17822,-16815,-550,17647,-16815,-285,17537,-16815,0,17500,-16815,285,17537,-16815,550,17647,-16815,778,17822,-16815,953,18050,-16815,1063,18315,-16815,1100,18600,-16815,1063,18885,-16815,953,19150,-16815,778,19378,-16815,550,19553,-16815,285,19663,-16815,0,19700,-16815,-285,19663,-16815,-550,19553,-16815,-778,19378,-16815,-953,19150,-16815,-1063,18885,-15745,-1100,18600,-15745,-1063,18315,-15745,-953,18050,-15745,-778,17822,-15745,-550,17647,-15745,-285,17537,-15745,0,17500,-15745,285,17537,-15745,550,17647,-15745,778,17822,-15745,953,18050,-15745,1063,18315,-15745,1100,18600,-15745,1063,18885,-15745,953,19150,-15745,778,19378,-15745,550,19553,-15745,285,19663,-15745,0,19700,-15745,-285,19663,-15745,-550,19553,-15745,-778,19378,-15745,-953,19150,-15745,-1063,18885,-14518,4972,6752,-14540,4950,6850,-14540,4950,18590,-14518,4972,18688,-14540,5070,6730,-14590,5070,6850,-14590,5070,18590,-14540,5070,18710,-14540,5230,6730,-14590,5230,6850,-14590,5230,18590,-14540,5230,18710,-14518,5328,6752,-14540,5350,6850,-14540,5350,18590,-14518,5328,18688,-13782,4972,6752,-13760,4950,6850,-13760,4950,18590,-13782,4972,18688,-13760,5070,6730,-13710,5070,6850,-13710,5070,18590,-13760,5070,18710,-13760,5230,6730,-13710,5230,6850,-13710,5230,18590,-13760,5230,18710,-13782,5328,6752,-13760,5350,6850,-13760,5350,18590,-13782,5328,18688,-14420,4950,6730,-13880,4950,6730,-14420,4900,6850,-13880,4900,6850,-14420,4900,18590,-13880,4900,18590,-14420,4950,18710,-13880,4950,18710,-14420,5350,6730,-13880,5350,6730,-14420,5400,6850,-13880,5400,6850,-14420,5400,18590,-13880,5400,18590,-14420,5350,18710,-13880,5350,18710,-14420,5070,6680,-14420,5230,6680,-13880,5070,6680,-13880,5230,6680,-14420,5070,18760,-14420,5230,18760,-13880,5070,18760,-13880,5230,18760,-1306,4214,23764,-1350,4170,23960,-1350,4170,25360,-1306,4214,25556,-1350,4410,23720,-1450,4410,23960,-1450,4410,25360,-1350,4410,25600,-1350,4530,23720,-1450,4530,23960,-1450,4530,25360,-1350,4530,25600,-1306,4726,23764,-1350,4770,23960,-1350,4770,25360,-1306,4726,25556,3706,4214,23764,3750,4170,23960,3750,4170,25360,3706,4214,25556,3750,4410,23720,3850,4410,23960,3850,4410,25360,3750,4410,25600,3750,4530,23720,3850,4530,23960,3850,4530,25360,3750,4530,25600,3706,4726,23764,3750,4770,23960,3750,4770,25360,3706,4726,25556,-1110,4170,23720,3510,4170,23720,-1110,4070,23960,3510,4070,23960,-1110,4070,25360,3510,4070,25360,-1110,4170,25600,3510,4170,25600,-1110,4770,23720,3510,4770,23720,-1110,4870,23960,3510,4870,23960,-1110,4870,25360,3510,4870,25360,-1110,4770,25600,3510,4770,25600,-1110,4410,23620,-1110,4530,23620,3510,4410,23620,3510,4530,23620,-1110,4410,25700,-1110,4530,25700,3510,4410,25700,3510,4530,25700,-922,4843,24048,-934,4831,24100,-934,4831,25220,-922,4843,25272,-934,4895,24036,-960,4895,24100,-960,4895,25220,-934,4895,25284,-934,4965,24036,-960,4965,24100,-960,4965,25220,-934,4965,25284,-922,5017,24048,-934,5029,24100,-934,5029,25220,-922,5017,25272,3322,4843,24048,3334,4831,24100,3334,4831,25220,3322,4843,25272,3334,4895,24036,3360,4895,24100,3360,4895,25220,3334,4895,25284,3334,4965,24036,3360,4965,24100,3360,4965,25220,3334,4965,25284,3322,5017,24048,3334,5029,24100,3334,5029,25220,3322,5017,25272,-870,4831,24036,3270,4831,24036,-870,4805,24100,3270,4805,24100,-870,4805,25220,3270,4805,25220,-870,4831,25284,3270,4831,25284,-870,5029,24036,3270,5029,24036,-870,5055,24100,3270,5055,24100,-870,5055,25220,3270,5055,25220,-870,5029,25284,3270,5029,25284,-870,4895,24010,-870,4965,24010,3270,4895,24010,3270,4965,24010,-870,4895,25310,-870,4965,25310,3270,4895,25310,3270,4965,25310,14020,0,24060,13914,808,24060,13602,1560,24060,13106,2206,24060,12460,2702,24060,11708,3014,24060,10900,3120,24060,10092,3014,24060,9340,2702,24060,8694,2206,24060,8198,1560,24060,7886,808,24060,7780,0,24060,7886,-808,24060,8198,-1560,24060,8694,-2206,24060,9340,-2702,24060,10092,-3014,24060,10900,-3120,24060,11708,-3014,24060,12460,-2702,24060,13106,-2206,24060,13602,-1560,24060,13914,-808,24060,14020,0,25040,13914,808,25040,13602,1560,25040,13106,2206,25040,12460,2702,25040,11708,3014,25040,10900,3120,25040,10092,3014,25040,9340,2702,25040,8694,2206,25040,8198,1560,25040,7886,808,25040,7780,0,25040,7886,-808,25040,8198,-1560,25040,8694,-2206,25040,9340,-2702,25040,10092,-3014,25040,10900,-3120,25040,11708,-3014,25040,12460,-2702,25040,13106,-2206,25040,13602,-1560,25040,13914,-808,25040,13870,0,24765,13769,769,24765,13472,1485,24765,13000,2100,24765,12385,2572,24765,11669,2869,24765,10900,2970,24765,10131,2869,24765,9415,2572,24765,8800,2100,24765,8328,1485,24765,8031,769,24765,7930,0,24765,8031,-769,24765,8328,-1485,24765,8800,-2100,24765,9415,-2572,24765,10131,-2869,24765,10900,-2970,24765,11669,-2869,24765,12385,-2572,24765,13000,-2100,24765,13472,-1485,24765,13769,-769,24765,13870,0,25635,13769,769,25635,13472,1485,25635,13000,2100,25635,12385,2572,25635,11669,2869,25635,10900,2970,25635,10131,2869,25635,9415,2572,25635,8800,2100,25635,8328,1485,25635,8031,769,25635,7930,0,25635,8031,-769,25635,8328,-1485,25635,8800,-2100,25635,9415,-2572,25635,10131,-2869,25635,10900,-2970,25635,11669,-2869,25635,12385,-2572,25635,13000,-2100,25635,13472,-1485,25635,13769,-769,25635,12800,0,25480,12735,492,25480,12545,950,25480,12244,1344,25480,11850,1645,25480,11392,1835,25480,10900,1900,25480,10408,1835,25480,9950,1645,25480,9556,1344,25480,9255,950,25480,9065,492,25480,9000,0,25480,9065,-492,25480,9255,-950,25480,9556,-1344,25480,9950,-1645,25480,10408,-1835,25480,10900,-1900,25480,11392,-1835,25480,11850,-1645,25480,12244,-1344,25480,12545,-950,25480,12735,-492,25480,12800,0,26080,12735,492,26080,12545,950,26080,12244,1344,26080,11850,1645,26080,11392,1835,26080,10900,1900,26080,10408,1835,26080,9950,1645,26080,9556,1344,26080,9255,950,26080,9065,492,26080,9000,0,26080,9065,-492,26080,9255,-950,26080,9556,-1344,26080,9950,-1645,26080,10408,-1835,26080,10900,-1900,26080,11392,-1835,26080,11850,-1645,26080,12244,-1344,26080,12545,-950,26080,12735,-492,26080,13540,0,25600,13470,121,25600,13330,121,25600,13260,0,25600,13330,-121,25600,13470,-121,25600,13540,0,25720,13470,121,25720,13330,121,25720,13260,0,25720,13330,-121,25720,13470,-121,25720,13205,1250,25600,13135,1371,25600,12995,1371,25600,12925,1250,25600,12995,1129,25600,13135,1129,25600,13205,1250,25720,13135,1371,25720,12995,1371,25720,12925,1250,25720,12995,1129,25720,13135,1129,25720,12290,2165,25600,12220,2286,25600,12080,2286,25600,12010,2165,25600,12080,2044,25600,12220,2044,25600,12290,2165,25720,12220,2286,25720,12080,2286,25720,12010,2165,25720,12080,2044,25720,12220,2044,25720,11040,2500,25600,10970,2621,25600,10830,2621,25600,10760,2500,25600,10830,2379,25600,10970,2379,25600,11040,2500,25720,10970,2621,25720,10830,2621,25720,10760,2500,25720,10830,2379,25720,10970,2379,25720,9790,2165,25600,9720,2286,25600,9580,2286,25600,9510,2165,25600,9580,2044,25600,9720,2044,25600,9790,2165,25720,9720,2286,25720,9580,2286,25720,9510,2165,25720,9580,2044,25720,9720,2044,25720,8875,1250,25600,8805,1371,25600,8665,1371,25600,8595,1250,25600,8665,1129,25600,8805,1129,25600,8875,1250,25720,8805,1371,25720,8665,1371,25720,8595,1250,25720,8665,1129,25720,8805,1129,25720,8540,0,25600,8470,121,25600,8330,121,25600,8260,0,25600,8330,-121,25600,8470,-121,25600,8540,0,25720,8470,121,25720,8330,121,25720,8260,0,25720,8330,-121,25720,8470,-121,25720,8875,-1250,25600,8805,-1129,25600,8665,-1129,25600,8595,-1250,25600,8665,-1371,25600,8805,-1371,25600,8875,-1250,25720,8805,-1129,25720,8665,-1129,25720,8595,-1250,25720,8665,-1371,25720,8805,-1371,25720,9790,-2165,25600,9720,-2044,25600,9580,-2044,25600,9510,-2165,25600,9580,-2286,25600,9720,-2286,25600,9790,-2165,25720,9720,-2044,25720,9580,-2044,25720,9510,-2165,25720,9580,-2286,25720,9720,-2286,25720,11040,-2500,25600,10970,-2379,25600,10830,-2379,25600,10760,-2500,25600,10830,-2621,25600,10970,-2621,25600,11040,-2500,25720,10970,-2379,25720,10830,-2379,25720,10760,-2500,25720,10830,-2621,25720,10970,-2621,25720,12290,-2165,25600,12220,-2044,25600,12080,-2044,25600,12010,-2165,25600,12080,-2286,25600,12220,-2286,25600,12290,-2165,25720,12220,-2044,25720,12080,-2044,25720,12010,-2165,25720,12080,-2286,25720,12220,-2286,25720,13205,-1250,25600,13135,-1129,25600,12995,-1129,25600,12925,-1250,25600,12995,-1371,25600,13135,-1371,25600,13205,-1250,25720,13135,-1129,25720,12995,-1129,25720,12925,-1250,25720,12995,-1371,25720,13135,-1371,25720,15745,-1100,18600,15745,-1063,18315,15745,-953,18050,15745,-778,17822,15745,-550,17647,15745,-285,17537,15745,0,17500,15745,285,17537,15745,550,17647,15745,778,17822,15745,953,18050,15745,1063,18315,15745,1100,18600,15745,1063,18885,15745,953,19150,15745,778,19378,15745,550,19553,15745,285,19663,15745,0,19700,15745,-285,19663,15745,-550,19553,15745,-778,19378,15745,-953,19150,15745,-1063,18885,16815,-1100,18600,16815,-1063,18315,16815,-953,18050,16815,-778,17822,16815,-550,17647,16815,-285,17537,16815,0,17500,16815,285,17537,16815,550,17647,16815,778,17822,16815,953,18050,16815,1063,18315,16815,1100,18600,16815,1063,18885,16815,953,19150,16815,778,19378,16815,550,19553,16815,285,19663,16815,0,19700,16815,-285,19663,16815,-550,19553,16815,-778,19378,16815,-953,19150,16815,-1063,18885,13782,4972,6752,13760,4950,6850,13760,4950,18590,13782,4972,18688,13760,5070,6730,13710,5070,6850,13710,5070,18590,13760,5070,18710,13760,5230,6730,13710,5230,6850,13710,5230,18590,13760,5230,18710,13782,5328,6752,13760,5350,6850,13760,5350,18590,13782,5328,18688,14518,4972,6752,14540,4950,6850,14540,4950,18590,14518,4972,18688,14540,5070,6730,14590,5070,6850,14590,5070,18590,14540,5070,18710,14540,5230,6730,14590,5230,6850,14590,5230,18590,14540,5230,18710,14518,5328,6752,14540,5350,6850,14540,5350,18590,14518,5328,18688,13880,4950,6730,14420,4950,6730,13880,4900,6850,14420,4900,6850,13880,4900,18590,14420,4900,18590,13880,4950,18710,14420,4950,18710,13880,5350,6730,14420,5350,6730,13880,5400,6850,14420,5400,6850,13880,5400,18590,14420,5400,18590,13880,5350,18710,14420,5350,18710,13880,5070,6680,13880,5230,6680,14420,5070,6680,14420,5230,6680,13880,5070,18760,13880,5230,18760,14420,5070,18760,14420,5230,18760,-13365,5140,6985,-13391,5114,7100,-13391,5114,18420,-13365,5140,18535,-13391,5255,6959,-13450,5255,7100,-13450,5255,18420,-13391,5255,18561,-13391,5305,6959,-13450,5305,7100,-13450,5305,18420,-13391,5305,18561,-13365,5420,6985,-13391,5446,7100,-13391,5446,18420,-13365,5420,18535,13365,5140,6985,13391,5114,7100,13391,5114,18420,13365,5140,18535,13391,5255,6959,13450,5255,7100,13450,5255,18420,13391,5255,18561,13391,5305,6959,13450,5305,7100,13450,5305,18420,13391,5305,18561,13365,5420,6985,13391,5446,7100,13391,5446,18420,13365,5420,18535,-13250,5114,6959,13250,5114,6959,-13250,5055,7100,13250,5055,7100,-13250,5055,18420,13250,5055,18420,-13250,5114,18561,13250,5114,18561,-13250,5446,6959,13250,5446,6959,-13250,5505,7100,13250,5505,7100,-13250,5505,18420,13250,5505,18420,-13250,5446,18561,13250,5446,18561,-13250,5255,6900,-13250,5305,6900,13250,5255,6900,13250,5305,6900,-13250,5255,18620,-13250,5305,18620,13250,5255,18620,13250,5305,18620,-4868,5512,8792,-4924,5456,9040,-4924,5456,16280,-4868,5512,16528,-4924,5760,8736,-5050,5760,9040,-5050,5760,16280,-4924,5760,16584,-4924,5800,8736,-5050,5800,9040,-5050,5800,16280,-4924,5800,16584,-4868,6048,8792,-4924,6104,9040,-4924,6104,16280,-4868,6048,16528,6068,5512,8792,6124,5456,9040,6124,5456,16280,6068,5512,16528,6124,5760,8736,6250,5760,9040,6250,5760,16280,6124,5760,16584,6124,5800,8736,6250,5800,9040,6250,5800,16280,6124,5800,16584,6068,6048,8792,6124,6104,9040,6124,6104,16280,6068,6048,16528,-4620,5456,8736,5820,5456,8736,-4620,5330,9040,5820,5330,9040,-4620,5330,16280,5820,5330,16280,-4620,5456,16584,5820,5456,16584,-4620,6104,8736,5820,6104,8736,-4620,6230,9040,5820,6230,9040,-4620,6230,16280,5820,6230,16280,-4620,6104,16584,5820,6104,16584,-4620,5760,8610,-4620,5800,8610,5820,5760,8610,5820,5800,8610,-4620,5760,16710,-4620,5800,16710,5820,5760,16710,5820,5800,16710,-4660,6165,9095,-4660,6165,16225,-4660,6415,9095,-4660,6415,16225,5860,6165,9095,5860,6165,16225,5860,6415,9095,5860,6415,16225,-4575,6380,11095,-4575,6380,12505,-4575,6560,11095,-4575,6560,12505,5775,6380,11095,5775,6380,12505,5775,6560,11095,5775,6560,12505,-2250,6380,13125,-2250,6380,13295,-2250,6560,13125,-2250,6560,13295,4050,6380,13125,4050,6380,13295,4050,6560,13125,4050,6560,13295,-2250,6380,13815,-2250,6380,13985,-2250,6560,13815,-2250,6560,13985,4050,6380,13815,4050,6380,13985,4050,6560,13815,4050,6560,13985,-2250,6380,14505,-2250,6380,14675,-2250,6560,14505,-2250,6560,14675,4050,6380,14505,4050,6380,14675,4050,6560,14505,4050,6560,14675,-14060,-5350,7150,-14060,-5350,18250,-14060,-5050,7150,-14060,-5050,18250,-13760,-5350,7150,-13760,-5350,18250,-13760,-5050,7150,-13760,-5050,18250,-13340,-5350,7150,-13340,-5350,18250,-13340,-5050,7150,-13340,-5050,18250,-13040,-5350,7150,-13040,-5350,18250,-13040,-5050,7150,-13040,-5050,18250,-12620,-5350,7150,-12620,-5350,18250,-12620,-5050,7150,-12620,-5050,18250,-12320,-5350,7150,-12320,-5350,18250,-12320,-5050,7150,-12320,-5050,18250,-11900,-5350,7150,-11900,-5350,18250,-11900,-5050,7150,-11900,-5050,18250,-11600,-5350,7150,-11600,-5350,18250,-11600,-5050,7150,-11600,-5050,18250,-11180,-5350,7150,-11180,-5350,18250,-11180,-5050,7150,-11180,-5050,18250,-10880,-5350,7150,-10880,-5350,18250,-10880,-5050,7150,-10880,-5050,18250,-10460,-5350,7150,-10460,-5350,18250,-10460,-5050,7150,-10460,-5050,18250,-10160,-5350,7150,-10160,-5350,18250,-10160,-5050,7150,-10160,-5050,18250,-9740,-5350,7150,-9740,-5350,18250,-9740,-5050,7150,-9740,-5050,18250,-9440,-5350,7150,-9440,-5350,18250,-9440,-5050,7150,-9440,-5050,18250,-9020,-5350,7150,-9020,-5350,18250,-9020,-5050,7150,-9020,-5050,18250,-8720,-5350,7150,-8720,-5350,18250,-8720,-5050,7150,-8720,-5050,18250,8095,-5675,20010,8054,-5716,20195,8054,-5716,22925,8095,-5675,23110,8054,-5490,19969,7960,-5490,20195,7960,-5490,22925,8054,-5490,23151,8054,-5350,19969,7960,-5350,20195,7960,-5350,22925,8054,-5350,23151,8095,-5165,20010,8054,-5124,20195,8054,-5124,22925,8095,-5165,23110,14405,-5675,20010,14446,-5716,20195,14446,-5716,22925,14405,-5675,23110,14446,-5490,19969,14540,-5490,20195,14540,-5490,22925,14446,-5490,23151,14446,-5350,19969,14540,-5350,20195,14540,-5350,22925,14446,-5350,23151,14405,-5165,20010,14446,-5124,20195,14446,-5124,22925,14405,-5165,23110,8280,-5716,19969,14220,-5716,19969,8280,-5810,20195,14220,-5810,20195,8280,-5810,22925,14220,-5810,22925,8280,-5716,23151,14220,-5716,23151,8280,-5124,19969,14220,-5124,19969,8280,-5030,20195,14220,-5030,20195,8280,-5030,22925,14220,-5030,22925,8280,-5124,23151,14220,-5124,23151,8280,-5490,19875,8280,-5350,19875,14220,-5490,19875,14220,-5350,19875,8280,-5490,23245,8280,-5350,23245,14220,-5490,23245,14220,-5350,23245,8410,-6075,20255,8410,-6075,22865,8410,-5725,20255,8410,-5725,22865,14090,-6075,20255,14090,-6075,22865,14090,-5725,20255,14090,-5725,22865,8755,-6280,20415,8755,-6280,22705,8755,-5960,20415,8755,-5960,22705,9245,-6280,20415,9245,-6280,22705,9245,-5960,20415,9245,-5960,22705,9505,-6280,20415,9505,-6280,22705,9505,-5960,20415,9505,-5960,22705,9995,-6280,20415,9995,-6280,22705,9995,-5960,20415,9995,-5960,22705,10255,-6280,20415,10255,-6280,22705,10255,-5960,20415,10255,-5960,22705,10745,-6280,20415,10745,-6280,22705,10745,-5960,20415,10745,-5960,22705,11005,-6280,20415,11005,-6280,22705,11005,-5960,20415,11005,-5960,22705,11495,-6280,20415,11495,-6280,22705,11495,-5960,20415,11495,-5960,22705,11755,-6280,20415,11755,-6280,22705,11755,-5960,20415,11755,-5960,22705,12245,-6280,20415,12245,-6280,22705,12245,-5960,20415,12245,-5960,22705,12505,-6280,20415,12505,-6280,22705,12505,-5960,20415,12505,-5960,22705,12995,-6280,20415,12995,-6280,22705,12995,-5960,20415,12995,-5960,22705,13255,-6280,20415,13255,-6280,22705,13255,-5960,20415,13255,-5960,22705,13745,-6280,20415,13745,-6280,22705,13745,-5960,20415,13745,-5960,22705,-12400,-5170,21540,-12429,-5170,21763,-12515,-5170,21970,-12652,-5170,22148,-12830,-5170,22285,-13037,-5170,22371,-13260,-5170,22400,-13483,-5170,22371,-13690,-5170,22285,-13868,-5170,22148,-14005,-5170,21970,-14091,-5170,21763,-14120,-5170,21540,-14091,-5170,21317,-14005,-5170,21110,-13868,-5170,20932,-13690,-5170,20795,-13483,-5170,20709,-13260,-5170,20680,-13037,-5170,20709,-12830,-5170,20795,-12652,-5170,20932,-12515,-5170,21110,-12429,-5170,21317,-12400,-5610,21540,-12429,-5610,21763,-12515,-5610,21970,-12652,-5610,22148,-12830,-5610,22285,-13037,-5610,22371,-13260,-5610,22400,-13483,-5610,22371,-13690,-5610,22285,-13868,-5610,22148,-14005,-5610,21970,-14091,-5610,21763,-14120,-5610,21540,-14091,-5610,21317,-14005,-5610,21110,-13868,-5610,20932,-13690,-5610,20795,-13483,-5610,20709,-13260,-5610,20680,-13037,-5610,20709,-12830,-5610,20795,-12652,-5610,20932,-12515,-5610,21110,-12429,-5610,21317,-11020,-5530,20660,-11020,-5530,22420,-11020,-5270,20660,-11020,-5270,22420,-10660,-5530,20660,-10660,-5530,22420,-10660,-5270,20660,-10660,-5270,22420,-10200,-5530,20660,-10200,-5530,22420,-10200,-5270,20660,-10200,-5270,22420,-9840,-5530,20660,-9840,-5530,22420,-9840,-5270,20660,-9840,-5270,22420,-9380,-5530,20660,-9380,-5530,22420,-9380,-5270,20660,-9380,-5270,22420,-9020,-5530,20660,-9020,-5530,22420,-9020,-5270,20660,-9020,-5270,22420,-8560,-5530,20660,-8560,-5530,22420,-8560,-5270,20660,-8560,-5270,22420,-8200,-5530,20660,-8200,-5530,22420,-8200,-5270,20660,-8200,-5270,22420,14160,-5015,16200,14096,-5015,16684,13909,-5015,17135,13612,-5015,17522,13225,-5015,17819,12774,-5015,18006,12290,-5015,18070,11806,-5015,18006,11355,-5015,17819,10968,-5015,17522,10671,-5015,17135,10484,-5015,16684,10420,-5015,16200,10484,-5015,15716,10671,-5015,15265,10968,-5015,14878,11355,-5015,14581,11806,-5015,14394,12290,-5015,14330,12774,-5015,14394,13225,-5015,14581,13612,-5015,14878,13909,-5015,15265,14096,-5015,15716,14160,-5585,16200,14096,-5585,16684,13909,-5585,17135,13612,-5585,17522,13225,-5585,17819,12774,-5585,18006,12290,-5585,18070,11806,-5585,18006,11355,-5585,17819,10968,-5585,17522,10671,-5585,17135,10484,-5585,16684,10420,-5585,16200,10484,-5585,15716,10671,-5585,15265,10968,-5585,14878,11355,-5585,14581,11806,-5585,14394,12290,-5585,14330,12774,-5585,14394,13225,-5585,14581,13612,-5585,14878,13909,-5585,15265,14096,-5585,15716,13750,-5530,16200,13700,-5530,16578,13554,-5530,16930,13322,-5530,17232,13020,-5530,17464,12668,-5530,17610,12290,-5530,17660,11912,-5530,17610,11560,-5530,17464,11258,-5530,17232,11026,-5530,16930,10880,-5530,16578,10830,-5530,16200,10880,-5530,15822,11026,-5530,15470,11258,-5530,15168,11560,-5530,14936,11912,-5530,14790,12290,-5530,14740,12668,-5530,14790,13020,-5530,14936,13322,-5530,15168,13554,-5530,15470,13700,-5530,15822,13750,-5870,16200,13700,-5870,16578,13554,-5870,16930,13322,-5870,17232,13020,-5870,17464,12668,-5870,17610,12290,-5870,17660,11912,-5870,17610,11560,-5870,17464,11258,-5870,17232,11026,-5870,16930,10880,-5870,16578,10830,-5870,16200,10880,-5870,15822,11026,-5870,15470,11258,-5870,15168,11560,-5870,14936,11912,-5870,14790,12290,-5870,14740,12668,-5870,14790,13020,-5870,14936,13322,-5870,15168,13554,-5870,15470,13700,-5870,15822,12196,-5990,15411,11458,-5990,16864,12196,-5810,15411,11458,-5810,16864,12482,-5990,15556,11744,-5990,17009,12482,-5810,15556,11744,-5810,17009,12098,-5990,15556,12836,-5990,17009,12098,-5810,15556,12836,-5810,17009,12384,-5990,15411,13122,-5990,16864,12384,-5810,15411,13122,-5810,16864,9320,-4800,13600,9213,-4800,14958,8895,-4800,16282,8374,-4800,17541,7662,-4800,18702,6778,-4800,19738,5742,-4800,20622,4581,-4800,21334,3322,-4800,21855,1998,-4800,22173,640,-4800,22280,-718,-4800,22173,-2042,-4800,21855,-3301,-4800,21334,-4462,-4800,20622,-5498,-4800,19738,-6382,-4800,18702,-7094,-4800,17541,-7615,-4800,16282,-7933,-4800,14958,-8040,-4800,13600,-7933,-4800,12242,-7615,-4800,10918,-7094,-4800,9659,-6382,-4800,8498,-5498,-4800,7462,-4462,-4800,6578,-3301,-4800,5866,-2042,-4800,5345,-718,-4800,5027,640,-4800,4920,1998,-4800,5027,3322,-4800,5345,4581,-4800,5866,5742,-4800,6578,6778,-4800,7462,7662,-4800,8498,8374,-4800,9659,8895,-4800,10918,9213,-4800,12242,9320,-6000,13600,9213,-6000,14958,8895,-6000,16282,8374,-6000,17541,7662,-6000,18702,6778,-6000,19738,5742,-6000,20622,4581,-6000,21334,3322,-6000,21855,1998,-6000,22173,640,-6000,22280,-718,-6000,22173,-2042,-6000,21855,-3301,-6000,21334,-4462,-6000,20622,-5498,-6000,19738,-6382,-6000,18702,-7094,-6000,17541,-7615,-6000,16282,-7933,-6000,14958,-8040,-6000,13600,-7933,-6000,12242,-7615,-6000,10918,-7094,-6000,9659,-6382,-6000,8498,-5498,-6000,7462,-4462,-6000,6578,-3301,-6000,5866,-2042,-6000,5345,-718,-6000,5027,640,-6000,4920,1998,-6000,5027,3322,-6000,5345,4581,-6000,5866,5742,-6000,6578,6778,-6000,7462,7662,-6000,8498,8374,-6000,9659,8895,-6000,10918,9213,-6000,12242,9020,-5975,13600,8917,-5975,14911,8610,-5975,16190,8107,-5975,17404,7420,-5975,18526,6566,-5975,19526,5566,-5975,20380,4444,-5975,21067,3230,-5975,21570,1951,-5975,21877,640,-5975,21980,-671,-5975,21877,-1950,-5975,21570,-3164,-5975,21067,-4286,-5975,20380,-5286,-5975,19526,-6140,-5975,18526,-6827,-5975,17404,-7330,-5975,16190,-7637,-5975,14911,-7740,-5975,13600,-7637,-5975,12289,-7330,-5975,11010,-6827,-5975,9796,-6140,-5975,8674,-5286,-5975,7674,-4286,-5975,6820,-3164,-5975,6133,-1950,-5975,5630,-671,-5975,5323,640,-5975,5220,1951,-5975,5323,3230,-5975,5630,4444,-5975,6133,5566,-5975,6820,6566,-5975,7674,7420,-5975,8674,8107,-5975,9796,8610,-5975,11010,8917,-5975,12289,9020,-6785,13600,8917,-6785,14911,8610,-6785,16190,8107,-6785,17404,7420,-6785,18526,6566,-6785,19526,5566,-6785,20380,4444,-6785,21067,3230,-6785,21570,1951,-6785,21877,640,-6785,21980,-671,-6785,21877,-1950,-6785,21570,-3164,-6785,21067,-4286,-6785,20380,-5286,-6785,19526,-6140,-6785,18526,-6827,-6785,17404,-7330,-6785,16190,-7637,-6785,14911,-7740,-6785,13600,-7637,-6785,12289,-7330,-6785,11010,-6827,-6785,9796,-6140,-6785,8674,-5286,-6785,7674,-4286,-6785,6820,-3164,-6785,6133,-1950,-6785,5630,-671,-6785,5323,640,-6785,5220,1951,-6785,5323,3230,-6785,5630,4444,-6785,6133,5566,-6785,6820,6566,-6785,7674,7420,-6785,8674,8107,-6785,9796,8610,-6785,11010,8917,-6785,12289,8550,-6695,13600,8453,-6695,14837,8163,-6695,16044,7688,-6695,17191,7039,-6695,18249,6233,-6695,19193,5289,-6695,19999,4231,-6695,20648,3084,-6695,21123,1877,-6695,21413,640,-6695,21510,-597,-6695,21413,-1804,-6695,21123,-2951,-6695,20648,-4009,-6695,19999,-4953,-6695,19193,-5759,-6695,18249,-6408,-6695,17191,-6883,-6695,16044,-7173,-6695,14837,-7270,-6695,13600,-7173,-6695,12363,-6883,-6695,11156,-6408,-6695,10009,-5759,-6695,8951,-4953,-6695,8007,-4009,-6695,7201,-2951,-6695,6552,-1804,-6695,6077,-597,-6695,5787,640,-6695,5690,1877,-6695,5787,3084,-6695,6077,4231,-6695,6552,5289,-6695,7201,6233,-6695,8007,7039,-6695,8951,7688,-6695,10009,8163,-6695,11156,8453,-6695,12363,8550,-7665,13600,8453,-7665,14837,8163,-7665,16044,7688,-7665,17191,7039,-7665,18249,6233,-7665,19193,5289,-7665,19999,4231,-7665,20648,3084,-7665,21123,1877,-7665,21413,640,-7665,21510,-597,-7665,21413,-1804,-7665,21123,-2951,-7665,20648,-4009,-7665,19999,-4953,-7665,19193,-5759,-7665,18249,-6408,-7665,17191,-6883,-7665,16044,-7173,-7665,14837,-7270,-7665,13600,-7173,-7665,12363,-6883,-7665,11156,-6408,-7665,10009,-5759,-7665,8951,-4953,-7665,8007,-4009,-7665,7201,-2951,-7665,6552,-1804,-7665,6077,-597,-7665,5787,640,-7665,5690,1877,-7665,5787,3084,-7665,6077,4231,-7665,6552,5289,-7665,7201,6233,-7665,8007,7039,-7665,8951,7688,-7665,10009,8163,-7665,11156,8453,-7665,12363,7960,-7545,13600,7870,-7545,14745,7602,-7545,15862,7162,-7545,16923,6562,-7545,17903,5816,-7545,18776,4943,-7545,19522,3963,-7545,20122,2902,-7545,20562,1785,-7545,20830,640,-7545,20920,-505,-7545,20830,-1622,-7545,20562,-2683,-7545,20122,-3663,-7545,19522,-4536,-7545,18776,-5282,-7545,17903,-5882,-7545,16923,-6322,-7545,15862,-6590,-7545,14745,-6680,-7545,13600,-6590,-7545,12455,-6322,-7545,11338,-5882,-7545,10277,-5282,-7545,9297,-4536,-7545,8424,-3663,-7545,7678,-2683,-7545,7078,-1622,-7545,6638,-505,-7545,6370,640,-7545,6280,1785,-7545,6370,2902,-7545,6638,3963,-7545,7078,4943,-7545,7678,5816,-7545,8424,6562,-7545,9297,7162,-7545,10277,7602,-7545,11338,7870,-7545,12455,7960,-9055,13600,7870,-9055,14745,7602,-9055,15862,7162,-9055,16923,6562,-9055,17903,5816,-9055,18776,4943,-9055,19522,3963,-9055,20122,2902,-9055,20562,1785,-9055,20830,640,-9055,20920,-505,-9055,20830,-1622,-9055,20562,-2683,-9055,20122,-3663,-9055,19522,-4536,-9055,18776,-5282,-9055,17903,-5882,-9055,16923,-6322,-9055,15862,-6590,-9055,14745,-6680,-9055,13600,-6590,-9055,12455,-6322,-9055,11338,-5882,-9055,10277,-5282,-9055,9297,-4536,-9055,8424,-3663,-9055,7678,-2683,-9055,7078,-1622,-9055,6638,-505,-9055,6370,640,-9055,6280,1785,-9055,6370,2902,-9055,6638,3963,-9055,7078,4943,-9055,7678,5816,-9055,8424,6562,-9055,9297,7162,-9055,10277,7602,-9055,11338,7870,-9055,12455,8030,-9040,13600,7939,-9040,14756,7668,-9040,15884,7225,-9040,16955,6619,-9040,17944,5866,-9040,18826,4984,-9040,19579,3995,-9040,20185,2924,-9040,20628,1796,-9040,20899,640,-9040,20990,-516,-9040,20899,-1644,-9040,20628,-2715,-9040,20185,-3704,-9040,19579,-4586,-9040,18826,-5339,-9040,17944,-5945,-9040,16955,-6388,-9040,15884,-6659,-9040,14756,-6750,-9040,13600,-6659,-9040,12444,-6388,-9040,11316,-5945,-9040,10245,-5339,-9040,9256,-4586,-9040,8374,-3704,-9040,7621,-2715,-9040,7015,-1644,-9040,6572,-516,-9040,6301,640,-9040,6210,1796,-9040,6301,2924,-9040,6572,3995,-9040,7015,4984,-9040,7621,5866,-9040,8374,6619,-9040,9256,7225,-9040,10245,7668,-9040,11316,7939,-9040,12444,8030,-9760,13600,7939,-9760,14756,7668,-9760,15884,7225,-9760,16955,6619,-9760,17944,5866,-9760,18826,4984,-9760,19579,3995,-9760,20185,2924,-9760,20628,1796,-9760,20899,640,-9760,20990,-516,-9760,20899,-1644,-9760,20628,-2715,-9760,20185,-3704,-9760,19579,-4586,-9760,18826,-5339,-9760,17944,-5945,-9760,16955,-6388,-9760,15884,-6659,-9760,14756,-6750,-9760,13600,-6659,-9760,12444,-6388,-9760,11316,-5945,-9760,10245,-5339,-9760,9256,-4586,-9760,8374,-3704,-9760,7621,-2715,-9760,7015,-1644,-9760,6572,-516,-9760,6301,640,-9760,6210,1796,-9760,6301,2924,-9760,6572,3995,-9760,7015,4984,-9760,7621,5866,-9760,8374,6619,-9760,9256,7225,-9760,10245,7668,-9760,11316,7939,-9760,12444,8030,-9685,13600,7939,-9685,14756,7668,-9685,15884,7225,-9685,16955,6619,-9685,17944,5866,-9685,18826,4984,-9685,19579,3995,-9685,20185,2924,-9685,20628,1796,-9685,20899,640,-9685,20990,-516,-9685,20899,-1644,-9685,20628,-2715,-9685,20185,-3704,-9685,19579,-4586,-9685,18826,-5339,-9685,17944,-5945,-9685,16955,-6388,-9685,15884,-6659,-9685,14756,-6750,-9685,13600,-6659,-9685,12444,-6388,-9685,11316,-5945,-9685,10245,-5339,-9685,9256,-4586,-9685,8374,-3704,-9685,7621,-2715,-9685,7015,-1644,-9685,6572,-516,-9685,6301,640,-9685,6210,1796,-9685,6301,2924,-9685,6572,3995,-9685,7015,4984,-9685,7621,5866,-9685,8374,6619,-9685,9256,7225,-9685,10245,7668,-9685,11316,7939,-9685,12444,8030,-10315,13600,7939,-10315,14756,7668,-10315,15884,7225,-10315,16955,6619,-10315,17944,5866,-10315,18826,4984,-10315,19579,3995,-10315,20185,2924,-10315,20628,1796,-10315,20899,640,-10315,20990,-516,-10315,20899,-1644,-10315,20628,-2715,-10315,20185,-3704,-10315,19579,-4586,-10315,18826,-5339,-10315,17944,-5945,-10315,16955,-6388,-10315,15884,-6659,-10315,14756,-6750,-10315,13600,-6659,-10315,12444,-6388,-10315,11316,-5945,-10315,10245,-5339,-10315,9256,-4586,-10315,8374,-3704,-10315,7621,-2715,-10315,7015,-1644,-10315,6572,-516,-10315,6301,640,-10315,6210,1796,-10315,6301,2924,-10315,6572,3995,-10315,7015,4984,-10315,7621,5866,-10315,8374,6619,-10315,9256,7225,-10315,10245,7668,-10315,11316,7939,-10315,12444,7910,-10230,13600,7820,-10230,14737,7554,-10230,15847,7118,-10230,16901,6522,-10230,17873,5781,-10230,18741,4913,-10230,19482,3941,-10230,20078,2887,-10230,20514,1777,-10230,20780,640,-10230,20870,-497,-10230,20780,-1607,-10230,20514,-2661,-10230,20078,-3633,-10230,19482,-4501,-10230,18741,-5242,-10230,17873,-5838,-10230,16901,-6274,-10230,15847,-6540,-10230,14737,-6630,-10230,13600,-6540,-10230,12463,-6274,-10230,11353,-5838,-10230,10299,-5242,-10230,9327,-4501,-10230,8459,-3633,-10230,7718,-2661,-10230,7122,-1607,-10230,6686,-497,-10230,6420,640,-10230,6330,1777,-10230,6420,2887,-10230,6686,3941,-10230,7122,4913,-10230,7718,5781,-10230,8459,6522,-10230,9327,7118,-10230,10299,7554,-10230,11353,7820,-10230,12463,7910,-11170,13600,7820,-11170,14737,7554,-11170,15847,7118,-11170,16901,6522,-11170,17873,5781,-11170,18741,4913,-11170,19482,3941,-11170,20078,2887,-11170,20514,1777,-11170,20780,640,-11170,20870,-497,-11170,20780,-1607,-11170,20514,-2661,-11170,20078,-3633,-11170,19482,-4501,-11170,18741,-5242,-11170,17873,-5838,-11170,16901,-6274,-11170,15847,-6540,-11170,14737,-6630,-11170,13600,-6540,-11170,12463,-6274,-11170,11353,-5838,-11170,10299,-5242,-11170,9327,-4501,-11170,8459,-3633,-11170,7718,-2661,-11170,7122,-1607,-11170,6686,-497,-11170,6420,640,-11170,6330,1777,-11170,6420,2887,-11170,6686,3941,-11170,7122,4913,-11170,7718,5781,-11170,8459,6522,-11170,9327,7118,-11170,10299,7554,-11170,11353,7820,-11170,12463,7650,-11125,13600,7564,-11125,14697,7307,-11125,15766,6886,-11125,16782,6311,-11125,17720,5597,-11125,18557,4760,-11125,19271,3822,-11125,19846,2806,-11125,20267,1737,-11125,20524,640,-11125,20610,-457,-11125,20524,-1526,-11125,20267,-2542,-11125,19846,-3480,-11125,19271,-4317,-11125,18557,-5031,-11125,17720,-5606,-11125,16782,-6027,-11125,15766,-6284,-11125,14697,-6370,-11125,13600,-6284,-11125,12503,-6027,-11125,11434,-5606,-11125,10418,-5031,-11125,9480,-4317,-11125,8643,-3480,-11125,7929,-2542,-11125,7354,-1526,-11125,6933,-457,-11125,6676,640,-11125,6590,1737,-11125,6676,2806,-11125,6933,3822,-11125,7354,4760,-11125,7929,5597,-11125,8643,6311,-11125,9480,6886,-11125,10418,7307,-11125,11434,7564,-11125,12503,7650,-11635,13600,7564,-11635,14697,7307,-11635,15766,6886,-11635,16782,6311,-11635,17720,5597,-11635,18557,4760,-11635,19271,3822,-11635,19846,2806,-11635,20267,1737,-11635,20524,640,-11635,20610,-457,-11635,20524,-1526,-11635,20267,-2542,-11635,19846,-3480,-11635,19271,-4317,-11635,18557,-5031,-11635,17720,-5606,-11635,16782,-6027,-11635,15766,-6284,-11635,14697,-6370,-11635,13600,-6284,-11635,12503,-6027,-11635,11434,-5606,-11635,10418,-5031,-11635,9480,-4317,-11635,8643,-3480,-11635,7929,-2542,-11635,7354,-1526,-11635,6933,-457,-11635,6676,640,-11635,6590,1737,-11635,6676,2806,-11635,6933,3822,-11635,7354,4760,-11635,7929,5597,-11635,8643,6311,-11635,9480,6886,-11635,10418,7307,-11635,11434,7564,-11635,12503,7110,-11485,13600,7030,-11485,14612,6793,-11485,15599,6405,-11485,16537,5874,-11485,17403,5215,-11485,18175,4443,-11485,18834,3577,-11485,19365,2639,-11485,19753,1652,-11485,19990,640,-11485,20070,-372,-11485,19990,-1359,-11485,19753,-2297,-11485,19365,-3163,-11485,18834,-3935,-11485,18175,-4594,-11485,17403,-5125,-11485,16537,-5513,-11485,15599,-5750,-11485,14612,-5830,-11485,13600,-5750,-11485,12588,-5513,-11485,11601,-5125,-11485,10663,-4594,-11485,9797,-3935,-11485,9025,-3163,-11485,8366,-2297,-11485,7835,-1359,-11485,7447,-372,-11485,7210,640,-11485,7130,1652,-11485,7210,2639,-11485,7447,3577,-11485,7835,4443,-11485,8366,5215,-11485,9025,5874,-11485,9797,6405,-11485,10663,6793,-11485,11601,7030,-11485,12588,7110,-12035,13600,7030,-12035,14612,6793,-12035,15599,6405,-12035,16537,5874,-12035,17403,5215,-12035,18175,4443,-12035,18834,3577,-12035,19365,2639,-12035,19753,1652,-12035,19990,640,-12035,20070,-372,-12035,19990,-1359,-12035,19753,-2297,-12035,19365,-3163,-12035,18834,-3935,-12035,18175,-4594,-12035,17403,-5125,-12035,16537,-5513,-12035,15599,-5750,-12035,14612,-5830,-12035,13600,-5750,-12035,12588,-5513,-12035,11601,-5125,-12035,10663,-4594,-12035,9797,-3935,-12035,9025,-3163,-12035,8366,-2297,-12035,7835,-1359,-12035,7447,-372,-12035,7210,640,-12035,7130,1652,-12035,7210,2639,-12035,7447,3577,-12035,7835,4443,-12035,8366,5215,-12035,9025,5874,-12035,9797,6405,-12035,10663,6793,-12035,11601,7030,-12035,12588,6110,-11990,13600,6043,-11990,14456,5842,-11990,15290,5514,-11990,16083,5065,-11990,16815,4508,-11990,17468,3855,-11990,18025,3123,-11990,18474,2330,-11990,18802,1496,-11990,19003,640,-11990,19070,-216,-11990,19003,-1050,-11990,18802,-1843,-11990,18474,-2575,-11990,18025,-3228,-11990,17468,-3785,-11990,16815,-4234,-11990,16083,-4562,-11990,15290,-4763,-11990,14456,-4830,-11990,13600,-4763,-11990,12744,-4562,-11990,11910,-4234,-11990,11117,-3785,-11990,10385,-3228,-11990,9732,-2575,-11990,9175,-1843,-11990,8726,-1050,-11990,8398,-216,-11990,8197,640,-11990,8130,1496,-11990,8197,2330,-11990,8398,3123,-11990,8726,3855,-11990,9175,4508,-11990,9732,5065,-11990,10385,5514,-11990,11117,5842,-11990,11910,6043,-11990,12744,6110,-12210,13600,6043,-12210,14456,5842,-12210,15290,5514,-12210,16083,5065,-12210,16815,4508,-12210,17468,3855,-12210,18025,3123,-12210,18474,2330,-12210,18802,1496,-12210,19003,640,-12210,19070,-216,-12210,19003,-1050,-12210,18802,-1843,-12210,18474,-2575,-12210,18025,-3228,-12210,17468,-3785,-12210,16815,-4234,-12210,16083,-4562,-12210,15290,-4763,-12210,14456,-4830,-12210,13600,-4763,-12210,12744,-4562,-12210,11910,-4234,-12210,11117,-3785,-12210,10385,-3228,-12210,9732,-2575,-12210,9175,-1843,-12210,8726,-1050,-12210,8398,-216,-12210,8197,640,-12210,8130,1496,-12210,8197,2330,-12210,8398,3123,-12210,8726,3855,-12210,9175,4508,-12210,9732,5065,-12210,10385,5514,-12210,11117,5842,-12210,11910,6043,-12210,12744,5740,-12185,13600,5677,-12185,14398,5490,-12185,15176,5184,-12185,15915,4766,-12185,16598,4246,-12185,17206,3638,-12185,17726,2955,-12185,18144,2216,-12185,18450,1438,-12185,18637,640,-12185,18700,-158,-12185,18637,-936,-12185,18450,-1675,-12185,18144,-2358,-12185,17726,-2966,-12185,17206,-3486,-12185,16598,-3904,-12185,15915,-4210,-12185,15176,-4397,-12185,14398,-4460,-12185,13600,-4397,-12185,12802,-4210,-12185,12024,-3904,-12185,11285,-3486,-12185,10602,-2966,-12185,9994,-2358,-12185,9474,-1675,-12185,9056,-936,-12185,8750,-158,-12185,8563,640,-12185,8500,1438,-12185,8563,2216,-12185,8750,2955,-12185,9056,3638,-12185,9474,4246,-12185,9994,4766,-12185,10602,5184,-12185,11285,5490,-12185,12024,5677,-12185,12802,5740,-12415,13600,5677,-12415,14398,5490,-12415,15176,5184,-12415,15915,4766,-12415,16598,4246,-12415,17206,3638,-12415,17726,2955,-12415,18144,2216,-12415,18450,1438,-12415,18637,640,-12415,18700,-158,-12415,18637,-936,-12415,18450,-1675,-12415,18144,-2358,-12415,17726,-2966,-12415,17206,-3486,-12415,16598,-3904,-12415,15915,-4210,-12415,15176,-4397,-12415,14398,-4460,-12415,13600,-4397,-12415,12802,-4210,-12415,12024,-3904,-12415,11285,-3486,-12415,10602,-2966,-12415,9994,-2358,-12415,9474,-1675,-12415,9056,-936,-12415,8750,-158,-12415,8563,640,-12415,8500,1438,-12415,8563,2216,-12415,8750,2955,-12415,9056,3638,-12415,9474,4246,-12415,9994,4766,-12415,10602,5184,-12415,11285,5490,-12415,12024,5677,-12415,12802,5160,-12385,13600,5104,-12385,14307,4939,-12385,14997,4667,-12385,15652,4297,-12385,16257,3836,-12385,16796,3297,-12385,17257,2692,-12385,17627,2037,-12385,17899,1347,-12385,18064,640,-12385,18120,-67,-12385,18064,-757,-12385,17899,-1412,-12385,17627,-2017,-12385,17257,-2556,-12385,16796,-3017,-12385,16257,-3387,-12385,15652,-3659,-12385,14997,-3824,-12385,14307,-3880,-12385,13600,-3824,-12385,12893,-3659,-12385,12203,-3387,-12385,11548,-3017,-12385,10943,-2556,-12385,10404,-2017,-12385,9943,-1412,-12385,9573,-757,-12385,9301,-67,-12385,9136,640,-12385,9080,1347,-12385,9136,2037,-12385,9301,2692,-12385,9573,3297,-12385,9943,3836,-12385,10404,4297,-12385,10943,4667,-12385,11548,4939,-12385,12203,5104,-12385,12893,5160,-12635,13600,5104,-12635,14307,4939,-12635,14997,4667,-12635,15652,4297,-12635,16257,3836,-12635,16796,3297,-12635,17257,2692,-12635,17627,2037,-12635,17899,1347,-12635,18064,640,-12635,18120,-67,-12635,18064,-757,-12635,17899,-1412,-12635,17627,-2017,-12635,17257,-2556,-12635,16796,-3017,-12635,16257,-3387,-12635,15652,-3659,-12635,14997,-3824,-12635,14307,-3880,-12635,13600,-3824,-12635,12893,-3659,-12635,12203,-3387,-12635,11548,-3017,-12635,10943,-2556,-12635,10404,-2017,-12635,9943,-1412,-12635,9573,-757,-12635,9301,-67,-12635,9136,640,-12635,9080,1347,-12635,9136,2037,-12635,9301,2692,-12635,9573,3297,-12635,9943,3836,-12635,10404,4297,-12635,10943,4667,-12635,11548,4939,-12635,12203,5104,-12635,12893,4930,-12565,13600,4877,-12565,14271,4720,-12565,14926,4462,-12565,15548,4111,-12565,16122,3673,-12565,16633,3162,-12565,17071,2588,-12565,17422,1966,-12565,17680,1311,-12565,17837,640,-12565,17890,-31,-12565,17837,-686,-12565,17680,-1308,-12565,17422,-1882,-12565,17071,-2393,-12565,16633,-2831,-12565,16122,-3182,-12565,15548,-3440,-12565,14926,-3597,-12565,14271,-3650,-12565,13600,-3597,-12565,12929,-3440,-12565,12274,-3182,-12565,11652,-2831,-12565,11078,-2393,-12565,10567,-1882,-12565,10129,-1308,-12565,9778,-686,-12565,9520,-31,-12565,9363,640,-12565,9310,1311,-12565,9363,1966,-12565,9520,2588,-12565,9778,3162,-12565,10129,3673,-12565,10567,4111,-12565,11078,4462,-12565,11652,4720,-12565,12274,4877,-12565,12929,4930,-12775,13600,4877,-12775,14271,4720,-12775,14926,4462,-12775,15548,4111,-12775,16122,3673,-12775,16633,3162,-12775,17071,2588,-12775,17422,1966,-12775,17680,1311,-12775,17837,640,-12775,17890,-31,-12775,17837,-686,-12775,17680,-1308,-12775,17422,-1882,-12775,17071,-2393,-12775,16633,-2831,-12775,16122,-3182,-12775,15548,-3440,-12775,14926,-3597,-12775,14271,-3650,-12775,13600,-3597,-12775,12929,-3440,-12775,12274,-3182,-12775,11652,-2831,-12775,11078,-2393,-12775,10567,-1882,-12775,10129,-1308,-12775,9778,-686,-12775,9520,-31,-12775,9363,640,-12775,9310,1311,-12775,9363,1966,-12775,9520,2588,-12775,9778,3162,-12775,10129,3673,-12775,10567,4111,-12775,11078,4462,-12775,11652,4720,-12775,12274,4877,-12775,12929,3990,-12735,13600,3949,-12735,14124,3826,-12735,14635,3625,-12735,15121,3350,-12735,15569,3009,-12735,15969,2609,-12735,16310,2161,-12735,16585,1675,-12735,16786,1164,-12735,16909,640,-12735,16950,116,-12735,16909,-395,-12735,16786,-881,-12735,16585,-1329,-12735,16310,-1729,-12735,15969,-2070,-12735,15569,-2345,-12735,15121,-2546,-12735,14635,-2669,-12735,14124,-2710,-12735,13600,-2669,-12735,13076,-2546,-12735,12565,-2345,-12735,12079,-2070,-12735,11631,-1729,-12735,11231,-1329,-12735,10890,-881,-12735,10615,-395,-12735,10414,116,-12735,10291,640,-12735,10250,1164,-12735,10291,1675,-12735,10414,2161,-12735,10615,2609,-12735,10890,3009,-12735,11231,3350,-12735,11631,3625,-12735,12079,3826,-12735,12565,3949,-12735,13076,3990,-12885,13600,3949,-12885,14124,3826,-12885,14635,3625,-12885,15121,3350,-12885,15569,3009,-12885,15969,2609,-12885,16310,2161,-12885,16585,1675,-12885,16786,1164,-12885,16909,640,-12885,16950,116,-12885,16909,-395,-12885,16786,-881,-12885,16585,-1329,-12885,16310,-1729,-12885,15969,-2070,-12885,15569,-2345,-12885,15121,-2546,-12885,14635,-2669,-12885,14124,-2710,-12885,13600,-2669,-12885,13076,-2546,-12885,12565,-2345,-12885,12079,-2070,-12885,11631,-1729,-12885,11231,-1329,-12885,10890,-881,-12885,10615,-395,-12885,10414,116,-12885,10291,640,-12885,10250,1164,-12885,10291,1675,-12885,10414,2161,-12885,10615,2609,-12885,10890,3009,-12885,11231,3350,-12885,11631,3625,-12885,12079,3826,-12885,12565,3949,-12885,13076,3070,-12860,13600,3040,-12860,13980,2951,-12860,14351,2805,-12860,14703,2606,-12860,15028,2358,-12860,15318,2068,-12860,15566,1743,-12860,15765,1391,-12860,15911,1020,-12860,16000,640,-12860,16030,260,-12860,16000,-111,-12860,15911,-463,-12860,15765,-788,-12860,15566,-1078,-12860,15318,-1326,-12860,15028,-1525,-12860,14703,-1671,-12860,14351,-1760,-12860,13980,-1790,-12860,13600,-1760,-12860,13220,-1671,-12860,12849,-1525,-12860,12497,-1326,-12860,12172,-1078,-12860,11882,-788,-12860,11634,-463,-12860,11435,-111,-12860,11289,260,-12860,11200,640,-12860,11170,1020,-12860,11200,1391,-12860,11289,1743,-12860,11435,2068,-12860,11634,2358,-12860,11882,2606,-12860,12172,2805,-12860,12497,2951,-12860,12849,3040,-12860,13220,3070,-13040,13600,3040,-13040,13980,2951,-13040,14351,2805,-13040,14703,2606,-13040,15028,2358,-13040,15318,2068,-13040,15566,1743,-13040,15765,1391,-13040,15911,1020,-13040,16000,640,-13040,16030,260,-13040,16000,-111,-13040,15911,-463,-13040,15765,-788,-13040,15566,-1078,-13040,15318,-1326,-13040,15028,-1525,-13040,14703,-1671,-13040,14351,-1760,-13040,13980,-1790,-13040,13600,-1760,-13040,13220,-1671,-13040,12849,-1525,-13040,12497,-1326,-13040,12172,-1078,-13040,11882,-788,-13040,11634,-463,-13040,11435,-111,-13040,11289,260,-13040,11200,640,-13040,11170,1020,-13040,11200,1391,-13040,11289,1743,-13040,11435,2068,-13040,11634,2358,-13040,11882,2606,-13040,12172,2805,-13040,12497,2951,-13040,12849,3040,-13040,13220,455,-8895,20815,455,-8895,21045,455,-7625,20815,455,-7625,21045,825,-8895,20815,825,-8895,21045,825,-7625,20815,825,-7625,21045,545,-12130,19265,545,-12130,19755,545,-12030,19265,545,-12030,19755,735,-12130,19265,735,-12130,19755,735,-12030,19265,735,-12030,19755,1959,-8895,20696,2007,-8895,20921,1959,-7625,20696,2007,-7625,20921,2321,-8895,20619,2369,-8895,20844,2321,-7625,20619,2369,-7625,20844,3406,-8895,20266,3499,-8895,20477,3406,-7625,20266,3499,-7625,20477,3744,-8895,20116,3837,-8895,20326,3744,-7625,20116,3837,-7625,20326,2857,-12130,18814,3057,-12130,19262,2857,-12030,18814,3057,-12030,19262,3031,-12130,18737,3230,-12130,19184,3031,-12030,18737,3230,-12030,19184,4731,-8895,19546,4866,-8895,19732,4731,-7625,19546,4866,-7625,19732,5031,-8895,19328,5166,-8895,19514,5031,-7625,19328,5166,-7625,19514,5878,-8895,18565,6049,-8895,18719,5878,-7625,18565,6049,-7625,18719,6126,-8895,18290,6297,-8895,18444,6126,-7625,18290,6297,-7625,18444,4786,-12130,17461,5150,-12130,17789,4786,-12030,17461,5150,-12030,17789,4913,-12130,17320,5278,-12130,17648,4913,-12030,17320,5278,-12030,17648,6796,-8895,17368,6995,-8895,17483,6796,-7625,17368,6995,-7625,17483,6981,-8895,17047,7180,-8895,17162,6981,-7625,17047,7180,-7625,17162,7445,-8895,16006,7663,-8895,16077,7445,-7625,16006,7663,-7625,16077,7559,-8895,15654,7778,-8895,15725,7559,-7625,15654,7778,-7625,15725,5998,-12130,15441,6464,-12130,15592,5998,-12030,15441,6464,-12030,15592,6057,-12130,15260,6523,-12130,15412,6057,-12030,15260,6523,-12030,15412,7796,-8895,14538,8025,-8895,14562,7796,-7625,14538,8025,-7625,14562,7835,-8895,14170,8064,-8895,14194,7835,-7625,14170,8064,-7625,14194,7835,-8895,13030,8064,-8895,13006,7835,-7625,13030,8064,-7625,13006,7796,-8895,12662,8025,-8895,12638,7796,-7625,12662,8025,-7625,12638,6284,-12130,13102,6771,-12130,13051,6284,-12030,13102,6771,-12030,13051,6264,-12130,12913,6751,-12130,12862,6264,-12030,12913,6751,-12030,12862,7559,-8895,11546,7778,-8895,11475,7559,-7625,11546,7778,-7625,11475,7445,-8895,11194,7663,-8895,11123,7445,-7625,11194,7663,-7625,11123,6981,-8895,10153,7180,-8895,10038,6981,-7625,10153,7180,-7625,10038,6796,-8895,9832,6995,-8895,9717,6796,-7625,9832,6995,-7625,9717,5594,-12130,10850,6018,-12130,10605,5594,-12030,10850,6018,-12030,10605,5499,-12130,10685,5923,-12130,10440,5499,-12030,10685,5923,-12030,10440,6126,-8895,8910,6297,-8895,8756,6126,-7625,8910,6297,-7625,8756,5878,-8895,8635,6049,-8895,8481,5878,-7625,8635,6049,-7625,8481,5031,-8895,7872,5166,-8895,7686,5031,-7625,7872,5166,-7625,7686,4731,-8895,7654,4866,-8895,7468,4731,-7625,7654,4866,-7625,7468,4047,-12130,9073,4335,-12130,8676,4047,-12030,9073,4335,-12030,8676,3893,-12130,8961,4181,-12130,8565,3893,-12030,8961,4181,-12030,8565,3744,-8895,7084,3837,-8895,6874,3744,-7625,7084,3837,-7625,6874,3406,-8895,6934,3499,-8895,6723,3406,-7625,6934,3499,-7625,6723,2321,-8895,6581,2369,-8895,6356,2321,-7625,6581,2369,-7625,6356,1959,-8895,6504,2007,-8895,6279,1959,-7625,6504,2007,-7625,6279,1911,-12130,8079,2013,-12130,7599,1911,-12030,8079,2013,-12030,7599,1725,-12130,8039,1827,-12130,7560,1725,-12030,8039,1827,-12030,7560,825,-8895,6385,825,-8895,6155,825,-7625,6385,825,-7625,6155,455,-8895,6385,455,-8895,6155,455,-7625,6385,455,-7625,6155,-679,-8895,6504,-727,-8895,6279,-679,-7625,6504,-727,-7625,6279,-1041,-8895,6581,-1089,-8895,6356,-1041,-7625,6581,-1089,-7625,6356,-445,-12130,8039,-547,-12130,7560,-445,-12030,8039,-547,-12030,7560,-631,-12130,8079,-733,-12130,7599,-631,-12030,8079,-733,-12030,7599,-2126,-8895,6934,-2219,-8895,6723,-2126,-7625,6934,-2219,-7625,6723,-2464,-8895,7084,-2557,-8895,6874,-2464,-7625,7084,-2557,-7625,6874,-3451,-8895,7654,-3586,-8895,7468,-3451,-7625,7654,-3586,-7625,7468,-3751,-8895,7872,-3886,-8895,7686,-3751,-7625,7872,-3886,-7625,7686,-2613,-12130,8961,-2901,-12130,8565,-2613,-12030,8961,-2901,-12030,8565,-2767,-12130,9073,-3055,-12130,8676,-2767,-12030,9073,-3055,-12030,8676,-4598,-8895,8635,-4769,-8895,8481,-4598,-7625,8635,-4769,-7625,8481,-4846,-8895,8910,-5017,-8895,8756,-4846,-7625,8910,-5017,-7625,8756,-5516,-8895,9832,-5715,-8895,9717,-5516,-7625,9832,-5715,-7625,9717,-5701,-8895,10153,-5900,-8895,10038,-5701,-7625,10153,-5900,-7625,10038,-4219,-12130,10685,-4643,-12130,10440,-4219,-12030,10685,-4643,-12030,10440,-4314,-12130,10850,-4738,-12130,10605,-4314,-12030,10850,-4738,-12030,10605,-6165,-8895,11194,-6383,-8895,11123,-6165,-7625,11194,-6383,-7625,11123,-6279,-8895,11546,-6498,-8895,11475,-6279,-7625,11546,-6498,-7625,11475,-6516,-8895,12662,-6745,-8895,12638,-6516,-7625,12662,-6745,-7625,12638,-6555,-8895,13030,-6784,-8895,13006,-6555,-7625,13030,-6784,-7625,13006,-4984,-12130,12913,-5471,-12130,12862,-4984,-12030,12913,-5471,-12030,12862,-5004,-12130,13102,-5491,-12130,13051,-5004,-12030,13102,-5491,-12030,13051,-6555,-8895,14170,-6784,-8895,14194,-6555,-7625,14170,-6784,-7625,14194,-6516,-8895,14538,-6745,-8895,14562,-6516,-7625,14538,-6745,-7625,14562,-6279,-8895,15654,-6498,-8895,15725,-6279,-7625,15654,-6498,-7625,15725,-6165,-8895,16006,-6383,-8895,16077,-6165,-7625,16006,-6383,-7625,16077,-4777,-12130,15260,-5243,-12130,15412,-4777,-12030,15260,-5243,-12030,15412,-4718,-12130,15441,-5184,-12130,15592,-4718,-12030,15441,-5184,-12030,15592,-5701,-8895,17047,-5900,-8895,17162,-5701,-7625,17047,-5900,-7625,17162,-5516,-8895,17368,-5715,-8895,17483,-5516,-7625,17368,-5715,-7625,17483,-4846,-8895,18290,-5017,-8895,18444,-4846,-7625,18290,-5017,-7625,18444,-4598,-8895,18565,-4769,-8895,18719,-4598,-7625,18565,-4769,-7625,18719,-3633,-12130,17320,-3998,-12130,17648,-3633,-12030,17320,-3998,-12030,17648,-3506,-12130,17461,-3870,-12130,17789,-3506,-12030,17461,-3870,-12030,17789,-3751,-8895,19328,-3886,-8895,19514,-3751,-7625,19328,-3886,-7625,19514,-3451,-8895,19546,-3586,-8895,19732,-3451,-7625,19546,-3586,-7625,19732,-2464,-8895,20116,-2557,-8895,20326,-2464,-7625,20116,-2557,-7625,20326,-2126,-8895,20266,-2219,-8895,20477,-2126,-7625,20266,-2219,-7625,20477,-1751,-12130,18737,-1950,-12130,19184,-1751,-12030,18737,-1950,-12030,19184,-1577,-12130,18814,-1777,-12130,19262,-1577,-12030,18814,-1777,-12030,19262,-1041,-8895,20619,-1089,-8895,20844,-1041,-7625,20619,-1089,-7625,20844,-679,-8895,20696,-727,-8895,20921,-679,-7625,20696,-727,-7625,20921,30,-13100,15640,-58,-13100,15869,-307,-13100,16063,-680,-13100,16192,-1120,-13100,16238,-1560,-13100,16192,-1933,-13100,16063,-2182,-13100,15869,-2270,-13100,15640,-2182,-13100,15411,-1933,-13100,15217,-1560,-13100,15088,-1120,-13100,15042,-680,-13100,15088,-307,-13100,15217,-58,-13100,15411,30,-13260,15640,-58,-13260,15869,-307,-13260,16063,-680,-13260,16192,-1120,-13260,16238,-1560,-13260,16192,-1933,-13260,16063,-2182,-13260,15869,-2270,-13260,15640,-2182,-13260,15411,-1933,-13260,15217,-1560,-13260,15088,-1120,-13260,15042,-680,-13260,15088,-307,-13260,15217,-58,-13260,15411,310,-13120,16760,258,-13120,16955,115,-13120,17098,-80,-13120,17150,-275,-13120,17098,-418,-13120,16955,-470,-13120,16760,-418,-13120,16565,-275,-13120,16422,-80,-13120,16370,115,-13120,16422,258,-13120,16565,310,-13280,16760,258,-13280,16955,115,-13280,17098,-80,-13280,17150,-275,-13280,17098,-418,-13280,16955,-470,-13280,16760,-418,-13280,16565,-275,-13280,16422,-80,-13280,16370,115,-13280,16422,258,-13280,16565,3440,-13050,12160,3354,-13050,12397,3120,-13050,12570,2800,-13050,12634,2480,-13050,12570,2246,-13050,12397,2160,-13050,12160,2246,-13050,11923,2480,-13050,11750,2800,-13050,11686,3120,-13050,11750,3354,-13050,11923,3440,-13210,12160,3354,-13210,12397,3120,-13210,12570,2800,-13210,12634,2480,-13210,12570,2246,-13210,12397,2160,-13210,12160,2246,-13210,11923,2480,-13210,11750,2800,-13210,11686,3120,-13210,11750,3354,-13210,11923],[8,4,1,5,4,0,8,4,2,6,5,1,8,4,3,7,6,2,8,4,5,9,8,4,8,4,6,10,9,5,8,4,7,11,10,6,8,4,9,13,12,8,8,4,10,14,13,9,8,4,11,15,14,10,8,4,16,20,21,17,8,4,17,21,22,18,8,4,18,22,23,19,8,4,20,24,25,21,8,4,21,25,26,22,8,4,22,26,27,23,8,4,24,28,29,25,8,4,25,29,30,26,8,4,26,30,31,27,8,4,32,34,1,0,8,4,33,35,34,32,8,4,16,17,35,33,8,4,34,36,2,1,8,4,35,37,36,34,8,4,17,18,37,35,8,4,36,38,3,2,8,4,37,39,38,36,8,4,18,19,39,37,8,4,12,13,42,40,8,4,40,42,43,41,8,4,41,43,29,28,8,4,13,14,44,42,8,4,42,44,45,43,8,4,43,45,30,29,8,4,14,15,46,44,8,4,44,46,47,45,8,4,45,47,31,30,8,4,4,48,32,0,8,4,8,49,48,4,8,4,12,40,49,8,8,4,48,50,33,32,8,4,49,51,50,48,8,4,40,41,51,49,8,4,50,20,16,33,8,4,51,24,20,50,8,4,41,28,24,51,8,4,3,38,52,7,8,4,7,52,53,11,8,4,11,53,46,15,8,4,38,39,54,52,8,4,52,54,55,53,8,4,53,55,47,46,8,4,39,19,23,54,8,4,54,23,27,55,8,4,55,27,31,47,3,4,57,61,60,56,3,4,58,62,61,57,3,4,59,63,62,58,3,4,61,65,64,60,3,4,62,66,65,61,3,4,63,67,66,62,3,4,65,69,68,64,3,4,66,70,69,65,3,4,67,71,70,66,3,4,72,76,77,73,3,4,73,77,78,74,3,4,74,78,79,75,3,4,76,80,81,77,3,4,77,81,82,78,3,4,78,82,83,79,3,4,80,84,85,81,3,4,81,85,86,82,3,4,82,86,87,83,3,4,88,90,57,56,3,4,89,91,90,88,3,4,72,73,91,89,3,4,90,92,58,57,3,4,91,93,92,90,3,4,73,74,93,91,3,4,92,94,59,58,3,4,93,95,94,92,3,4,74,75,95,93,3,4,68,69,98,96,3,4,96,98,99,97,3,4,97,99,85,84,3,4,69,70,100,98,3,4,98,100,101,99,3,4,99,101,86,85,3,4,70,71,102,100,3,4,100,102,103,101,3,4,101,103,87,86,3,4,60,104,88,56,3,4,64,105,104,60,3,4,68,96,105,64,3,4,104,106,89,88,3,4,105,107,106,104,3,4,96,97,107,105,3,4,106,76,72,89,3,4,107,80,76,106,3,4,97,84,80,107,3,4,59,94,108,63,3,4,63,108,109,67,3,4,67,109,102,71,3,4,94,95,110,108,3,4,108,110,111,109,3,4,109,111,103,102,3,4,95,75,79,110,3,4,110,79,83,111,3,4,111,83,87,103,0,4,113,117,116,112,0,4,114,118,117,113,0,4,115,119,118,114,0,4,117,121,120,116,0,4,118,122,121,117,0,4,119,123,122,118,0,4,121,125,124,120,0,4,122,126,125,121,0,4,123,127,126,122,0,4,128,132,133,129,0,4,129,133,134,130,0,4,130,134,135,131,0,4,132,136,137,133,0,4,133,137,138,134,0,4,134,138,139,135,0,4,136,140,141,137,0,4,137,141,142,138,0,4,138,142,143,139,0,4,144,146,113,112,0,4,145,147,146,144,0,4,128,129,147,145,0,4,146,148,114,113,0,4,147,149,148,146,0,4,129,130,149,147,0,4,148,150,115,114,0,4,149,151,150,148,0,4,130,131,151,149,0,4,124,125,154,152,0,4,152,154,155,153,0,4,153,155,141,140,0,4,125,126,156,154,0,4,154,156,157,155,0,4,155,157,142,141,0,4,126,127,158,156,0,4,156,158,159,157,0,4,157,159,143,142,0,4,116,160,144,112,0,4,120,161,160,116,0,4,124,152,161,120,0,4,160,162,145,144,0,4,161,163,162,160,0,4,152,153,163,161,0,4,162,132,128,145,0,4,163,136,132,162,0,4,153,140,136,163,0,4,115,150,164,119,0,4,119,164,165,123,0,4,123,165,158,127,0,4,150,151,166,164,0,4,164,166,167,165,0,4,165,167,159,158,0,4,151,131,135,166,0,4,166,135,139,167,0,4,167,139,143,159,3,4,169,173,172,168,3,4,170,174,173,169,3,4,171,175,174,170,3,4,173,177,176,172,3,4,174,178,177,173,3,4,175,179,178,174,3,4,177,181,180,176,3,4,178,182,181,177,3,4,179,183,182,178,3,4,184,188,189,185,3,4,185,189,190,186,3,4,186,190,191,187,3,4,188,192,193,189,3,4,189,193,194,190,3,4,190,194,195,191,3,4,192,196,197,193,3,4,193,197,198,194,3,4,194,198,199,195,3,4,200,202,169,168,3,4,201,203,202,200,3,4,184,185,203,201,3,4,202,204,170,169,3,4,203,205,204,202,3,4,185,186,205,203,3,4,204,206,171,170,3,4,205,207,206,204,3,4,186,187,207,205,3,4,180,181,210,208,3,4,208,210,211,209,3,4,209,211,197,196,3,4,181,182,212,210,3,4,210,212,213,211,3,4,211,213,198,197,3,4,182,183,214,212,3,4,212,214,215,213,3,4,213,215,199,198,3,4,172,216,200,168,3,4,176,217,216,172,3,4,180,208,217,176,3,4,216,218,201,200,3,4,217,219,218,216,3,4,208,209,219,217,3,4,218,188,184,201,3,4,219,192,188,218,3,4,209,196,192,219,3,4,171,206,220,175,3,4,175,220,221,179,3,4,179,221,214,183,3,4,206,207,222,220,3,4,220,222,223,221,3,4,221,223,215,214,3,4,207,187,191,222,3,4,222,191,195,223,3,4,223,195,199,215,0,4,225,229,228,224,0,4,226,230,229,225,0,4,227,231,230,226,0,4,229,233,232,228,0,4,230,234,233,229,0,4,231,235,234,230,0,4,233,237,236,232,0,4,234,238,237,233,0,4,235,239,238,234,0,4,240,244,245,241,0,4,241,245,246,242,0,4,242,246,247,243,0,4,244,248,249,245,0,4,245,249,250,246,0,4,246,250,251,247,0,4,248,252,253,249,0,4,249,253,254,250,0,4,250,254,255,251,0,4,256,258,225,224,0,4,257,259,258,256,0,4,240,241,259,257,0,4,258,260,226,225,0,4,259,261,260,258,0,4,241,242,261,259,0,4,260,262,227,226,0,4,261,263,262,260,0,4,242,243,263,261,0,4,236,237,266,264,0,4,264,266,267,265,0,4,265,267,253,252,0,4,237,238,268,266,0,4,266,268,269,267,0,4,267,269,254,253,0,4,238,239,270,268,0,4,268,270,271,269,0,4,269,271,255,254,0,4,228,272,256,224,0,4,232,273,272,228,0,4,236,264,273,232,0,4,272,274,257,256,0,4,273,275,274,272,0,4,264,265,275,273,0,4,274,244,240,257,0,4,275,248,244,274,0,4,265,252,248,275,0,4,227,262,276,231,0,4,231,276,277,235,0,4,235,277,270,239,0,4,262,263,278,276,0,4,276,278,279,277,0,4,277,279,271,270,0,4,263,243,247,278,0,4,278,247,251,279,0,4,279,251,255,271,2,4,281,285,284,280,2,4,282,286,285,281,2,4,283,287,286,282,2,4,285,289,288,284,2,4,286,290,289,285,2,4,287,291,290,286,2,4,289,293,292,288,2,4,290,294,293,289,2,4,291,295,294,290,2,4,296,300,301,297,2,4,297,301,302,298,2,4,298,302,303,299,2,4,300,304,305,301,2,4,301,305,306,302,2,4,302,306,307,303,2,4,304,308,309,305,2,4,305,309,310,306,2,4,306,310,311,307,2,4,312,314,281,280,2,4,313,315,314,312,2,4,296,297,315,313,2,4,314,316,282,281,2,4,315,317,316,314,2,4,297,298,317,315,2,4,316,318,283,282,2,4,317,319,318,316,2,4,298,299,319,317,2,4,292,293,322,320,2,4,320,322,323,321,2,4,321,323,309,308,2,4,293,294,324,322,2,4,322,324,325,323,2,4,323,325,310,309,2,4,294,295,326,324,2,4,324,326,327,325,2,4,325,327,311,310,2,4,284,328,312,280,2,4,288,329,328,284,2,4,292,320,329,288,2,4,328,330,313,312,2,4,329,331,330,328,2,4,320,321,331,329,2,4,330,300,296,313,2,4,331,304,300,330,2,4,321,308,304,331,2,4,283,318,332,287,2,4,287,332,333,291,2,4,291,333,326,295,2,4,318,319,334,332,2,4,332,334,335,333,2,4,333,335,327,326,2,4,319,299,303,334,2,4,334,303,307,335,2,4,335,307,311,327,3,4,337,341,340,336,3,4,338,342,341,337,3,4,339,343,342,338,3,4,341,345,344,340,3,4,342,346,345,341,3,4,343,347,346,342,3,4,345,349,348,344,3,4,346,350,349,345,3,4,347,351,350,346,3,4,352,356,357,353,3,4,353,357,358,354,3,4,354,358,359,355,3,4,356,360,361,357,3,4,357,361,362,358,3,4,358,362,363,359,3,4,360,364,365,361,3,4,361,365,366,362,3,4,362,366,367,363,3,4,368,370,337,336,3,4,369,371,370,368,3,4,352,353,371,369,3,4,370,372,338,337,3,4,371,373,372,370,3,4,353,354,373,371,3,4,372,374,339,338,3,4,373,375,374,372,3,4,354,355,375,373,3,4,348,349,378,376,3,4,376,378,379,377,3,4,377,379,365,364,3,4,349,350,380,378,3,4,378,380,381,379,3,4,379,381,366,365,3,4,350,351,382,380,3,4,380,382,383,381,3,4,381,383,367,366,3,4,340,384,368,336,3,4,344,385,384,340,3,4,348,376,385,344,3,4,384,386,369,368,3,4,385,387,386,384,3,4,376,377,387,385,3,4,386,356,352,369,3,4,387,360,356,386,3,4,377,364,360,387,3,4,339,374,388,343,3,4,343,388,389,347,3,4,347,389,382,351,3,4,374,375,390,388,3,4,388,390,391,389,3,4,389,391,383,382,3,4,375,355,359,390,3,4,390,359,363,391,3,4,391,363,367,383,0,4,393,397,396,392,0,4,394,398,397,393,0,4,395,399,398,394,0,4,397,401,400,396,0,4,398,402,401,397,0,4,399,403,402,398,0,4,401,405,404,400,0,4,402,406,405,401,0,4,403,407,406,402,0,4,408,412,413,409,0,4,409,413,414,410,0,4,410,414,415,411,0,4,412,416,417,413,0,4,413,417,418,414,0,4,414,418,419,415,0,4,416,420,421,417,0,4,417,421,422,418,0,4,418,422,423,419,0,4,424,426,393,392,0,4,425,427,426,424,0,4,408,409,427,425,0,4,426,428,394,393,0,4,427,429,428,426,0,4,409,410,429,427,0,4,428,430,395,394,0,4,429,431,430,428,0,4,410,411,431,429,0,4,404,405,434,432,0,4,432,434,435,433,0,4,433,435,421,420,0,4,405,406,436,434,0,4,434,436,437,435,0,4,435,437,422,421,0,4,406,407,438,436,0,4,436,438,439,437,0,4,437,439,423,422,0,4,396,440,424,392,0,4,400,441,440,396,0,4,404,432,441,400,0,4,440,442,425,424,0,4,441,443,442,440,0,4,432,433,443,441,0,4,442,412,408,425,0,4,443,416,412,442,0,4,433,420,416,443,0,4,395,430,444,399,0,4,399,444,445,403,0,4,403,445,438,407,0,4,430,431,446,444,0,4,444,446,447,445,0,4,445,447,439,438,0,4,431,411,415,446,0,4,446,415,419,447,0,4,447,419,423,439,10,4,449,453,452,448,10,4,450,454,453,449,10,4,451,455,454,450,10,4,453,457,456,452,10,4,454,458,457,453,10,4,455,459,458,454,10,4,457,461,460,456,10,4,458,462,461,457,10,4,459,463,462,458,10,4,464,468,469,465,10,4,465,469,470,466,10,4,466,470,471,467,10,4,468,472,473,469,10,4,469,473,474,470,10,4,470,474,475,471,10,4,472,476,477,473,10,4,473,477,478,474,10,4,474,478,479,475,10,4,480,482,449,448,10,4,481,483,482,480,10,4,464,465,483,481,10,4,482,484,450,449,10,4,483,485,484,482,10,4,465,466,485,483,10,4,484,486,451,450,10,4,485,487,486,484,10,4,466,467,487,485,10,4,460,461,490,488,10,4,488,490,491,489,10,4,489,491,477,476,10,4,461,462,492,490,10,4,490,492,493,491,10,4,491,493,478,477,10,4,462,463,494,492,10,4,492,494,495,493,10,4,493,495,479,478,10,4,452,496,480,448,10,4,456,497,496,452,10,4,460,488,497,456,10,4,496,498,481,480,10,4,497,499,498,496,10,4,488,489,499,497,10,4,498,468,464,481,10,4,499,472,468,498,10,4,489,476,472,499,10,4,451,486,500,455,10,4,455,500,501,459,10,4,459,501,494,463,10,4,486,487,502,500,10,4,500,502,503,501,10,4,501,503,495,494,10,4,487,467,471,502,10,4,502,471,475,503,10,4,503,475,479,495,5,4,504,505,529,528,5,4,505,506,530,529,5,4,506,507,531,530,5,4,507,508,532,531,5,4,508,509,533,532,5,4,509,510,534,533,5,4,510,511,535,534,5,4,511,512,536,535,5,4,512,513,537,536,5,4,513,514,538,537,5,4,514,515,539,538,5,4,515,516,540,539,5,4,516,517,541,540,5,4,517,518,542,541,5,4,518,519,543,542,5,4,519,520,544,543,5,4,520,521,545,544,5,4,521,522,546,545,5,4,522,523,547,546,5,4,523,524,548,547,5,4,524,525,549,548,5,4,525,526,550,549,5,4,526,527,551,550,5,4,527,504,528,551,5,24,527,526,525,524,523,522,521,520,519,518,517,516,515,514,513,512,511,510,509,508,507,506,505,504,5,24,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,0,4,552,553,577,576,0,4,553,554,578,577,0,4,554,555,579,578,0,4,555,556,580,579,0,4,556,557,581,580,0,4,557,558,582,581,0,4,558,559,583,582,0,4,559,560,584,583,0,4,560,561,585,584,0,4,561,562,586,585,0,4,562,563,587,586,0,4,563,564,588,587,0,4,564,565,589,588,0,4,565,566,590,589,0,4,566,567,591,590,0,4,567,568,592,591,0,4,568,569,593,592,0,4,569,570,594,593,0,4,570,571,595,594,0,4,571,572,596,595,0,4,572,573,597,596,0,4,573,574,598,597,0,4,574,575,599,598,0,4,575,552,576,599,0,24,575,574,573,572,571,570,569,568,567,566,565,564,563,562,561,560,559,558,557,556,555,554,553,552,0,24,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,9,4,600,601,625,624,9,4,601,602,626,625,9,4,602,603,627,626,9,4,603,604,628,627,9,4,604,605,629,628,9,4,605,606,630,629,9,4,606,607,631,630,9,4,607,608,632,631,9,4,608,609,633,632,9,4,609,610,634,633,9,4,610,611,635,634,9,4,611,612,636,635,9,4,612,613,637,636,9,4,613,614,638,637,9,4,614,615,639,638,9,4,615,616,640,639,9,4,616,617,641,640,9,4,617,618,642,641,9,4,618,619,643,642,9,4,619,620,644,643,9,4,620,621,645,644,9,4,621,622,646,645,9,4,622,623,647,646,9,4,623,600,624,647,9,24,623,622,621,620,619,618,617,616,615,614,613,612,611,610,609,608,607,606,605,604,603,602,601,600,9,24,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,2,4,648,649,655,654,2,4,649,650,656,655,2,4,650,651,657,656,2,4,651,652,658,657,2,4,652,653,659,658,2,4,653,648,654,659,2,6,653,652,651,650,649,648,2,6,654,655,656,657,658,659,2,4,660,661,667,666,2,4,661,662,668,667,2,4,662,663,669,668,2,4,663,664,670,669,2,4,664,665,671,670,2,4,665,660,666,671,2,6,665,664,663,662,661,660,2,6,666,667,668,669,670,671,2,4,672,673,679,678,2,4,673,674,680,679,2,4,674,675,681,680,2,4,675,676,682,681,2,4,676,677,683,682,2,4,677,672,678,683,2,6,677,676,675,674,673,672,2,6,678,679,680,681,682,683,2,4,684,685,691,690,2,4,685,686,692,691,2,4,686,687,693,692,2,4,687,688,694,693,2,4,688,689,695,694,2,4,689,684,690,695,2,6,689,688,687,686,685,684,2,6,690,691,692,693,694,695,2,4,696,697,703,702,2,4,697,698,704,703,2,4,698,699,705,704,2,4,699,700,706,705,2,4,700,701,707,706,2,4,701,696,702,707,2,6,701,700,699,698,697,696,2,6,702,703,704,705,706,707,2,4,708,709,715,714,2,4,709,710,716,715,2,4,710,711,717,716,2,4,711,712,718,717,2,4,712,713,719,718,2,4,713,708,714,719,2,6,713,712,711,710,709,708,2,6,714,715,716,717,718,719,2,4,720,721,727,726,2,4,721,722,728,727,2,4,722,723,729,728,2,4,723,724,730,729,2,4,724,725,731,730,2,4,725,720,726,731,2,6,725,724,723,722,721,720,2,6,726,727,728,729,730,731,2,4,732,733,739,738,2,4,733,734,740,739,2,4,734,735,741,740,2,4,735,736,742,741,2,4,736,737,743,742,2,4,737,732,738,743,2,6,737,736,735,734,733,732,2,6,738,739,740,741,742,743,2,4,744,745,751,750,2,4,745,746,752,751,2,4,746,747,753,752,2,4,747,748,754,753,2,4,748,749,755,754,2,4,749,744,750,755,2,6,749,748,747,746,745,744,2,6,750,751,752,753,754,755,2,4,756,757,763,762,2,4,757,758,764,763,2,4,758,759,765,764,2,4,759,760,766,765,2,4,760,761,767,766,2,4,761,756,762,767,2,6,761,760,759,758,757,756,2,6,762,763,764,765,766,767,2,4,768,769,775,774,2,4,769,770,776,775,2,4,770,771,777,776,2,4,771,772,778,777,2,4,772,773,779,778,2,4,773,768,774,779,2,6,773,772,771,770,769,768,2,6,774,775,776,777,778,779,2,4,780,781,787,786,2,4,781,782,788,787,2,4,782,783,789,788,2,4,783,784,790,789,2,4,784,785,791,790,2,4,785,780,786,791,2,6,785,784,783,782,781,780,2,6,786,787,788,789,790,791,0,4,792,793,817,816,0,4,793,794,818,817,0,4,794,795,819,818,0,4,795,796,820,819,0,4,796,797,821,820,0,4,797,798,822,821,0,4,798,799,823,822,0,4,799,800,824,823,0,4,800,801,825,824,0,4,801,802,826,825,0,4,802,803,827,826,0,4,803,804,828,827,0,4,804,805,829,828,0,4,805,806,830,829,0,4,806,807,831,830,0,4,807,808,832,831,0,4,808,809,833,832,0,4,809,810,834,833,0,4,810,811,835,834,0,4,811,812,836,835,0,4,812,813,837,836,0,4,813,814,838,837,0,4,814,815,839,838,0,4,815,792,816,839,0,24,815,814,813,812,811,810,809,808,807,806,805,804,803,802,801,800,799,798,797,796,795,794,793,792,0,24,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,0,4,841,845,844,840,0,4,842,846,845,841,0,4,843,847,846,842,0,4,845,849,848,844,0,4,846,850,849,845,0,4,847,851,850,846,0,4,849,853,852,848,0,4,850,854,853,849,0,4,851,855,854,850,0,4,856,860,861,857,0,4,857,861,862,858,0,4,858,862,863,859,0,4,860,864,865,861,0,4,861,865,866,862,0,4,862,866,867,863,0,4,864,868,869,865,0,4,865,869,870,866,0,4,866,870,871,867,0,4,872,874,841,840,0,4,873,875,874,872,0,4,856,857,875,873,0,4,874,876,842,841,0,4,875,877,876,874,0,4,857,858,877,875,0,4,876,878,843,842,0,4,877,879,878,876,0,4,858,859,879,877,0,4,852,853,882,880,0,4,880,882,883,881,0,4,881,883,869,868,0,4,853,854,884,882,0,4,882,884,885,883,0,4,883,885,870,869,0,4,854,855,886,884,0,4,884,886,887,885,0,4,885,887,871,870,0,4,844,888,872,840,0,4,848,889,888,844,0,4,852,880,889,848,0,4,888,890,873,872,0,4,889,891,890,888,0,4,880,881,891,889,0,4,890,860,856,873,0,4,891,864,860,890,0,4,881,868,864,891,0,4,843,878,892,847,0,4,847,892,893,851,0,4,851,893,886,855,0,4,878,879,894,892,0,4,892,894,895,893,0,4,893,895,887,886,0,4,879,859,863,894,0,4,894,863,867,895,0,4,895,867,871,887,0,4,897,901,900,896,0,4,898,902,901,897,0,4,899,903,902,898,0,4,901,905,904,900,0,4,902,906,905,901,0,4,903,907,906,902,0,4,905,909,908,904,0,4,906,910,909,905,0,4,907,911,910,906,0,4,912,916,917,913,0,4,913,917,918,914,0,4,914,918,919,915,0,4,916,920,921,917,0,4,917,921,922,918,0,4,918,922,923,919,0,4,920,924,925,921,0,4,921,925,926,922,0,4,922,926,927,923,0,4,928,930,897,896,0,4,929,931,930,928,0,4,912,913,931,929,0,4,930,932,898,897,0,4,931,933,932,930,0,4,913,914,933,931,0,4,932,934,899,898,0,4,933,935,934,932,0,4,914,915,935,933,0,4,908,909,938,936,0,4,936,938,939,937,0,4,937,939,925,924,0,4,909,910,940,938,0,4,938,940,941,939,0,4,939,941,926,925,0,4,910,911,942,940,0,4,940,942,943,941,0,4,941,943,927,926,0,4,900,944,928,896,0,4,904,945,944,900,0,4,908,936,945,904,0,4,944,946,929,928,0,4,945,947,946,944,0,4,936,937,947,945,0,4,946,916,912,929,0,4,947,920,916,946,0,4,937,924,920,947,0,4,899,934,948,903,0,4,903,948,949,907,0,4,907,949,942,911,0,4,934,935,950,948,0,4,948,950,951,949,0,4,949,951,943,942,0,4,935,915,919,950,0,4,950,919,923,951,0,4,951,923,927,943,10,4,953,957,956,952,10,4,954,958,957,953,10,4,955,959,958,954,10,4,957,961,960,956,10,4,958,962,961,957,10,4,959,963,962,958,10,4,961,965,964,960,10,4,962,966,965,961,10,4,963,967,966,962,10,4,968,972,973,969,10,4,969,973,974,970,10,4,970,974,975,971,10,4,972,976,977,973,10,4,973,977,978,974,10,4,974,978,979,975,10,4,976,980,981,977,10,4,977,981,982,978,10,4,978,982,983,979,10,4,984,986,953,952,10,4,985,987,986,984,10,4,968,969,987,985,10,4,986,988,954,953,10,4,987,989,988,986,10,4,969,970,989,987,10,4,988,990,955,954,10,4,989,991,990,988,10,4,970,971,991,989,10,4,964,965,994,992,10,4,992,994,995,993,10,4,993,995,981,980,10,4,965,966,996,994,10,4,994,996,997,995,10,4,995,997,982,981,10,4,966,967,998,996,10,4,996,998,999,997,10,4,997,999,983,982,10,4,956,1000,984,952,10,4,960,1001,1000,956,10,4,964,992,1001,960,10,4,1000,1002,985,984,10,4,1001,1003,1002,1000,10,4,992,993,1003,1001,10,4,1002,972,968,985,10,4,1003,976,972,1002,10,4,993,980,976,1003,10,4,955,990,1004,959,10,4,959,1004,1005,963,10,4,963,1005,998,967,10,4,990,991,1006,1004,10,4,1004,1006,1007,1005,10,4,1005,1007,999,998,10,4,991,971,975,1006,10,4,1006,975,979,1007,10,4,1007,979,983,999,5,4,1008,1009,1033,1032,5,4,1009,1010,1034,1033,5,4,1010,1011,1035,1034,5,4,1011,1012,1036,1035,5,4,1012,1013,1037,1036,5,4,1013,1014,1038,1037,5,4,1014,1015,1039,1038,5,4,1015,1016,1040,1039,5,4,1016,1017,1041,1040,5,4,1017,1018,1042,1041,5,4,1018,1019,1043,1042,5,4,1019,1020,1044,1043,5,4,1020,1021,1045,1044,5,4,1021,1022,1046,1045,5,4,1022,1023,1047,1046,5,4,1023,1024,1048,1047,5,4,1024,1025,1049,1048,5,4,1025,1026,1050,1049,5,4,1026,1027,1051,1050,5,4,1027,1028,1052,1051,5,4,1028,1029,1053,1052,5,4,1029,1030,1054,1053,5,4,1030,1031,1055,1054,5,4,1031,1008,1032,1055,5,24,1031,1030,1029,1028,1027,1026,1025,1024,1023,1022,1021,1020,1019,1018,1017,1016,1015,1014,1013,1012,1011,1010,1009,1008,5,24,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,0,4,1056,1057,1081,1080,0,4,1057,1058,1082,1081,0,4,1058,1059,1083,1082,0,4,1059,1060,1084,1083,0,4,1060,1061,1085,1084,0,4,1061,1062,1086,1085,0,4,1062,1063,1087,1086,0,4,1063,1064,1088,1087,0,4,1064,1065,1089,1088,0,4,1065,1066,1090,1089,0,4,1066,1067,1091,1090,0,4,1067,1068,1092,1091,0,4,1068,1069,1093,1092,0,4,1069,1070,1094,1093,0,4,1070,1071,1095,1094,0,4,1071,1072,1096,1095,0,4,1072,1073,1097,1096,0,4,1073,1074,1098,1097,0,4,1074,1075,1099,1098,0,4,1075,1076,1100,1099,0,4,1076,1077,1101,1100,0,4,1077,1078,1102,1101,0,4,1078,1079,1103,1102,0,4,1079,1056,1080,1103,0,24,1079,1078,1077,1076,1075,1074,1073,1072,1071,1070,1069,1068,1067,1066,1065,1064,1063,1062,1061,1060,1059,1058,1057,1056,0,24,1080,1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,3,4,1104,1105,1129,1128,3,4,1105,1106,1130,1129,3,4,1106,1107,1131,1130,3,4,1107,1108,1132,1131,3,4,1108,1109,1133,1132,3,4,1109,1110,1134,1133,3,4,1110,1111,1135,1134,3,4,1111,1112,1136,1135,3,4,1112,1113,1137,1136,3,4,1113,1114,1138,1137,3,4,1114,1115,1139,1138,3,4,1115,1116,1140,1139,3,4,1116,1117,1141,1140,3,4,1117,1118,1142,1141,3,4,1118,1119,1143,1142,3,4,1119,1120,1144,1143,3,4,1120,1121,1145,1144,3,4,1121,1122,1146,1145,3,4,1122,1123,1147,1146,3,4,1123,1124,1148,1147,3,4,1124,1125,1149,1148,3,4,1125,1126,1150,1149,3,4,1126,1127,1151,1150,3,4,1127,1104,1128,1151,3,24,1127,1126,1125,1124,1123,1122,1121,1120,1119,1118,1117,1116,1115,1114,1113,1112,1111,1110,1109,1108,1107,1106,1105,1104,3,24,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140,1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,2,4,1152,1153,1159,1158,2,4,1153,1154,1160,1159,2,4,1154,1155,1161,1160,2,4,1155,1156,1162,1161,2,4,1156,1157,1163,1162,2,4,1157,1152,1158,1163,2,6,1157,1156,1155,1154,1153,1152,2,6,1158,1159,1160,1161,1162,1163,2,4,1164,1165,1171,1170,2,4,1165,1166,1172,1171,2,4,1166,1167,1173,1172,2,4,1167,1168,1174,1173,2,4,1168,1169,1175,1174,2,4,1169,1164,1170,1175,2,6,1169,1168,1167,1166,1165,1164,2,6,1170,1171,1172,1173,1174,1175,2,4,1176,1177,1183,1182,2,4,1177,1178,1184,1183,2,4,1178,1179,1185,1184,2,4,1179,1180,1186,1185,2,4,1180,1181,1187,1186,2,4,1181,1176,1182,1187,2,6,1181,1180,1179,1178,1177,1176,2,6,1182,1183,1184,1185,1186,1187,2,4,1188,1189,1195,1194,2,4,1189,1190,1196,1195,2,4,1190,1191,1197,1196,2,4,1191,1192,1198,1197,2,4,1192,1193,1199,1198,2,4,1193,1188,1194,1199,2,6,1193,1192,1191,1190,1189,1188,2,6,1194,1195,1196,1197,1198,1199,2,4,1200,1201,1207,1206,2,4,1201,1202,1208,1207,2,4,1202,1203,1209,1208,2,4,1203,1204,1210,1209,2,4,1204,1205,1211,1210,2,4,1205,1200,1206,1211,2,6,1205,1204,1203,1202,1201,1200,2,6,1206,1207,1208,1209,1210,1211,2,4,1212,1213,1219,1218,2,4,1213,1214,1220,1219,2,4,1214,1215,1221,1220,2,4,1215,1216,1222,1221,2,4,1216,1217,1223,1222,2,4,1217,1212,1218,1223,2,6,1217,1216,1215,1214,1213,1212,2,6,1218,1219,1220,1221,1222,1223,2,4,1224,1225,1231,1230,2,4,1225,1226,1232,1231,2,4,1226,1227,1233,1232,2,4,1227,1228,1234,1233,2,4,1228,1229,1235,1234,2,4,1229,1224,1230,1235,2,6,1229,1228,1227,1226,1225,1224,2,6,1230,1231,1232,1233,1234,1235,2,4,1236,1237,1243,1242,2,4,1237,1238,1244,1243,2,4,1238,1239,1245,1244,2,4,1239,1240,1246,1245,2,4,1240,1241,1247,1246,2,4,1241,1236,1242,1247,2,6,1241,1240,1239,1238,1237,1236,2,6,1242,1243,1244,1245,1246,1247,2,4,1248,1249,1255,1254,2,4,1249,1250,1256,1255,2,4,1250,1251,1257,1256,2,4,1251,1252,1258,1257,2,4,1252,1253,1259,1258,2,4,1253,1248,1254,1259,2,6,1253,1252,1251,1250,1249,1248,2,6,1254,1255,1256,1257,1258,1259,2,4,1260,1261,1267,1266,2,4,1261,1262,1268,1267,2,4,1262,1263,1269,1268,2,4,1263,1264,1270,1269,2,4,1264,1265,1271,1270,2,4,1265,1260,1266,1271,2,6,1265,1264,1263,1262,1261,1260,2,6,1266,1267,1268,1269,1270,1271,2,4,1272,1273,1279,1278,2,4,1273,1274,1280,1279,2,4,1274,1275,1281,1280,2,4,1275,1276,1282,1281,2,4,1276,1277,1283,1282,2,4,1277,1272,1278,1283,2,6,1277,1276,1275,1274,1273,1272,2,6,1278,1279,1280,1281,1282,1283,2,4,1284,1285,1291,1290,2,4,1285,1286,1292,1291,2,4,1286,1287,1293,1292,2,4,1287,1288,1294,1293,2,4,1288,1289,1295,1294,2,4,1289,1284,1290,1295,2,6,1289,1288,1287,1286,1285,1284,2,6,1290,1291,1292,1293,1294,1295,0,4,1296,1297,1321,1320,0,4,1297,1298,1322,1321,0,4,1298,1299,1323,1322,0,4,1299,1300,1324,1323,0,4,1300,1301,1325,1324,0,4,1301,1302,1326,1325,0,4,1302,1303,1327,1326,0,4,1303,1304,1328,1327,0,4,1304,1305,1329,1328,0,4,1305,1306,1330,1329,0,4,1306,1307,1331,1330,0,4,1307,1308,1332,1331,0,4,1308,1309,1333,1332,0,4,1309,1310,1334,1333,0,4,1310,1311,1335,1334,0,4,1311,1312,1336,1335,0,4,1312,1313,1337,1336,0,4,1313,1314,1338,1337,0,4,1314,1315,1339,1338,0,4,1315,1316,1340,1339,0,4,1316,1317,1341,1340,0,4,1317,1318,1342,1341,0,4,1318,1319,1343,1342,0,4,1319,1296,1320,1343,0,24,1319,1318,1317,1316,1315,1314,1313,1312,1311,1310,1309,1308,1307,1306,1305,1304,1303,1302,1301,1300,1299,1298,1297,1296,0,24,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,0,4,1345,1349,1348,1344,0,4,1346,1350,1349,1345,0,4,1347,1351,1350,1346,0,4,1349,1353,1352,1348,0,4,1350,1354,1353,1349,0,4,1351,1355,1354,1350,0,4,1353,1357,1356,1352,0,4,1354,1358,1357,1353,0,4,1355,1359,1358,1354,0,4,1360,1364,1365,1361,0,4,1361,1365,1366,1362,0,4,1362,1366,1367,1363,0,4,1364,1368,1369,1365,0,4,1365,1369,1370,1366,0,4,1366,1370,1371,1367,0,4,1368,1372,1373,1369,0,4,1369,1373,1374,1370,0,4,1370,1374,1375,1371,0,4,1376,1378,1345,1344,0,4,1377,1379,1378,1376,0,4,1360,1361,1379,1377,0,4,1378,1380,1346,1345,0,4,1379,1381,1380,1378,0,4,1361,1362,1381,1379,0,4,1380,1382,1347,1346,0,4,1381,1383,1382,1380,0,4,1362,1363,1383,1381,0,4,1356,1357,1386,1384,0,4,1384,1386,1387,1385,0,4,1385,1387,1373,1372,0,4,1357,1358,1388,1386,0,4,1386,1388,1389,1387,0,4,1387,1389,1374,1373,0,4,1358,1359,1390,1388,0,4,1388,1390,1391,1389,0,4,1389,1391,1375,1374,0,4,1348,1392,1376,1344,0,4,1352,1393,1392,1348,0,4,1356,1384,1393,1352,0,4,1392,1394,1377,1376,0,4,1393,1395,1394,1392,0,4,1384,1385,1395,1393,0,4,1394,1364,1360,1377,0,4,1395,1368,1364,1394,0,4,1385,1372,1368,1395,0,4,1347,1382,1396,1351,0,4,1351,1396,1397,1355,0,4,1355,1397,1390,1359,0,4,1382,1383,1398,1396,0,4,1396,1398,1399,1397,0,4,1397,1399,1391,1390,0,4,1383,1363,1367,1398,0,4,1398,1367,1371,1399,0,4,1399,1371,1375,1391,5,4,1401,1405,1404,1400,5,4,1402,1406,1405,1401,5,4,1403,1407,1406,1402,5,4,1405,1409,1408,1404,5,4,1406,1410,1409,1405,5,4,1407,1411,1410,1406,5,4,1409,1413,1412,1408,5,4,1410,1414,1413,1409,5,4,1411,1415,1414,1410,5,4,1416,1420,1421,1417,5,4,1417,1421,1422,1418,5,4,1418,1422,1423,1419,5,4,1420,1424,1425,1421,5,4,1421,1425,1426,1422,5,4,1422,1426,1427,1423,5,4,1424,1428,1429,1425,5,4,1425,1429,1430,1426,5,4,1426,1430,1431,1427,5,4,1432,1434,1401,1400,5,4,1433,1435,1434,1432,5,4,1416,1417,1435,1433,5,4,1434,1436,1402,1401,5,4,1435,1437,1436,1434,5,4,1417,1418,1437,1435,5,4,1436,1438,1403,1402,5,4,1437,1439,1438,1436,5,4,1418,1419,1439,1437,5,4,1412,1413,1442,1440,5,4,1440,1442,1443,1441,5,4,1441,1443,1429,1428,5,4,1413,1414,1444,1442,5,4,1442,1444,1445,1443,5,4,1443,1445,1430,1429,5,4,1414,1415,1446,1444,5,4,1444,1446,1447,1445,5,4,1445,1447,1431,1430,5,4,1404,1448,1432,1400,5,4,1408,1449,1448,1404,5,4,1412,1440,1449,1408,5,4,1448,1450,1433,1432,5,4,1449,1451,1450,1448,5,4,1440,1441,1451,1449,5,4,1450,1420,1416,1433,5,4,1451,1424,1420,1450,5,4,1441,1428,1424,1451,5,4,1403,1438,1452,1407,5,4,1407,1452,1453,1411,5,4,1411,1453,1446,1415,5,4,1438,1439,1454,1452,5,4,1452,1454,1455,1453,5,4,1453,1455,1447,1446,5,4,1439,1419,1423,1454,5,4,1454,1423,1427,1455,5,4,1455,1427,1431,1447,0,4,1457,1461,1460,1456,0,4,1458,1462,1461,1457,0,4,1459,1463,1462,1458,0,4,1461,1465,1464,1460,0,4,1462,1466,1465,1461,0,4,1463,1467,1466,1462,0,4,1465,1469,1468,1464,0,4,1466,1470,1469,1465,0,4,1467,1471,1470,1466,0,4,1472,1476,1477,1473,0,4,1473,1477,1478,1474,0,4,1474,1478,1479,1475,0,4,1476,1480,1481,1477,0,4,1477,1481,1482,1478,0,4,1478,1482,1483,1479,0,4,1480,1484,1485,1481,0,4,1481,1485,1486,1482,0,4,1482,1486,1487,1483,0,4,1488,1490,1457,1456,0,4,1489,1491,1490,1488,0,4,1472,1473,1491,1489,0,4,1490,1492,1458,1457,0,4,1491,1493,1492,1490,0,4,1473,1474,1493,1491,0,4,1492,1494,1459,1458,0,4,1493,1495,1494,1492,0,4,1474,1475,1495,1493,0,4,1468,1469,1498,1496,0,4,1496,1498,1499,1497,0,4,1497,1499,1485,1484,0,4,1469,1470,1500,1498,0,4,1498,1500,1501,1499,0,4,1499,1501,1486,1485,0,4,1470,1471,1502,1500,0,4,1500,1502,1503,1501,0,4,1501,1503,1487,1486,0,4,1460,1504,1488,1456,0,4,1464,1505,1504,1460,0,4,1468,1496,1505,1464,0,4,1504,1506,1489,1488,0,4,1505,1507,1506,1504,0,4,1496,1497,1507,1505,0,4,1506,1476,1472,1489,0,4,1507,1480,1476,1506,0,4,1497,1484,1480,1507,0,4,1459,1494,1508,1463,0,4,1463,1508,1509,1467,0,4,1467,1509,1502,1471,0,4,1494,1495,1510,1508,0,4,1508,1510,1511,1509,0,4,1509,1511,1503,1502,0,4,1495,1475,1479,1510,0,4,1510,1479,1483,1511,0,4,1511,1483,1487,1503,3,4,1513,1515,1514,1512,3,4,1516,1518,1519,1517,3,4,1516,1517,1513,1512,3,4,1514,1515,1519,1518,3,4,1514,1518,1516,1512,3,4,1513,1517,1519,1515,9,4,1521,1523,1522,1520,9,4,1524,1526,1527,1525,9,4,1524,1525,1521,1520,9,4,1522,1523,1527,1526,9,4,1522,1526,1524,1520,9,4,1521,1525,1527,1523,2,4,1529,1531,1530,1528,2,4,1532,1534,1535,1533,2,4,1532,1533,1529,1528,2,4,1530,1531,1535,1534,2,4,1530,1534,1532,1528,2,4,1529,1533,1535,1531,2,4,1537,1539,1538,1536,2,4,1540,1542,1543,1541,2,4,1540,1541,1537,1536,2,4,1538,1539,1543,1542,2,4,1538,1542,1540,1536,2,4,1537,1541,1543,1539,2,4,1545,1547,1546,1544,2,4,1548,1550,1551,1549,2,4,1548,1549,1545,1544,2,4,1546,1547,1551,1550,2,4,1546,1550,1548,1544,2,4,1545,1549,1551,1547,5,4,1553,1555,1554,1552,5,4,1556,1558,1559,1557,5,4,1556,1557,1553,1552,5,4,1554,1555,1559,1558,5,4,1554,1558,1556,1552,5,4,1553,1557,1559,1555,5,4,1561,1563,1562,1560,5,4,1564,1566,1567,1565,5,4,1564,1565,1561,1560,5,4,1562,1563,1567,1566,5,4,1562,1566,1564,1560,5,4,1561,1565,1567,1563,5,4,1569,1571,1570,1568,5,4,1572,1574,1575,1573,5,4,1572,1573,1569,1568,5,4,1570,1571,1575,1574,5,4,1570,1574,1572,1568,5,4,1569,1573,1575,1571,5,4,1577,1579,1578,1576,5,4,1580,1582,1583,1581,5,4,1580,1581,1577,1576,5,4,1578,1579,1583,1582,5,4,1578,1582,1580,1576,5,4,1577,1581,1583,1579,5,4,1585,1587,1586,1584,5,4,1588,1590,1591,1589,5,4,1588,1589,1585,1584,5,4,1586,1587,1591,1590,5,4,1586,1590,1588,1584,5,4,1585,1589,1591,1587,5,4,1593,1595,1594,1592,5,4,1596,1598,1599,1597,5,4,1596,1597,1593,1592,5,4,1594,1595,1599,1598,5,4,1594,1598,1596,1592,5,4,1593,1597,1599,1595,5,4,1601,1603,1602,1600,5,4,1604,1606,1607,1605,5,4,1604,1605,1601,1600,5,4,1602,1603,1607,1606,5,4,1602,1606,1604,1600,5,4,1601,1605,1607,1603,5,4,1609,1611,1610,1608,5,4,1612,1614,1615,1613,5,4,1612,1613,1609,1608,5,4,1610,1611,1615,1614,5,4,1610,1614,1612,1608,5,4,1609,1613,1615,1611,0,4,1617,1621,1620,1616,0,4,1618,1622,1621,1617,0,4,1619,1623,1622,1618,0,4,1621,1625,1624,1620,0,4,1622,1626,1625,1621,0,4,1623,1627,1626,1622,0,4,1625,1629,1628,1624,0,4,1626,1630,1629,1625,0,4,1627,1631,1630,1626,0,4,1632,1636,1637,1633,0,4,1633,1637,1638,1634,0,4,1634,1638,1639,1635,0,4,1636,1640,1641,1637,0,4,1637,1641,1642,1638,0,4,1638,1642,1643,1639,0,4,1640,1644,1645,1641,0,4,1641,1645,1646,1642,0,4,1642,1646,1647,1643,0,4,1648,1650,1617,1616,0,4,1649,1651,1650,1648,0,4,1632,1633,1651,1649,0,4,1650,1652,1618,1617,0,4,1651,1653,1652,1650,0,4,1633,1634,1653,1651,0,4,1652,1654,1619,1618,0,4,1653,1655,1654,1652,0,4,1634,1635,1655,1653,0,4,1628,1629,1658,1656,0,4,1656,1658,1659,1657,0,4,1657,1659,1645,1644,0,4,1629,1630,1660,1658,0,4,1658,1660,1661,1659,0,4,1659,1661,1646,1645,0,4,1630,1631,1662,1660,0,4,1660,1662,1663,1661,0,4,1661,1663,1647,1646,0,4,1620,1664,1648,1616,0,4,1624,1665,1664,1620,0,4,1628,1656,1665,1624,0,4,1664,1666,1649,1648,0,4,1665,1667,1666,1664,0,4,1656,1657,1667,1665,0,4,1666,1636,1632,1649,0,4,1667,1640,1636,1666,0,4,1657,1644,1640,1667,0,4,1619,1654,1668,1623,0,4,1623,1668,1669,1627,0,4,1627,1669,1662,1631,0,4,1654,1655,1670,1668,0,4,1668,1670,1671,1669,0,4,1669,1671,1663,1662,0,4,1655,1635,1639,1670,0,4,1670,1639,1643,1671,0,4,1671,1643,1647,1663,7,4,1673,1675,1674,1672,7,4,1676,1678,1679,1677,7,4,1676,1677,1673,1672,7,4,1674,1675,1679,1678,7,4,1674,1678,1676,1672,7,4,1673,1677,1679,1675,3,4,1681,1683,1682,1680,3,4,1684,1686,1687,1685,3,4,1684,1685,1681,1680,3,4,1682,1683,1687,1686,3,4,1682,1686,1684,1680,3,4,1681,1685,1687,1683,3,4,1689,1691,1690,1688,3,4,1692,1694,1695,1693,3,4,1692,1693,1689,1688,3,4,1690,1691,1695,1694,3,4,1690,1694,1692,1688,3,4,1689,1693,1695,1691,3,4,1697,1699,1698,1696,3,4,1700,1702,1703,1701,3,4,1700,1701,1697,1696,3,4,1698,1699,1703,1702,3,4,1698,1702,1700,1696,3,4,1697,1701,1703,1699,3,4,1705,1707,1706,1704,3,4,1708,1710,1711,1709,3,4,1708,1709,1705,1704,3,4,1706,1707,1711,1710,3,4,1706,1710,1708,1704,3,4,1705,1709,1711,1707,3,4,1713,1715,1714,1712,3,4,1716,1718,1719,1717,3,4,1716,1717,1713,1712,3,4,1714,1715,1719,1718,3,4,1714,1718,1716,1712,3,4,1713,1717,1719,1715,3,4,1721,1723,1722,1720,3,4,1724,1726,1727,1725,3,4,1724,1725,1721,1720,3,4,1722,1723,1727,1726,3,4,1722,1726,1724,1720,3,4,1721,1725,1727,1723,3,4,1729,1731,1730,1728,3,4,1732,1734,1735,1733,3,4,1732,1733,1729,1728,3,4,1730,1731,1735,1734,3,4,1730,1734,1732,1728,3,4,1729,1733,1735,1731,9,4,1736,1737,1761,1760,9,4,1737,1738,1762,1761,9,4,1738,1739,1763,1762,9,4,1739,1740,1764,1763,9,4,1740,1741,1765,1764,9,4,1741,1742,1766,1765,9,4,1742,1743,1767,1766,9,4,1743,1744,1768,1767,9,4,1744,1745,1769,1768,9,4,1745,1746,1770,1769,9,4,1746,1747,1771,1770,9,4,1747,1748,1772,1771,9,4,1748,1749,1773,1772,9,4,1749,1750,1774,1773,9,4,1750,1751,1775,1774,9,4,1751,1752,1776,1775,9,4,1752,1753,1777,1776,9,4,1753,1754,1778,1777,9,4,1754,1755,1779,1778,9,4,1755,1756,1780,1779,9,4,1756,1757,1781,1780,9,4,1757,1758,1782,1781,9,4,1758,1759,1783,1782,9,4,1759,1736,1760,1783,9,24,1759,1758,1757,1756,1755,1754,1753,1752,1751,1750,1749,1748,1747,1746,1745,1744,1743,1742,1741,1740,1739,1738,1737,1736,9,24,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,5,4,1785,1787,1786,1784,5,4,1788,1790,1791,1789,5,4,1788,1789,1785,1784,5,4,1786,1787,1791,1790,5,4,1786,1790,1788,1784,5,4,1785,1789,1791,1787,5,4,1793,1795,1794,1792,5,4,1796,1798,1799,1797,5,4,1796,1797,1793,1792,5,4,1794,1795,1799,1798,5,4,1794,1798,1796,1792,5,4,1793,1797,1799,1795,5,4,1801,1803,1802,1800,5,4,1804,1806,1807,1805,5,4,1804,1805,1801,1800,5,4,1802,1803,1807,1806,5,4,1802,1806,1804,1800,5,4,1801,1805,1807,1803,5,4,1809,1811,1810,1808,5,4,1812,1814,1815,1813,5,4,1812,1813,1809,1808,5,4,1810,1811,1815,1814,5,4,1810,1814,1812,1808,5,4,1809,1813,1815,1811,0,4,1816,1817,1841,1840,0,4,1817,1818,1842,1841,0,4,1818,1819,1843,1842,0,4,1819,1820,1844,1843,0,4,1820,1821,1845,1844,0,4,1821,1822,1846,1845,0,4,1822,1823,1847,1846,0,4,1823,1824,1848,1847,0,4,1824,1825,1849,1848,0,4,1825,1826,1850,1849,0,4,1826,1827,1851,1850,0,4,1827,1828,1852,1851,0,4,1828,1829,1853,1852,0,4,1829,1830,1854,1853,0,4,1830,1831,1855,1854,0,4,1831,1832,1856,1855,0,4,1832,1833,1857,1856,0,4,1833,1834,1858,1857,0,4,1834,1835,1859,1858,0,4,1835,1836,1860,1859,0,4,1836,1837,1861,1860,0,4,1837,1838,1862,1861,0,4,1838,1839,1863,1862,0,4,1839,1816,1840,1863,0,24,1839,1838,1837,1836,1835,1834,1833,1832,1831,1830,1829,1828,1827,1826,1825,1824,1823,1822,1821,1820,1819,1818,1817,1816,0,24,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860,1861,1862,1863,9,4,1864,1865,1889,1888,9,4,1865,1866,1890,1889,9,4,1866,1867,1891,1890,9,4,1867,1868,1892,1891,9,4,1868,1869,1893,1892,9,4,1869,1870,1894,1893,9,4,1870,1871,1895,1894,9,4,1871,1872,1896,1895,9,4,1872,1873,1897,1896,9,4,1873,1874,1898,1897,9,4,1874,1875,1899,1898,9,4,1875,1876,1900,1899,9,4,1876,1877,1901,1900,9,4,1877,1878,1902,1901,9,4,1878,1879,1903,1902,9,4,1879,1880,1904,1903,9,4,1880,1881,1905,1904,9,4,1881,1882,1906,1905,9,4,1882,1883,1907,1906,9,4,1883,1884,1908,1907,9,4,1884,1885,1909,1908,9,4,1885,1886,1910,1909,9,4,1886,1887,1911,1910,9,4,1887,1864,1888,1911,9,24,1887,1886,1885,1884,1883,1882,1881,1880,1879,1878,1877,1876,1875,1874,1873,1872,1871,1870,1869,1868,1867,1866,1865,1864,9,24,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,3,4,1913,1915,1914,1912,3,4,1916,1918,1919,1917,3,4,1916,1917,1913,1912,3,4,1914,1915,1919,1918,3,4,1914,1918,1916,1912,3,4,1913,1917,1919,1915,3,4,1921,1923,1922,1920,3,4,1924,1926,1927,1925,3,4,1924,1925,1921,1920,3,4,1922,1923,1927,1926,3,4,1922,1926,1924,1920,3,4,1921,1925,1927,1923,2,4,1928,1929,1969,1968,2,4,1929,1930,1970,1969,2,4,1930,1931,1971,1970,2,4,1931,1932,1972,1971,2,4,1932,1933,1973,1972,2,4,1933,1934,1974,1973,2,4,1934,1935,1975,1974,2,4,1935,1936,1976,1975,2,4,1936,1937,1977,1976,2,4,1937,1938,1978,1977,2,4,1938,1939,1979,1978,2,4,1939,1940,1980,1979,2,4,1940,1941,1981,1980,2,4,1941,1942,1982,1981,2,4,1942,1943,1983,1982,2,4,1943,1944,1984,1983,2,4,1944,1945,1985,1984,2,4,1945,1946,1986,1985,2,4,1946,1947,1987,1986,2,4,1947,1948,1988,1987,2,4,1948,1949,1989,1988,2,4,1949,1950,1990,1989,2,4,1950,1951,1991,1990,2,4,1951,1952,1992,1991,2,4,1952,1953,1993,1992,2,4,1953,1954,1994,1993,2,4,1954,1955,1995,1994,2,4,1955,1956,1996,1995,2,4,1956,1957,1997,1996,2,4,1957,1958,1998,1997,2,4,1958,1959,1999,1998,2,4,1959,1960,2000,1999,2,4,1960,1961,2001,2000,2,4,1961,1962,2002,2001,2,4,1962,1963,2003,2002,2,4,1963,1964,2004,2003,2,4,1964,1965,2005,2004,2,4,1965,1966,2006,2005,2,4,1966,1967,2007,2006,2,4,1967,1928,1968,2007,2,40,1967,1966,1965,1964,1963,1962,1961,1960,1959,1958,1957,1956,1955,1954,1953,1952,1951,1950,1949,1948,1947,1946,1945,1944,1943,1942,1941,1940,1939,1938,1937,1936,1935,1934,1933,1932,1931,1930,1929,1928,2,40,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,0,4,2008,2009,2049,2048,0,4,2009,2010,2050,2049,0,4,2010,2011,2051,2050,0,4,2011,2012,2052,2051,0,4,2012,2013,2053,2052,0,4,2013,2014,2054,2053,0,4,2014,2015,2055,2054,0,4,2015,2016,2056,2055,0,4,2016,2017,2057,2056,0,4,2017,2018,2058,2057,0,4,2018,2019,2059,2058,0,4,2019,2020,2060,2059,0,4,2020,2021,2061,2060,0,4,2021,2022,2062,2061,0,4,2022,2023,2063,2062,0,4,2023,2024,2064,2063,0,4,2024,2025,2065,2064,0,4,2025,2026,2066,2065,0,4,2026,2027,2067,2066,0,4,2027,2028,2068,2067,0,4,2028,2029,2069,2068,0,4,2029,2030,2070,2069,0,4,2030,2031,2071,2070,0,4,2031,2032,2072,2071,0,4,2032,2033,2073,2072,0,4,2033,2034,2074,2073,0,4,2034,2035,2075,2074,0,4,2035,2036,2076,2075,0,4,2036,2037,2077,2076,0,4,2037,2038,2078,2077,0,4,2038,2039,2079,2078,0,4,2039,2040,2080,2079,0,4,2040,2041,2081,2080,0,4,2041,2042,2082,2081,0,4,2042,2043,2083,2082,0,4,2043,2044,2084,2083,0,4,2044,2045,2085,2084,0,4,2045,2046,2086,2085,0,4,2046,2047,2087,2086,0,4,2047,2008,2048,2087,0,40,2047,2046,2045,2044,2043,2042,2041,2040,2039,2038,2037,2036,2035,2034,2033,2032,2031,2030,2029,2028,2027,2026,2025,2024,2023,2022,2021,2020,2019,2018,2017,2016,2015,2014,2013,2012,2011,2010,2009,2008,0,40,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,7,4,2088,2089,2129,2128,7,4,2089,2090,2130,2129,7,4,2090,2091,2131,2130,7,4,2091,2092,2132,2131,7,4,2092,2093,2133,2132,7,4,2093,2094,2134,2133,7,4,2094,2095,2135,2134,7,4,2095,2096,2136,2135,7,4,2096,2097,2137,2136,7,4,2097,2098,2138,2137,7,4,2098,2099,2139,2138,7,4,2099,2100,2140,2139,7,4,2100,2101,2141,2140,7,4,2101,2102,2142,2141,7,4,2102,2103,2143,2142,7,4,2103,2104,2144,2143,7,4,2104,2105,2145,2144,7,4,2105,2106,2146,2145,7,4,2106,2107,2147,2146,7,4,2107,2108,2148,2147,7,4,2108,2109,2149,2148,7,4,2109,2110,2150,2149,7,4,2110,2111,2151,2150,7,4,2111,2112,2152,2151,7,4,2112,2113,2153,2152,7,4,2113,2114,2154,2153,7,4,2114,2115,2155,2154,7,4,2115,2116,2156,2155,7,4,2116,2117,2157,2156,7,4,2117,2118,2158,2157,7,4,2118,2119,2159,2158,7,4,2119,2120,2160,2159,7,4,2120,2121,2161,2160,7,4,2121,2122,2162,2161,7,4,2122,2123,2163,2162,7,4,2123,2124,2164,2163,7,4,2124,2125,2165,2164,7,4,2125,2126,2166,2165,7,4,2126,2127,2167,2166,7,4,2127,2088,2128,2167,7,40,2127,2126,2125,2124,2123,2122,2121,2120,2119,2118,2117,2116,2115,2114,2113,2112,2111,2110,2109,2108,2107,2106,2105,2104,2103,2102,2101,2100,2099,2098,2097,2096,2095,2094,2093,2092,2091,2090,2089,2088,7,40,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160,2161,2162,2163,2164,2165,2166,2167,5,4,2168,2169,2209,2208,5,4,2169,2170,2210,2209,5,4,2170,2171,2211,2210,5,4,2171,2172,2212,2211,5,4,2172,2173,2213,2212,5,4,2173,2174,2214,2213,5,4,2174,2175,2215,2214,5,4,2175,2176,2216,2215,5,4,2176,2177,2217,2216,5,4,2177,2178,2218,2217,5,4,2178,2179,2219,2218,5,4,2179,2180,2220,2219,5,4,2180,2181,2221,2220,5,4,2181,2182,2222,2221,5,4,2182,2183,2223,2222,5,4,2183,2184,2224,2223,5,4,2184,2185,2225,2224,5,4,2185,2186,2226,2225,5,4,2186,2187,2227,2226,5,4,2187,2188,2228,2227,5,4,2188,2189,2229,2228,5,4,2189,2190,2230,2229,5,4,2190,2191,2231,2230,5,4,2191,2192,2232,2231,5,4,2192,2193,2233,2232,5,4,2193,2194,2234,2233,5,4,2194,2195,2235,2234,5,4,2195,2196,2236,2235,5,4,2196,2197,2237,2236,5,4,2197,2198,2238,2237,5,4,2198,2199,2239,2238,5,4,2199,2200,2240,2239,5,4,2200,2201,2241,2240,5,4,2201,2202,2242,2241,5,4,2202,2203,2243,2242,5,4,2203,2204,2244,2243,5,4,2204,2205,2245,2244,5,4,2205,2206,2246,2245,5,4,2206,2207,2247,2246,5,4,2207,2168,2208,2247,5,40,2207,2206,2205,2204,2203,2202,2201,2200,2199,2198,2197,2196,2195,2194,2193,2192,2191,2190,2189,2188,2187,2186,2185,2184,2183,2182,2181,2180,2179,2178,2177,2176,2175,2174,2173,2172,2171,2170,2169,2168,5,40,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,1,4,2248,2249,2289,2288,1,4,2249,2250,2290,2289,1,4,2250,2251,2291,2290,1,4,2251,2252,2292,2291,1,4,2252,2253,2293,2292,1,4,2253,2254,2294,2293,1,4,2254,2255,2295,2294,1,4,2255,2256,2296,2295,1,4,2256,2257,2297,2296,1,4,2257,2258,2298,2297,1,4,2258,2259,2299,2298,1,4,2259,2260,2300,2299,1,4,2260,2261,2301,2300,1,4,2261,2262,2302,2301,1,4,2262,2263,2303,2302,1,4,2263,2264,2304,2303,1,4,2264,2265,2305,2304,1,4,2265,2266,2306,2305,1,4,2266,2267,2307,2306,1,4,2267,2268,2308,2307,1,4,2268,2269,2309,2308,1,4,2269,2270,2310,2309,1,4,2270,2271,2311,2310,1,4,2271,2272,2312,2311,1,4,2272,2273,2313,2312,1,4,2273,2274,2314,2313,1,4,2274,2275,2315,2314,1,4,2275,2276,2316,2315,1,4,2276,2277,2317,2316,1,4,2277,2278,2318,2317,1,4,2278,2279,2319,2318,1,4,2279,2280,2320,2319,1,4,2280,2281,2321,2320,1,4,2281,2282,2322,2321,1,4,2282,2283,2323,2322,1,4,2283,2284,2324,2323,1,4,2284,2285,2325,2324,1,4,2285,2286,2326,2325,1,4,2286,2287,2327,2326,1,4,2287,2248,2288,2327,1,40,2287,2286,2285,2284,2283,2282,2281,2280,2279,2278,2277,2276,2275,2274,2273,2272,2271,2270,2269,2268,2267,2266,2265,2264,2263,2262,2261,2260,2259,2258,2257,2256,2255,2254,2253,2252,2251,2250,2249,2248,1,40,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,7,4,2328,2329,2369,2368,7,4,2329,2330,2370,2369,7,4,2330,2331,2371,2370,7,4,2331,2332,2372,2371,7,4,2332,2333,2373,2372,7,4,2333,2334,2374,2373,7,4,2334,2335,2375,2374,7,4,2335,2336,2376,2375,7,4,2336,2337,2377,2376,7,4,2337,2338,2378,2377,7,4,2338,2339,2379,2378,7,4,2339,2340,2380,2379,7,4,2340,2341,2381,2380,7,4,2341,2342,2382,2381,7,4,2342,2343,2383,2382,7,4,2343,2344,2384,2383,7,4,2344,2345,2385,2384,7,4,2345,2346,2386,2385,7,4,2346,2347,2387,2386,7,4,2347,2348,2388,2387,7,4,2348,2349,2389,2388,7,4,2349,2350,2390,2389,7,4,2350,2351,2391,2390,7,4,2351,2352,2392,2391,7,4,2352,2353,2393,2392,7,4,2353,2354,2394,2393,7,4,2354,2355,2395,2394,7,4,2355,2356,2396,2395,7,4,2356,2357,2397,2396,7,4,2357,2358,2398,2397,7,4,2358,2359,2399,2398,7,4,2359,2360,2400,2399,7,4,2360,2361,2401,2400,7,4,2361,2362,2402,2401,7,4,2362,2363,2403,2402,7,4,2363,2364,2404,2403,7,4,2364,2365,2405,2404,7,4,2365,2366,2406,2405,7,4,2366,2367,2407,2406,7,4,2367,2328,2368,2407,7,40,2367,2366,2365,2364,2363,2362,2361,2360,2359,2358,2357,2356,2355,2354,2353,2352,2351,2350,2349,2348,2347,2346,2345,2344,2343,2342,2341,2340,2339,2338,2337,2336,2335,2334,2333,2332,2331,2330,2329,2328,7,40,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383,2384,2385,2386,2387,2388,2389,2390,2391,2392,2393,2394,2395,2396,2397,2398,2399,2400,2401,2402,2403,2404,2405,2406,2407,8,4,2408,2409,2449,2448,8,4,2409,2410,2450,2449,8,4,2410,2411,2451,2450,8,4,2411,2412,2452,2451,8,4,2412,2413,2453,2452,8,4,2413,2414,2454,2453,8,4,2414,2415,2455,2454,8,4,2415,2416,2456,2455,8,4,2416,2417,2457,2456,8,4,2417,2418,2458,2457,8,4,2418,2419,2459,2458,8,4,2419,2420,2460,2459,8,4,2420,2421,2461,2460,8,4,2421,2422,2462,2461,8,4,2422,2423,2463,2462,8,4,2423,2424,2464,2463,8,4,2424,2425,2465,2464,8,4,2425,2426,2466,2465,8,4,2426,2427,2467,2466,8,4,2427,2428,2468,2467,8,4,2428,2429,2469,2468,8,4,2429,2430,2470,2469,8,4,2430,2431,2471,2470,8,4,2431,2432,2472,2471,8,4,2432,2433,2473,2472,8,4,2433,2434,2474,2473,8,4,2434,2435,2475,2474,8,4,2435,2436,2476,2475,8,4,2436,2437,2477,2476,8,4,2437,2438,2478,2477,8,4,2438,2439,2479,2478,8,4,2439,2440,2480,2479,8,4,2440,2441,2481,2480,8,4,2441,2442,2482,2481,8,4,2442,2443,2483,2482,8,4,2443,2444,2484,2483,8,4,2444,2445,2485,2484,8,4,2445,2446,2486,2485,8,4,2446,2447,2487,2486,8,4,2447,2408,2448,2487,8,40,2447,2446,2445,2444,2443,2442,2441,2440,2439,2438,2437,2436,2435,2434,2433,2432,2431,2430,2429,2428,2427,2426,2425,2424,2423,2422,2421,2420,2419,2418,2417,2416,2415,2414,2413,2412,2411,2410,2409,2408,8,40,2448,2449,2450,2451,2452,2453,2454,2455,2456,2457,2458,2459,2460,2461,2462,2463,2464,2465,2466,2467,2468,2469,2470,2471,2472,2473,2474,2475,2476,2477,2478,2479,2480,2481,2482,2483,2484,2485,2486,2487,0,4,2488,2489,2529,2528,0,4,2489,2490,2530,2529,0,4,2490,2491,2531,2530,0,4,2491,2492,2532,2531,0,4,2492,2493,2533,2532,0,4,2493,2494,2534,2533,0,4,2494,2495,2535,2534,0,4,2495,2496,2536,2535,0,4,2496,2497,2537,2536,0,4,2497,2498,2538,2537,0,4,2498,2499,2539,2538,0,4,2499,2500,2540,2539,0,4,2500,2501,2541,2540,0,4,2501,2502,2542,2541,0,4,2502,2503,2543,2542,0,4,2503,2504,2544,2543,0,4,2504,2505,2545,2544,0,4,2505,2506,2546,2545,0,4,2506,2507,2547,2546,0,4,2507,2508,2548,2547,0,4,2508,2509,2549,2548,0,4,2509,2510,2550,2549,0,4,2510,2511,2551,2550,0,4,2511,2512,2552,2551,0,4,2512,2513,2553,2552,0,4,2513,2514,2554,2553,0,4,2514,2515,2555,2554,0,4,2515,2516,2556,2555,0,4,2516,2517,2557,2556,0,4,2517,2518,2558,2557,0,4,2518,2519,2559,2558,0,4,2519,2520,2560,2559,0,4,2520,2521,2561,2560,0,4,2521,2522,2562,2561,0,4,2522,2523,2563,2562,0,4,2523,2524,2564,2563,0,4,2524,2525,2565,2564,0,4,2525,2526,2566,2565,0,4,2526,2527,2567,2566,0,4,2527,2488,2528,2567,0,40,2527,2526,2525,2524,2523,2522,2521,2520,2519,2518,2517,2516,2515,2514,2513,2512,2511,2510,2509,2508,2507,2506,2505,2504,2503,2502,2501,2500,2499,2498,2497,2496,2495,2494,2493,2492,2491,2490,2489,2488,0,40,2528,2529,2530,2531,2532,2533,2534,2535,2536,2537,2538,2539,2540,2541,2542,2543,2544,2545,2546,2547,2548,2549,2550,2551,2552,2553,2554,2555,2556,2557,2558,2559,2560,2561,2562,2563,2564,2565,2566,2567,7,4,2568,2569,2609,2608,7,4,2569,2570,2610,2609,7,4,2570,2571,2611,2610,7,4,2571,2572,2612,2611,7,4,2572,2573,2613,2612,7,4,2573,2574,2614,2613,7,4,2574,2575,2615,2614,7,4,2575,2576,2616,2615,7,4,2576,2577,2617,2616,7,4,2577,2578,2618,2617,7,4,2578,2579,2619,2618,7,4,2579,2580,2620,2619,7,4,2580,2581,2621,2620,7,4,2581,2582,2622,2621,7,4,2582,2583,2623,2622,7,4,2583,2584,2624,2623,7,4,2584,2585,2625,2624,7,4,2585,2586,2626,2625,7,4,2586,2587,2627,2626,7,4,2587,2588,2628,2627,7,4,2588,2589,2629,2628,7,4,2589,2590,2630,2629,7,4,2590,2591,2631,2630,7,4,2591,2592,2632,2631,7,4,2592,2593,2633,2632,7,4,2593,2594,2634,2633,7,4,2594,2595,2635,2634,7,4,2595,2596,2636,2635,7,4,2596,2597,2637,2636,7,4,2597,2598,2638,2637,7,4,2598,2599,2639,2638,7,4,2599,2600,2640,2639,7,4,2600,2601,2641,2640,7,4,2601,2602,2642,2641,7,4,2602,2603,2643,2642,7,4,2603,2604,2644,2643,7,4,2604,2605,2645,2644,7,4,2605,2606,2646,2645,7,4,2606,2607,2647,2646,7,4,2607,2568,2608,2647,7,40,2607,2606,2605,2604,2603,2602,2601,2600,2599,2598,2597,2596,2595,2594,2593,2592,2591,2590,2589,2588,2587,2586,2585,2584,2583,2582,2581,2580,2579,2578,2577,2576,2575,2574,2573,2572,2571,2570,2569,2568,7,40,2608,2609,2610,2611,2612,2613,2614,2615,2616,2617,2618,2619,2620,2621,2622,2623,2624,2625,2626,2627,2628,2629,2630,2631,2632,2633,2634,2635,2636,2637,2638,2639,2640,2641,2642,2643,2644,2645,2646,2647,5,4,2648,2649,2689,2688,5,4,2649,2650,2690,2689,5,4,2650,2651,2691,2690,5,4,2651,2652,2692,2691,5,4,2652,2653,2693,2692,5,4,2653,2654,2694,2693,5,4,2654,2655,2695,2694,5,4,2655,2656,2696,2695,5,4,2656,2657,2697,2696,5,4,2657,2658,2698,2697,5,4,2658,2659,2699,2698,5,4,2659,2660,2700,2699,5,4,2660,2661,2701,2700,5,4,2661,2662,2702,2701,5,4,2662,2663,2703,2702,5,4,2663,2664,2704,2703,5,4,2664,2665,2705,2704,5,4,2665,2666,2706,2705,5,4,2666,2667,2707,2706,5,4,2667,2668,2708,2707,5,4,2668,2669,2709,2708,5,4,2669,2670,2710,2709,5,4,2670,2671,2711,2710,5,4,2671,2672,2712,2711,5,4,2672,2673,2713,2712,5,4,2673,2674,2714,2713,5,4,2674,2675,2715,2714,5,4,2675,2676,2716,2715,5,4,2676,2677,2717,2716,5,4,2677,2678,2718,2717,5,4,2678,2679,2719,2718,5,4,2679,2680,2720,2719,5,4,2680,2681,2721,2720,5,4,2681,2682,2722,2721,5,4,2682,2683,2723,2722,5,4,2683,2684,2724,2723,5,4,2684,2685,2725,2724,5,4,2685,2686,2726,2725,5,4,2686,2687,2727,2726,5,4,2687,2648,2688,2727,5,40,2687,2686,2685,2684,2683,2682,2681,2680,2679,2678,2677,2676,2675,2674,2673,2672,2671,2670,2669,2668,2667,2666,2665,2664,2663,2662,2661,2660,2659,2658,2657,2656,2655,2654,2653,2652,2651,2650,2649,2648,5,40,2688,2689,2690,2691,2692,2693,2694,2695,2696,2697,2698,2699,2700,2701,2702,2703,2704,2705,2706,2707,2708,2709,2710,2711,2712,2713,2714,2715,2716,2717,2718,2719,2720,2721,2722,2723,2724,2725,2726,2727,7,4,2728,2729,2769,2768,7,4,2729,2730,2770,2769,7,4,2730,2731,2771,2770,7,4,2731,2732,2772,2771,7,4,2732,2733,2773,2772,7,4,2733,2734,2774,2773,7,4,2734,2735,2775,2774,7,4,2735,2736,2776,2775,7,4,2736,2737,2777,2776,7,4,2737,2738,2778,2777,7,4,2738,2739,2779,2778,7,4,2739,2740,2780,2779,7,4,2740,2741,2781,2780,7,4,2741,2742,2782,2781,7,4,2742,2743,2783,2782,7,4,2743,2744,2784,2783,7,4,2744,2745,2785,2784,7,4,2745,2746,2786,2785,7,4,2746,2747,2787,2786,7,4,2747,2748,2788,2787,7,4,2748,2749,2789,2788,7,4,2749,2750,2790,2789,7,4,2750,2751,2791,2790,7,4,2751,2752,2792,2791,7,4,2752,2753,2793,2792,7,4,2753,2754,2794,2793,7,4,2754,2755,2795,2794,7,4,2755,2756,2796,2795,7,4,2756,2757,2797,2796,7,4,2757,2758,2798,2797,7,4,2758,2759,2799,2798,7,4,2759,2760,2800,2799,7,4,2760,2761,2801,2800,7,4,2761,2762,2802,2801,7,4,2762,2763,2803,2802,7,4,2763,2764,2804,2803,7,4,2764,2765,2805,2804,7,4,2765,2766,2806,2805,7,4,2766,2767,2807,2806,7,4,2767,2728,2768,2807,7,40,2767,2766,2765,2764,2763,2762,2761,2760,2759,2758,2757,2756,2755,2754,2753,2752,2751,2750,2749,2748,2747,2746,2745,2744,2743,2742,2741,2740,2739,2738,2737,2736,2735,2734,2733,2732,2731,2730,2729,2728,7,40,2768,2769,2770,2771,2772,2773,2774,2775,2776,2777,2778,2779,2780,2781,2782,2783,2784,2785,2786,2787,2788,2789,2790,2791,2792,2793,2794,2795,2796,2797,2798,2799,2800,2801,2802,2803,2804,2805,2806,2807,11,4,2808,2809,2849,2848,11,4,2809,2810,2850,2849,11,4,2810,2811,2851,2850,11,4,2811,2812,2852,2851,11,4,2812,2813,2853,2852,11,4,2813,2814,2854,2853,11,4,2814,2815,2855,2854,11,4,2815,2816,2856,2855,11,4,2816,2817,2857,2856,11,4,2817,2818,2858,2857,11,4,2818,2819,2859,2858,11,4,2819,2820,2860,2859,11,4,2820,2821,2861,2860,11,4,2821,2822,2862,2861,11,4,2822,2823,2863,2862,11,4,2823,2824,2864,2863,11,4,2824,2825,2865,2864,11,4,2825,2826,2866,2865,11,4,2826,2827,2867,2866,11,4,2827,2828,2868,2867,11,4,2828,2829,2869,2868,11,4,2829,2830,2870,2869,11,4,2830,2831,2871,2870,11,4,2831,2832,2872,2871,11,4,2832,2833,2873,2872,11,4,2833,2834,2874,2873,11,4,2834,2835,2875,2874,11,4,2835,2836,2876,2875,11,4,2836,2837,2877,2876,11,4,2837,2838,2878,2877,11,4,2838,2839,2879,2878,11,4,2839,2840,2880,2879,11,4,2840,2841,2881,2880,11,4,2841,2842,2882,2881,11,4,2842,2843,2883,2882,11,4,2843,2844,2884,2883,11,4,2844,2845,2885,2884,11,4,2845,2846,2886,2885,11,4,2846,2847,2887,2886,11,4,2847,2808,2848,2887,11,40,2847,2846,2845,2844,2843,2842,2841,2840,2839,2838,2837,2836,2835,2834,2833,2832,2831,2830,2829,2828,2827,2826,2825,2824,2823,2822,2821,2820,2819,2818,2817,2816,2815,2814,2813,2812,2811,2810,2809,2808,11,40,2848,2849,2850,2851,2852,2853,2854,2855,2856,2857,2858,2859,2860,2861,2862,2863,2864,2865,2866,2867,2868,2869,2870,2871,2872,2873,2874,2875,2876,2877,2878,2879,2880,2881,2882,2883,2884,2885,2886,2887,10,4,2888,2889,2929,2928,10,4,2889,2890,2930,2929,10,4,2890,2891,2931,2930,10,4,2891,2892,2932,2931,10,4,2892,2893,2933,2932,10,4,2893,2894,2934,2933,10,4,2894,2895,2935,2934,10,4,2895,2896,2936,2935,10,4,2896,2897,2937,2936,10,4,2897,2898,2938,2937,10,4,2898,2899,2939,2938,10,4,2899,2900,2940,2939,10,4,2900,2901,2941,2940,10,4,2901,2902,2942,2941,10,4,2902,2903,2943,2942,10,4,2903,2904,2944,2943,10,4,2904,2905,2945,2944,10,4,2905,2906,2946,2945,10,4,2906,2907,2947,2946,10,4,2907,2908,2948,2947,10,4,2908,2909,2949,2948,10,4,2909,2910,2950,2949,10,4,2910,2911,2951,2950,10,4,2911,2912,2952,2951,10,4,2912,2913,2953,2952,10,4,2913,2914,2954,2953,10,4,2914,2915,2955,2954,10,4,2915,2916,2956,2955,10,4,2916,2917,2957,2956,10,4,2917,2918,2958,2957,10,4,2918,2919,2959,2958,10,4,2919,2920,2960,2959,10,4,2920,2921,2961,2960,10,4,2921,2922,2962,2961,10,4,2922,2923,2963,2962,10,4,2923,2924,2964,2963,10,4,2924,2925,2965,2964,10,4,2925,2926,2966,2965,10,4,2926,2927,2967,2966,10,4,2927,2888,2928,2967,10,40,2927,2926,2925,2924,2923,2922,2921,2920,2919,2918,2917,2916,2915,2914,2913,2912,2911,2910,2909,2908,2907,2906,2905,2904,2903,2902,2901,2900,2899,2898,2897,2896,2895,2894,2893,2892,2891,2890,2889,2888,10,40,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,2941,2942,2943,2944,2945,2946,2947,2948,2949,2950,2951,2952,2953,2954,2955,2956,2957,2958,2959,2960,2961,2962,2963,2964,2965,2966,2967,7,4,2968,2969,3009,3008,7,4,2969,2970,3010,3009,7,4,2970,2971,3011,3010,7,4,2971,2972,3012,3011,7,4,2972,2973,3013,3012,7,4,2973,2974,3014,3013,7,4,2974,2975,3015,3014,7,4,2975,2976,3016,3015,7,4,2976,2977,3017,3016,7,4,2977,2978,3018,3017,7,4,2978,2979,3019,3018,7,4,2979,2980,3020,3019,7,4,2980,2981,3021,3020,7,4,2981,2982,3022,3021,7,4,2982,2983,3023,3022,7,4,2983,2984,3024,3023,7,4,2984,2985,3025,3024,7,4,2985,2986,3026,3025,7,4,2986,2987,3027,3026,7,4,2987,2988,3028,3027,7,4,2988,2989,3029,3028,7,4,2989,2990,3030,3029,7,4,2990,2991,3031,3030,7,4,2991,2992,3032,3031,7,4,2992,2993,3033,3032,7,4,2993,2994,3034,3033,7,4,2994,2995,3035,3034,7,4,2995,2996,3036,3035,7,4,2996,2997,3037,3036,7,4,2997,2998,3038,3037,7,4,2998,2999,3039,3038,7,4,2999,3000,3040,3039,7,4,3000,3001,3041,3040,7,4,3001,3002,3042,3041,7,4,3002,3003,3043,3042,7,4,3003,3004,3044,3043,7,4,3004,3005,3045,3044,7,4,3005,3006,3046,3045,7,4,3006,3007,3047,3046,7,4,3007,2968,3008,3047,7,40,3007,3006,3005,3004,3003,3002,3001,3000,2999,2998,2997,2996,2995,2994,2993,2992,2991,2990,2989,2988,2987,2986,2985,2984,2983,2982,2981,2980,2979,2978,2977,2976,2975,2974,2973,2972,2971,2970,2969,2968,7,40,3008,3009,3010,3011,3012,3013,3014,3015,3016,3017,3018,3019,3020,3021,3022,3023,3024,3025,3026,3027,3028,3029,3030,3031,3032,3033,3034,3035,3036,3037,3038,3039,3040,3041,3042,3043,3044,3045,3046,3047,10,4,3048,3049,3089,3088,10,4,3049,3050,3090,3089,10,4,3050,3051,3091,3090,10,4,3051,3052,3092,3091,10,4,3052,3053,3093,3092,10,4,3053,3054,3094,3093,10,4,3054,3055,3095,3094,10,4,3055,3056,3096,3095,10,4,3056,3057,3097,3096,10,4,3057,3058,3098,3097,10,4,3058,3059,3099,3098,10,4,3059,3060,3100,3099,10,4,3060,3061,3101,3100,10,4,3061,3062,3102,3101,10,4,3062,3063,3103,3102,10,4,3063,3064,3104,3103,10,4,3064,3065,3105,3104,10,4,3065,3066,3106,3105,10,4,3066,3067,3107,3106,10,4,3067,3068,3108,3107,10,4,3068,3069,3109,3108,10,4,3069,3070,3110,3109,10,4,3070,3071,3111,3110,10,4,3071,3072,3112,3111,10,4,3072,3073,3113,3112,10,4,3073,3074,3114,3113,10,4,3074,3075,3115,3114,10,4,3075,3076,3116,3115,10,4,3076,3077,3117,3116,10,4,3077,3078,3118,3117,10,4,3078,3079,3119,3118,10,4,3079,3080,3120,3119,10,4,3080,3081,3121,3120,10,4,3081,3082,3122,3121,10,4,3082,3083,3123,3122,10,4,3083,3084,3124,3123,10,4,3084,3085,3125,3124,10,4,3085,3086,3126,3125,10,4,3086,3087,3127,3126,10,4,3087,3048,3088,3127,10,40,3087,3086,3085,3084,3083,3082,3081,3080,3079,3078,3077,3076,3075,3074,3073,3072,3071,3070,3069,3068,3067,3066,3065,3064,3063,3062,3061,3060,3059,3058,3057,3056,3055,3054,3053,3052,3051,3050,3049,3048,10,40,3088,3089,3090,3091,3092,3093,3094,3095,3096,3097,3098,3099,3100,3101,3102,3103,3104,3105,3106,3107,3108,3109,3110,3111,3112,3113,3114,3115,3116,3117,3118,3119,3120,3121,3122,3123,3124,3125,3126,3127,1,4,3129,3131,3130,3128,1,4,3132,3134,3135,3133,1,4,3132,3133,3129,3128,1,4,3130,3131,3135,3134,1,4,3130,3134,3132,3128,1,4,3129,3133,3135,3131,3,4,3137,3139,3138,3136,3,4,3140,3142,3143,3141,3,4,3140,3141,3137,3136,3,4,3138,3139,3143,3142,3,4,3138,3142,3140,3136,3,4,3137,3141,3143,3139,5,4,3145,3147,3146,3144,5,4,3148,3150,3151,3149,5,4,3148,3149,3145,3144,5,4,3146,3147,3151,3150,5,4,3146,3150,3148,3144,5,4,3145,3149,3151,3147,5,4,3153,3155,3154,3152,5,4,3156,3158,3159,3157,5,4,3156,3157,3153,3152,5,4,3154,3155,3159,3158,5,4,3154,3158,3156,3152,5,4,3153,3157,3159,3155,3,4,3161,3163,3162,3160,3,4,3164,3166,3167,3165,3,4,3164,3165,3161,3160,3,4,3162,3163,3167,3166,3,4,3162,3166,3164,3160,3,4,3161,3165,3167,3163,5,4,3169,3171,3170,3168,5,4,3172,3174,3175,3173,5,4,3172,3173,3169,3168,5,4,3170,3171,3175,3174,5,4,3170,3174,3172,3168,5,4,3169,3173,3175,3171,5,4,3177,3179,3178,3176,5,4,3180,3182,3183,3181,5,4,3180,3181,3177,3176,5,4,3178,3179,3183,3182,5,4,3178,3182,3180,3176,5,4,3177,3181,3183,3179,3,4,3185,3187,3186,3184,3,4,3188,3190,3191,3189,3,4,3188,3189,3185,3184,3,4,3186,3187,3191,3190,3,4,3186,3190,3188,3184,3,4,3185,3189,3191,3187,1,4,3193,3195,3194,3192,1,4,3196,3198,3199,3197,1,4,3196,3197,3193,3192,1,4,3194,3195,3199,3198,1,4,3194,3198,3196,3192,1,4,3193,3197,3199,3195,5,4,3201,3203,3202,3200,5,4,3204,3206,3207,3205,5,4,3204,3205,3201,3200,5,4,3202,3203,3207,3206,5,4,3202,3206,3204,3200,5,4,3201,3205,3207,3203,3,4,3209,3211,3210,3208,3,4,3212,3214,3215,3213,3,4,3212,3213,3209,3208,3,4,3210,3211,3215,3214,3,4,3210,3214,3212,3208,3,4,3209,3213,3215,3211,5,4,3217,3219,3218,3216,5,4,3220,3222,3223,3221,5,4,3220,3221,3217,3216,5,4,3218,3219,3223,3222,5,4,3218,3222,3220,3216,5,4,3217,3221,3223,3219,5,4,3225,3227,3226,3224,5,4,3228,3230,3231,3229,5,4,3228,3229,3225,3224,5,4,3226,3227,3231,3230,5,4,3226,3230,3228,3224,5,4,3225,3229,3231,3227,3,4,3233,3235,3234,3232,3,4,3236,3238,3239,3237,3,4,3236,3237,3233,3232,3,4,3234,3235,3239,3238,3,4,3234,3238,3236,3232,3,4,3233,3237,3239,3235,5,4,3241,3243,3242,3240,5,4,3244,3246,3247,3245,5,4,3244,3245,3241,3240,5,4,3242,3243,3247,3246,5,4,3242,3246,3244,3240,5,4,3241,3245,3247,3243,1,4,3249,3251,3250,3248,1,4,3252,3254,3255,3253,1,4,3252,3253,3249,3248,1,4,3250,3251,3255,3254,1,4,3250,3254,3252,3248,1,4,3249,3253,3255,3251,3,4,3257,3259,3258,3256,3,4,3260,3262,3263,3261,3,4,3260,3261,3257,3256,3,4,3258,3259,3263,3262,3,4,3258,3262,3260,3256,3,4,3257,3261,3263,3259,5,4,3265,3267,3266,3264,5,4,3268,3270,3271,3269,5,4,3268,3269,3265,3264,5,4,3266,3267,3271,3270,5,4,3266,3270,3268,3264,5,4,3265,3269,3271,3267,5,4,3273,3275,3274,3272,5,4,3276,3278,3279,3277,5,4,3276,3277,3273,3272,5,4,3274,3275,3279,3278,5,4,3274,3278,3276,3272,5,4,3273,3277,3279,3275,3,4,3281,3283,3282,3280,3,4,3284,3286,3287,3285,3,4,3284,3285,3281,3280,3,4,3282,3283,3287,3286,3,4,3282,3286,3284,3280,3,4,3281,3285,3287,3283,5,4,3289,3291,3290,3288,5,4,3292,3294,3295,3293,5,4,3292,3293,3289,3288,5,4,3290,3291,3295,3294,5,4,3290,3294,3292,3288,5,4,3289,3293,3295,3291,5,4,3297,3299,3298,3296,5,4,3300,3302,3303,3301,5,4,3300,3301,3297,3296,5,4,3298,3299,3303,3302,5,4,3298,3302,3300,3296,5,4,3297,3301,3303,3299,3,4,3305,3307,3306,3304,3,4,3308,3310,3311,3309,3,4,3308,3309,3305,3304,3,4,3306,3307,3311,3310,3,4,3306,3310,3308,3304,3,4,3305,3309,3311,3307,1,4,3313,3315,3314,3312,1,4,3316,3318,3319,3317,1,4,3316,3317,3313,3312,1,4,3314,3315,3319,3318,1,4,3314,3318,3316,3312,1,4,3313,3317,3319,3315,5,4,3321,3323,3322,3320,5,4,3324,3326,3327,3325,5,4,3324,3325,3321,3320,5,4,3322,3323,3327,3326,5,4,3322,3326,3324,3320,5,4,3321,3325,3327,3323,3,4,3329,3331,3330,3328,3,4,3332,3334,3335,3333,3,4,3332,3333,3329,3328,3,4,3330,3331,3335,3334,3,4,3330,3334,3332,3328,3,4,3329,3333,3335,3331,5,4,3337,3339,3338,3336,5,4,3340,3342,3343,3341,5,4,3340,3341,3337,3336,5,4,3338,3339,3343,3342,5,4,3338,3342,3340,3336,5,4,3337,3341,3343,3339,5,4,3345,3347,3346,3344,5,4,3348,3350,3351,3349,5,4,3348,3349,3345,3344,5,4,3346,3347,3351,3350,5,4,3346,3350,3348,3344,5,4,3345,3349,3351,3347,3,4,3353,3355,3354,3352,3,4,3356,3358,3359,3357,3,4,3356,3357,3353,3352,3,4,3354,3355,3359,3358,3,4,3354,3358,3356,3352,3,4,3353,3357,3359,3355,5,4,3361,3363,3362,3360,5,4,3364,3366,3367,3365,5,4,3364,3365,3361,3360,5,4,3362,3363,3367,3366,5,4,3362,3366,3364,3360,5,4,3361,3365,3367,3363,1,4,3369,3371,3370,3368,1,4,3372,3374,3375,3373,1,4,3372,3373,3369,3368,1,4,3370,3371,3375,3374,1,4,3370,3374,3372,3368,1,4,3369,3373,3375,3371,3,4,3377,3379,3378,3376,3,4,3380,3382,3383,3381,3,4,3380,3381,3377,3376,3,4,3378,3379,3383,3382,3,4,3378,3382,3380,3376,3,4,3377,3381,3383,3379,5,4,3385,3387,3386,3384,5,4,3388,3390,3391,3389,5,4,3388,3389,3385,3384,5,4,3386,3387,3391,3390,5,4,3386,3390,3388,3384,5,4,3385,3389,3391,3387,5,4,3393,3395,3394,3392,5,4,3396,3398,3399,3397,5,4,3396,3397,3393,3392,5,4,3394,3395,3399,3398,5,4,3394,3398,3396,3392,5,4,3393,3397,3399,3395,3,4,3401,3403,3402,3400,3,4,3404,3406,3407,3405,3,4,3404,3405,3401,3400,3,4,3402,3403,3407,3406,3,4,3402,3406,3404,3400,3,4,3401,3405,3407,3403,5,4,3409,3411,3410,3408,5,4,3412,3414,3415,3413,5,4,3412,3413,3409,3408,5,4,3410,3411,3415,3414,5,4,3410,3414,3412,3408,5,4,3409,3413,3415,3411,5,4,3417,3419,3418,3416,5,4,3420,3422,3423,3421,5,4,3420,3421,3417,3416,5,4,3418,3419,3423,3422,5,4,3418,3422,3420,3416,5,4,3417,3421,3423,3419,3,4,3425,3427,3426,3424,3,4,3428,3430,3431,3429,3,4,3428,3429,3425,3424,3,4,3426,3427,3431,3430,3,4,3426,3430,3428,3424,3,4,3425,3429,3431,3427,1,4,3433,3435,3434,3432,1,4,3436,3438,3439,3437,1,4,3436,3437,3433,3432,1,4,3434,3435,3439,3438,1,4,3434,3438,3436,3432,1,4,3433,3437,3439,3435,5,4,3441,3443,3442,3440,5,4,3444,3446,3447,3445,5,4,3444,3445,3441,3440,5,4,3442,3443,3447,3446,5,4,3442,3446,3444,3440,5,4,3441,3445,3447,3443,3,4,3449,3451,3450,3448,3,4,3452,3454,3455,3453,3,4,3452,3453,3449,3448,3,4,3450,3451,3455,3454,3,4,3450,3454,3452,3448,3,4,3449,3453,3455,3451,5,4,3457,3459,3458,3456,5,4,3460,3462,3463,3461,5,4,3460,3461,3457,3456,5,4,3458,3459,3463,3462,5,4,3458,3462,3460,3456,5,4,3457,3461,3463,3459,5,4,3465,3467,3466,3464,5,4,3468,3470,3471,3469,5,4,3468,3469,3465,3464,5,4,3466,3467,3471,3470,5,4,3466,3470,3468,3464,5,4,3465,3469,3471,3467,3,4,3473,3475,3474,3472,3,4,3476,3478,3479,3477,3,4,3476,3477,3473,3472,3,4,3474,3475,3479,3478,3,4,3474,3478,3476,3472,3,4,3473,3477,3479,3475,5,4,3481,3483,3482,3480,5,4,3484,3486,3487,3485,5,4,3484,3485,3481,3480,5,4,3482,3483,3487,3486,5,4,3482,3486,3484,3480,5,4,3481,3485,3487,3483,11,4,3488,3489,3505,3504,11,4,3489,3490,3506,3505,11,4,3490,3491,3507,3506,11,4,3491,3492,3508,3507,11,4,3492,3493,3509,3508,11,4,3493,3494,3510,3509,11,4,3494,3495,3511,3510,11,4,3495,3496,3512,3511,11,4,3496,3497,3513,3512,11,4,3497,3498,3514,3513,11,4,3498,3499,3515,3514,11,4,3499,3500,3516,3515,11,4,3500,3501,3517,3516,11,4,3501,3502,3518,3517,11,4,3502,3503,3519,3518,11,4,3503,3488,3504,3519,11,16,3503,3502,3501,3500,3499,3498,3497,3496,3495,3494,3493,3492,3491,3490,3489,3488,11,16,3504,3505,3506,3507,3508,3509,3510,3511,3512,3513,3514,3515,3516,3517,3518,3519,3,4,3520,3521,3533,3532,3,4,3521,3522,3534,3533,3,4,3522,3523,3535,3534,3,4,3523,3524,3536,3535,3,4,3524,3525,3537,3536,3,4,3525,3526,3538,3537,3,4,3526,3527,3539,3538,3,4,3527,3528,3540,3539,3,4,3528,3529,3541,3540,3,4,3529,3530,3542,3541,3,4,3530,3531,3543,3542,3,4,3531,3520,3532,3543,3,12,3531,3530,3529,3528,3527,3526,3525,3524,3523,3522,3521,3520,3,12,3532,3533,3534,3535,3536,3537,3538,3539,3540,3541,3542,3543,6,4,3544,3545,3557,3556,6,4,3545,3546,3558,3557,6,4,3546,3547,3559,3558,6,4,3547,3548,3560,3559,6,4,3548,3549,3561,3560,6,4,3549,3550,3562,3561,6,4,3550,3551,3563,3562,6,4,3551,3552,3564,3563,6,4,3552,3553,3565,3564,6,4,3553,3554,3566,3565,6,4,3554,3555,3567,3566,6,4,3555,3544,3556,3567,6,12,3555,3554,3553,3552,3551,3550,3549,3548,3547,3546,3545,3544,6,12,3556,3557,3558,3559,3560,3561,3562,3563,3564,3565,3566,3567]],"chen":[[8740,0,0,8632,1367,0,8312,2701,0,7787,3968,0,7071,5137,0,6180,6180,0,5137,7071,0,3968,7787,0,2701,8312,0,1367,8632,0,0,8740,0,-1367,8632,0,-2701,8312,0,-3968,7787,0,-5137,7071,0,-6180,6180,0,-7071,5137,0,-7787,3968,0,-8312,2701,0,-8632,1367,0,-8740,0,0,-8632,-1367,0,-8312,-2701,0,-7787,-3968,0,-7071,-5137,0,-6180,-6180,0,-5137,-7071,0,-3968,-7787,0,-2701,-8312,0,-1367,-8632,0,0,-8740,0,1367,-8632,0,2701,-8312,0,3968,-7787,0,5137,-7071,0,6180,-6180,0,7071,-5137,0,7787,-3968,0,8312,-2701,0,8632,-1367,0,9330,0,280,9215,1460,280,8873,2883,280,8313,4236,280,7548,5484,280,6597,6597,280,5484,7548,280,4236,8313,280,2883,8873,280,1460,9215,280,0,9330,280,-1460,9215,280,-2883,8873,280,-4236,8313,280,-5484,7548,280,-6597,6597,280,-7548,5484,280,-8313,4236,280,-8873,2883,280,-9215,1460,280,-9330,0,280,-9215,-1460,280,-8873,-2883,280,-8313,-4236,280,-7548,-5484,280,-6597,-6597,280,-5484,-7548,280,-4236,-8313,280,-2883,-8873,280,-1460,-9215,280,0,-9330,280,1460,-9215,280,2883,-8873,280,4236,-8313,280,5484,-7548,280,6597,-6597,280,7548,-5484,280,8313,-4236,280,8873,-2883,280,9215,-1460,280,9450,0,1100,9334,1478,1100,8987,2920,1100,8420,4290,1100,7645,5555,1100,6682,6682,1100,5555,7645,1100,4290,8420,1100,2920,8987,1100,1478,9334,1100,0,9450,1100,-1478,9334,1100,-2920,8987,1100,-4290,8420,1100,-5555,7645,1100,-6682,6682,1100,-7645,5555,1100,-8420,4290,1100,-8987,2920,1100,-9334,1478,1100,-9450,0,1100,-9334,-1478,1100,-8987,-2920,1100,-8420,-4290,1100,-7645,-5555,1100,-6682,-6682,1100,-5555,-7645,1100,-4290,-8420,1100,-2920,-8987,1100,-1478,-9334,1100,0,-9450,1100,1478,-9334,1100,2920,-8987,1100,4290,-8420,1100,5555,-7645,1100,6682,-6682,1100,7645,-5555,1100,8420,-4290,1100,8987,-2920,1100,9334,-1478,1100,8600,0,1750,8494,1345,1750,8179,2658,1750,7663,3904,1750,6958,5055,1750,6081,6081,1750,5055,6958,1750,3904,7663,1750,2658,8179,1750,1345,8494,1750,0,8600,1750,-1345,8494,1750,-2658,8179,1750,-3904,7663,1750,-5055,6958,1750,-6081,6081,1750,-6958,5055,1750,-7663,3904,1750,-8179,2658,1750,-8494,1345,1750,-8600,0,1750,-8494,-1345,1750,-8179,-2658,1750,-7663,-3904,1750,-6958,-5055,1750,-6081,-6081,1750,-5055,-6958,1750,-3904,-7663,1750,-2658,-8179,1750,-1345,-8494,1750,0,-8600,1750,1345,-8494,1750,2658,-8179,1750,3904,-7663,1750,5055,-6958,1750,6081,-6081,1750,6958,-5055,1750,7663,-3904,1750,8179,-2658,1750,8494,-1345,1750,5600,0,2080,5531,876,2080,5326,1730,2080,4990,2542,2080,4530,3292,2080,3960,3960,2080,3292,4530,2080,2542,4990,2080,1730,5326,2080,876,5531,2080,0,5600,2080,-876,5531,2080,-1730,5326,2080,-2542,4990,2080,-3292,4530,2080,-3960,3960,2080,-4530,3292,2080,-4990,2542,2080,-5326,1730,2080,-5531,876,2080,-5600,0,2080,-5531,-876,2080,-5326,-1730,2080,-4990,-2542,2080,-4530,-3292,2080,-3960,-3960,2080,-3292,-4530,2080,-2542,-4990,2080,-1730,-5326,2080,-876,-5531,2080,0,-5600,2080,876,-5531,2080,1730,-5326,2080,2542,-4990,2080,3292,-4530,2080,3960,-3960,2080,4530,-3292,2080,4990,-2542,2080,5326,-1730,2080,5531,-876,2080,3970,0,2700,3921,621,2700,3776,1227,2700,3537,1802,2700,3212,2334,2700,2807,2807,2700,2334,3212,2700,1802,3537,2700,1227,3776,2700,621,3921,2700,0,3970,2700,-621,3921,2700,-1227,3776,2700,-1802,3537,2700,-2334,3212,2700,-2807,2807,2700,-3212,2334,2700,-3537,1802,2700,-3776,1227,2700,-3921,621,2700,-3970,0,2700,-3921,-621,2700,-3776,-1227,2700,-3537,-1802,2700,-3212,-2334,2700,-2807,-2807,2700,-2334,-3212,2700,-1802,-3537,2700,-1227,-3776,2700,-621,-3921,2700,0,-3970,2700,621,-3921,2700,1227,-3776,2700,1802,-3537,2700,2334,-3212,2700,2807,-2807,2700,3212,-2334,2700,3537,-1802,2700,3776,-1227,2700,3921,-621,2700,9380,0,985,9265,1467,985,8921,2899,985,8358,4258,985,7589,5513,985,6633,6633,985,5513,7589,985,4258,8358,985,2899,8921,985,1467,9265,985,0,9380,985,-1467,9265,985,-2899,8921,985,-4258,8358,985,-5513,7589,985,-6633,6633,985,-7589,5513,985,-8358,4258,985,-8921,2899,985,-9265,1467,985,-9380,0,985,-9265,-1467,985,-8921,-2899,985,-8358,-4258,985,-7589,-5513,985,-6633,-6633,985,-5513,-7589,985,-4258,-8358,985,-2899,-8921,985,-1467,-9265,985,0,-9380,985,1467,-9265,985,2899,-8921,985,4258,-8358,985,5513,-7589,985,6633,-6633,985,7589,-5513,985,8358,-4258,985,8921,-2899,985,9265,-1467,985,9380,0,1395,9265,1467,1395,8921,2899,1395,8358,4258,1395,7589,5513,1395,6633,6633,1395,5513,7589,1395,4258,8358,1395,2899,8921,1395,1467,9265,1395,0,9380,1395,-1467,9265,1395,-2899,8921,1395,-4258,8358,1395,-5513,7589,1395,-6633,6633,1395,-7589,5513,1395,-8358,4258,1395,-8921,2899,1395,-9265,1467,1395,-9380,0,1395,-9265,-1467,1395,-8921,-2899,1395,-8358,-4258,1395,-7589,-5513,1395,-6633,-6633,1395,-5513,-7589,1395,-4258,-8358,1395,-2899,-8921,1395,-1467,-9265,1395,0,-9380,1395,1467,-9265,1395,2899,-8921,1395,4258,-8358,1395,5513,-7589,1395,6633,-6633,1395,7589,-5513,1395,8358,-4258,1395,8921,-2899,1395,9265,-1467,1395,3340,0,1720,3226,864,1720,2893,1670,1720,2362,2362,1720,1670,2893,1720,864,3226,1720,0,3340,1720,-864,3226,1720,-1670,2893,1720,-2362,2362,1720,-2893,1670,1720,-3226,864,1720,-3340,0,1720,-3226,-864,1720,-2893,-1670,1720,-2362,-2362,1720,-1670,-2893,1720,-864,-3226,1720,0,-3340,1720,864,-3226,1720,1670,-2893,1720,2362,-2362,1720,2893,-1670,1720,3226,-864,1720,3340,0,3320,3226,864,3320,2893,1670,3320,2362,2362,3320,1670,2893,3320,864,3226,3320,0,3340,3320,-864,3226,3320,-1670,2893,3320,-2362,2362,3320,-2893,1670,3320,-3226,864,3320,-3340,0,3320,-3226,-864,3320,-2893,-1670,3320,-2362,-2362,3320,-1670,-2893,3320,-864,-3226,3320,0,-3340,3320,864,-3226,3320,1670,-2893,3320,2362,-2362,3320,2893,-1670,3320,3226,-864,3320,3340,0,3040,3226,864,3040,2893,1670,3040,2362,2362,3040,1670,2893,3040,864,3226,3040,0,3340,3040,-864,3226,3040,-1670,2893,3040,-2362,2362,3040,-2893,1670,3040,-3226,864,3040,-3340,0,3040,-3226,-864,3040,-2893,-1670,3040,-2362,-2362,3040,-1670,-2893,3040,-864,-3226,3040,0,-3340,3040,864,-3226,3040,1670,-2893,3040,2362,-2362,3040,2893,-1670,3040,3226,-864,3040,3340,0,3460,3226,864,3460,2893,1670,3460,2362,2362,3460,1670,2893,3460,864,3226,3460,0,3340,3460,-864,3226,3460,-1670,2893,3460,-2362,2362,3460,-2893,1670,3460,-3226,864,3460,-3340,0,3460,-3226,-864,3460,-2893,-1670,3460,-2362,-2362,3460,-1670,-2893,3460,-864,-3226,3460,0,-3340,3460,864,-3226,3460,1670,-2893,3460,2362,-2362,3460,2893,-1670,3460,3226,-864,3460,1550,0,3295,1497,401,3295,1342,775,3295,1096,1096,3295,775,1342,3295,401,1497,3295,0,1550,3295,-401,1497,3295,-775,1342,3295,-1096,1096,3295,-1342,775,3295,-1497,401,3295,-1550,0,3295,-1497,-401,3295,-1342,-775,3295,-1096,-1096,3295,-775,-1342,3295,-401,-1497,3295,0,-1550,3295,401,-1497,3295,775,-1342,3295,1096,-1096,3295,1342,-775,3295,1497,-401,3295,1550,0,10205,1497,401,10205,1342,775,10205,1096,1096,10205,775,1342,10205,401,1497,10205,0,1550,10205,-401,1497,10205,-775,1342,10205,-1096,1096,10205,-1342,775,10205,-1497,401,10205,-1550,0,10205,-1497,-401,10205,-1342,-775,10205,-1096,-1096,10205,-775,-1342,10205,-401,-1497,10205,0,-1550,10205,401,-1497,10205,775,-1342,10205,1096,-1096,10205,1342,-775,10205,1497,-401,10205,1880,0,3705,1816,487,3705,1628,940,3705,1329,1329,3705,940,1628,3705,487,1816,3705,0,1880,3705,-487,1816,3705,-940,1628,3705,-1329,1329,3705,-1628,940,3705,-1816,487,3705,-1880,0,3705,-1816,-487,3705,-1628,-940,3705,-1329,-1329,3705,-940,-1628,3705,-487,-1816,3705,0,-1880,3705,487,-1816,3705,940,-1628,3705,1329,-1329,3705,1628,-940,3705,1816,-487,3705,1880,0,4275,1816,487,4275,1628,940,4275,1329,1329,4275,940,1628,4275,487,1816,4275,0,1880,4275,-487,1816,4275,-940,1628,4275,-1329,1329,4275,-1628,940,4275,-1816,487,4275,-1880,0,4275,-1816,-487,4275,-1628,-940,4275,-1329,-1329,4275,-940,-1628,4275,-487,-1816,4275,0,-1880,4275,487,-1816,4275,940,-1628,4275,1329,-1329,4275,1628,-940,4275,1816,-487,4275,1880,0,4585,1816,487,4585,1628,940,4585,1329,1329,4585,940,1628,4585,487,1816,4585,0,1880,4585,-487,1816,4585,-940,1628,4585,-1329,1329,4585,-1628,940,4585,-1816,487,4585,-1880,0,4585,-1816,-487,4585,-1628,-940,4585,-1329,-1329,4585,-940,-1628,4585,-487,-1816,4585,0,-1880,4585,487,-1816,4585,940,-1628,4585,1329,-1329,4585,1628,-940,4585,1816,-487,4585,1880,0,5155,1816,487,5155,1628,940,5155,1329,1329,5155,940,1628,5155,487,1816,5155,0,1880,5155,-487,1816,5155,-940,1628,5155,-1329,1329,5155,-1628,940,5155,-1816,487,5155,-1880,0,5155,-1816,-487,5155,-1628,-940,5155,-1329,-1329,5155,-940,-1628,5155,-487,-1816,5155,0,-1880,5155,487,-1816,5155,940,-1628,5155,1329,-1329,5155,1628,-940,5155,1816,-487,5155,1880,0,8545,1816,487,8545,1628,940,8545,1329,1329,8545,940,1628,8545,487,1816,8545,0,1880,8545,-487,1816,8545,-940,1628,8545,-1329,1329,8545,-1628,940,8545,-1816,487,8545,-1880,0,8545,-1816,-487,8545,-1628,-940,8545,-1329,-1329,8545,-940,-1628,8545,-487,-1816,8545,0,-1880,8545,487,-1816,8545,940,-1628,8545,1329,-1329,8545,1628,-940,8545,1816,-487,8545,1880,0,9115,1816,487,9115,1628,940,9115,1329,1329,9115,940,1628,9115,487,1816,9115,0,1880,9115,-487,1816,9115,-940,1628,9115,-1329,1329,9115,-1628,940,9115,-1816,487,9115,-1880,0,9115,-1816,-487,9115,-1628,-940,9115,-1329,-1329,9115,-940,-1628,9115,-487,-1816,9115,0,-1880,9115,487,-1816,9115,940,-1628,9115,1329,-1329,9115,1628,-940,9115,1816,-487,9115,1880,0,9345,1816,487,9345,1628,940,9345,1329,1329,9345,940,1628,9345,487,1816,9345,0,1880,9345,-487,1816,9345,-940,1628,9345,-1329,1329,9345,-1628,940,9345,-1816,487,9345,-1880,0,9345,-1816,-487,9345,-1628,-940,9345,-1329,-1329,9345,-940,-1628,9345,-487,-1816,9345,0,-1880,9345,487,-1816,9345,940,-1628,9345,1329,-1329,9345,1628,-940,9345,1816,-487,9345,1880,0,9915,1816,487,9915,1628,940,9915,1329,1329,9915,940,1628,9915,487,1816,9915,0,1880,9915,-487,1816,9915,-940,1628,9915,-1329,1329,9915,-1628,940,9915,-1816,487,9915,-1880,0,9915,-1816,-487,9915,-1628,-940,9915,-1329,-1329,9915,-940,-1628,9915,-487,-1816,9915,0,-1880,9915,487,-1816,9915,940,-1628,9915,1329,-1329,9915,1628,-940,9915,1816,-487,9915,-11315,-1080,10350,-11482,-1247,11095,-11482,-1247,11285,-11315,-1080,12030,-11482,-335,10183,-11860,-335,11095,-11860,-335,11285,-11482,-335,12197,-11482,335,10183,-11860,335,11095,-11860,335,11285,-11482,335,12197,-11315,1080,10350,-11482,1247,11095,-11482,1247,11285,-11315,1080,12030,11315,-1080,10350,11482,-1247,11095,11482,-1247,11285,11315,-1080,12030,11482,-335,10183,11860,-335,11095,11860,-335,11285,11482,-335,12197,11482,335,10183,11860,335,11095,11860,335,11285,11482,335,12197,11315,1080,10350,11482,1247,11095,11482,1247,11285,11315,1080,12030,-10570,-1247,10183,10570,-1247,10183,-10570,-1625,11095,10570,-1625,11095,-10570,-1625,11285,10570,-1625,11285,-10570,-1247,12197,10570,-1247,12197,-10570,1247,10183,10570,1247,10183,-10570,1625,11095,10570,1625,11095,-10570,1625,11285,10570,1625,11285,-10570,1247,12197,10570,1247,12197,-10570,-335,9805,-10570,335,9805,10570,-335,9805,10570,335,9805,-10570,-335,12575,-10570,335,12575,10570,-335,12575,10570,335,12575,-11987,-1167,10558,-12141,-1321,11245,-12141,-1321,28215,-11987,-1167,28902,-12141,-480,10404,-12490,-480,11245,-12490,-480,28215,-12141,-480,29056,-12141,480,10404,-12490,480,11245,-12490,480,28215,-12141,480,29056,-11987,1167,10558,-12141,1321,11245,-12141,1321,28215,-11987,1167,28902,-10493,-1167,10558,-10339,-1321,11245,-10339,-1321,28215,-10493,-1167,28902,-10339,-480,10404,-9990,-480,11245,-9990,-480,28215,-10339,-480,29056,-10339,480,10404,-9990,480,11245,-9990,480,28215,-10339,480,29056,-10493,1167,10558,-10339,1321,11245,-10339,1321,28215,-10493,1167,28902,-11300,-1321,10404,-11180,-1321,10404,-11300,-1670,11245,-11180,-1670,11245,-11300,-1670,28215,-11180,-1670,28215,-11300,-1321,29056,-11180,-1321,29056,-11300,1321,10404,-11180,1321,10404,-11300,1670,11245,-11180,1670,11245,-11300,1670,28215,-11180,1670,28215,-11300,1321,29056,-11180,1321,29056,-11300,-480,10055,-11300,480,10055,-11180,-480,10055,-11180,480,10055,-11300,-480,29405,-11300,480,29405,-11180,-480,29405,-11180,480,29405,-11500,-1760,12970,-11500,-1760,27290,-11500,-1520,12970,-11500,-1520,27290,-10980,-1760,12970,-10980,-1760,27290,-10980,-1520,12970,-10980,-1520,27290,-12080,-1520,26930,-12080,-1468,26537,-12080,-1316,26170,-12080,-1075,25855,-12080,-760,25614,-12080,-393,25462,-12080,0,25410,-12080,393,25462,-12080,760,25614,-12080,1075,25855,-12080,1316,26170,-12080,1468,26537,-12080,1520,26930,-12080,1468,27323,-12080,1316,27690,-12080,1075,28005,-12080,760,28246,-12080,393,28398,-12080,0,28450,-12080,-393,28398,-12080,-760,28246,-12080,-1075,28005,-12080,-1316,27690,-12080,-1468,27323,-8220,-1520,26930,-8220,-1468,26537,-8220,-1316,26170,-8220,-1075,25855,-8220,-760,25614,-8220,-393,25462,-8220,0,25410,-8220,393,25462,-8220,760,25614,-8220,1075,25855,-8220,1316,26170,-8220,1468,26537,-8220,1520,26930,-8220,1468,27323,-8220,1316,27690,-8220,1075,28005,-8220,760,28246,-8220,393,28398,-8220,0,28450,-8220,-393,28398,-8220,-760,28246,-8220,-1075,28005,-8220,-1316,27690,-8220,-1468,27323,-13165,-2220,26930,-13165,-2144,26355,-13165,-1923,25820,-13165,-1570,25360,-13165,-1110,25007,-13165,-575,24786,-13165,0,24710,-13165,575,24786,-13165,1110,25007,-13165,1570,25360,-13165,1923,25820,-13165,2144,26355,-13165,2220,26930,-13165,2144,27505,-13165,1923,28040,-13165,1570,28500,-13165,1110,28853,-13165,575,29074,-13165,0,29150,-13165,-575,29074,-13165,-1110,28853,-13165,-1570,28500,-13165,-1923,28040,-13165,-2144,27505,-12175,-2220,26930,-12175,-2144,26355,-12175,-1923,25820,-12175,-1570,25360,-12175,-1110,25007,-12175,-575,24786,-12175,0,24710,-12175,575,24786,-12175,1110,25007,-12175,1570,25360,-12175,1923,25820,-12175,2144,26355,-12175,2220,26930,-12175,2144,27505,-12175,1923,28040,-12175,1570,28500,-12175,1110,28853,-12175,575,29074,-12175,0,29150,-12175,-575,29074,-12175,-1110,28853,-12175,-1570,28500,-12175,-1923,28040,-12175,-2144,27505,-13585,-1510,26930,-13585,-1459,26539,-13585,-1308,26175,-13585,-1068,25862,-13585,-755,25622,-13585,-391,25471,-13585,0,25420,-13585,391,25471,-13585,755,25622,-13585,1068,25862,-13585,1308,26175,-13585,1459,26539,-13585,1510,26930,-13585,1459,27321,-13585,1308,27685,-13585,1068,27998,-13585,755,28238,-13585,391,28389,-13585,0,28440,-13585,-391,28389,-13585,-755,28238,-13585,-1068,27998,-13585,-1308,27685,-13585,-1459,27321,-13095,-1510,26930,-13095,-1459,26539,-13095,-1308,26175,-13095,-1068,25862,-13095,-755,25622,-13095,-391,25471,-13095,0,25420,-13095,391,25471,-13095,755,25622,-13095,1068,25862,-13095,1308,26175,-13095,1459,26539,-13095,1510,26930,-13095,1459,27321,-13095,1308,27685,-13095,1068,27998,-13095,755,28238,-13095,391,28389,-13095,0,28440,-13095,-391,28389,-13095,-755,28238,-13095,-1068,27998,-13095,-1308,27685,-13095,-1459,27321,-13825,-650,26930,-13825,-628,26762,-13825,-563,26605,-13825,-460,26470,-13825,-325,26367,-13825,-168,26302,-13825,0,26280,-13825,168,26302,-13825,325,26367,-13825,460,26470,-13825,563,26605,-13825,628,26762,-13825,650,26930,-13825,628,27098,-13825,563,27255,-13825,460,27390,-13825,325,27493,-13825,168,27558,-13825,0,27580,-13825,-168,27558,-13825,-325,27493,-13825,-460,27390,-13825,-563,27255,-13825,-628,27098,-13475,-650,26930,-13475,-628,26762,-13475,-563,26605,-13475,-460,26470,-13475,-325,26367,-13475,-168,26302,-13475,0,26280,-13475,168,26302,-13475,325,26367,-13475,460,26470,-13475,563,26605,-13475,628,26762,-13475,650,26930,-13475,628,27098,-13475,563,27255,-13475,460,27390,-13475,325,27493,-13475,168,27558,-13475,0,27580,-13475,-168,27558,-13475,-325,27493,-13475,-460,27390,-13475,-563,27255,-13475,-628,27098,10493,-1167,10558,10339,-1321,11245,10339,-1321,28215,10493,-1167,28902,10339,-480,10404,9990,-480,11245,9990,-480,28215,10339,-480,29056,10339,480,10404,9990,480,11245,9990,480,28215,10339,480,29056,10493,1167,10558,10339,1321,11245,10339,1321,28215,10493,1167,28902,11987,-1167,10558,12141,-1321,11245,12141,-1321,28215,11987,-1167,28902,12141,-480,10404,12490,-480,11245,12490,-480,28215,12141,-480,29056,12141,480,10404,12490,480,11245,12490,480,28215,12141,480,29056,11987,1167,10558,12141,1321,11245,12141,1321,28215,11987,1167,28902,11180,-1321,10404,11300,-1321,10404,11180,-1670,11245,11300,-1670,11245,11180,-1670,28215,11300,-1670,28215,11180,-1321,29056,11300,-1321,29056,11180,1321,10404,11300,1321,10404,11180,1670,11245,11300,1670,11245,11180,1670,28215,11300,1670,28215,11180,1321,29056,11300,1321,29056,11180,-480,10055,11180,480,10055,11300,-480,10055,11300,480,10055,11180,-480,29405,11180,480,29405,11300,-480,29405,11300,480,29405,10980,-1760,12970,10980,-1760,27290,10980,-1520,12970,10980,-1520,27290,11500,-1760,12970,11500,-1760,27290,11500,-1520,12970,11500,-1520,27290,8220,-1520,26930,8220,-1468,26537,8220,-1316,26170,8220,-1075,25855,8220,-760,25614,8220,-393,25462,8220,0,25410,8220,393,25462,8220,760,25614,8220,1075,25855,8220,1316,26170,8220,1468,26537,8220,1520,26930,8220,1468,27323,8220,1316,27690,8220,1075,28005,8220,760,28246,8220,393,28398,8220,0,28450,8220,-393,28398,8220,-760,28246,8220,-1075,28005,8220,-1316,27690,8220,-1468,27323,12080,-1520,26930,12080,-1468,26537,12080,-1316,26170,12080,-1075,25855,12080,-760,25614,12080,-393,25462,12080,0,25410,12080,393,25462,12080,760,25614,12080,1075,25855,12080,1316,26170,12080,1468,26537,12080,1520,26930,12080,1468,27323,12080,1316,27690,12080,1075,28005,12080,760,28246,12080,393,28398,12080,0,28450,12080,-393,28398,12080,-760,28246,12080,-1075,28005,12080,-1316,27690,12080,-1468,27323,12175,-2220,26930,12175,-2144,26355,12175,-1923,25820,12175,-1570,25360,12175,-1110,25007,12175,-575,24786,12175,0,24710,12175,575,24786,12175,1110,25007,12175,1570,25360,12175,1923,25820,12175,2144,26355,12175,2220,26930,12175,2144,27505,12175,1923,28040,12175,1570,28500,12175,1110,28853,12175,575,29074,12175,0,29150,12175,-575,29074,12175,-1110,28853,12175,-1570,28500,12175,-1923,28040,12175,-2144,27505,13165,-2220,26930,13165,-2144,26355,13165,-1923,25820,13165,-1570,25360,13165,-1110,25007,13165,-575,24786,13165,0,24710,13165,575,24786,13165,1110,25007,13165,1570,25360,13165,1923,25820,13165,2144,26355,13165,2220,26930,13165,2144,27505,13165,1923,28040,13165,1570,28500,13165,1110,28853,13165,575,29074,13165,0,29150,13165,-575,29074,13165,-1110,28853,13165,-1570,28500,13165,-1923,28040,13165,-2144,27505,13095,-1510,26930,13095,-1459,26539,13095,-1308,26175,13095,-1068,25862,13095,-755,25622,13095,-391,25471,13095,0,25420,13095,391,25471,13095,755,25622,13095,1068,25862,13095,1308,26175,13095,1459,26539,13095,1510,26930,13095,1459,27321,13095,1308,27685,13095,1068,27998,13095,755,28238,13095,391,28389,13095,0,28440,13095,-391,28389,13095,-755,28238,13095,-1068,27998,13095,-1308,27685,13095,-1459,27321,13585,-1510,26930,13585,-1459,26539,13585,-1308,26175,13585,-1068,25862,13585,-755,25622,13585,-391,25471,13585,0,25420,13585,391,25471,13585,755,25622,13585,1068,25862,13585,1308,26175,13585,1459,26539,13585,1510,26930,13585,1459,27321,13585,1308,27685,13585,1068,27998,13585,755,28238,13585,391,28389,13585,0,28440,13585,-391,28389,13585,-755,28238,13585,-1068,27998,13585,-1308,27685,13585,-1459,27321,13475,-650,26930,13475,-628,26762,13475,-563,26605,13475,-460,26470,13475,-325,26367,13475,-168,26302,13475,0,26280,13475,168,26302,13475,325,26367,13475,460,26470,13475,563,26605,13475,628,26762,13475,650,26930,13475,628,27098,13475,563,27255,13475,460,27390,13475,325,27493,13475,168,27558,13475,0,27580,13475,-168,27558,13475,-325,27493,13475,-460,27390,13475,-563,27255,13475,-628,27098,13825,-650,26930,13825,-628,26762,13825,-563,26605,13825,-460,26470,13825,-325,26367,13825,-168,26302,13825,0,26280,13825,168,26302,13825,325,26367,13825,460,26470,13825,563,26605,13825,628,26762,13825,650,26930,13825,628,27098,13825,563,27255,13825,460,27390,13825,325,27493,13825,168,27558,13825,0,27580,13825,-168,27558,13825,-325,27493,13825,-460,27390,13825,-563,27255,13825,-628,27098,-7326,-3956,16434,-7881,-4511,18905,-7881,-4511,34215,-7326,-3956,36686,-7881,-1485,15879,-9135,-1485,18905,-9135,-1485,34215,-7881,-1485,37241,-7881,1485,15879,-9135,1485,18905,-9135,1485,34215,-7881,1485,37241,-7326,3956,16434,-7881,4511,18905,-7881,4511,34215,-7326,3956,36686,7326,-3956,16434,7881,-4511,18905,7881,-4511,34215,7326,-3956,36686,7881,-1485,15879,9135,-1485,18905,9135,-1485,34215,7881,-1485,37241,7881,1485,15879,9135,1485,18905,9135,1485,34215,7881,1485,37241,7326,3956,16434,7881,4511,18905,7881,4511,34215,7326,3956,36686,-4855,-4511,15879,4855,-4511,15879,-4855,-5765,18905,4855,-5765,18905,-4855,-5765,34215,4855,-5765,34215,-4855,-4511,37241,4855,-4511,37241,-4855,4511,15879,4855,4511,15879,-4855,5765,18905,4855,5765,18905,-4855,5765,34215,4855,5765,34215,-4855,4511,37241,4855,4511,37241,-4855,-1485,14625,-4855,1485,14625,4855,-1485,14625,4855,1485,14625,-4855,-1485,38495,-4855,1485,38495,4855,-1485,38495,4855,1485,38495,-3689,-1169,38371,-3703,-1183,38435,-3703,-1183,38465,-3689,-1169,38529,-3703,-1105,38357,-3735,-1105,38435,-3735,-1105,38465,-3703,-1105,38543,-3703,1105,38357,-3735,1105,38435,-3735,1105,38465,-3703,1105,38543,-3689,1169,38371,-3703,1183,38435,-3703,1183,38465,-3689,1169,38529,-2991,-1169,38371,-2977,-1183,38435,-2977,-1183,38465,-2991,-1169,38529,-2977,-1105,38357,-2945,-1105,38435,-2945,-1105,38465,-2977,-1105,38543,-2977,1105,38357,-2945,1105,38435,-2945,1105,38465,-2977,1105,38543,-2991,1169,38371,-2977,1183,38435,-2977,1183,38465,-2991,1169,38529,-3625,-1183,38357,-3055,-1183,38357,-3625,-1215,38435,-3055,-1215,38435,-3625,-1215,38465,-3055,-1215,38465,-3625,-1183,38543,-3055,-1183,38543,-3625,1183,38357,-3055,1183,38357,-3625,1215,38435,-3055,1215,38435,-3625,1215,38465,-3055,1215,38465,-3625,1183,38543,-3055,1183,38543,-3625,-1105,38325,-3625,1105,38325,-3055,-1105,38325,-3055,1105,38325,-3625,-1105,38575,-3625,1105,38575,-3055,-1105,38575,-3055,1105,38575,-2019,-1169,38371,-2033,-1183,38435,-2033,-1183,38465,-2019,-1169,38529,-2033,-1105,38357,-2065,-1105,38435,-2065,-1105,38465,-2033,-1105,38543,-2033,1105,38357,-2065,1105,38435,-2065,1105,38465,-2033,1105,38543,-2019,1169,38371,-2033,1183,38435,-2033,1183,38465,-2019,1169,38529,-1321,-1169,38371,-1307,-1183,38435,-1307,-1183,38465,-1321,-1169,38529,-1307,-1105,38357,-1275,-1105,38435,-1275,-1105,38465,-1307,-1105,38543,-1307,1105,38357,-1275,1105,38435,-1275,1105,38465,-1307,1105,38543,-1321,1169,38371,-1307,1183,38435,-1307,1183,38465,-1321,1169,38529,-1955,-1183,38357,-1385,-1183,38357,-1955,-1215,38435,-1385,-1215,38435,-1955,-1215,38465,-1385,-1215,38465,-1955,-1183,38543,-1385,-1183,38543,-1955,1183,38357,-1385,1183,38357,-1955,1215,38435,-1385,1215,38435,-1955,1215,38465,-1385,1215,38465,-1955,1183,38543,-1385,1183,38543,-1955,-1105,38325,-1955,1105,38325,-1385,-1105,38325,-1385,1105,38325,-1955,-1105,38575,-1955,1105,38575,-1385,-1105,38575,-1385,1105,38575,-349,-1169,38371,-363,-1183,38435,-363,-1183,38465,-349,-1169,38529,-363,-1105,38357,-395,-1105,38435,-395,-1105,38465,-363,-1105,38543,-363,1105,38357,-395,1105,38435,-395,1105,38465,-363,1105,38543,-349,1169,38371,-363,1183,38435,-363,1183,38465,-349,1169,38529,349,-1169,38371,363,-1183,38435,363,-1183,38465,349,-1169,38529,363,-1105,38357,395,-1105,38435,395,-1105,38465,363,-1105,38543,363,1105,38357,395,1105,38435,395,1105,38465,363,1105,38543,349,1169,38371,363,1183,38435,363,1183,38465,349,1169,38529,-285,-1183,38357,285,-1183,38357,-285,-1215,38435,285,-1215,38435,-285,-1215,38465,285,-1215,38465,-285,-1183,38543,285,-1183,38543,-285,1183,38357,285,1183,38357,-285,1215,38435,285,1215,38435,-285,1215,38465,285,1215,38465,-285,1183,38543,285,1183,38543,-285,-1105,38325,-285,1105,38325,285,-1105,38325,285,1105,38325,-285,-1105,38575,-285,1105,38575,285,-1105,38575,285,1105,38575,1321,-1169,38371,1307,-1183,38435,1307,-1183,38465,1321,-1169,38529,1307,-1105,38357,1275,-1105,38435,1275,-1105,38465,1307,-1105,38543,1307,1105,38357,1275,1105,38435,1275,1105,38465,1307,1105,38543,1321,1169,38371,1307,1183,38435,1307,1183,38465,1321,1169,38529,2019,-1169,38371,2033,-1183,38435,2033,-1183,38465,2019,-1169,38529,2033,-1105,38357,2065,-1105,38435,2065,-1105,38465,2033,-1105,38543,2033,1105,38357,2065,1105,38435,2065,1105,38465,2033,1105,38543,2019,1169,38371,2033,1183,38435,2033,1183,38465,2019,1169,38529,1385,-1183,38357,1955,-1183,38357,1385,-1215,38435,1955,-1215,38435,1385,-1215,38465,1955,-1215,38465,1385,-1183,38543,1955,-1183,38543,1385,1183,38357,1955,1183,38357,1385,1215,38435,1955,1215,38435,1385,1215,38465,1955,1215,38465,1385,1183,38543,1955,1183,38543,1385,-1105,38325,1385,1105,38325,1955,-1105,38325,1955,1105,38325,1385,-1105,38575,1385,1105,38575,1955,-1105,38575,1955,1105,38575,2991,-1169,38371,2977,-1183,38435,2977,-1183,38465,2991,-1169,38529,2977,-1105,38357,2945,-1105,38435,2945,-1105,38465,2977,-1105,38543,2977,1105,38357,2945,1105,38435,2945,1105,38465,2977,1105,38543,2991,1169,38371,2977,1183,38435,2977,1183,38465,2991,1169,38529,3689,-1169,38371,3703,-1183,38435,3703,-1183,38465,3689,-1169,38529,3703,-1105,38357,3735,-1105,38435,3735,-1105,38465,3703,-1105,38543,3703,1105,38357,3735,1105,38435,3735,1105,38465,3703,1105,38543,3689,1169,38371,3703,1183,38435,3703,1183,38465,3689,1169,38529,3055,-1183,38357,3625,-1183,38357,3055,-1215,38435,3625,-1215,38435,3055,-1215,38465,3625,-1215,38465,3055,-1183,38543,3625,-1183,38543,3055,1183,38357,3625,1183,38357,3055,1215,38435,3625,1215,38435,3055,1215,38465,3625,1215,38465,3055,1183,38543,3625,1183,38543,3055,-1105,38325,3055,1105,38325,3625,-1105,38325,3625,1105,38325,3055,-1105,38575,3055,1105,38575,3625,-1105,38575,3625,1105,38575,-7070,-5830,17870,-7230,-5990,18580,-7230,-5990,35400,-7070,-5830,36110,-7230,-5120,17710,-7590,-5120,18580,-7590,-5120,35400,-7230,-5120,36270,-7230,-5000,17710,-7590,-5000,18580,-7590,-5000,35400,-7230,-5000,36270,-7070,-4290,17870,-7230,-4130,18580,-7230,-4130,35400,-7070,-4290,36110,7070,-5830,17870,7230,-5990,18580,7230,-5990,35400,7070,-5830,36110,7230,-5120,17710,7590,-5120,18580,7590,-5120,35400,7230,-5120,36270,7230,-5000,17710,7590,-5000,18580,7590,-5000,35400,7230,-5000,36270,7070,-4290,17870,7230,-4130,18580,7230,-4130,35400,7070,-4290,36110,-6360,-5990,17710,6360,-5990,17710,-6360,-6350,18580,6360,-6350,18580,-6360,-6350,35400,6360,-6350,35400,-6360,-5990,36270,6360,-5990,36270,-6360,-4130,17710,6360,-4130,17710,-6360,-3770,18580,6360,-3770,18580,-6360,-3770,35400,6360,-3770,35400,-6360,-4130,36270,6360,-4130,36270,-6360,-5120,17350,-6360,-5000,17350,6360,-5120,17350,6360,-5000,17350,-6360,-5120,36630,-6360,-5000,36630,6360,-5120,36630,6360,-5000,36630,-6314,-6754,17866,-6362,-6802,18080,-6362,-6802,18120,-6314,-6754,18334,-6362,-6540,17818,-6470,-6540,18080,-6470,-6540,18120,-6362,-6540,18382,-6362,-6100,17818,-6470,-6100,18080,-6470,-6100,18120,-6362,-6100,18382,-6314,-5886,17866,-6362,-5838,18080,-6362,-5838,18120,-6314,-5886,18334,6314,-6754,17866,6362,-6802,18080,6362,-6802,18120,6314,-6754,18334,6362,-6540,17818,6470,-6540,18080,6470,-6540,18120,6362,-6540,18382,6362,-6100,17818,6470,-6100,18080,6470,-6100,18120,6362,-6100,18382,6314,-5886,17866,6362,-5838,18080,6362,-5838,18120,6314,-5886,18334,-6100,-6802,17818,6100,-6802,17818,-6100,-6910,18080,6100,-6910,18080,-6100,-6910,18120,6100,-6910,18120,-6100,-6802,18382,6100,-6802,18382,-6100,-5838,17818,6100,-5838,17818,-6100,-5730,18080,6100,-5730,18080,-6100,-5730,18120,6100,-5730,18120,-6100,-5838,18382,6100,-5838,18382,-6100,-6540,17710,-6100,-6100,17710,6100,-6540,17710,6100,-6100,17710,-6100,-6540,18490,-6100,-6100,18490,6100,-6540,18490,6100,-6100,18490,-6809,-6754,19646,-6857,-6802,19860,-6857,-6802,19900,-6809,-6754,20114,-6857,-6540,19598,-6965,-6540,19860,-6965,-6540,19900,-6857,-6540,20162,-6857,-6100,19598,-6965,-6100,19860,-6965,-6100,19900,-6857,-6100,20162,-6809,-5886,19646,-6857,-5838,19860,-6857,-5838,19900,-6809,-5886,20114,6809,-6754,19646,6857,-6802,19860,6857,-6802,19900,6809,-6754,20114,6857,-6540,19598,6965,-6540,19860,6965,-6540,19900,6857,-6540,20162,6857,-6100,19598,6965,-6100,19860,6965,-6100,19900,6857,-6100,20162,6809,-5886,19646,6857,-5838,19860,6857,-5838,19900,6809,-5886,20114,-6595,-6802,19598,6595,-6802,19598,-6595,-6910,19860,6595,-6910,19860,-6595,-6910,19900,6595,-6910,19900,-6595,-6802,20162,6595,-6802,20162,-6595,-5838,19598,6595,-5838,19598,-6595,-5730,19860,6595,-5730,19860,-6595,-5730,19900,6595,-5730,19900,-6595,-5838,20162,6595,-5838,20162,-6595,-6540,19490,-6595,-6100,19490,6595,-6540,19490,6595,-6100,19490,-6595,-6540,20270,-6595,-6100,20270,6595,-6540,20270,6595,-6100,20270,-7194,-6754,21426,-7242,-6802,21640,-7242,-6802,21680,-7194,-6754,21894,-7242,-6540,21378,-7350,-6540,21640,-7350,-6540,21680,-7242,-6540,21942,-7242,-6100,21378,-7350,-6100,21640,-7350,-6100,21680,-7242,-6100,21942,-7194,-5886,21426,-7242,-5838,21640,-7242,-5838,21680,-7194,-5886,21894,7194,-6754,21426,7242,-6802,21640,7242,-6802,21680,7194,-6754,21894,7242,-6540,21378,7350,-6540,21640,7350,-6540,21680,7242,-6540,21942,7242,-6100,21378,7350,-6100,21640,7350,-6100,21680,7242,-6100,21942,7194,-5886,21426,7242,-5838,21640,7242,-5838,21680,7194,-5886,21894,-6980,-6802,21378,6980,-6802,21378,-6980,-6910,21640,6980,-6910,21640,-6980,-6910,21680,6980,-6910,21680,-6980,-6802,21942,6980,-6802,21942,-6980,-5838,21378,6980,-5838,21378,-6980,-5730,21640,6980,-5730,21640,-6980,-5730,21680,6980,-5730,21680,-6980,-5838,21942,6980,-5838,21942,-6980,-6540,21270,-6980,-6100,21270,6980,-6540,21270,6980,-6100,21270,-6980,-6540,22050,-6980,-6100,22050,6980,-6540,22050,6980,-6100,22050,-7469,-6754,23206,-7517,-6802,23420,-7517,-6802,23460,-7469,-6754,23674,-7517,-6540,23158,-7625,-6540,23420,-7625,-6540,23460,-7517,-6540,23722,-7517,-6100,23158,-7625,-6100,23420,-7625,-6100,23460,-7517,-6100,23722,-7469,-5886,23206,-7517,-5838,23420,-7517,-5838,23460,-7469,-5886,23674,7469,-6754,23206,7517,-6802,23420,7517,-6802,23460,7469,-6754,23674,7517,-6540,23158,7625,-6540,23420,7625,-6540,23460,7517,-6540,23722,7517,-6100,23158,7625,-6100,23420,7625,-6100,23460,7517,-6100,23722,7469,-5886,23206,7517,-5838,23420,7517,-5838,23460,7469,-5886,23674,-7255,-6802,23158,7255,-6802,23158,-7255,-6910,23420,7255,-6910,23420,-7255,-6910,23460,7255,-6910,23460,-7255,-6802,23722,7255,-6802,23722,-7255,-5838,23158,7255,-5838,23158,-7255,-5730,23420,7255,-5730,23420,-7255,-5730,23460,7255,-5730,23460,-7255,-5838,23722,7255,-5838,23722,-7255,-6540,23050,-7255,-6100,23050,7255,-6540,23050,7255,-6100,23050,-7255,-6540,23830,-7255,-6100,23830,7255,-6540,23830,7255,-6100,23830,-7634,-6754,24986,-7682,-6802,25200,-7682,-6802,25240,-7634,-6754,25454,-7682,-6540,24938,-7790,-6540,25200,-7790,-6540,25240,-7682,-6540,25502,-7682,-6100,24938,-7790,-6100,25200,-7790,-6100,25240,-7682,-6100,25502,-7634,-5886,24986,-7682,-5838,25200,-7682,-5838,25240,-7634,-5886,25454,7634,-6754,24986,7682,-6802,25200,7682,-6802,25240,7634,-6754,25454,7682,-6540,24938,7790,-6540,25200,7790,-6540,25240,7682,-6540,25502,7682,-6100,24938,7790,-6100,25200,7790,-6100,25240,7682,-6100,25502,7634,-5886,24986,7682,-5838,25200,7682,-5838,25240,7634,-5886,25454,-7420,-6802,24938,7420,-6802,24938,-7420,-6910,25200,7420,-6910,25200,-7420,-6910,25240,7420,-6910,25240,-7420,-6802,25502,7420,-6802,25502,-7420,-5838,24938,7420,-5838,24938,-7420,-5730,25200,7420,-5730,25200,-7420,-5730,25240,7420,-5730,25240,-7420,-5838,25502,7420,-5838,25502,-7420,-6540,24830,-7420,-6100,24830,7420,-6540,24830,7420,-6100,24830,-7420,-6540,25610,-7420,-6100,25610,7420,-6540,25610,7420,-6100,25610,-7689,-6754,26766,-7737,-6802,26980,-7737,-6802,27020,-7689,-6754,27234,-7737,-6540,26718,-7845,-6540,26980,-7845,-6540,27020,-7737,-6540,27282,-7737,-6100,26718,-7845,-6100,26980,-7845,-6100,27020,-7737,-6100,27282,-7689,-5886,26766,-7737,-5838,26980,-7737,-5838,27020,-7689,-5886,27234,7689,-6754,26766,7737,-6802,26980,7737,-6802,27020,7689,-6754,27234,7737,-6540,26718,7845,-6540,26980,7845,-6540,27020,7737,-6540,27282,7737,-6100,26718,7845,-6100,26980,7845,-6100,27020,7737,-6100,27282,7689,-5886,26766,7737,-5838,26980,7737,-5838,27020,7689,-5886,27234,-7475,-6802,26718,7475,-6802,26718,-7475,-6910,26980,7475,-6910,26980,-7475,-6910,27020,7475,-6910,27020,-7475,-6802,27282,7475,-6802,27282,-7475,-5838,26718,7475,-5838,26718,-7475,-5730,26980,7475,-5730,26980,-7475,-5730,27020,7475,-5730,27020,-7475,-5838,27282,7475,-5838,27282,-7475,-6540,26610,-7475,-6100,26610,7475,-6540,26610,7475,-6100,26610,-7475,-6540,27390,-7475,-6100,27390,7475,-6540,27390,7475,-6100,27390,-7634,-6754,28546,-7682,-6802,28760,-7682,-6802,28800,-7634,-6754,29014,-7682,-6540,28498,-7790,-6540,28760,-7790,-6540,28800,-7682,-6540,29062,-7682,-6100,28498,-7790,-6100,28760,-7790,-6100,28800,-7682,-6100,29062,-7634,-5886,28546,-7682,-5838,28760,-7682,-5838,28800,-7634,-5886,29014,7634,-6754,28546,7682,-6802,28760,7682,-6802,28800,7634,-6754,29014,7682,-6540,28498,7790,-6540,28760,7790,-6540,28800,7682,-6540,29062,7682,-6100,28498,7790,-6100,28760,7790,-6100,28800,7682,-6100,29062,7634,-5886,28546,7682,-5838,28760,7682,-5838,28800,7634,-5886,29014,-7420,-6802,28498,7420,-6802,28498,-7420,-6910,28760,7420,-6910,28760,-7420,-6910,28800,7420,-6910,28800,-7420,-6802,29062,7420,-6802,29062,-7420,-5838,28498,7420,-5838,28498,-7420,-5730,28760,7420,-5730,28760,-7420,-5730,28800,7420,-5730,28800,-7420,-5838,29062,7420,-5838,29062,-7420,-6540,28390,-7420,-6100,28390,7420,-6540,28390,7420,-6100,28390,-7420,-6540,29170,-7420,-6100,29170,7420,-6540,29170,7420,-6100,29170,-7469,-6754,30326,-7517,-6802,30540,-7517,-6802,30580,-7469,-6754,30794,-7517,-6540,30278,-7625,-6540,30540,-7625,-6540,30580,-7517,-6540,30842,-7517,-6100,30278,-7625,-6100,30540,-7625,-6100,30580,-7517,-6100,30842,-7469,-5886,30326,-7517,-5838,30540,-7517,-5838,30580,-7469,-5886,30794,7469,-6754,30326,7517,-6802,30540,7517,-6802,30580,7469,-6754,30794,7517,-6540,30278,7625,-6540,30540,7625,-6540,30580,7517,-6540,30842,7517,-6100,30278,7625,-6100,30540,7625,-6100,30580,7517,-6100,30842,7469,-5886,30326,7517,-5838,30540,7517,-5838,30580,7469,-5886,30794,-7255,-6802,30278,7255,-6802,30278,-7255,-6910,30540,7255,-6910,30540,-7255,-6910,30580,7255,-6910,30580,-7255,-6802,30842,7255,-6802,30842,-7255,-5838,30278,7255,-5838,30278,-7255,-5730,30540,7255,-5730,30540,-7255,-5730,30580,7255,-5730,30580,-7255,-5838,30842,7255,-5838,30842,-7255,-6540,30170,-7255,-6100,30170,7255,-6540,30170,7255,-6100,30170,-7255,-6540,30950,-7255,-6100,30950,7255,-6540,30950,7255,-6100,30950,-7194,-6754,32106,-7242,-6802,32320,-7242,-6802,32360,-7194,-6754,32574,-7242,-6540,32058,-7350,-6540,32320,-7350,-6540,32360,-7242,-6540,32622,-7242,-6100,32058,-7350,-6100,32320,-7350,-6100,32360,-7242,-6100,32622,-7194,-5886,32106,-7242,-5838,32320,-7242,-5838,32360,-7194,-5886,32574,7194,-6754,32106,7242,-6802,32320,7242,-6802,32360,7194,-6754,32574,7242,-6540,32058,7350,-6540,32320,7350,-6540,32360,7242,-6540,32622,7242,-6100,32058,7350,-6100,32320,7350,-6100,32360,7242,-6100,32622,7194,-5886,32106,7242,-5838,32320,7242,-5838,32360,7194,-5886,32574,-6980,-6802,32058,6980,-6802,32058,-6980,-6910,32320,6980,-6910,32320,-6980,-6910,32360,6980,-6910,32360,-6980,-6802,32622,6980,-6802,32622,-6980,-5838,32058,6980,-5838,32058,-6980,-5730,32320,6980,-5730,32320,-6980,-5730,32360,6980,-5730,32360,-6980,-5838,32622,6980,-5838,32622,-6980,-6540,31950,-6980,-6100,31950,6980,-6540,31950,6980,-6100,31950,-6980,-6540,32730,-6980,-6100,32730,6980,-6540,32730,6980,-6100,32730,-6809,-6754,33886,-6857,-6802,34100,-6857,-6802,34140,-6809,-6754,34354,-6857,-6540,33838,-6965,-6540,34100,-6965,-6540,34140,-6857,-6540,34402,-6857,-6100,33838,-6965,-6100,34100,-6965,-6100,34140,-6857,-6100,34402,-6809,-5886,33886,-6857,-5838,34100,-6857,-5838,34140,-6809,-5886,34354,6809,-6754,33886,6857,-6802,34100,6857,-6802,34140,6809,-6754,34354,6857,-6540,33838,6965,-6540,34100,6965,-6540,34140,6857,-6540,34402,6857,-6100,33838,6965,-6100,34100,6965,-6100,34140,6857,-6100,34402,6809,-5886,33886,6857,-5838,34100,6857,-5838,34140,6809,-5886,34354,-6595,-6802,33838,6595,-6802,33838,-6595,-6910,34100,6595,-6910,34100,-6595,-6910,34140,6595,-6910,34140,-6595,-6802,34402,6595,-6802,34402,-6595,-5838,33838,6595,-5838,33838,-6595,-5730,34100,6595,-5730,34100,-6595,-5730,34140,6595,-5730,34140,-6595,-5838,34402,6595,-5838,34402,-6595,-6540,33730,-6595,-6100,33730,6595,-6540,33730,6595,-6100,33730,-6595,-6540,34510,-6595,-6100,34510,6595,-6540,34510,6595,-6100,34510,-6314,-6754,35666,-6362,-6802,35880,-6362,-6802,35920,-6314,-6754,36134,-6362,-6540,35618,-6470,-6540,35880,-6470,-6540,35920,-6362,-6540,36182,-6362,-6100,35618,-6470,-6100,35880,-6470,-6100,35920,-6362,-6100,36182,-6314,-5886,35666,-6362,-5838,35880,-6362,-5838,35920,-6314,-5886,36134,6314,-6754,35666,6362,-6802,35880,6362,-6802,35920,6314,-6754,36134,6362,-6540,35618,6470,-6540,35880,6470,-6540,35920,6362,-6540,36182,6362,-6100,35618,6470,-6100,35880,6470,-6100,35920,6362,-6100,36182,6314,-5886,35666,6362,-5838,35880,6362,-5838,35920,6314,-5886,36134,-6100,-6802,35618,6100,-6802,35618,-6100,-6910,35880,6100,-6910,35880,-6100,-6910,35920,6100,-6910,35920,-6100,-6802,36182,6100,-6802,36182,-6100,-5838,35618,6100,-5838,35618,-6100,-5730,35880,6100,-5730,35880,-6100,-5730,35920,6100,-5730,35920,-6100,-5838,36182,6100,-5838,36182,-6100,-6540,35510,-6100,-6100,35510,6100,-6540,35510,6100,-6100,35510,-6100,-6540,36290,-6100,-6100,36290,6100,-6540,36290,6100,-6100,36290,-1311,-7171,17309,-1364,-7224,17547,-1364,-7224,36313,-1311,-7171,36551,-1364,-6933,17256,-1485,-6933,17547,-1485,-6933,36313,-1364,-6933,36604,-1364,-6907,17256,-1485,-6907,17547,-1485,-6907,36313,-1364,-6907,36604,-1311,-6669,17309,-1364,-6616,17547,-1364,-6616,36313,-1311,-6669,36551,1311,-7171,17309,1364,-7224,17547,1364,-7224,36313,1311,-7171,36551,1364,-6933,17256,1485,-6933,17547,1485,-6933,36313,1364,-6933,36604,1364,-6907,17256,1485,-6907,17547,1485,-6907,36313,1364,-6907,36604,1311,-6669,17309,1364,-6616,17547,1364,-6616,36313,1311,-6669,36551,-1073,-7224,17256,1073,-7224,17256,-1073,-7345,17547,1073,-7345,17547,-1073,-7345,36313,1073,-7345,36313,-1073,-7224,36604,1073,-7224,36604,-1073,-6616,17256,1073,-6616,17256,-1073,-6495,17547,1073,-6495,17547,-1073,-6495,36313,1073,-6495,36313,-1073,-6616,36604,1073,-6616,36604,-1073,-6933,17135,-1073,-6907,17135,1073,-6933,17135,1073,-6907,17135,-1073,-6933,36725,-1073,-6907,36725,1073,-6933,36725,1073,-6907,36725,-772,-7562,18138,-801,-7591,18265,-801,-7591,35595,-772,-7562,35722,-801,-7435,18109,-865,-7435,18265,-865,-7435,35595,-801,-7435,35751,-801,-7405,18109,-865,-7405,18265,-865,-7405,35595,-801,-7405,35751,-772,-7278,18138,-801,-7249,18265,-801,-7249,35595,-772,-7278,35722,772,-7562,18138,801,-7591,18265,801,-7591,35595,772,-7562,35722,801,-7435,18109,865,-7435,18265,865,-7435,35595,801,-7435,35751,801,-7405,18109,865,-7405,18265,865,-7405,35595,801,-7405,35751,772,-7278,18138,801,-7249,18265,801,-7249,35595,772,-7278,35722,-645,-7591,18109,645,-7591,18109,-645,-7655,18265,645,-7655,18265,-645,-7655,35595,645,-7655,35595,-645,-7591,35751,645,-7591,35751,-645,-7249,18109,645,-7249,18109,-645,-7185,18265,645,-7185,18265,-645,-7185,35595,645,-7185,35595,-645,-7249,35751,645,-7249,35751,-645,-7435,18045,-645,-7405,18045,645,-7435,18045,645,-7405,18045,-645,-7435,35815,-645,-7405,35815,645,-7435,35815,645,-7405,35815,3170,-7475,26900,3109,-7475,27518,2929,-7475,28113,2636,-7475,28661,2242,-7475,29142,1761,-7475,29536,1213,-7475,29829,618,-7475,30009,0,-7475,30070,-618,-7475,30009,-1213,-7475,29829,-1761,-7475,29536,-2242,-7475,29142,-2636,-7475,28661,-2929,-7475,28113,-3109,-7475,27518,-3170,-7475,26900,-3109,-7475,26282,-2929,-7475,25687,-2636,-7475,25139,-2242,-7475,24658,-1761,-7475,24264,-1213,-7475,23971,-618,-7475,23791,0,-7475,23730,618,-7475,23791,1213,-7475,23971,1761,-7475,24264,2242,-7475,24658,2636,-7475,25139,2929,-7475,25687,3109,-7475,26282,3170,-8265,26900,3109,-8265,27518,2929,-8265,28113,2636,-8265,28661,2242,-8265,29142,1761,-8265,29536,1213,-8265,29829,618,-8265,30009,0,-8265,30070,-618,-8265,30009,-1213,-8265,29829,-1761,-8265,29536,-2242,-8265,29142,-2636,-8265,28661,-2929,-8265,28113,-3109,-8265,27518,-3170,-8265,26900,-3109,-8265,26282,-2929,-8265,25687,-2636,-8265,25139,-2242,-8265,24658,-1761,-8265,24264,-1213,-8265,23971,-618,-8265,23791,0,-8265,23730,618,-8265,23791,1213,-8265,23971,1761,-8265,24264,2242,-8265,24658,2636,-8265,25139,2929,-8265,25687,3109,-8265,26282,2810,-8080,26900,2756,-8080,27448,2596,-8080,27975,2336,-8080,28461,1987,-8080,28887,1561,-8080,29236,1075,-8080,29496,548,-8080,29656,0,-8080,29710,-548,-8080,29656,-1075,-8080,29496,-1561,-8080,29236,-1987,-8080,28887,-2336,-8080,28461,-2596,-8080,27975,-2756,-8080,27448,-2810,-8080,26900,-2756,-8080,26352,-2596,-8080,25825,-2336,-8080,25339,-1987,-8080,24913,-1561,-8080,24564,-1075,-8080,24304,-548,-8080,24144,0,-8080,24090,548,-8080,24144,1075,-8080,24304,1561,-8080,24564,1987,-8080,24913,2336,-8080,25339,2596,-8080,25825,2756,-8080,26352,2810,-8600,26900,2756,-8600,27448,2596,-8600,27975,2336,-8600,28461,1987,-8600,28887,1561,-8600,29236,1075,-8600,29496,548,-8600,29656,0,-8600,29710,-548,-8600,29656,-1075,-8600,29496,-1561,-8600,29236,-1987,-8600,28887,-2336,-8600,28461,-2596,-8600,27975,-2756,-8600,27448,-2810,-8600,26900,-2756,-8600,26352,-2596,-8600,25825,-2336,-8600,25339,-1987,-8600,24913,-1561,-8600,24564,-1075,-8600,24304,-548,-8600,24144,0,-8600,24090,548,-8600,24144,1075,-8600,24304,1561,-8600,24564,1987,-8600,24913,2336,-8600,25339,2596,-8600,25825,2756,-8600,26352,2310,-8555,26900,2266,-8555,27351,2134,-8555,27784,1921,-8555,28183,1633,-8555,28533,1283,-8555,28821,884,-8555,29034,451,-8555,29166,0,-8555,29210,-451,-8555,29166,-884,-8555,29034,-1283,-8555,28821,-1633,-8555,28533,-1921,-8555,28183,-2134,-8555,27784,-2266,-8555,27351,-2310,-8555,26900,-2266,-8555,26449,-2134,-8555,26016,-1921,-8555,25617,-1633,-8555,25267,-1283,-8555,24979,-884,-8555,24766,-451,-8555,24634,0,-8555,24590,451,-8555,24634,884,-8555,24766,1283,-8555,24979,1633,-8555,25267,1921,-8555,25617,2134,-8555,26016,2266,-8555,26449,2310,-8785,26900,2266,-8785,27351,2134,-8785,27784,1921,-8785,28183,1633,-8785,28533,1283,-8785,28821,884,-8785,29034,451,-8785,29166,0,-8785,29210,-451,-8785,29166,-884,-8785,29034,-1283,-8785,28821,-1633,-8785,28533,-1921,-8785,28183,-2134,-8785,27784,-2266,-8785,27351,-2310,-8785,26900,-2266,-8785,26449,-2134,-8785,26016,-1921,-8785,25617,-1633,-8785,25267,-1283,-8785,24979,-884,-8785,24766,-451,-8785,24634,0,-8785,24590,451,-8785,24634,884,-8785,24766,1283,-8785,24979,1633,-8785,25267,1921,-8785,25617,2134,-8785,26016,2266,-8785,26449,-1461,-8971,26504,-1472,-8982,26550,-1472,-8982,27250,-1461,-8971,27296,-1472,-8925,26493,-1495,-8925,26550,-1495,-8925,27250,-1472,-8925,27307,-1472,-8875,26493,-1495,-8875,26550,-1495,-8875,27250,-1472,-8875,27307,-1461,-8829,26504,-1472,-8818,26550,-1472,-8818,27250,-1461,-8829,27296,-1219,-8971,26504,-1208,-8982,26550,-1208,-8982,27250,-1219,-8971,27296,-1208,-8925,26493,-1185,-8925,26550,-1185,-8925,27250,-1208,-8925,27307,-1208,-8875,26493,-1185,-8875,26550,-1185,-8875,27250,-1208,-8875,27307,-1219,-8829,26504,-1208,-8818,26550,-1208,-8818,27250,-1219,-8829,27296,-1415,-8982,26493,-1265,-8982,26493,-1415,-9005,26550,-1265,-9005,26550,-1415,-9005,27250,-1265,-9005,27250,-1415,-8982,27307,-1265,-8982,27307,-1415,-8818,26493,-1265,-8818,26493,-1415,-8795,26550,-1265,-8795,26550,-1415,-8795,27250,-1265,-8795,27250,-1415,-8818,27307,-1265,-8818,27307,-1415,-8925,26470,-1415,-8875,26470,-1265,-8925,26470,-1265,-8875,26470,-1415,-8925,27330,-1415,-8875,27330,-1265,-8925,27330,-1265,-8875,27330,-791,-8971,26004,-802,-8982,26050,-802,-8982,27750,-791,-8971,27796,-802,-8925,25993,-825,-8925,26050,-825,-8925,27750,-802,-8925,27807,-802,-8875,25993,-825,-8875,26050,-825,-8875,27750,-802,-8875,27807,-791,-8829,26004,-802,-8818,26050,-802,-8818,27750,-791,-8829,27796,-549,-8971,26004,-538,-8982,26050,-538,-8982,27750,-549,-8971,27796,-538,-8925,25993,-515,-8925,26050,-515,-8925,27750,-538,-8925,27807,-538,-8875,25993,-515,-8875,26050,-515,-8875,27750,-538,-8875,27807,-549,-8829,26004,-538,-8818,26050,-538,-8818,27750,-549,-8829,27796,-745,-8982,25993,-595,-8982,25993,-745,-9005,26050,-595,-9005,26050,-745,-9005,27750,-595,-9005,27750,-745,-8982,27807,-595,-8982,27807,-745,-8818,25993,-595,-8818,25993,-745,-8795,26050,-595,-8795,26050,-745,-8795,27750,-595,-8795,27750,-745,-8818,27807,-595,-8818,27807,-745,-8925,25970,-745,-8875,25970,-595,-8925,25970,-595,-8875,25970,-745,-8925,27830,-745,-8875,27830,-595,-8925,27830,-595,-8875,27830,-121,-8971,25439,-132,-8982,25485,-132,-8982,28315,-121,-8971,28361,-132,-8925,25428,-155,-8925,25485,-155,-8925,28315,-132,-8925,28372,-132,-8875,25428,-155,-8875,25485,-155,-8875,28315,-132,-8875,28372,-121,-8829,25439,-132,-8818,25485,-132,-8818,28315,-121,-8829,28361,121,-8971,25439,132,-8982,25485,132,-8982,28315,121,-8971,28361,132,-8925,25428,155,-8925,25485,155,-8925,28315,132,-8925,28372,132,-8875,25428,155,-8875,25485,155,-8875,28315,132,-8875,28372,121,-8829,25439,132,-8818,25485,132,-8818,28315,121,-8829,28361,-75,-8982,25428,75,-8982,25428,-75,-9005,25485,75,-9005,25485,-75,-9005,28315,75,-9005,28315,-75,-8982,28372,75,-8982,28372,-75,-8818,25428,75,-8818,25428,-75,-8795,25485,75,-8795,25485,-75,-8795,28315,75,-8795,28315,-75,-8818,28372,75,-8818,28372,-75,-8925,25405,-75,-8875,25405,75,-8925,25405,75,-8875,25405,-75,-8925,28395,-75,-8875,28395,75,-8925,28395,75,-8875,28395,549,-8971,26199,538,-8982,26245,538,-8982,27555,549,-8971,27601,538,-8925,26188,515,-8925,26245,515,-8925,27555,538,-8925,27612,538,-8875,26188,515,-8875,26245,515,-8875,27555,538,-8875,27612,549,-8829,26199,538,-8818,26245,538,-8818,27555,549,-8829,27601,791,-8971,26199,802,-8982,26245,802,-8982,27555,791,-8971,27601,802,-8925,26188,825,-8925,26245,825,-8925,27555,802,-8925,27612,802,-8875,26188,825,-8875,26245,825,-8875,27555,802,-8875,27612,791,-8829,26199,802,-8818,26245,802,-8818,27555,791,-8829,27601,595,-8982,26188,745,-8982,26188,595,-9005,26245,745,-9005,26245,595,-9005,27555,745,-9005,27555,595,-8982,27612,745,-8982,27612,595,-8818,26188,745,-8818,26188,595,-8795,26245,745,-8795,26245,595,-8795,27555,745,-8795,27555,595,-8818,27612,745,-8818,27612,595,-8925,26165,595,-8875,26165,745,-8925,26165,745,-8875,26165,595,-8925,27635,595,-8875,27635,745,-8925,27635,745,-8875,27635,1219,-8971,26404,1208,-8982,26450,1208,-8982,27350,1219,-8971,27396,1208,-8925,26393,1185,-8925,26450,1185,-8925,27350,1208,-8925,27407,1208,-8875,26393,1185,-8875,26450,1185,-8875,27350,1208,-8875,27407,1219,-8829,26404,1208,-8818,26450,1208,-8818,27350,1219,-8829,27396,1461,-8971,26404,1472,-8982,26450,1472,-8982,27350,1461,-8971,27396,1472,-8925,26393,1495,-8925,26450,1495,-8925,27350,1472,-8925,27407,1472,-8875,26393,1495,-8875,26450,1495,-8875,27350,1472,-8875,27407,1461,-8829,26404,1472,-8818,26450,1472,-8818,27350,1461,-8829,27396,1265,-8982,26393,1415,-8982,26393,1265,-9005,26450,1415,-9005,26450,1265,-9005,27350,1415,-9005,27350,1265,-8982,27407,1415,-8982,27407,1265,-8818,26393,1415,-8818,26393,1265,-8795,26450,1415,-8795,26450,1265,-8795,27350,1415,-8795,27350,1265,-8818,27407,1415,-8818,27407,1265,-8925,26370,1265,-8875,26370,1415,-8925,26370,1415,-8875,26370,1265,-8925,27430,1265,-8875,27430,1415,-8925,27430,1415,-8875,27430,-7070,4290,17870,-7230,4130,18580,-7230,4130,35400,-7070,4290,36110,-7230,5000,17710,-7590,5000,18580,-7590,5000,35400,-7230,5000,36270,-7230,5120,17710,-7590,5120,18580,-7590,5120,35400,-7230,5120,36270,-7070,5830,17870,-7230,5990,18580,-7230,5990,35400,-7070,5830,36110,7070,4290,17870,7230,4130,18580,7230,4130,35400,7070,4290,36110,7230,5000,17710,7590,5000,18580,7590,5000,35400,7230,5000,36270,7230,5120,17710,7590,5120,18580,7590,5120,35400,7230,5120,36270,7070,5830,17870,7230,5990,18580,7230,5990,35400,7070,5830,36110,-6360,4130,17710,6360,4130,17710,-6360,3770,18580,6360,3770,18580,-6360,3770,35400,6360,3770,35400,-6360,4130,36270,6360,4130,36270,-6360,5990,17710,6360,5990,17710,-6360,6350,18580,6360,6350,18580,-6360,6350,35400,6360,6350,35400,-6360,5990,36270,6360,5990,36270,-6360,5000,17350,-6360,5120,17350,6360,5000,17350,6360,5120,17350,-6360,5000,36630,-6360,5120,36630,6360,5000,36630,6360,5120,36630,-6314,5886,17866,-6362,5838,18080,-6362,5838,18120,-6314,5886,18334,-6362,6100,17818,-6470,6100,18080,-6470,6100,18120,-6362,6100,18382,-6362,6540,17818,-6470,6540,18080,-6470,6540,18120,-6362,6540,18382,-6314,6754,17866,-6362,6802,18080,-6362,6802,18120,-6314,6754,18334,6314,5886,17866,6362,5838,18080,6362,5838,18120,6314,5886,18334,6362,6100,17818,6470,6100,18080,6470,6100,18120,6362,6100,18382,6362,6540,17818,6470,6540,18080,6470,6540,18120,6362,6540,18382,6314,6754,17866,6362,6802,18080,6362,6802,18120,6314,6754,18334,-6100,5838,17818,6100,5838,17818,-6100,5730,18080,6100,5730,18080,-6100,5730,18120,6100,5730,18120,-6100,5838,18382,6100,5838,18382,-6100,6802,17818,6100,6802,17818,-6100,6910,18080,6100,6910,18080,-6100,6910,18120,6100,6910,18120,-6100,6802,18382,6100,6802,18382,-6100,6100,17710,-6100,6540,17710,6100,6100,17710,6100,6540,17710,-6100,6100,18490,-6100,6540,18490,6100,6100,18490,6100,6540,18490,-6809,5886,19646,-6857,5838,19860,-6857,5838,19900,-6809,5886,20114,-6857,6100,19598,-6965,6100,19860,-6965,6100,19900,-6857,6100,20162,-6857,6540,19598,-6965,6540,19860,-6965,6540,19900,-6857,6540,20162,-6809,6754,19646,-6857,6802,19860,-6857,6802,19900,-6809,6754,20114,6809,5886,19646,6857,5838,19860,6857,5838,19900,6809,5886,20114,6857,6100,19598,6965,6100,19860,6965,6100,19900,6857,6100,20162,6857,6540,19598,6965,6540,19860,6965,6540,19900,6857,6540,20162,6809,6754,19646,6857,6802,19860,6857,6802,19900,6809,6754,20114,-6595,5838,19598,6595,5838,19598,-6595,5730,19860,6595,5730,19860,-6595,5730,19900,6595,5730,19900,-6595,5838,20162,6595,5838,20162,-6595,6802,19598,6595,6802,19598,-6595,6910,19860,6595,6910,19860,-6595,6910,19900,6595,6910,19900,-6595,6802,20162,6595,6802,20162,-6595,6100,19490,-6595,6540,19490,6595,6100,19490,6595,6540,19490,-6595,6100,20270,-6595,6540,20270,6595,6100,20270,6595,6540,20270,-7194,5886,21426,-7242,5838,21640,-7242,5838,21680,-7194,5886,21894,-7242,6100,21378,-7350,6100,21640,-7350,6100,21680,-7242,6100,21942,-7242,6540,21378,-7350,6540,21640,-7350,6540,21680,-7242,6540,21942,-7194,6754,21426,-7242,6802,21640,-7242,6802,21680,-7194,6754,21894,7194,5886,21426,7242,5838,21640,7242,5838,21680,7194,5886,21894,7242,6100,21378,7350,6100,21640,7350,6100,21680,7242,6100,21942,7242,6540,21378,7350,6540,21640,7350,6540,21680,7242,6540,21942,7194,6754,21426,7242,6802,21640,7242,6802,21680,7194,6754,21894,-6980,5838,21378,6980,5838,21378,-6980,5730,21640,6980,5730,21640,-6980,5730,21680,6980,5730,21680,-6980,5838,21942,6980,5838,21942,-6980,6802,21378,6980,6802,21378,-6980,6910,21640,6980,6910,21640,-6980,6910,21680,6980,6910,21680,-6980,6802,21942,6980,6802,21942,-6980,6100,21270,-6980,6540,21270,6980,6100,21270,6980,6540,21270,-6980,6100,22050,-6980,6540,22050,6980,6100,22050,6980,6540,22050,-7469,5886,23206,-7517,5838,23420,-7517,5838,23460,-7469,5886,23674,-7517,6100,23158,-7625,6100,23420,-7625,6100,23460,-7517,6100,23722,-7517,6540,23158,-7625,6540,23420,-7625,6540,23460,-7517,6540,23722,-7469,6754,23206,-7517,6802,23420,-7517,6802,23460,-7469,6754,23674,7469,5886,23206,7517,5838,23420,7517,5838,23460,7469,5886,23674,7517,6100,23158,7625,6100,23420,7625,6100,23460,7517,6100,23722,7517,6540,23158,7625,6540,23420,7625,6540,23460,7517,6540,23722,7469,6754,23206,7517,6802,23420,7517,6802,23460,7469,6754,23674,-7255,5838,23158,7255,5838,23158,-7255,5730,23420,7255,5730,23420,-7255,5730,23460,7255,5730,23460,-7255,5838,23722,7255,5838,23722,-7255,6802,23158,7255,6802,23158,-7255,6910,23420,7255,6910,23420,-7255,6910,23460,7255,6910,23460,-7255,6802,23722,7255,6802,23722,-7255,6100,23050,-7255,6540,23050,7255,6100,23050,7255,6540,23050,-7255,6100,23830,-7255,6540,23830,7255,6100,23830,7255,6540,23830,-7634,5886,24986,-7682,5838,25200,-7682,5838,25240,-7634,5886,25454,-7682,6100,24938,-7790,6100,25200,-7790,6100,25240,-7682,6100,25502,-7682,6540,24938,-7790,6540,25200,-7790,6540,25240,-7682,6540,25502,-7634,6754,24986,-7682,6802,25200,-7682,6802,25240,-7634,6754,25454,7634,5886,24986,7682,5838,25200,7682,5838,25240,7634,5886,25454,7682,6100,24938,7790,6100,25200,7790,6100,25240,7682,6100,25502,7682,6540,24938,7790,6540,25200,7790,6540,25240,7682,6540,25502,7634,6754,24986,7682,6802,25200,7682,6802,25240,7634,6754,25454,-7420,5838,24938,7420,5838,24938,-7420,5730,25200,7420,5730,25200,-7420,5730,25240,7420,5730,25240,-7420,5838,25502,7420,5838,25502,-7420,6802,24938,7420,6802,24938,-7420,6910,25200,7420,6910,25200,-7420,6910,25240,7420,6910,25240,-7420,6802,25502,7420,6802,25502,-7420,6100,24830,-7420,6540,24830,7420,6100,24830,7420,6540,24830,-7420,6100,25610,-7420,6540,25610,7420,6100,25610,7420,6540,25610,-7689,5886,26766,-7737,5838,26980,-7737,5838,27020,-7689,5886,27234,-7737,6100,26718,-7845,6100,26980,-7845,6100,27020,-7737,6100,27282,-7737,6540,26718,-7845,6540,26980,-7845,6540,27020,-7737,6540,27282,-7689,6754,26766,-7737,6802,26980,-7737,6802,27020,-7689,6754,27234,7689,5886,26766,7737,5838,26980,7737,5838,27020,7689,5886,27234,7737,6100,26718,7845,6100,26980,7845,6100,27020,7737,6100,27282,7737,6540,26718,7845,6540,26980,7845,6540,27020,7737,6540,27282,7689,6754,26766,7737,6802,26980,7737,6802,27020,7689,6754,27234,-7475,5838,26718,7475,5838,26718,-7475,5730,26980,7475,5730,26980,-7475,5730,27020,7475,5730,27020,-7475,5838,27282,7475,5838,27282,-7475,6802,26718,7475,6802,26718,-7475,6910,26980,7475,6910,26980,-7475,6910,27020,7475,6910,27020,-7475,6802,27282,7475,6802,27282,-7475,6100,26610,-7475,6540,26610,7475,6100,26610,7475,6540,26610,-7475,6100,27390,-7475,6540,27390,7475,6100,27390,7475,6540,27390,-7634,5886,28546,-7682,5838,28760,-7682,5838,28800,-7634,5886,29014,-7682,6100,28498,-7790,6100,28760,-7790,6100,28800,-7682,6100,29062,-7682,6540,28498,-7790,6540,28760,-7790,6540,28800,-7682,6540,29062,-7634,6754,28546,-7682,6802,28760,-7682,6802,28800,-7634,6754,29014,7634,5886,28546,7682,5838,28760,7682,5838,28800,7634,5886,29014,7682,6100,28498,7790,6100,28760,7790,6100,28800,7682,6100,29062,7682,6540,28498,7790,6540,28760,7790,6540,28800,7682,6540,29062,7634,6754,28546,7682,6802,28760,7682,6802,28800,7634,6754,29014,-7420,5838,28498,7420,5838,28498,-7420,5730,28760,7420,5730,28760,-7420,5730,28800,7420,5730,28800,-7420,5838,29062,7420,5838,29062,-7420,6802,28498,7420,6802,28498,-7420,6910,28760,7420,6910,28760,-7420,6910,28800,7420,6910,28800,-7420,6802,29062,7420,6802,29062,-7420,6100,28390,-7420,6540,28390,7420,6100,28390,7420,6540,28390,-7420,6100,29170,-7420,6540,29170,7420,6100,29170,7420,6540,29170,-7469,5886,30326,-7517,5838,30540,-7517,5838,30580,-7469,5886,30794,-7517,6100,30278,-7625,6100,30540,-7625,6100,30580,-7517,6100,30842,-7517,6540,30278,-7625,6540,30540,-7625,6540,30580,-7517,6540,30842,-7469,6754,30326,-7517,6802,30540,-7517,6802,30580,-7469,6754,30794,7469,5886,30326,7517,5838,30540,7517,5838,30580,7469,5886,30794,7517,6100,30278,7625,6100,30540,7625,6100,30580,7517,6100,30842,7517,6540,30278,7625,6540,30540,7625,6540,30580,7517,6540,30842,7469,6754,30326,7517,6802,30540,7517,6802,30580,7469,6754,30794,-7255,5838,30278,7255,5838,30278,-7255,5730,30540,7255,5730,30540,-7255,5730,30580,7255,5730,30580,-7255,5838,30842,7255,5838,30842,-7255,6802,30278,7255,6802,30278,-7255,6910,30540,7255,6910,30540,-7255,6910,30580,7255,6910,30580,-7255,6802,30842,7255,6802,30842,-7255,6100,30170,-7255,6540,30170,7255,6100,30170,7255,6540,30170,-7255,6100,30950,-7255,6540,30950,7255,6100,30950,7255,6540,30950,-7194,5886,32106,-7242,5838,32320,-7242,5838,32360,-7194,5886,32574,-7242,6100,32058,-7350,6100,32320,-7350,6100,32360,-7242,6100,32622,-7242,6540,32058,-7350,6540,32320,-7350,6540,32360,-7242,6540,32622,-7194,6754,32106,-7242,6802,32320,-7242,6802,32360,-7194,6754,32574,7194,5886,32106,7242,5838,32320,7242,5838,32360,7194,5886,32574,7242,6100,32058,7350,6100,32320,7350,6100,32360,7242,6100,32622,7242,6540,32058,7350,6540,32320,7350,6540,32360,7242,6540,32622,7194,6754,32106,7242,6802,32320,7242,6802,32360,7194,6754,32574,-6980,5838,32058,6980,5838,32058,-6980,5730,32320,6980,5730,32320,-6980,5730,32360,6980,5730,32360,-6980,5838,32622,6980,5838,32622,-6980,6802,32058,6980,6802,32058,-6980,6910,32320,6980,6910,32320,-6980,6910,32360,6980,6910,32360,-6980,6802,32622,6980,6802,32622,-6980,6100,31950,-6980,6540,31950,6980,6100,31950,6980,6540,31950,-6980,6100,32730,-6980,6540,32730,6980,6100,32730,6980,6540,32730,-6809,5886,33886,-6857,5838,34100,-6857,5838,34140,-6809,5886,34354,-6857,6100,33838,-6965,6100,34100,-6965,6100,34140,-6857,6100,34402,-6857,6540,33838,-6965,6540,34100,-6965,6540,34140,-6857,6540,34402,-6809,6754,33886,-6857,6802,34100,-6857,6802,34140,-6809,6754,34354,6809,5886,33886,6857,5838,34100,6857,5838,34140,6809,5886,34354,6857,6100,33838,6965,6100,34100,6965,6100,34140,6857,6100,34402,6857,6540,33838,6965,6540,34100,6965,6540,34140,6857,6540,34402,6809,6754,33886,6857,6802,34100,6857,6802,34140,6809,6754,34354,-6595,5838,33838,6595,5838,33838,-6595,5730,34100,6595,5730,34100,-6595,5730,34140,6595,5730,34140,-6595,5838,34402,6595,5838,34402,-6595,6802,33838,6595,6802,33838,-6595,6910,34100,6595,6910,34100,-6595,6910,34140,6595,6910,34140,-6595,6802,34402,6595,6802,34402,-6595,6100,33730,-6595,6540,33730,6595,6100,33730,6595,6540,33730,-6595,6100,34510,-6595,6540,34510,6595,6100,34510,6595,6540,34510,-6314,5886,35666,-6362,5838,35880,-6362,5838,35920,-6314,5886,36134,-6362,6100,35618,-6470,6100,35880,-6470,6100,35920,-6362,6100,36182,-6362,6540,35618,-6470,6540,35880,-6470,6540,35920,-6362,6540,36182,-6314,6754,35666,-6362,6802,35880,-6362,6802,35920,-6314,6754,36134,6314,5886,35666,6362,5838,35880,6362,5838,35920,6314,5886,36134,6362,6100,35618,6470,6100,35880,6470,6100,35920,6362,6100,36182,6362,6540,35618,6470,6540,35880,6470,6540,35920,6362,6540,36182,6314,6754,35666,6362,6802,35880,6362,6802,35920,6314,6754,36134,-6100,5838,35618,6100,5838,35618,-6100,5730,35880,6100,5730,35880,-6100,5730,35920,6100,5730,35920,-6100,5838,36182,6100,5838,36182,-6100,6802,35618,6100,6802,35618,-6100,6910,35880,6100,6910,35880,-6100,6910,35920,6100,6910,35920,-6100,6802,36182,6100,6802,36182,-6100,6100,35510,-6100,6540,35510,6100,6100,35510,6100,6540,35510,-6100,6100,36290,-6100,6540,36290,6100,6100,36290,6100,6540,36290,-1311,6669,17309,-1364,6616,17547,-1364,6616,36313,-1311,6669,36551,-1364,6907,17256,-1485,6907,17547,-1485,6907,36313,-1364,6907,36604,-1364,6933,17256,-1485,6933,17547,-1485,6933,36313,-1364,6933,36604,-1311,7171,17309,-1364,7224,17547,-1364,7224,36313,-1311,7171,36551,1311,6669,17309,1364,6616,17547,1364,6616,36313,1311,6669,36551,1364,6907,17256,1485,6907,17547,1485,6907,36313,1364,6907,36604,1364,6933,17256,1485,6933,17547,1485,6933,36313,1364,6933,36604,1311,7171,17309,1364,7224,17547,1364,7224,36313,1311,7171,36551,-1073,6616,17256,1073,6616,17256,-1073,6495,17547,1073,6495,17547,-1073,6495,36313,1073,6495,36313,-1073,6616,36604,1073,6616,36604,-1073,7224,17256,1073,7224,17256,-1073,7345,17547,1073,7345,17547,-1073,7345,36313,1073,7345,36313,-1073,7224,36604,1073,7224,36604,-1073,6907,17135,-1073,6933,17135,1073,6907,17135,1073,6933,17135,-1073,6907,36725,-1073,6933,36725,1073,6907,36725,1073,6933,36725,-772,7278,18138,-801,7249,18265,-801,7249,35595,-772,7278,35722,-801,7405,18109,-865,7405,18265,-865,7405,35595,-801,7405,35751,-801,7435,18109,-865,7435,18265,-865,7435,35595,-801,7435,35751,-772,7562,18138,-801,7591,18265,-801,7591,35595,-772,7562,35722,772,7278,18138,801,7249,18265,801,7249,35595,772,7278,35722,801,7405,18109,865,7405,18265,865,7405,35595,801,7405,35751,801,7435,18109,865,7435,18265,865,7435,35595,801,7435,35751,772,7562,18138,801,7591,18265,801,7591,35595,772,7562,35722,-645,7249,18109,645,7249,18109,-645,7185,18265,645,7185,18265,-645,7185,35595,645,7185,35595,-645,7249,35751,645,7249,35751,-645,7591,18109,645,7591,18109,-645,7655,18265,645,7655,18265,-645,7655,35595,645,7655,35595,-645,7591,35751,645,7591,35751,-645,7405,18045,-645,7435,18045,645,7405,18045,645,7435,18045,-645,7405,35815,-645,7435,35815,645,7405,35815,645,7435,35815,3170,8265,26900,3109,8265,27518,2929,8265,28113,2636,8265,28661,2242,8265,29142,1761,8265,29536,1213,8265,29829,618,8265,30009,0,8265,30070,-618,8265,30009,-1213,8265,29829,-1761,8265,29536,-2242,8265,29142,-2636,8265,28661,-2929,8265,28113,-3109,8265,27518,-3170,8265,26900,-3109,8265,26282,-2929,8265,25687,-2636,8265,25139,-2242,8265,24658,-1761,8265,24264,-1213,8265,23971,-618,8265,23791,0,8265,23730,618,8265,23791,1213,8265,23971,1761,8265,24264,2242,8265,24658,2636,8265,25139,2929,8265,25687,3109,8265,26282,3170,7475,26900,3109,7475,27518,2929,7475,28113,2636,7475,28661,2242,7475,29142,1761,7475,29536,1213,7475,29829,618,7475,30009,0,7475,30070,-618,7475,30009,-1213,7475,29829,-1761,7475,29536,-2242,7475,29142,-2636,7475,28661,-2929,7475,28113,-3109,7475,27518,-3170,7475,26900,-3109,7475,26282,-2929,7475,25687,-2636,7475,25139,-2242,7475,24658,-1761,7475,24264,-1213,7475,23971,-618,7475,23791,0,7475,23730,618,7475,23791,1213,7475,23971,1761,7475,24264,2242,7475,24658,2636,7475,25139,2929,7475,25687,3109,7475,26282,2810,8600,26900,2756,8600,27448,2596,8600,27975,2336,8600,28461,1987,8600,28887,1561,8600,29236,1075,8600,29496,548,8600,29656,0,8600,29710,-548,8600,29656,-1075,8600,29496,-1561,8600,29236,-1987,8600,28887,-2336,8600,28461,-2596,8600,27975,-2756,8600,27448,-2810,8600,26900,-2756,8600,26352,-2596,8600,25825,-2336,8600,25339,-1987,8600,24913,-1561,8600,24564,-1075,8600,24304,-548,8600,24144,0,8600,24090,548,8600,24144,1075,8600,24304,1561,8600,24564,1987,8600,24913,2336,8600,25339,2596,8600,25825,2756,8600,26352,2810,8080,26900,2756,8080,27448,2596,8080,27975,2336,8080,28461,1987,8080,28887,1561,8080,29236,1075,8080,29496,548,8080,29656,0,8080,29710,-548,8080,29656,-1075,8080,29496,-1561,8080,29236,-1987,8080,28887,-2336,8080,28461,-2596,8080,27975,-2756,8080,27448,-2810,8080,26900,-2756,8080,26352,-2596,8080,25825,-2336,8080,25339,-1987,8080,24913,-1561,8080,24564,-1075,8080,24304,-548,8080,24144,0,8080,24090,548,8080,24144,1075,8080,24304,1561,8080,24564,1987,8080,24913,2336,8080,25339,2596,8080,25825,2756,8080,26352,2310,8785,26900,2266,8785,27351,2134,8785,27784,1921,8785,28183,1633,8785,28533,1283,8785,28821,884,8785,29034,451,8785,29166,0,8785,29210,-451,8785,29166,-884,8785,29034,-1283,8785,28821,-1633,8785,28533,-1921,8785,28183,-2134,8785,27784,-2266,8785,27351,-2310,8785,26900,-2266,8785,26449,-2134,8785,26016,-1921,8785,25617,-1633,8785,25267,-1283,8785,24979,-884,8785,24766,-451,8785,24634,0,8785,24590,451,8785,24634,884,8785,24766,1283,8785,24979,1633,8785,25267,1921,8785,25617,2134,8785,26016,2266,8785,26449,2310,8555,26900,2266,8555,27351,2134,8555,27784,1921,8555,28183,1633,8555,28533,1283,8555,28821,884,8555,29034,451,8555,29166,0,8555,29210,-451,8555,29166,-884,8555,29034,-1283,8555,28821,-1633,8555,28533,-1921,8555,28183,-2134,8555,27784,-2266,8555,27351,-2310,8555,26900,-2266,8555,26449,-2134,8555,26016,-1921,8555,25617,-1633,8555,25267,-1283,8555,24979,-884,8555,24766,-451,8555,24634,0,8555,24590,451,8555,24634,884,8555,24766,1283,8555,24979,1633,8555,25267,1921,8555,25617,2134,8555,26016,2266,8555,26449,-1461,8829,26504,-1472,8818,26550,-1472,8818,27250,-1461,8829,27296,-1472,8875,26493,-1495,8875,26550,-1495,8875,27250,-1472,8875,27307,-1472,8925,26493,-1495,8925,26550,-1495,8925,27250,-1472,8925,27307,-1461,8971,26504,-1472,8982,26550,-1472,8982,27250,-1461,8971,27296,-1219,8829,26504,-1208,8818,26550,-1208,8818,27250,-1219,8829,27296,-1208,8875,26493,-1185,8875,26550,-1185,8875,27250,-1208,8875,27307,-1208,8925,26493,-1185,8925,26550,-1185,8925,27250,-1208,8925,27307,-1219,8971,26504,-1208,8982,26550,-1208,8982,27250,-1219,8971,27296,-1415,8818,26493,-1265,8818,26493,-1415,8795,26550,-1265,8795,26550,-1415,8795,27250,-1265,8795,27250,-1415,8818,27307,-1265,8818,27307,-1415,8982,26493,-1265,8982,26493,-1415,9005,26550,-1265,9005,26550,-1415,9005,27250,-1265,9005,27250,-1415,8982,27307,-1265,8982,27307,-1415,8875,26470,-1415,8925,26470,-1265,8875,26470,-1265,8925,26470,-1415,8875,27330,-1415,8925,27330,-1265,8875,27330,-1265,8925,27330,-791,8829,26004,-802,8818,26050,-802,8818,27750,-791,8829,27796,-802,8875,25993,-825,8875,26050,-825,8875,27750,-802,8875,27807,-802,8925,25993,-825,8925,26050,-825,8925,27750,-802,8925,27807,-791,8971,26004,-802,8982,26050,-802,8982,27750,-791,8971,27796,-549,8829,26004,-538,8818,26050,-538,8818,27750,-549,8829,27796,-538,8875,25993,-515,8875,26050,-515,8875,27750,-538,8875,27807,-538,8925,25993,-515,8925,26050,-515,8925,27750,-538,8925,27807,-549,8971,26004,-538,8982,26050,-538,8982,27750,-549,8971,27796,-745,8818,25993,-595,8818,25993,-745,8795,26050,-595,8795,26050,-745,8795,27750,-595,8795,27750,-745,8818,27807,-595,8818,27807,-745,8982,25993,-595,8982,25993,-745,9005,26050,-595,9005,26050,-745,9005,27750,-595,9005,27750,-745,8982,27807,-595,8982,27807,-745,8875,25970,-745,8925,25970,-595,8875,25970,-595,8925,25970,-745,8875,27830,-745,8925,27830,-595,8875,27830,-595,8925,27830,-121,8829,25439,-132,8818,25485,-132,8818,28315,-121,8829,28361,-132,8875,25428,-155,8875,25485,-155,8875,28315,-132,8875,28372,-132,8925,25428,-155,8925,25485,-155,8925,28315,-132,8925,28372,-121,8971,25439,-132,8982,25485,-132,8982,28315,-121,8971,28361,121,8829,25439,132,8818,25485,132,8818,28315,121,8829,28361,132,8875,25428,155,8875,25485,155,8875,28315,132,8875,28372,132,8925,25428,155,8925,25485,155,8925,28315,132,8925,28372,121,8971,25439,132,8982,25485,132,8982,28315,121,8971,28361,-75,8818,25428,75,8818,25428,-75,8795,25485,75,8795,25485,-75,8795,28315,75,8795,28315,-75,8818,28372,75,8818,28372,-75,8982,25428,75,8982,25428,-75,9005,25485,75,9005,25485,-75,9005,28315,75,9005,28315,-75,8982,28372,75,8982,28372,-75,8875,25405,-75,8925,25405,75,8875,25405,75,8925,25405,-75,8875,28395,-75,8925,28395,75,8875,28395,75,8925,28395,549,8829,26199,538,8818,26245,538,8818,27555,549,8829,27601,538,8875,26188,515,8875,26245,515,8875,27555,538,8875,27612,538,8925,26188,515,8925,26245,515,8925,27555,538,8925,27612,549,8971,26199,538,8982,26245,538,8982,27555,549,8971,27601,791,8829,26199,802,8818,26245,802,8818,27555,791,8829,27601,802,8875,26188,825,8875,26245,825,8875,27555,802,8875,27612,802,8925,26188,825,8925,26245,825,8925,27555,802,8925,27612,791,8971,26199,802,8982,26245,802,8982,27555,791,8971,27601,595,8818,26188,745,8818,26188,595,8795,26245,745,8795,26245,595,8795,27555,745,8795,27555,595,8818,27612,745,8818,27612,595,8982,26188,745,8982,26188,595,9005,26245,745,9005,26245,595,9005,27555,745,9005,27555,595,8982,27612,745,8982,27612,595,8875,26165,595,8925,26165,745,8875,26165,745,8925,26165,595,8875,27635,595,8925,27635,745,8875,27635,745,8925,27635,1219,8829,26404,1208,8818,26450,1208,8818,27350,1219,8829,27396,1208,8875,26393,1185,8875,26450,1185,8875,27350,1208,8875,27407,1208,8925,26393,1185,8925,26450,1185,8925,27350,1208,8925,27407,1219,8971,26404,1208,8982,26450,1208,8982,27350,1219,8971,27396,1461,8829,26404,1472,8818,26450,1472,8818,27350,1461,8829,27396,1472,8875,26393,1495,8875,26450,1495,8875,27350,1472,8875,27407,1472,8925,26393,1495,8925,26450,1495,8925,27350,1472,8925,27407,1461,8971,26404,1472,8982,26450,1472,8982,27350,1461,8971,27396,1265,8818,26393,1415,8818,26393,1265,8795,26450,1415,8795,26450,1265,8795,27350,1415,8795,27350,1265,8818,27407,1415,8818,27407,1265,8982,26393,1415,8982,26393,1265,9005,26450,1415,9005,26450,1265,9005,27350,1415,9005,27350,1265,8982,27407,1415,8982,27407,1265,8875,26370,1265,8925,26370,1415,8875,26370,1415,8925,26370,1265,8875,27430,1265,8925,27430,1415,8875,27430,1415,8925,27430,-3222,-1887,10498,-3258,-1923,10660,-3258,-1923,11680,-3222,-1887,11842,-3258,-1725,10462,-3340,-1725,10660,-3340,-1725,11680,-3258,-1725,11878,-3258,-1695,10462,-3340,-1695,10660,-3340,-1695,11680,-3258,-1695,11878,-3222,-1533,10498,-3258,-1497,10660,-3258,-1497,11680,-3222,-1533,11842,3222,-1887,10498,3258,-1923,10660,3258,-1923,11680,3222,-1887,11842,3258,-1725,10462,3340,-1725,10660,3340,-1725,11680,3258,-1725,11878,3258,-1695,10462,3340,-1695,10660,3340,-1695,11680,3258,-1695,11878,3222,-1533,10498,3258,-1497,10660,3258,-1497,11680,3222,-1533,11842,-3060,-1923,10462,3060,-1923,10462,-3060,-2005,10660,3060,-2005,10660,-3060,-2005,11680,3060,-2005,11680,-3060,-1923,11878,3060,-1923,11878,-3060,-1497,10462,3060,-1497,10462,-3060,-1415,10660,3060,-1415,10660,-3060,-1415,11680,3060,-1415,11680,-3060,-1497,11878,3060,-1497,11878,-3060,-1725,10380,-3060,-1695,10380,3060,-1725,10380,3060,-1695,10380,-3060,-1725,11960,-3060,-1695,11960,3060,-1725,11960,3060,-1695,11960,-2870,-2295,10735,-2870,-2295,11605,-2870,-1945,10735,-2870,-1945,11605,2870,-2295,10735,2870,-2295,11605,2870,-1945,10735,2870,-1945,11605,-1270,-2335,11170,-1334,-2335,11326,-1490,-2335,11390,-1646,-2335,11326,-1710,-2335,11170,-1646,-2335,11014,-1490,-2335,10950,-1334,-2335,11014,-1270,-2505,11170,-1334,-2505,11326,-1490,-2505,11390,-1646,-2505,11326,-1710,-2505,11170,-1646,-2505,11014,-1490,-2505,10950,-1334,-2505,11014,220,-2335,11170,156,-2335,11326,0,-2335,11390,-156,-2335,11326,-220,-2335,11170,-156,-2335,11014,0,-2335,10950,156,-2335,11014,220,-2505,11170,156,-2505,11326,0,-2505,11390,-156,-2505,11326,-220,-2505,11170,-156,-2505,11014,0,-2505,10950,156,-2505,11014,1710,-2335,11170,1646,-2335,11326,1490,-2335,11390,1334,-2335,11326,1270,-2335,11170,1334,-2335,11014,1490,-2335,10950,1646,-2335,11014,1710,-2505,11170,1646,-2505,11326,1490,-2505,11390,1334,-2505,11326,1270,-2505,11170,1334,-2505,11014,1490,-2505,10950,1646,-2505,11014],[8,4,0,1,41,40,8,4,1,2,42,41,8,4,2,3,43,42,8,4,3,4,44,43,8,4,4,5,45,44,8,4,5,6,46,45,8,4,6,7,47,46,8,4,7,8,48,47,8,4,8,9,49,48,8,4,9,10,50,49,8,4,10,11,51,50,8,4,11,12,52,51,8,4,12,13,53,52,8,4,13,14,54,53,8,4,14,15,55,54,8,4,15,16,56,55,8,4,16,17,57,56,8,4,17,18,58,57,8,4,18,19,59,58,8,4,19,20,60,59,8,4,20,21,61,60,8,4,21,22,62,61,8,4,22,23,63,62,8,4,23,24,64,63,8,4,24,25,65,64,8,4,25,26,66,65,8,4,26,27,67,66,8,4,27,28,68,67,8,4,28,29,69,68,8,4,29,30,70,69,8,4,30,31,71,70,8,4,31,32,72,71,8,4,32,33,73,72,8,4,33,34,74,73,8,4,34,35,75,74,8,4,35,36,76,75,8,4,36,37,77,76,8,4,37,38,78,77,8,4,38,39,79,78,8,4,39,0,40,79,8,4,40,41,81,80,8,4,41,42,82,81,8,4,42,43,83,82,8,4,43,44,84,83,8,4,44,45,85,84,8,4,45,46,86,85,8,4,46,47,87,86,8,4,47,48,88,87,8,4,48,49,89,88,8,4,49,50,90,89,8,4,50,51,91,90,8,4,51,52,92,91,8,4,52,53,93,92,8,4,53,54,94,93,8,4,54,55,95,94,8,4,55,56,96,95,8,4,56,57,97,96,8,4,57,58,98,97,8,4,58,59,99,98,8,4,59,60,100,99,8,4,60,61,101,100,8,4,61,62,102,101,8,4,62,63,103,102,8,4,63,64,104,103,8,4,64,65,105,104,8,4,65,66,106,105,8,4,66,67,107,106,8,4,67,68,108,107,8,4,68,69,109,108,8,4,69,70,110,109,8,4,70,71,111,110,8,4,71,72,112,111,8,4,72,73,113,112,8,4,73,74,114,113,8,4,74,75,115,114,8,4,75,76,116,115,8,4,76,77,117,116,8,4,77,78,118,117,8,4,78,79,119,118,8,4,79,40,80,119,8,4,80,81,121,120,8,4,81,82,122,121,8,4,82,83,123,122,8,4,83,84,124,123,8,4,84,85,125,124,8,4,85,86,126,125,8,4,86,87,127,126,8,4,87,88,128,127,8,4,88,89,129,128,8,4,89,90,130,129,8,4,90,91,131,130,8,4,91,92,132,131,8,4,92,93,133,132,8,4,93,94,134,133,8,4,94,95,135,134,8,4,95,96,136,135,8,4,96,97,137,136,8,4,97,98,138,137,8,4,98,99,139,138,8,4,99,100,140,139,8,4,100,101,141,140,8,4,101,102,142,141,8,4,102,103,143,142,8,4,103,104,144,143,8,4,104,105,145,144,8,4,105,106,146,145,8,4,106,107,147,146,8,4,107,108,148,147,8,4,108,109,149,148,8,4,109,110,150,149,8,4,110,111,151,150,8,4,111,112,152,151,8,4,112,113,153,152,8,4,113,114,154,153,8,4,114,115,155,154,8,4,115,116,156,155,8,4,116,117,157,156,8,4,117,118,158,157,8,4,118,119,159,158,8,4,119,80,120,159,8,4,120,121,161,160,8,4,121,122,162,161,8,4,122,123,163,162,8,4,123,124,164,163,8,4,124,125,165,164,8,4,125,126,166,165,8,4,126,127,167,166,8,4,127,128,168,167,8,4,128,129,169,168,8,4,129,130,170,169,8,4,130,131,171,170,8,4,131,132,172,171,8,4,132,133,173,172,8,4,133,134,174,173,8,4,134,135,175,174,8,4,135,136,176,175,8,4,136,137,177,176,8,4,137,138,178,177,8,4,138,139,179,178,8,4,139,140,180,179,8,4,140,141,181,180,8,4,141,142,182,181,8,4,142,143,183,182,8,4,143,144,184,183,8,4,144,145,185,184,8,4,145,146,186,185,8,4,146,147,187,186,8,4,147,148,188,187,8,4,148,149,189,188,8,4,149,150,190,189,8,4,150,151,191,190,8,4,151,152,192,191,8,4,152,153,193,192,8,4,153,154,194,193,8,4,154,155,195,194,8,4,155,156,196,195,8,4,156,157,197,196,8,4,157,158,198,197,8,4,158,159,199,198,8,4,159,120,160,199,8,4,160,161,201,200,8,4,161,162,202,201,8,4,162,163,203,202,8,4,163,164,204,203,8,4,164,165,205,204,8,4,165,166,206,205,8,4,166,167,207,206,8,4,167,168,208,207,8,4,168,169,209,208,8,4,169,170,210,209,8,4,170,171,211,210,8,4,171,172,212,211,8,4,172,173,213,212,8,4,173,174,214,213,8,4,174,175,215,214,8,4,175,176,216,215,8,4,176,177,217,216,8,4,177,178,218,217,8,4,178,179,219,218,8,4,179,180,220,219,8,4,180,181,221,220,8,4,181,182,222,221,8,4,182,183,223,222,8,4,183,184,224,223,8,4,184,185,225,224,8,4,185,186,226,225,8,4,186,187,227,226,8,4,187,188,228,227,8,4,188,189,229,228,8,4,189,190,230,229,8,4,190,191,231,230,8,4,191,192,232,231,8,4,192,193,233,232,8,4,193,194,234,233,8,4,194,195,235,234,8,4,195,196,236,235,8,4,196,197,237,236,8,4,197,198,238,237,8,4,198,199,239,238,8,4,199,160,200,239,8,40,39,38,37,36,35,34,33,32,31,30,29,28,27,26,25,24,23,22,21,20,19,18,17,16,15,14,13,12,11,10,9,8,7,6,5,4,3,2,1,0,8,40,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,0,4,240,241,281,280,0,4,241,242,282,281,0,4,242,243,283,282,0,4,243,244,284,283,0,4,244,245,285,284,0,4,245,246,286,285,0,4,246,247,287,286,0,4,247,248,288,287,0,4,248,249,289,288,0,4,249,250,290,289,0,4,250,251,291,290,0,4,251,252,292,291,0,4,252,253,293,292,0,4,253,254,294,293,0,4,254,255,295,294,0,4,255,256,296,295,0,4,256,257,297,296,0,4,257,258,298,297,0,4,258,259,299,298,0,4,259,260,300,299,0,4,260,261,301,300,0,4,261,262,302,301,0,4,262,263,303,302,0,4,263,264,304,303,0,4,264,265,305,304,0,4,265,266,306,305,0,4,266,267,307,306,0,4,267,268,308,307,0,4,268,269,309,308,0,4,269,270,310,309,0,4,270,271,311,310,0,4,271,272,312,311,0,4,272,273,313,312,0,4,273,274,314,313,0,4,274,275,315,314,0,4,275,276,316,315,0,4,276,277,317,316,0,4,277,278,318,317,0,4,278,279,319,318,0,4,279,240,280,319,0,40,279,278,277,276,275,274,273,272,271,270,269,268,267,266,265,264,263,262,261,260,259,258,257,256,255,254,253,252,251,250,249,248,247,246,245,244,243,242,241,240,0,40,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,2,4,320,321,345,344,2,4,321,322,346,345,2,4,322,323,347,346,2,4,323,324,348,347,2,4,324,325,349,348,2,4,325,326,350,349,2,4,326,327,351,350,2,4,327,328,352,351,2,4,328,329,353,352,2,4,329,330,354,353,2,4,330,331,355,354,2,4,331,332,356,355,2,4,332,333,357,356,2,4,333,334,358,357,2,4,334,335,359,358,2,4,335,336,360,359,2,4,336,337,361,360,2,4,337,338,362,361,2,4,338,339,363,362,2,4,339,340,364,363,2,4,340,341,365,364,2,4,341,342,366,365,2,4,342,343,367,366,2,4,343,320,344,367,2,24,343,342,341,340,339,338,337,336,335,334,333,332,331,330,329,328,327,326,325,324,323,322,321,320,2,24,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360,361,362,363,364,365,366,367,1,4,368,369,393,392,1,4,369,370,394,393,1,4,370,371,395,394,1,4,371,372,396,395,1,4,372,373,397,396,1,4,373,374,398,397,1,4,374,375,399,398,1,4,375,376,400,399,1,4,376,377,401,400,1,4,377,378,402,401,1,4,378,379,403,402,1,4,379,380,404,403,1,4,380,381,405,404,1,4,381,382,406,405,1,4,382,383,407,406,1,4,383,384,408,407,1,4,384,385,409,408,1,4,385,386,410,409,1,4,386,387,411,410,1,4,387,388,412,411,1,4,388,389,413,412,1,4,389,390,414,413,1,4,390,391,415,414,1,4,391,368,392,415,1,24,391,390,389,388,387,386,385,384,383,382,381,380,379,378,377,376,375,374,373,372,371,370,369,368,1,24,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,4,4,416,417,441,440,4,4,417,418,442,441,4,4,418,419,443,442,4,4,419,420,444,443,4,4,420,421,445,444,4,4,421,422,446,445,4,4,422,423,447,446,4,4,423,424,448,447,4,4,424,425,449,448,4,4,425,426,450,449,4,4,426,427,451,450,4,4,427,428,452,451,4,4,428,429,453,452,4,4,429,430,454,453,4,4,430,431,455,454,4,4,431,432,456,455,4,4,432,433,457,456,4,4,433,434,458,457,4,4,434,435,459,458,4,4,435,436,460,459,4,4,436,437,461,460,4,4,437,438,462,461,4,4,438,439,463,462,4,4,439,416,440,463,4,24,439,438,437,436,435,434,433,432,431,430,429,428,427,426,425,424,423,422,421,420,419,418,417,416,4,24,440,441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,0,4,464,465,489,488,0,4,465,466,490,489,0,4,466,467,491,490,0,4,467,468,492,491,0,4,468,469,493,492,0,4,469,470,494,493,0,4,470,471,495,494,0,4,471,472,496,495,0,4,472,473,497,496,0,4,473,474,498,497,0,4,474,475,499,498,0,4,475,476,500,499,0,4,476,477,501,500,0,4,477,478,502,501,0,4,478,479,503,502,0,4,479,480,504,503,0,4,480,481,505,504,0,4,481,482,506,505,0,4,482,483,507,506,0,4,483,484,508,507,0,4,484,485,509,508,0,4,485,486,510,509,0,4,486,487,511,510,0,4,487,464,488,511,0,24,487,486,485,484,483,482,481,480,479,478,477,476,475,474,473,472,471,470,469,468,467,466,465,464,0,24,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,0,4,512,513,537,536,0,4,513,514,538,537,0,4,514,515,539,538,0,4,515,516,540,539,0,4,516,517,541,540,0,4,517,518,542,541,0,4,518,519,543,542,0,4,519,520,544,543,0,4,520,521,545,544,0,4,521,522,546,545,0,4,522,523,547,546,0,4,523,524,548,547,0,4,524,525,549,548,0,4,525,526,550,549,0,4,526,527,551,550,0,4,527,528,552,551,0,4,528,529,553,552,0,4,529,530,554,553,0,4,530,531,555,554,0,4,531,532,556,555,0,4,532,533,557,556,0,4,533,534,558,557,0,4,534,535,559,558,0,4,535,512,536,559,0,24,535,534,533,532,531,530,529,528,527,526,525,524,523,522,521,520,519,518,517,516,515,514,513,512,0,24,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,0,4,560,561,585,584,0,4,561,562,586,585,0,4,562,563,587,586,0,4,563,564,588,587,0,4,564,565,589,588,0,4,565,566,590,589,0,4,566,567,591,590,0,4,567,568,592,591,0,4,568,569,593,592,0,4,569,570,594,593,0,4,570,571,595,594,0,4,571,572,596,595,0,4,572,573,597,596,0,4,573,574,598,597,0,4,574,575,599,598,0,4,575,576,600,599,0,4,576,577,601,600,0,4,577,578,602,601,0,4,578,579,603,602,0,4,579,580,604,603,0,4,580,581,605,604,0,4,581,582,606,605,0,4,582,583,607,606,0,4,583,560,584,607,0,24,583,582,581,580,579,578,577,576,575,574,573,572,571,570,569,568,567,566,565,564,563,562,561,560,0,24,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600,601,602,603,604,605,606,607,0,4,608,609,633,632,0,4,609,610,634,633,0,4,610,611,635,634,0,4,611,612,636,635,0,4,612,613,637,636,0,4,613,614,638,637,0,4,614,615,639,638,0,4,615,616,640,639,0,4,616,617,641,640,0,4,617,618,642,641,0,4,618,619,643,642,0,4,619,620,644,643,0,4,620,621,645,644,0,4,621,622,646,645,0,4,622,623,647,646,0,4,623,624,648,647,0,4,624,625,649,648,0,4,625,626,650,649,0,4,626,627,651,650,0,4,627,628,652,651,0,4,628,629,653,652,0,4,629,630,654,653,0,4,630,631,655,654,0,4,631,608,632,655,0,24,631,630,629,628,627,626,625,624,623,622,621,620,619,618,617,616,615,614,613,612,611,610,609,608,0,24,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,6,4,657,661,660,656,6,4,658,662,661,657,6,4,659,663,662,658,6,4,661,665,664,660,6,4,662,666,665,661,6,4,663,667,666,662,6,4,665,669,668,664,6,4,666,670,669,665,6,4,667,671,670,666,6,4,672,676,677,673,6,4,673,677,678,674,6,4,674,678,679,675,6,4,676,680,681,677,6,4,677,681,682,678,6,4,678,682,683,679,6,4,680,684,685,681,6,4,681,685,686,682,6,4,682,686,687,683,6,4,688,690,657,656,6,4,689,691,690,688,6,4,672,673,691,689,6,4,690,692,658,657,6,4,691,693,692,690,6,4,673,674,693,691,6,4,692,694,659,658,6,4,693,695,694,692,6,4,674,675,695,693,6,4,668,669,698,696,6,4,696,698,699,697,6,4,697,699,685,684,6,4,669,670,700,698,6,4,698,700,701,699,6,4,699,701,686,685,6,4,670,671,702,700,6,4,700,702,703,701,6,4,701,703,687,686,6,4,660,704,688,656,6,4,664,705,704,660,6,4,668,696,705,664,6,4,704,706,689,688,6,4,705,707,706,704,6,4,696,697,707,705,6,4,706,676,672,689,6,4,707,680,676,706,6,4,697,684,680,707,6,4,659,694,708,663,6,4,663,708,709,667,6,4,667,709,702,671,6,4,694,695,710,708,6,4,708,710,711,709,6,4,709,711,703,702,6,4,695,675,679,710,6,4,710,679,683,711,6,4,711,683,687,703,6,4,713,717,716,712,6,4,714,718,717,713,6,4,715,719,718,714,6,4,717,721,720,716,6,4,718,722,721,717,6,4,719,723,722,718,6,4,721,725,724,720,6,4,722,726,725,721,6,4,723,727,726,722,6,4,728,732,733,729,6,4,729,733,734,730,6,4,730,734,735,731,6,4,732,736,737,733,6,4,733,737,738,734,6,4,734,738,739,735,6,4,736,740,741,737,6,4,737,741,742,738,6,4,738,742,743,739,6,4,744,746,713,712,6,4,745,747,746,744,6,4,728,729,747,745,6,4,746,748,714,713,6,4,747,749,748,746,6,4,729,730,749,747,6,4,748,750,715,714,6,4,749,751,750,748,6,4,730,731,751,749,6,4,724,725,754,752,6,4,752,754,755,753,6,4,753,755,741,740,6,4,725,726,756,754,6,4,754,756,757,755,6,4,755,757,742,741,6,4,726,727,758,756,6,4,756,758,759,757,6,4,757,759,743,742,6,4,716,760,744,712,6,4,720,761,760,716,6,4,724,752,761,720,6,4,760,762,745,744,6,4,761,763,762,760,6,4,752,753,763,761,6,4,762,732,728,745,6,4,763,736,732,762,6,4,753,740,736,763,6,4,715,750,764,719,6,4,719,764,765,723,6,4,723,765,758,727,6,4,750,751,766,764,6,4,764,766,767,765,6,4,765,767,759,758,6,4,751,731,735,766,6,4,766,735,739,767,6,4,767,739,743,759,1,4,769,771,770,768,1,4,772,774,775,773,1,4,772,773,769,768,1,4,770,771,775,774,1,4,770,774,772,768,1,4,769,773,775,771,5,4,776,777,801,800,5,4,777,778,802,801,5,4,778,779,803,802,5,4,779,780,804,803,5,4,780,781,805,804,5,4,781,782,806,805,5,4,782,783,807,806,5,4,783,784,808,807,5,4,784,785,809,808,5,4,785,786,810,809,5,4,786,787,811,810,5,4,787,788,812,811,5,4,788,789,813,812,5,4,789,790,814,813,5,4,790,791,815,814,5,4,791,792,816,815,5,4,792,793,817,816,5,4,793,794,818,817,5,4,794,795,819,818,5,4,795,796,820,819,5,4,796,797,821,820,5,4,797,798,822,821,5,4,798,799,823,822,5,4,799,776,800,823,5,24,799,798,797,796,795,794,793,792,791,790,789,788,787,786,785,784,783,782,781,780,779,778,777,776,5,24,800,801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,0,4,824,825,849,848,0,4,825,826,850,849,0,4,826,827,851,850,0,4,827,828,852,851,0,4,828,829,853,852,0,4,829,830,854,853,0,4,830,831,855,854,0,4,831,832,856,855,0,4,832,833,857,856,0,4,833,834,858,857,0,4,834,835,859,858,0,4,835,836,860,859,0,4,836,837,861,860,0,4,837,838,862,861,0,4,838,839,863,862,0,4,839,840,864,863,0,4,840,841,865,864,0,4,841,842,866,865,0,4,842,843,867,866,0,4,843,844,868,867,0,4,844,845,869,868,0,4,845,846,870,869,0,4,846,847,871,870,0,4,847,824,848,871,0,24,847,846,845,844,843,842,841,840,839,838,837,836,835,834,833,832,831,830,829,828,827,826,825,824,0,24,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,3,4,872,873,897,896,3,4,873,874,898,897,3,4,874,875,899,898,3,4,875,876,900,899,3,4,876,877,901,900,3,4,877,878,902,901,3,4,878,879,903,902,3,4,879,880,904,903,3,4,880,881,905,904,3,4,881,882,906,905,3,4,882,883,907,906,3,4,883,884,908,907,3,4,884,885,909,908,3,4,885,886,910,909,3,4,886,887,911,910,3,4,887,888,912,911,3,4,888,889,913,912,3,4,889,890,914,913,3,4,890,891,915,914,3,4,891,892,916,915,3,4,892,893,917,916,3,4,893,894,918,917,3,4,894,895,919,918,3,4,895,872,896,919,3,24,895,894,893,892,891,890,889,888,887,886,885,884,883,882,881,880,879,878,877,876,875,874,873,872,3,24,896,897,898,899,900,901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,2,4,920,921,945,944,2,4,921,922,946,945,2,4,922,923,947,946,2,4,923,924,948,947,2,4,924,925,949,948,2,4,925,926,950,949,2,4,926,927,951,950,2,4,927,928,952,951,2,4,928,929,953,952,2,4,929,930,954,953,2,4,930,931,955,954,2,4,931,932,956,955,2,4,932,933,957,956,2,4,933,934,958,957,2,4,934,935,959,958,2,4,935,936,960,959,2,4,936,937,961,960,2,4,937,938,962,961,2,4,938,939,963,962,2,4,939,940,964,963,2,4,940,941,965,964,2,4,941,942,966,965,2,4,942,943,967,966,2,4,943,920,944,967,2,24,943,942,941,940,939,938,937,936,935,934,933,932,931,930,929,928,927,926,925,924,923,922,921,920,2,24,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960,961,962,963,964,965,966,967,6,4,969,973,972,968,6,4,970,974,973,969,6,4,971,975,974,970,6,4,973,977,976,972,6,4,974,978,977,973,6,4,975,979,978,974,6,4,977,981,980,976,6,4,978,982,981,977,6,4,979,983,982,978,6,4,984,988,989,985,6,4,985,989,990,986,6,4,986,990,991,987,6,4,988,992,993,989,6,4,989,993,994,990,6,4,990,994,995,991,6,4,992,996,997,993,6,4,993,997,998,994,6,4,994,998,999,995,6,4,1000,1002,969,968,6,4,1001,1003,1002,1000,6,4,984,985,1003,1001,6,4,1002,1004,970,969,6,4,1003,1005,1004,1002,6,4,985,986,1005,1003,6,4,1004,1006,971,970,6,4,1005,1007,1006,1004,6,4,986,987,1007,1005,6,4,980,981,1010,1008,6,4,1008,1010,1011,1009,6,4,1009,1011,997,996,6,4,981,982,1012,1010,6,4,1010,1012,1013,1011,6,4,1011,1013,998,997,6,4,982,983,1014,1012,6,4,1012,1014,1015,1013,6,4,1013,1015,999,998,6,4,972,1016,1000,968,6,4,976,1017,1016,972,6,4,980,1008,1017,976,6,4,1016,1018,1001,1000,6,4,1017,1019,1018,1016,6,4,1008,1009,1019,1017,6,4,1018,988,984,1001,6,4,1019,992,988,1018,6,4,1009,996,992,1019,6,4,971,1006,1020,975,6,4,975,1020,1021,979,6,4,979,1021,1014,983,6,4,1006,1007,1022,1020,6,4,1020,1022,1023,1021,6,4,1021,1023,1015,1014,6,4,1007,987,991,1022,6,4,1022,991,995,1023,6,4,1023,995,999,1015,1,4,1025,1027,1026,1024,1,4,1028,1030,1031,1029,1,4,1028,1029,1025,1024,1,4,1026,1027,1031,1030,1,4,1026,1030,1028,1024,1,4,1025,1029,1031,1027,5,4,1032,1033,1057,1056,5,4,1033,1034,1058,1057,5,4,1034,1035,1059,1058,5,4,1035,1036,1060,1059,5,4,1036,1037,1061,1060,5,4,1037,1038,1062,1061,5,4,1038,1039,1063,1062,5,4,1039,1040,1064,1063,5,4,1040,1041,1065,1064,5,4,1041,1042,1066,1065,5,4,1042,1043,1067,1066,5,4,1043,1044,1068,1067,5,4,1044,1045,1069,1068,5,4,1045,1046,1070,1069,5,4,1046,1047,1071,1070,5,4,1047,1048,1072,1071,5,4,1048,1049,1073,1072,5,4,1049,1050,1074,1073,5,4,1050,1051,1075,1074,5,4,1051,1052,1076,1075,5,4,1052,1053,1077,1076,5,4,1053,1054,1078,1077,5,4,1054,1055,1079,1078,5,4,1055,1032,1056,1079,5,24,1055,1054,1053,1052,1051,1050,1049,1048,1047,1046,1045,1044,1043,1042,1041,1040,1039,1038,1037,1036,1035,1034,1033,1032,5,24,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,0,4,1080,1081,1105,1104,0,4,1081,1082,1106,1105,0,4,1082,1083,1107,1106,0,4,1083,1084,1108,1107,0,4,1084,1085,1109,1108,0,4,1085,1086,1110,1109,0,4,1086,1087,1111,1110,0,4,1087,1088,1112,1111,0,4,1088,1089,1113,1112,0,4,1089,1090,1114,1113,0,4,1090,1091,1115,1114,0,4,1091,1092,1116,1115,0,4,1092,1093,1117,1116,0,4,1093,1094,1118,1117,0,4,1094,1095,1119,1118,0,4,1095,1096,1120,1119,0,4,1096,1097,1121,1120,0,4,1097,1098,1122,1121,0,4,1098,1099,1123,1122,0,4,1099,1100,1124,1123,0,4,1100,1101,1125,1124,0,4,1101,1102,1126,1125,0,4,1102,1103,1127,1126,0,4,1103,1080,1104,1127,0,24,1103,1102,1101,1100,1099,1098,1097,1096,1095,1094,1093,1092,1091,1090,1089,1088,1087,1086,1085,1084,1083,1082,1081,1080,0,24,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,3,4,1128,1129,1153,1152,3,4,1129,1130,1154,1153,3,4,1130,1131,1155,1154,3,4,1131,1132,1156,1155,3,4,1132,1133,1157,1156,3,4,1133,1134,1158,1157,3,4,1134,1135,1159,1158,3,4,1135,1136,1160,1159,3,4,1136,1137,1161,1160,3,4,1137,1138,1162,1161,3,4,1138,1139,1163,1162,3,4,1139,1140,1164,1163,3,4,1140,1141,1165,1164,3,4,1141,1142,1166,1165,3,4,1142,1143,1167,1166,3,4,1143,1144,1168,1167,3,4,1144,1145,1169,1168,3,4,1145,1146,1170,1169,3,4,1146,1147,1171,1170,3,4,1147,1148,1172,1171,3,4,1148,1149,1173,1172,3,4,1149,1150,1174,1173,3,4,1150,1151,1175,1174,3,4,1151,1128,1152,1175,3,24,1151,1150,1149,1148,1147,1146,1145,1144,1143,1142,1141,1140,1139,1138,1137,1136,1135,1134,1133,1132,1131,1130,1129,1128,3,24,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,2,4,1176,1177,1201,1200,2,4,1177,1178,1202,1201,2,4,1178,1179,1203,1202,2,4,1179,1180,1204,1203,2,4,1180,1181,1205,1204,2,4,1181,1182,1206,1205,2,4,1182,1183,1207,1206,2,4,1183,1184,1208,1207,2,4,1184,1185,1209,1208,2,4,1185,1186,1210,1209,2,4,1186,1187,1211,1210,2,4,1187,1188,1212,1211,2,4,1188,1189,1213,1212,2,4,1189,1190,1214,1213,2,4,1190,1191,1215,1214,2,4,1191,1192,1216,1215,2,4,1192,1193,1217,1216,2,4,1193,1194,1218,1217,2,4,1194,1195,1219,1218,2,4,1195,1196,1220,1219,2,4,1196,1197,1221,1220,2,4,1197,1198,1222,1221,2,4,1198,1199,1223,1222,2,4,1199,1176,1200,1223,2,24,1199,1198,1197,1196,1195,1194,1193,1192,1191,1190,1189,1188,1187,1186,1185,1184,1183,1182,1181,1180,1179,1178,1177,1176,2,24,1200,1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,6,4,1225,1229,1228,1224,6,4,1226,1230,1229,1225,6,4,1227,1231,1230,1226,6,4,1229,1233,1232,1228,6,4,1230,1234,1233,1229,6,4,1231,1235,1234,1230,6,4,1233,1237,1236,1232,6,4,1234,1238,1237,1233,6,4,1235,1239,1238,1234,6,4,1240,1244,1245,1241,6,4,1241,1245,1246,1242,6,4,1242,1246,1247,1243,6,4,1244,1248,1249,1245,6,4,1245,1249,1250,1246,6,4,1246,1250,1251,1247,6,4,1248,1252,1253,1249,6,4,1249,1253,1254,1250,6,4,1250,1254,1255,1251,6,4,1256,1258,1225,1224,6,4,1257,1259,1258,1256,6,4,1240,1241,1259,1257,6,4,1258,1260,1226,1225,6,4,1259,1261,1260,1258,6,4,1241,1242,1261,1259,6,4,1260,1262,1227,1226,6,4,1261,1263,1262,1260,6,4,1242,1243,1263,1261,6,4,1236,1237,1266,1264,6,4,1264,1266,1267,1265,6,4,1265,1267,1253,1252,6,4,1237,1238,1268,1266,6,4,1266,1268,1269,1267,6,4,1267,1269,1254,1253,6,4,1238,1239,1270,1268,6,4,1268,1270,1271,1269,6,4,1269,1271,1255,1254,6,4,1228,1272,1256,1224,6,4,1232,1273,1272,1228,6,4,1236,1264,1273,1232,6,4,1272,1274,1257,1256,6,4,1273,1275,1274,1272,6,4,1264,1265,1275,1273,6,4,1274,1244,1240,1257,6,4,1275,1248,1244,1274,6,4,1265,1252,1248,1275,6,4,1227,1262,1276,1231,6,4,1231,1276,1277,1235,6,4,1235,1277,1270,1239,6,4,1262,1263,1278,1276,6,4,1276,1278,1279,1277,6,4,1277,1279,1271,1270,6,4,1263,1243,1247,1278,6,4,1278,1247,1251,1279,6,4,1279,1251,1255,1271,7,4,1281,1285,1284,1280,7,4,1282,1286,1285,1281,7,4,1283,1287,1286,1282,7,4,1285,1289,1288,1284,7,4,1286,1290,1289,1285,7,4,1287,1291,1290,1286,7,4,1289,1293,1292,1288,7,4,1290,1294,1293,1289,7,4,1291,1295,1294,1290,7,4,1296,1300,1301,1297,7,4,1297,1301,1302,1298,7,4,1298,1302,1303,1299,7,4,1300,1304,1305,1301,7,4,1301,1305,1306,1302,7,4,1302,1306,1307,1303,7,4,1304,1308,1309,1305,7,4,1305,1309,1310,1306,7,4,1306,1310,1311,1307,7,4,1312,1314,1281,1280,7,4,1313,1315,1314,1312,7,4,1296,1297,1315,1313,7,4,1314,1316,1282,1281,7,4,1315,1317,1316,1314,7,4,1297,1298,1317,1315,7,4,1316,1318,1283,1282,7,4,1317,1319,1318,1316,7,4,1298,1299,1319,1317,7,4,1292,1293,1322,1320,7,4,1320,1322,1323,1321,7,4,1321,1323,1309,1308,7,4,1293,1294,1324,1322,7,4,1322,1324,1325,1323,7,4,1323,1325,1310,1309,7,4,1294,1295,1326,1324,7,4,1324,1326,1327,1325,7,4,1325,1327,1311,1310,7,4,1284,1328,1312,1280,7,4,1288,1329,1328,1284,7,4,1292,1320,1329,1288,7,4,1328,1330,1313,1312,7,4,1329,1331,1330,1328,7,4,1320,1321,1331,1329,7,4,1330,1300,1296,1313,7,4,1331,1304,1300,1330,7,4,1321,1308,1304,1331,7,4,1283,1318,1332,1287,7,4,1287,1332,1333,1291,7,4,1291,1333,1326,1295,7,4,1318,1319,1334,1332,7,4,1332,1334,1335,1333,7,4,1333,1335,1327,1326,7,4,1319,1299,1303,1334,7,4,1334,1303,1307,1335,7,4,1335,1307,1311,1327,7,4,1337,1341,1340,1336,7,4,1338,1342,1341,1337,7,4,1339,1343,1342,1338,7,4,1341,1345,1344,1340,7,4,1342,1346,1345,1341,7,4,1343,1347,1346,1342,7,4,1345,1349,1348,1344,7,4,1346,1350,1349,1345,7,4,1347,1351,1350,1346,7,4,1352,1356,1357,1353,7,4,1353,1357,1358,1354,7,4,1354,1358,1359,1355,7,4,1356,1360,1361,1357,7,4,1357,1361,1362,1358,7,4,1358,1362,1363,1359,7,4,1360,1364,1365,1361,7,4,1361,1365,1366,1362,7,4,1362,1366,1367,1363,7,4,1368,1370,1337,1336,7,4,1369,1371,1370,1368,7,4,1352,1353,1371,1369,7,4,1370,1372,1338,1337,7,4,1371,1373,1372,1370,7,4,1353,1354,1373,1371,7,4,1372,1374,1339,1338,7,4,1373,1375,1374,1372,7,4,1354,1355,1375,1373,7,4,1348,1349,1378,1376,7,4,1376,1378,1379,1377,7,4,1377,1379,1365,1364,7,4,1349,1350,1380,1378,7,4,1378,1380,1381,1379,7,4,1379,1381,1366,1365,7,4,1350,1351,1382,1380,7,4,1380,1382,1383,1381,7,4,1381,1383,1367,1366,7,4,1340,1384,1368,1336,7,4,1344,1385,1384,1340,7,4,1348,1376,1385,1344,7,4,1384,1386,1369,1368,7,4,1385,1387,1386,1384,7,4,1376,1377,1387,1385,7,4,1386,1356,1352,1369,7,4,1387,1360,1356,1386,7,4,1377,1364,1360,1387,7,4,1339,1374,1388,1343,7,4,1343,1388,1389,1347,7,4,1347,1389,1382,1351,7,4,1374,1375,1390,1388,7,4,1388,1390,1391,1389,7,4,1389,1391,1383,1382,7,4,1375,1355,1359,1390,7,4,1390,1359,1363,1391,7,4,1391,1363,1367,1383,7,4,1393,1397,1396,1392,7,4,1394,1398,1397,1393,7,4,1395,1399,1398,1394,7,4,1397,1401,1400,1396,7,4,1398,1402,1401,1397,7,4,1399,1403,1402,1398,7,4,1401,1405,1404,1400,7,4,1402,1406,1405,1401,7,4,1403,1407,1406,1402,7,4,1408,1412,1413,1409,7,4,1409,1413,1414,1410,7,4,1410,1414,1415,1411,7,4,1412,1416,1417,1413,7,4,1413,1417,1418,1414,7,4,1414,1418,1419,1415,7,4,1416,1420,1421,1417,7,4,1417,1421,1422,1418,7,4,1418,1422,1423,1419,7,4,1424,1426,1393,1392,7,4,1425,1427,1426,1424,7,4,1408,1409,1427,1425,7,4,1426,1428,1394,1393,7,4,1427,1429,1428,1426,7,4,1409,1410,1429,1427,7,4,1428,1430,1395,1394,7,4,1429,1431,1430,1428,7,4,1410,1411,1431,1429,7,4,1404,1405,1434,1432,7,4,1432,1434,1435,1433,7,4,1433,1435,1421,1420,7,4,1405,1406,1436,1434,7,4,1434,1436,1437,1435,7,4,1435,1437,1422,1421,7,4,1406,1407,1438,1436,7,4,1436,1438,1439,1437,7,4,1437,1439,1423,1422,7,4,1396,1440,1424,1392,7,4,1400,1441,1440,1396,7,4,1404,1432,1441,1400,7,4,1440,1442,1425,1424,7,4,1441,1443,1442,1440,7,4,1432,1433,1443,1441,7,4,1442,1412,1408,1425,7,4,1443,1416,1412,1442,7,4,1433,1420,1416,1443,7,4,1395,1430,1444,1399,7,4,1399,1444,1445,1403,7,4,1403,1445,1438,1407,7,4,1430,1431,1446,1444,7,4,1444,1446,1447,1445,7,4,1445,1447,1439,1438,7,4,1431,1411,1415,1446,7,4,1446,1415,1419,1447,7,4,1447,1419,1423,1439,7,4,1449,1453,1452,1448,7,4,1450,1454,1453,1449,7,4,1451,1455,1454,1450,7,4,1453,1457,1456,1452,7,4,1454,1458,1457,1453,7,4,1455,1459,1458,1454,7,4,1457,1461,1460,1456,7,4,1458,1462,1461,1457,7,4,1459,1463,1462,1458,7,4,1464,1468,1469,1465,7,4,1465,1469,1470,1466,7,4,1466,1470,1471,1467,7,4,1468,1472,1473,1469,7,4,1469,1473,1474,1470,7,4,1470,1474,1475,1471,7,4,1472,1476,1477,1473,7,4,1473,1477,1478,1474,7,4,1474,1478,1479,1475,7,4,1480,1482,1449,1448,7,4,1481,1483,1482,1480,7,4,1464,1465,1483,1481,7,4,1482,1484,1450,1449,7,4,1483,1485,1484,1482,7,4,1465,1466,1485,1483,7,4,1484,1486,1451,1450,7,4,1485,1487,1486,1484,7,4,1466,1467,1487,1485,7,4,1460,1461,1490,1488,7,4,1488,1490,1491,1489,7,4,1489,1491,1477,1476,7,4,1461,1462,1492,1490,7,4,1490,1492,1493,1491,7,4,1491,1493,1478,1477,7,4,1462,1463,1494,1492,7,4,1492,1494,1495,1493,7,4,1493,1495,1479,1478,7,4,1452,1496,1480,1448,7,4,1456,1497,1496,1452,7,4,1460,1488,1497,1456,7,4,1496,1498,1481,1480,7,4,1497,1499,1498,1496,7,4,1488,1489,1499,1497,7,4,1498,1468,1464,1481,7,4,1499,1472,1468,1498,7,4,1489,1476,1472,1499,7,4,1451,1486,1500,1455,7,4,1455,1500,1501,1459,7,4,1459,1501,1494,1463,7,4,1486,1487,1502,1500,7,4,1500,1502,1503,1501,7,4,1501,1503,1495,1494,7,4,1487,1467,1471,1502,7,4,1502,1471,1475,1503,7,4,1503,1475,1479,1495,7,4,1505,1509,1508,1504,7,4,1506,1510,1509,1505,7,4,1507,1511,1510,1506,7,4,1509,1513,1512,1508,7,4,1510,1514,1513,1509,7,4,1511,1515,1514,1510,7,4,1513,1517,1516,1512,7,4,1514,1518,1517,1513,7,4,1515,1519,1518,1514,7,4,1520,1524,1525,1521,7,4,1521,1525,1526,1522,7,4,1522,1526,1527,1523,7,4,1524,1528,1529,1525,7,4,1525,1529,1530,1526,7,4,1526,1530,1531,1527,7,4,1528,1532,1533,1529,7,4,1529,1533,1534,1530,7,4,1530,1534,1535,1531,7,4,1536,1538,1505,1504,7,4,1537,1539,1538,1536,7,4,1520,1521,1539,1537,7,4,1538,1540,1506,1505,7,4,1539,1541,1540,1538,7,4,1521,1522,1541,1539,7,4,1540,1542,1507,1506,7,4,1541,1543,1542,1540,7,4,1522,1523,1543,1541,7,4,1516,1517,1546,1544,7,4,1544,1546,1547,1545,7,4,1545,1547,1533,1532,7,4,1517,1518,1548,1546,7,4,1546,1548,1549,1547,7,4,1547,1549,1534,1533,7,4,1518,1519,1550,1548,7,4,1548,1550,1551,1549,7,4,1549,1551,1535,1534,7,4,1508,1552,1536,1504,7,4,1512,1553,1552,1508,7,4,1516,1544,1553,1512,7,4,1552,1554,1537,1536,7,4,1553,1555,1554,1552,7,4,1544,1545,1555,1553,7,4,1554,1524,1520,1537,7,4,1555,1528,1524,1554,7,4,1545,1532,1528,1555,7,4,1507,1542,1556,1511,7,4,1511,1556,1557,1515,7,4,1515,1557,1550,1519,7,4,1542,1543,1558,1556,7,4,1556,1558,1559,1557,7,4,1557,1559,1551,1550,7,4,1543,1523,1527,1558,7,4,1558,1527,1531,1559,7,4,1559,1531,1535,1551,7,4,1561,1565,1564,1560,7,4,1562,1566,1565,1561,7,4,1563,1567,1566,1562,7,4,1565,1569,1568,1564,7,4,1566,1570,1569,1565,7,4,1567,1571,1570,1566,7,4,1569,1573,1572,1568,7,4,1570,1574,1573,1569,7,4,1571,1575,1574,1570,7,4,1576,1580,1581,1577,7,4,1577,1581,1582,1578,7,4,1578,1582,1583,1579,7,4,1580,1584,1585,1581,7,4,1581,1585,1586,1582,7,4,1582,1586,1587,1583,7,4,1584,1588,1589,1585,7,4,1585,1589,1590,1586,7,4,1586,1590,1591,1587,7,4,1592,1594,1561,1560,7,4,1593,1595,1594,1592,7,4,1576,1577,1595,1593,7,4,1594,1596,1562,1561,7,4,1595,1597,1596,1594,7,4,1577,1578,1597,1595,7,4,1596,1598,1563,1562,7,4,1597,1599,1598,1596,7,4,1578,1579,1599,1597,7,4,1572,1573,1602,1600,7,4,1600,1602,1603,1601,7,4,1601,1603,1589,1588,7,4,1573,1574,1604,1602,7,4,1602,1604,1605,1603,7,4,1603,1605,1590,1589,7,4,1574,1575,1606,1604,7,4,1604,1606,1607,1605,7,4,1605,1607,1591,1590,7,4,1564,1608,1592,1560,7,4,1568,1609,1608,1564,7,4,1572,1600,1609,1568,7,4,1608,1610,1593,1592,7,4,1609,1611,1610,1608,7,4,1600,1601,1611,1609,7,4,1610,1580,1576,1593,7,4,1611,1584,1580,1610,7,4,1601,1588,1584,1611,7,4,1563,1598,1612,1567,7,4,1567,1612,1613,1571,7,4,1571,1613,1606,1575,7,4,1598,1599,1614,1612,7,4,1612,1614,1615,1613,7,4,1613,1615,1607,1606,7,4,1599,1579,1583,1614,7,4,1614,1583,1587,1615,7,4,1615,1587,1591,1607,0,4,1617,1621,1620,1616,0,4,1618,1622,1621,1617,0,4,1619,1623,1622,1618,0,4,1621,1625,1624,1620,0,4,1622,1626,1625,1621,0,4,1623,1627,1626,1622,0,4,1625,1629,1628,1624,0,4,1626,1630,1629,1625,0,4,1627,1631,1630,1626,0,4,1632,1636,1637,1633,0,4,1633,1637,1638,1634,0,4,1634,1638,1639,1635,0,4,1636,1640,1641,1637,0,4,1637,1641,1642,1638,0,4,1638,1642,1643,1639,0,4,1640,1644,1645,1641,0,4,1641,1645,1646,1642,0,4,1642,1646,1647,1643,0,4,1648,1650,1617,1616,0,4,1649,1651,1650,1648,0,4,1632,1633,1651,1649,0,4,1650,1652,1618,1617,0,4,1651,1653,1652,1650,0,4,1633,1634,1653,1651,0,4,1652,1654,1619,1618,0,4,1653,1655,1654,1652,0,4,1634,1635,1655,1653,0,4,1628,1629,1658,1656,0,4,1656,1658,1659,1657,0,4,1657,1659,1645,1644,0,4,1629,1630,1660,1658,0,4,1658,1660,1661,1659,0,4,1659,1661,1646,1645,0,4,1630,1631,1662,1660,0,4,1660,1662,1663,1661,0,4,1661,1663,1647,1646,0,4,1620,1664,1648,1616,0,4,1624,1665,1664,1620,0,4,1628,1656,1665,1624,0,4,1664,1666,1649,1648,0,4,1665,1667,1666,1664,0,4,1656,1657,1667,1665,0,4,1666,1636,1632,1649,0,4,1667,1640,1636,1666,0,4,1657,1644,1640,1667,0,4,1619,1654,1668,1623,0,4,1623,1668,1669,1627,0,4,1627,1669,1662,1631,0,4,1654,1655,1670,1668,0,4,1668,1670,1671,1669,0,4,1669,1671,1663,1662,0,4,1655,1635,1639,1670,0,4,1670,1639,1643,1671,0,4,1671,1643,1647,1663,0,4,1673,1677,1676,1672,0,4,1674,1678,1677,1673,0,4,1675,1679,1678,1674,0,4,1677,1681,1680,1676,0,4,1678,1682,1681,1677,0,4,1679,1683,1682,1678,0,4,1681,1685,1684,1680,0,4,1682,1686,1685,1681,0,4,1683,1687,1686,1682,0,4,1688,1692,1693,1689,0,4,1689,1693,1694,1690,0,4,1690,1694,1695,1691,0,4,1692,1696,1697,1693,0,4,1693,1697,1698,1694,0,4,1694,1698,1699,1695,0,4,1696,1700,1701,1697,0,4,1697,1701,1702,1698,0,4,1698,1702,1703,1699,0,4,1704,1706,1673,1672,0,4,1705,1707,1706,1704,0,4,1688,1689,1707,1705,0,4,1706,1708,1674,1673,0,4,1707,1709,1708,1706,0,4,1689,1690,1709,1707,0,4,1708,1710,1675,1674,0,4,1709,1711,1710,1708,0,4,1690,1691,1711,1709,0,4,1684,1685,1714,1712,0,4,1712,1714,1715,1713,0,4,1713,1715,1701,1700,0,4,1685,1686,1716,1714,0,4,1714,1716,1717,1715,0,4,1715,1717,1702,1701,0,4,1686,1687,1718,1716,0,4,1716,1718,1719,1717,0,4,1717,1719,1703,1702,0,4,1676,1720,1704,1672,0,4,1680,1721,1720,1676,0,4,1684,1712,1721,1680,0,4,1720,1722,1705,1704,0,4,1721,1723,1722,1720,0,4,1712,1713,1723,1721,0,4,1722,1692,1688,1705,0,4,1723,1696,1692,1722,0,4,1713,1700,1696,1723,0,4,1675,1710,1724,1679,0,4,1679,1724,1725,1683,0,4,1683,1725,1718,1687,0,4,1710,1711,1726,1724,0,4,1724,1726,1727,1725,0,4,1725,1727,1719,1718,0,4,1711,1691,1695,1726,0,4,1726,1695,1699,1727,0,4,1727,1699,1703,1719,0,4,1729,1733,1732,1728,0,4,1730,1734,1733,1729,0,4,1731,1735,1734,1730,0,4,1733,1737,1736,1732,0,4,1734,1738,1737,1733,0,4,1735,1739,1738,1734,0,4,1737,1741,1740,1736,0,4,1738,1742,1741,1737,0,4,1739,1743,1742,1738,0,4,1744,1748,1749,1745,0,4,1745,1749,1750,1746,0,4,1746,1750,1751,1747,0,4,1748,1752,1753,1749,0,4,1749,1753,1754,1750,0,4,1750,1754,1755,1751,0,4,1752,1756,1757,1753,0,4,1753,1757,1758,1754,0,4,1754,1758,1759,1755,0,4,1760,1762,1729,1728,0,4,1761,1763,1762,1760,0,4,1744,1745,1763,1761,0,4,1762,1764,1730,1729,0,4,1763,1765,1764,1762,0,4,1745,1746,1765,1763,0,4,1764,1766,1731,1730,0,4,1765,1767,1766,1764,0,4,1746,1747,1767,1765,0,4,1740,1741,1770,1768,0,4,1768,1770,1771,1769,0,4,1769,1771,1757,1756,0,4,1741,1742,1772,1770,0,4,1770,1772,1773,1771,0,4,1771,1773,1758,1757,0,4,1742,1743,1774,1772,0,4,1772,1774,1775,1773,0,4,1773,1775,1759,1758,0,4,1732,1776,1760,1728,0,4,1736,1777,1776,1732,0,4,1740,1768,1777,1736,0,4,1776,1778,1761,1760,0,4,1777,1779,1778,1776,0,4,1768,1769,1779,1777,0,4,1778,1748,1744,1761,0,4,1779,1752,1748,1778,0,4,1769,1756,1752,1779,0,4,1731,1766,1780,1735,0,4,1735,1780,1781,1739,0,4,1739,1781,1774,1743,0,4,1766,1767,1782,1780,0,4,1780,1782,1783,1781,0,4,1781,1783,1775,1774,0,4,1767,1747,1751,1782,0,4,1782,1751,1755,1783,0,4,1783,1755,1759,1775,0,4,1785,1789,1788,1784,0,4,1786,1790,1789,1785,0,4,1787,1791,1790,1786,0,4,1789,1793,1792,1788,0,4,1790,1794,1793,1789,0,4,1791,1795,1794,1790,0,4,1793,1797,1796,1792,0,4,1794,1798,1797,1793,0,4,1795,1799,1798,1794,0,4,1800,1804,1805,1801,0,4,1801,1805,1806,1802,0,4,1802,1806,1807,1803,0,4,1804,1808,1809,1805,0,4,1805,1809,1810,1806,0,4,1806,1810,1811,1807,0,4,1808,1812,1813,1809,0,4,1809,1813,1814,1810,0,4,1810,1814,1815,1811,0,4,1816,1818,1785,1784,0,4,1817,1819,1818,1816,0,4,1800,1801,1819,1817,0,4,1818,1820,1786,1785,0,4,1819,1821,1820,1818,0,4,1801,1802,1821,1819,0,4,1820,1822,1787,1786,0,4,1821,1823,1822,1820,0,4,1802,1803,1823,1821,0,4,1796,1797,1826,1824,0,4,1824,1826,1827,1825,0,4,1825,1827,1813,1812,0,4,1797,1798,1828,1826,0,4,1826,1828,1829,1827,0,4,1827,1829,1814,1813,0,4,1798,1799,1830,1828,0,4,1828,1830,1831,1829,0,4,1829,1831,1815,1814,0,4,1788,1832,1816,1784,0,4,1792,1833,1832,1788,0,4,1796,1824,1833,1792,0,4,1832,1834,1817,1816,0,4,1833,1835,1834,1832,0,4,1824,1825,1835,1833,0,4,1834,1804,1800,1817,0,4,1835,1808,1804,1834,0,4,1825,1812,1808,1835,0,4,1787,1822,1836,1791,0,4,1791,1836,1837,1795,0,4,1795,1837,1830,1799,0,4,1822,1823,1838,1836,0,4,1836,1838,1839,1837,0,4,1837,1839,1831,1830,0,4,1823,1803,1807,1838,0,4,1838,1807,1811,1839,0,4,1839,1811,1815,1831,0,4,1841,1845,1844,1840,0,4,1842,1846,1845,1841,0,4,1843,1847,1846,1842,0,4,1845,1849,1848,1844,0,4,1846,1850,1849,1845,0,4,1847,1851,1850,1846,0,4,1849,1853,1852,1848,0,4,1850,1854,1853,1849,0,4,1851,1855,1854,1850,0,4,1856,1860,1861,1857,0,4,1857,1861,1862,1858,0,4,1858,1862,1863,1859,0,4,1860,1864,1865,1861,0,4,1861,1865,1866,1862,0,4,1862,1866,1867,1863,0,4,1864,1868,1869,1865,0,4,1865,1869,1870,1866,0,4,1866,1870,1871,1867,0,4,1872,1874,1841,1840,0,4,1873,1875,1874,1872,0,4,1856,1857,1875,1873,0,4,1874,1876,1842,1841,0,4,1875,1877,1876,1874,0,4,1857,1858,1877,1875,0,4,1876,1878,1843,1842,0,4,1877,1879,1878,1876,0,4,1858,1859,1879,1877,0,4,1852,1853,1882,1880,0,4,1880,1882,1883,1881,0,4,1881,1883,1869,1868,0,4,1853,1854,1884,1882,0,4,1882,1884,1885,1883,0,4,1883,1885,1870,1869,0,4,1854,1855,1886,1884,0,4,1884,1886,1887,1885,0,4,1885,1887,1871,1870,0,4,1844,1888,1872,1840,0,4,1848,1889,1888,1844,0,4,1852,1880,1889,1848,0,4,1888,1890,1873,1872,0,4,1889,1891,1890,1888,0,4,1880,1881,1891,1889,0,4,1890,1860,1856,1873,0,4,1891,1864,1860,1890,0,4,1881,1868,1864,1891,0,4,1843,1878,1892,1847,0,4,1847,1892,1893,1851,0,4,1851,1893,1886,1855,0,4,1878,1879,1894,1892,0,4,1892,1894,1895,1893,0,4,1893,1895,1887,1886,0,4,1879,1859,1863,1894,0,4,1894,1863,1867,1895,0,4,1895,1867,1871,1887,0,4,1897,1901,1900,1896,0,4,1898,1902,1901,1897,0,4,1899,1903,1902,1898,0,4,1901,1905,1904,1900,0,4,1902,1906,1905,1901,0,4,1903,1907,1906,1902,0,4,1905,1909,1908,1904,0,4,1906,1910,1909,1905,0,4,1907,1911,1910,1906,0,4,1912,1916,1917,1913,0,4,1913,1917,1918,1914,0,4,1914,1918,1919,1915,0,4,1916,1920,1921,1917,0,4,1917,1921,1922,1918,0,4,1918,1922,1923,1919,0,4,1920,1924,1925,1921,0,4,1921,1925,1926,1922,0,4,1922,1926,1927,1923,0,4,1928,1930,1897,1896,0,4,1929,1931,1930,1928,0,4,1912,1913,1931,1929,0,4,1930,1932,1898,1897,0,4,1931,1933,1932,1930,0,4,1913,1914,1933,1931,0,4,1932,1934,1899,1898,0,4,1933,1935,1934,1932,0,4,1914,1915,1935,1933,0,4,1908,1909,1938,1936,0,4,1936,1938,1939,1937,0,4,1937,1939,1925,1924,0,4,1909,1910,1940,1938,0,4,1938,1940,1941,1939,0,4,1939,1941,1926,1925,0,4,1910,1911,1942,1940,0,4,1940,1942,1943,1941,0,4,1941,1943,1927,1926,0,4,1900,1944,1928,1896,0,4,1904,1945,1944,1900,0,4,1908,1936,1945,1904,0,4,1944,1946,1929,1928,0,4,1945,1947,1946,1944,0,4,1936,1937,1947,1945,0,4,1946,1916,1912,1929,0,4,1947,1920,1916,1946,0,4,1937,1924,1920,1947,0,4,1899,1934,1948,1903,0,4,1903,1948,1949,1907,0,4,1907,1949,1942,1911,0,4,1934,1935,1950,1948,0,4,1948,1950,1951,1949,0,4,1949,1951,1943,1942,0,4,1935,1915,1919,1950,0,4,1950,1919,1923,1951,0,4,1951,1923,1927,1943,0,4,1953,1957,1956,1952,0,4,1954,1958,1957,1953,0,4,1955,1959,1958,1954,0,4,1957,1961,1960,1956,0,4,1958,1962,1961,1957,0,4,1959,1963,1962,1958,0,4,1961,1965,1964,1960,0,4,1962,1966,1965,1961,0,4,1963,1967,1966,1962,0,4,1968,1972,1973,1969,0,4,1969,1973,1974,1970,0,4,1970,1974,1975,1971,0,4,1972,1976,1977,1973,0,4,1973,1977,1978,1974,0,4,1974,1978,1979,1975,0,4,1976,1980,1981,1977,0,4,1977,1981,1982,1978,0,4,1978,1982,1983,1979,0,4,1984,1986,1953,1952,0,4,1985,1987,1986,1984,0,4,1968,1969,1987,1985,0,4,1986,1988,1954,1953,0,4,1987,1989,1988,1986,0,4,1969,1970,1989,1987,0,4,1988,1990,1955,1954,0,4,1989,1991,1990,1988,0,4,1970,1971,1991,1989,0,4,1964,1965,1994,1992,0,4,1992,1994,1995,1993,0,4,1993,1995,1981,1980,0,4,1965,1966,1996,1994,0,4,1994,1996,1997,1995,0,4,1995,1997,1982,1981,0,4,1966,1967,1998,1996,0,4,1996,1998,1999,1997,0,4,1997,1999,1983,1982,0,4,1956,2000,1984,1952,0,4,1960,2001,2000,1956,0,4,1964,1992,2001,1960,0,4,2000,2002,1985,1984,0,4,2001,2003,2002,2000,0,4,1992,1993,2003,2001,0,4,2002,1972,1968,1985,0,4,2003,1976,1972,2002,0,4,1993,1980,1976,2003,0,4,1955,1990,2004,1959,0,4,1959,2004,2005,1963,0,4,1963,2005,1998,1967,0,4,1990,1991,2006,2004,0,4,2004,2006,2007,2005,0,4,2005,2007,1999,1998,0,4,1991,1971,1975,2006,0,4,2006,1975,1979,2007,0,4,2007,1979,1983,1999,0,4,2009,2013,2012,2008,0,4,2010,2014,2013,2009,0,4,2011,2015,2014,2010,0,4,2013,2017,2016,2012,0,4,2014,2018,2017,2013,0,4,2015,2019,2018,2014,0,4,2017,2021,2020,2016,0,4,2018,2022,2021,2017,0,4,2019,2023,2022,2018,0,4,2024,2028,2029,2025,0,4,2025,2029,2030,2026,0,4,2026,2030,2031,2027,0,4,2028,2032,2033,2029,0,4,2029,2033,2034,2030,0,4,2030,2034,2035,2031,0,4,2032,2036,2037,2033,0,4,2033,2037,2038,2034,0,4,2034,2038,2039,2035,0,4,2040,2042,2009,2008,0,4,2041,2043,2042,2040,0,4,2024,2025,2043,2041,0,4,2042,2044,2010,2009,0,4,2043,2045,2044,2042,0,4,2025,2026,2045,2043,0,4,2044,2046,2011,2010,0,4,2045,2047,2046,2044,0,4,2026,2027,2047,2045,0,4,2020,2021,2050,2048,0,4,2048,2050,2051,2049,0,4,2049,2051,2037,2036,0,4,2021,2022,2052,2050,0,4,2050,2052,2053,2051,0,4,2051,2053,2038,2037,0,4,2022,2023,2054,2052,0,4,2052,2054,2055,2053,0,4,2053,2055,2039,2038,0,4,2012,2056,2040,2008,0,4,2016,2057,2056,2012,0,4,2020,2048,2057,2016,0,4,2056,2058,2041,2040,0,4,2057,2059,2058,2056,0,4,2048,2049,2059,2057,0,4,2058,2028,2024,2041,0,4,2059,2032,2028,2058,0,4,2049,2036,2032,2059,0,4,2011,2046,2060,2015,0,4,2015,2060,2061,2019,0,4,2019,2061,2054,2023,0,4,2046,2047,2062,2060,0,4,2060,2062,2063,2061,0,4,2061,2063,2055,2054,0,4,2047,2027,2031,2062,0,4,2062,2031,2035,2063,0,4,2063,2035,2039,2055,0,4,2065,2069,2068,2064,0,4,2066,2070,2069,2065,0,4,2067,2071,2070,2066,0,4,2069,2073,2072,2068,0,4,2070,2074,2073,2069,0,4,2071,2075,2074,2070,0,4,2073,2077,2076,2072,0,4,2074,2078,2077,2073,0,4,2075,2079,2078,2074,0,4,2080,2084,2085,2081,0,4,2081,2085,2086,2082,0,4,2082,2086,2087,2083,0,4,2084,2088,2089,2085,0,4,2085,2089,2090,2086,0,4,2086,2090,2091,2087,0,4,2088,2092,2093,2089,0,4,2089,2093,2094,2090,0,4,2090,2094,2095,2091,0,4,2096,2098,2065,2064,0,4,2097,2099,2098,2096,0,4,2080,2081,2099,2097,0,4,2098,2100,2066,2065,0,4,2099,2101,2100,2098,0,4,2081,2082,2101,2099,0,4,2100,2102,2067,2066,0,4,2101,2103,2102,2100,0,4,2082,2083,2103,2101,0,4,2076,2077,2106,2104,0,4,2104,2106,2107,2105,0,4,2105,2107,2093,2092,0,4,2077,2078,2108,2106,0,4,2106,2108,2109,2107,0,4,2107,2109,2094,2093,0,4,2078,2079,2110,2108,0,4,2108,2110,2111,2109,0,4,2109,2111,2095,2094,0,4,2068,2112,2096,2064,0,4,2072,2113,2112,2068,0,4,2076,2104,2113,2072,0,4,2112,2114,2097,2096,0,4,2113,2115,2114,2112,0,4,2104,2105,2115,2113,0,4,2114,2084,2080,2097,0,4,2115,2088,2084,2114,0,4,2105,2092,2088,2115,0,4,2067,2102,2116,2071,0,4,2071,2116,2117,2075,0,4,2075,2117,2110,2079,0,4,2102,2103,2118,2116,0,4,2116,2118,2119,2117,0,4,2117,2119,2111,2110,0,4,2103,2083,2087,2118,0,4,2118,2087,2091,2119,0,4,2119,2091,2095,2111,0,4,2121,2125,2124,2120,0,4,2122,2126,2125,2121,0,4,2123,2127,2126,2122,0,4,2125,2129,2128,2124,0,4,2126,2130,2129,2125,0,4,2127,2131,2130,2126,0,4,2129,2133,2132,2128,0,4,2130,2134,2133,2129,0,4,2131,2135,2134,2130,0,4,2136,2140,2141,2137,0,4,2137,2141,2142,2138,0,4,2138,2142,2143,2139,0,4,2140,2144,2145,2141,0,4,2141,2145,2146,2142,0,4,2142,2146,2147,2143,0,4,2144,2148,2149,2145,0,4,2145,2149,2150,2146,0,4,2146,2150,2151,2147,0,4,2152,2154,2121,2120,0,4,2153,2155,2154,2152,0,4,2136,2137,2155,2153,0,4,2154,2156,2122,2121,0,4,2155,2157,2156,2154,0,4,2137,2138,2157,2155,0,4,2156,2158,2123,2122,0,4,2157,2159,2158,2156,0,4,2138,2139,2159,2157,0,4,2132,2133,2162,2160,0,4,2160,2162,2163,2161,0,4,2161,2163,2149,2148,0,4,2133,2134,2164,2162,0,4,2162,2164,2165,2163,0,4,2163,2165,2150,2149,0,4,2134,2135,2166,2164,0,4,2164,2166,2167,2165,0,4,2165,2167,2151,2150,0,4,2124,2168,2152,2120,0,4,2128,2169,2168,2124,0,4,2132,2160,2169,2128,0,4,2168,2170,2153,2152,0,4,2169,2171,2170,2168,0,4,2160,2161,2171,2169,0,4,2170,2140,2136,2153,0,4,2171,2144,2140,2170,0,4,2161,2148,2144,2171,0,4,2123,2158,2172,2127,0,4,2127,2172,2173,2131,0,4,2131,2173,2166,2135,0,4,2158,2159,2174,2172,0,4,2172,2174,2175,2173,0,4,2173,2175,2167,2166,0,4,2159,2139,2143,2174,0,4,2174,2143,2147,2175,0,4,2175,2147,2151,2167,0,4,2177,2181,2180,2176,0,4,2178,2182,2181,2177,0,4,2179,2183,2182,2178,0,4,2181,2185,2184,2180,0,4,2182,2186,2185,2181,0,4,2183,2187,2186,2182,0,4,2185,2189,2188,2184,0,4,2186,2190,2189,2185,0,4,2187,2191,2190,2186,0,4,2192,2196,2197,2193,0,4,2193,2197,2198,2194,0,4,2194,2198,2199,2195,0,4,2196,2200,2201,2197,0,4,2197,2201,2202,2198,0,4,2198,2202,2203,2199,0,4,2200,2204,2205,2201,0,4,2201,2205,2206,2202,0,4,2202,2206,2207,2203,0,4,2208,2210,2177,2176,0,4,2209,2211,2210,2208,0,4,2192,2193,2211,2209,0,4,2210,2212,2178,2177,0,4,2211,2213,2212,2210,0,4,2193,2194,2213,2211,0,4,2212,2214,2179,2178,0,4,2213,2215,2214,2212,0,4,2194,2195,2215,2213,0,4,2188,2189,2218,2216,0,4,2216,2218,2219,2217,0,4,2217,2219,2205,2204,0,4,2189,2190,2220,2218,0,4,2218,2220,2221,2219,0,4,2219,2221,2206,2205,0,4,2190,2191,2222,2220,0,4,2220,2222,2223,2221,0,4,2221,2223,2207,2206,0,4,2180,2224,2208,2176,0,4,2184,2225,2224,2180,0,4,2188,2216,2225,2184,0,4,2224,2226,2209,2208,0,4,2225,2227,2226,2224,0,4,2216,2217,2227,2225,0,4,2226,2196,2192,2209,0,4,2227,2200,2196,2226,0,4,2217,2204,2200,2227,0,4,2179,2214,2228,2183,0,4,2183,2228,2229,2187,0,4,2187,2229,2222,2191,0,4,2214,2215,2230,2228,0,4,2228,2230,2231,2229,0,4,2229,2231,2223,2222,0,4,2215,2195,2199,2230,0,4,2230,2199,2203,2231,0,4,2231,2203,2207,2223,0,4,2233,2237,2236,2232,0,4,2234,2238,2237,2233,0,4,2235,2239,2238,2234,0,4,2237,2241,2240,2236,0,4,2238,2242,2241,2237,0,4,2239,2243,2242,2238,0,4,2241,2245,2244,2240,0,4,2242,2246,2245,2241,0,4,2243,2247,2246,2242,0,4,2248,2252,2253,2249,0,4,2249,2253,2254,2250,0,4,2250,2254,2255,2251,0,4,2252,2256,2257,2253,0,4,2253,2257,2258,2254,0,4,2254,2258,2259,2255,0,4,2256,2260,2261,2257,0,4,2257,2261,2262,2258,0,4,2258,2262,2263,2259,0,4,2264,2266,2233,2232,0,4,2265,2267,2266,2264,0,4,2248,2249,2267,2265,0,4,2266,2268,2234,2233,0,4,2267,2269,2268,2266,0,4,2249,2250,2269,2267,0,4,2268,2270,2235,2234,0,4,2269,2271,2270,2268,0,4,2250,2251,2271,2269,0,4,2244,2245,2274,2272,0,4,2272,2274,2275,2273,0,4,2273,2275,2261,2260,0,4,2245,2246,2276,2274,0,4,2274,2276,2277,2275,0,4,2275,2277,2262,2261,0,4,2246,2247,2278,2276,0,4,2276,2278,2279,2277,0,4,2277,2279,2263,2262,0,4,2236,2280,2264,2232,0,4,2240,2281,2280,2236,0,4,2244,2272,2281,2240,0,4,2280,2282,2265,2264,0,4,2281,2283,2282,2280,0,4,2272,2273,2283,2281,0,4,2282,2252,2248,2265,0,4,2283,2256,2252,2282,0,4,2273,2260,2256,2283,0,4,2235,2270,2284,2239,0,4,2239,2284,2285,2243,0,4,2243,2285,2278,2247,0,4,2270,2271,2286,2284,0,4,2284,2286,2287,2285,0,4,2285,2287,2279,2278,0,4,2271,2251,2255,2286,0,4,2286,2255,2259,2287,0,4,2287,2259,2263,2279,6,4,2289,2293,2292,2288,6,4,2290,2294,2293,2289,6,4,2291,2295,2294,2290,6,4,2293,2297,2296,2292,6,4,2294,2298,2297,2293,6,4,2295,2299,2298,2294,6,4,2297,2301,2300,2296,6,4,2298,2302,2301,2297,6,4,2299,2303,2302,2298,6,4,2304,2308,2309,2305,6,4,2305,2309,2310,2306,6,4,2306,2310,2311,2307,6,4,2308,2312,2313,2309,6,4,2309,2313,2314,2310,6,4,2310,2314,2315,2311,6,4,2312,2316,2317,2313,6,4,2313,2317,2318,2314,6,4,2314,2318,2319,2315,6,4,2320,2322,2289,2288,6,4,2321,2323,2322,2320,6,4,2304,2305,2323,2321,6,4,2322,2324,2290,2289,6,4,2323,2325,2324,2322,6,4,2305,2306,2325,2323,6,4,2324,2326,2291,2290,6,4,2325,2327,2326,2324,6,4,2306,2307,2327,2325,6,4,2300,2301,2330,2328,6,4,2328,2330,2331,2329,6,4,2329,2331,2317,2316,6,4,2301,2302,2332,2330,6,4,2330,2332,2333,2331,6,4,2331,2333,2318,2317,6,4,2302,2303,2334,2332,6,4,2332,2334,2335,2333,6,4,2333,2335,2319,2318,6,4,2292,2336,2320,2288,6,4,2296,2337,2336,2292,6,4,2300,2328,2337,2296,6,4,2336,2338,2321,2320,6,4,2337,2339,2338,2336,6,4,2328,2329,2339,2337,6,4,2338,2308,2304,2321,6,4,2339,2312,2308,2338,6,4,2329,2316,2312,2339,6,4,2291,2326,2340,2295,6,4,2295,2340,2341,2299,6,4,2299,2341,2334,2303,6,4,2326,2327,2342,2340,6,4,2340,2342,2343,2341,6,4,2341,2343,2335,2334,6,4,2327,2307,2311,2342,6,4,2342,2311,2315,2343,6,4,2343,2315,2319,2335,2,4,2344,2345,2377,2376,2,4,2345,2346,2378,2377,2,4,2346,2347,2379,2378,2,4,2347,2348,2380,2379,2,4,2348,2349,2381,2380,2,4,2349,2350,2382,2381,2,4,2350,2351,2383,2382,2,4,2351,2352,2384,2383,2,4,2352,2353,2385,2384,2,4,2353,2354,2386,2385,2,4,2354,2355,2387,2386,2,4,2355,2356,2388,2387,2,4,2356,2357,2389,2388,2,4,2357,2358,2390,2389,2,4,2358,2359,2391,2390,2,4,2359,2360,2392,2391,2,4,2360,2361,2393,2392,2,4,2361,2362,2394,2393,2,4,2362,2363,2395,2394,2,4,2363,2364,2396,2395,2,4,2364,2365,2397,2396,2,4,2365,2366,2398,2397,2,4,2366,2367,2399,2398,2,4,2367,2368,2400,2399,2,4,2368,2369,2401,2400,2,4,2369,2370,2402,2401,2,4,2370,2371,2403,2402,2,4,2371,2372,2404,2403,2,4,2372,2373,2405,2404,2,4,2373,2374,2406,2405,2,4,2374,2375,2407,2406,2,4,2375,2344,2376,2407,2,32,2375,2374,2373,2372,2371,2370,2369,2368,2367,2366,2365,2364,2363,2362,2361,2360,2359,2358,2357,2356,2355,2354,2353,2352,2351,2350,2349,2348,2347,2346,2345,2344,2,32,2376,2377,2378,2379,2380,2381,2382,2383,2384,2385,2386,2387,2388,2389,2390,2391,2392,2393,2394,2395,2396,2397,2398,2399,2400,2401,2402,2403,2404,2405,2406,2407,1,4,2408,2409,2441,2440,1,4,2409,2410,2442,2441,1,4,2410,2411,2443,2442,1,4,2411,2412,2444,2443,1,4,2412,2413,2445,2444,1,4,2413,2414,2446,2445,1,4,2414,2415,2447,2446,1,4,2415,2416,2448,2447,1,4,2416,2417,2449,2448,1,4,2417,2418,2450,2449,1,4,2418,2419,2451,2450,1,4,2419,2420,2452,2451,1,4,2420,2421,2453,2452,1,4,2421,2422,2454,2453,1,4,2422,2423,2455,2454,1,4,2423,2424,2456,2455,1,4,2424,2425,2457,2456,1,4,2425,2426,2458,2457,1,4,2426,2427,2459,2458,1,4,2427,2428,2460,2459,1,4,2428,2429,2461,2460,1,4,2429,2430,2462,2461,1,4,2430,2431,2463,2462,1,4,2431,2432,2464,2463,1,4,2432,2433,2465,2464,1,4,2433,2434,2466,2465,1,4,2434,2435,2467,2466,1,4,2435,2436,2468,2467,1,4,2436,2437,2469,2468,1,4,2437,2438,2470,2469,1,4,2438,2439,2471,2470,1,4,2439,2408,2440,2471,1,32,2439,2438,2437,2436,2435,2434,2433,2432,2431,2430,2429,2428,2427,2426,2425,2424,2423,2422,2421,2420,2419,2418,2417,2416,2415,2414,2413,2412,2411,2410,2409,2408,1,32,2440,2441,2442,2443,2444,2445,2446,2447,2448,2449,2450,2451,2452,2453,2454,2455,2456,2457,2458,2459,2460,2461,2462,2463,2464,2465,2466,2467,2468,2469,2470,2471,9,4,2472,2473,2505,2504,9,4,2473,2474,2506,2505,9,4,2474,2475,2507,2506,9,4,2475,2476,2508,2507,9,4,2476,2477,2509,2508,9,4,2477,2478,2510,2509,9,4,2478,2479,2511,2510,9,4,2479,2480,2512,2511,9,4,2480,2481,2513,2512,9,4,2481,2482,2514,2513,9,4,2482,2483,2515,2514,9,4,2483,2484,2516,2515,9,4,2484,2485,2517,2516,9,4,2485,2486,2518,2517,9,4,2486,2487,2519,2518,9,4,2487,2488,2520,2519,9,4,2488,2489,2521,2520,9,4,2489,2490,2522,2521,9,4,2490,2491,2523,2522,9,4,2491,2492,2524,2523,9,4,2492,2493,2525,2524,9,4,2493,2494,2526,2525,9,4,2494,2495,2527,2526,9,4,2495,2496,2528,2527,9,4,2496,2497,2529,2528,9,4,2497,2498,2530,2529,9,4,2498,2499,2531,2530,9,4,2499,2500,2532,2531,9,4,2500,2501,2533,2532,9,4,2501,2502,2534,2533,9,4,2502,2503,2535,2534,9,4,2503,2472,2504,2535,9,32,2503,2502,2501,2500,2499,2498,2497,2496,2495,2494,2493,2492,2491,2490,2489,2488,2487,2486,2485,2484,2483,2482,2481,2480,2479,2478,2477,2476,2475,2474,2473,2472,9,32,2504,2505,2506,2507,2508,2509,2510,2511,2512,2513,2514,2515,2516,2517,2518,2519,2520,2521,2522,2523,2524,2525,2526,2527,2528,2529,2530,2531,2532,2533,2534,2535,3,4,2537,2541,2540,2536,3,4,2538,2542,2541,2537,3,4,2539,2543,2542,2538,3,4,2541,2545,2544,2540,3,4,2542,2546,2545,2541,3,4,2543,2547,2546,2542,3,4,2545,2549,2548,2544,3,4,2546,2550,2549,2545,3,4,2547,2551,2550,2546,3,4,2552,2556,2557,2553,3,4,2553,2557,2558,2554,3,4,2554,2558,2559,2555,3,4,2556,2560,2561,2557,3,4,2557,2561,2562,2558,3,4,2558,2562,2563,2559,3,4,2560,2564,2565,2561,3,4,2561,2565,2566,2562,3,4,2562,2566,2567,2563,3,4,2568,2570,2537,2536,3,4,2569,2571,2570,2568,3,4,2552,2553,2571,2569,3,4,2570,2572,2538,2537,3,4,2571,2573,2572,2570,3,4,2553,2554,2573,2571,3,4,2572,2574,2539,2538,3,4,2573,2575,2574,2572,3,4,2554,2555,2575,2573,3,4,2548,2549,2578,2576,3,4,2576,2578,2579,2577,3,4,2577,2579,2565,2564,3,4,2549,2550,2580,2578,3,4,2578,2580,2581,2579,3,4,2579,2581,2566,2565,3,4,2550,2551,2582,2580,3,4,2580,2582,2583,2581,3,4,2581,2583,2567,2566,3,4,2540,2584,2568,2536,3,4,2544,2585,2584,2540,3,4,2548,2576,2585,2544,3,4,2584,2586,2569,2568,3,4,2585,2587,2586,2584,3,4,2576,2577,2587,2585,3,4,2586,2556,2552,2569,3,4,2587,2560,2556,2586,3,4,2577,2564,2560,2587,3,4,2539,2574,2588,2543,3,4,2543,2588,2589,2547,3,4,2547,2589,2582,2551,3,4,2574,2575,2590,2588,3,4,2588,2590,2591,2589,3,4,2589,2591,2583,2582,3,4,2575,2555,2559,2590,3,4,2590,2559,2563,2591,3,4,2591,2563,2567,2583,3,4,2593,2597,2596,2592,3,4,2594,2598,2597,2593,3,4,2595,2599,2598,2594,3,4,2597,2601,2600,2596,3,4,2598,2602,2601,2597,3,4,2599,2603,2602,2598,3,4,2601,2605,2604,2600,3,4,2602,2606,2605,2601,3,4,2603,2607,2606,2602,3,4,2608,2612,2613,2609,3,4,2609,2613,2614,2610,3,4,2610,2614,2615,2611,3,4,2612,2616,2617,2613,3,4,2613,2617,2618,2614,3,4,2614,2618,2619,2615,3,4,2616,2620,2621,2617,3,4,2617,2621,2622,2618,3,4,2618,2622,2623,2619,3,4,2624,2626,2593,2592,3,4,2625,2627,2626,2624,3,4,2608,2609,2627,2625,3,4,2626,2628,2594,2593,3,4,2627,2629,2628,2626,3,4,2609,2610,2629,2627,3,4,2628,2630,2595,2594,3,4,2629,2631,2630,2628,3,4,2610,2611,2631,2629,3,4,2604,2605,2634,2632,3,4,2632,2634,2635,2633,3,4,2633,2635,2621,2620,3,4,2605,2606,2636,2634,3,4,2634,2636,2637,2635,3,4,2635,2637,2622,2621,3,4,2606,2607,2638,2636,3,4,2636,2638,2639,2637,3,4,2637,2639,2623,2622,3,4,2596,2640,2624,2592,3,4,2600,2641,2640,2596,3,4,2604,2632,2641,2600,3,4,2640,2642,2625,2624,3,4,2641,2643,2642,2640,3,4,2632,2633,2643,2641,3,4,2642,2612,2608,2625,3,4,2643,2616,2612,2642,3,4,2633,2620,2616,2643,3,4,2595,2630,2644,2599,3,4,2599,2644,2645,2603,3,4,2603,2645,2638,2607,3,4,2630,2631,2646,2644,3,4,2644,2646,2647,2645,3,4,2645,2647,2639,2638,3,4,2631,2611,2615,2646,3,4,2646,2615,2619,2647,3,4,2647,2619,2623,2639,3,4,2649,2653,2652,2648,3,4,2650,2654,2653,2649,3,4,2651,2655,2654,2650,3,4,2653,2657,2656,2652,3,4,2654,2658,2657,2653,3,4,2655,2659,2658,2654,3,4,2657,2661,2660,2656,3,4,2658,2662,2661,2657,3,4,2659,2663,2662,2658,3,4,2664,2668,2669,2665,3,4,2665,2669,2670,2666,3,4,2666,2670,2671,2667,3,4,2668,2672,2673,2669,3,4,2669,2673,2674,2670,3,4,2670,2674,2675,2671,3,4,2672,2676,2677,2673,3,4,2673,2677,2678,2674,3,4,2674,2678,2679,2675,3,4,2680,2682,2649,2648,3,4,2681,2683,2682,2680,3,4,2664,2665,2683,2681,3,4,2682,2684,2650,2649,3,4,2683,2685,2684,2682,3,4,2665,2666,2685,2683,3,4,2684,2686,2651,2650,3,4,2685,2687,2686,2684,3,4,2666,2667,2687,2685,3,4,2660,2661,2690,2688,3,4,2688,2690,2691,2689,3,4,2689,2691,2677,2676,3,4,2661,2662,2692,2690,3,4,2690,2692,2693,2691,3,4,2691,2693,2678,2677,3,4,2662,2663,2694,2692,3,4,2692,2694,2695,2693,3,4,2693,2695,2679,2678,3,4,2652,2696,2680,2648,3,4,2656,2697,2696,2652,3,4,2660,2688,2697,2656,3,4,2696,2698,2681,2680,3,4,2697,2699,2698,2696,3,4,2688,2689,2699,2697,3,4,2698,2668,2664,2681,3,4,2699,2672,2668,2698,3,4,2689,2676,2672,2699,3,4,2651,2686,2700,2655,3,4,2655,2700,2701,2659,3,4,2659,2701,2694,2663,3,4,2686,2687,2702,2700,3,4,2700,2702,2703,2701,3,4,2701,2703,2695,2694,3,4,2687,2667,2671,2702,3,4,2702,2671,2675,2703,3,4,2703,2675,2679,2695,3,4,2705,2709,2708,2704,3,4,2706,2710,2709,2705,3,4,2707,2711,2710,2706,3,4,2709,2713,2712,2708,3,4,2710,2714,2713,2709,3,4,2711,2715,2714,2710,3,4,2713,2717,2716,2712,3,4,2714,2718,2717,2713,3,4,2715,2719,2718,2714,3,4,2720,2724,2725,2721,3,4,2721,2725,2726,2722,3,4,2722,2726,2727,2723,3,4,2724,2728,2729,2725,3,4,2725,2729,2730,2726,3,4,2726,2730,2731,2727,3,4,2728,2732,2733,2729,3,4,2729,2733,2734,2730,3,4,2730,2734,2735,2731,3,4,2736,2738,2705,2704,3,4,2737,2739,2738,2736,3,4,2720,2721,2739,2737,3,4,2738,2740,2706,2705,3,4,2739,2741,2740,2738,3,4,2721,2722,2741,2739,3,4,2740,2742,2707,2706,3,4,2741,2743,2742,2740,3,4,2722,2723,2743,2741,3,4,2716,2717,2746,2744,3,4,2744,2746,2747,2745,3,4,2745,2747,2733,2732,3,4,2717,2718,2748,2746,3,4,2746,2748,2749,2747,3,4,2747,2749,2734,2733,3,4,2718,2719,2750,2748,3,4,2748,2750,2751,2749,3,4,2749,2751,2735,2734,3,4,2708,2752,2736,2704,3,4,2712,2753,2752,2708,3,4,2716,2744,2753,2712,3,4,2752,2754,2737,2736,3,4,2753,2755,2754,2752,3,4,2744,2745,2755,2753,3,4,2754,2724,2720,2737,3,4,2755,2728,2724,2754,3,4,2745,2732,2728,2755,3,4,2707,2742,2756,2711,3,4,2711,2756,2757,2715,3,4,2715,2757,2750,2719,3,4,2742,2743,2758,2756,3,4,2756,2758,2759,2757,3,4,2757,2759,2751,2750,3,4,2743,2723,2727,2758,3,4,2758,2727,2731,2759,3,4,2759,2731,2735,2751,3,4,2761,2765,2764,2760,3,4,2762,2766,2765,2761,3,4,2763,2767,2766,2762,3,4,2765,2769,2768,2764,3,4,2766,2770,2769,2765,3,4,2767,2771,2770,2766,3,4,2769,2773,2772,2768,3,4,2770,2774,2773,2769,3,4,2771,2775,2774,2770,3,4,2776,2780,2781,2777,3,4,2777,2781,2782,2778,3,4,2778,2782,2783,2779,3,4,2780,2784,2785,2781,3,4,2781,2785,2786,2782,3,4,2782,2786,2787,2783,3,4,2784,2788,2789,2785,3,4,2785,2789,2790,2786,3,4,2786,2790,2791,2787,3,4,2792,2794,2761,2760,3,4,2793,2795,2794,2792,3,4,2776,2777,2795,2793,3,4,2794,2796,2762,2761,3,4,2795,2797,2796,2794,3,4,2777,2778,2797,2795,3,4,2796,2798,2763,2762,3,4,2797,2799,2798,2796,3,4,2778,2779,2799,2797,3,4,2772,2773,2802,2800,3,4,2800,2802,2803,2801,3,4,2801,2803,2789,2788,3,4,2773,2774,2804,2802,3,4,2802,2804,2805,2803,3,4,2803,2805,2790,2789,3,4,2774,2775,2806,2804,3,4,2804,2806,2807,2805,3,4,2805,2807,2791,2790,3,4,2764,2808,2792,2760,3,4,2768,2809,2808,2764,3,4,2772,2800,2809,2768,3,4,2808,2810,2793,2792,3,4,2809,2811,2810,2808,3,4,2800,2801,2811,2809,3,4,2810,2780,2776,2793,3,4,2811,2784,2780,2810,3,4,2801,2788,2784,2811,3,4,2763,2798,2812,2767,3,4,2767,2812,2813,2771,3,4,2771,2813,2806,2775,3,4,2798,2799,2814,2812,3,4,2812,2814,2815,2813,3,4,2813,2815,2807,2806,3,4,2799,2779,2783,2814,3,4,2814,2783,2787,2815,3,4,2815,2787,2791,2807,7,4,2817,2821,2820,2816,7,4,2818,2822,2821,2817,7,4,2819,2823,2822,2818,7,4,2821,2825,2824,2820,7,4,2822,2826,2825,2821,7,4,2823,2827,2826,2822,7,4,2825,2829,2828,2824,7,4,2826,2830,2829,2825,7,4,2827,2831,2830,2826,7,4,2832,2836,2837,2833,7,4,2833,2837,2838,2834,7,4,2834,2838,2839,2835,7,4,2836,2840,2841,2837,7,4,2837,2841,2842,2838,7,4,2838,2842,2843,2839,7,4,2840,2844,2845,2841,7,4,2841,2845,2846,2842,7,4,2842,2846,2847,2843,7,4,2848,2850,2817,2816,7,4,2849,2851,2850,2848,7,4,2832,2833,2851,2849,7,4,2850,2852,2818,2817,7,4,2851,2853,2852,2850,7,4,2833,2834,2853,2851,7,4,2852,2854,2819,2818,7,4,2853,2855,2854,2852,7,4,2834,2835,2855,2853,7,4,2828,2829,2858,2856,7,4,2856,2858,2859,2857,7,4,2857,2859,2845,2844,7,4,2829,2830,2860,2858,7,4,2858,2860,2861,2859,7,4,2859,2861,2846,2845,7,4,2830,2831,2862,2860,7,4,2860,2862,2863,2861,7,4,2861,2863,2847,2846,7,4,2820,2864,2848,2816,7,4,2824,2865,2864,2820,7,4,2828,2856,2865,2824,7,4,2864,2866,2849,2848,7,4,2865,2867,2866,2864,7,4,2856,2857,2867,2865,7,4,2866,2836,2832,2849,7,4,2867,2840,2836,2866,7,4,2857,2844,2840,2867,7,4,2819,2854,2868,2823,7,4,2823,2868,2869,2827,7,4,2827,2869,2862,2831,7,4,2854,2855,2870,2868,7,4,2868,2870,2871,2869,7,4,2869,2871,2863,2862,7,4,2855,2835,2839,2870,7,4,2870,2839,2843,2871,7,4,2871,2843,2847,2863,0,4,2873,2877,2876,2872,0,4,2874,2878,2877,2873,0,4,2875,2879,2878,2874,0,4,2877,2881,2880,2876,0,4,2878,2882,2881,2877,0,4,2879,2883,2882,2878,0,4,2881,2885,2884,2880,0,4,2882,2886,2885,2881,0,4,2883,2887,2886,2882,0,4,2888,2892,2893,2889,0,4,2889,2893,2894,2890,0,4,2890,2894,2895,2891,0,4,2892,2896,2897,2893,0,4,2893,2897,2898,2894,0,4,2894,2898,2899,2895,0,4,2896,2900,2901,2897,0,4,2897,2901,2902,2898,0,4,2898,2902,2903,2899,0,4,2904,2906,2873,2872,0,4,2905,2907,2906,2904,0,4,2888,2889,2907,2905,0,4,2906,2908,2874,2873,0,4,2907,2909,2908,2906,0,4,2889,2890,2909,2907,0,4,2908,2910,2875,2874,0,4,2909,2911,2910,2908,0,4,2890,2891,2911,2909,0,4,2884,2885,2914,2912,0,4,2912,2914,2915,2913,0,4,2913,2915,2901,2900,0,4,2885,2886,2916,2914,0,4,2914,2916,2917,2915,0,4,2915,2917,2902,2901,0,4,2886,2887,2918,2916,0,4,2916,2918,2919,2917,0,4,2917,2919,2903,2902,0,4,2876,2920,2904,2872,0,4,2880,2921,2920,2876,0,4,2884,2912,2921,2880,0,4,2920,2922,2905,2904,0,4,2921,2923,2922,2920,0,4,2912,2913,2923,2921,0,4,2922,2892,2888,2905,0,4,2923,2896,2892,2922,0,4,2913,2900,2896,2923,0,4,2875,2910,2924,2879,0,4,2879,2924,2925,2883,0,4,2883,2925,2918,2887,0,4,2910,2911,2926,2924,0,4,2924,2926,2927,2925,0,4,2925,2927,2919,2918,0,4,2911,2891,2895,2926,0,4,2926,2895,2899,2927,0,4,2927,2899,2903,2919,0,4,2929,2933,2932,2928,0,4,2930,2934,2933,2929,0,4,2931,2935,2934,2930,0,4,2933,2937,2936,2932,0,4,2934,2938,2937,2933,0,4,2935,2939,2938,2934,0,4,2937,2941,2940,2936,0,4,2938,2942,2941,2937,0,4,2939,2943,2942,2938,0,4,2944,2948,2949,2945,0,4,2945,2949,2950,2946,0,4,2946,2950,2951,2947,0,4,2948,2952,2953,2949,0,4,2949,2953,2954,2950,0,4,2950,2954,2955,2951,0,4,2952,2956,2957,2953,0,4,2953,2957,2958,2954,0,4,2954,2958,2959,2955,0,4,2960,2962,2929,2928,0,4,2961,2963,2962,2960,0,4,2944,2945,2963,2961,0,4,2962,2964,2930,2929,0,4,2963,2965,2964,2962,0,4,2945,2946,2965,2963,0,4,2964,2966,2931,2930,0,4,2965,2967,2966,2964,0,4,2946,2947,2967,2965,0,4,2940,2941,2970,2968,0,4,2968,2970,2971,2969,0,4,2969,2971,2957,2956,0,4,2941,2942,2972,2970,0,4,2970,2972,2973,2971,0,4,2971,2973,2958,2957,0,4,2942,2943,2974,2972,0,4,2972,2974,2975,2973,0,4,2973,2975,2959,2958,0,4,2932,2976,2960,2928,0,4,2936,2977,2976,2932,0,4,2940,2968,2977,2936,0,4,2976,2978,2961,2960,0,4,2977,2979,2978,2976,0,4,2968,2969,2979,2977,0,4,2978,2948,2944,2961,0,4,2979,2952,2948,2978,0,4,2969,2956,2952,2979,0,4,2931,2966,2980,2935,0,4,2935,2980,2981,2939,0,4,2939,2981,2974,2943,0,4,2966,2967,2982,2980,0,4,2980,2982,2983,2981,0,4,2981,2983,2975,2974,0,4,2967,2947,2951,2982,0,4,2982,2951,2955,2983,0,4,2983,2955,2959,2975,0,4,2985,2989,2988,2984,0,4,2986,2990,2989,2985,0,4,2987,2991,2990,2986,0,4,2989,2993,2992,2988,0,4,2990,2994,2993,2989,0,4,2991,2995,2994,2990,0,4,2993,2997,2996,2992,0,4,2994,2998,2997,2993,0,4,2995,2999,2998,2994,0,4,3000,3004,3005,3001,0,4,3001,3005,3006,3002,0,4,3002,3006,3007,3003,0,4,3004,3008,3009,3005,0,4,3005,3009,3010,3006,0,4,3006,3010,3011,3007,0,4,3008,3012,3013,3009,0,4,3009,3013,3014,3010,0,4,3010,3014,3015,3011,0,4,3016,3018,2985,2984,0,4,3017,3019,3018,3016,0,4,3000,3001,3019,3017,0,4,3018,3020,2986,2985,0,4,3019,3021,3020,3018,0,4,3001,3002,3021,3019,0,4,3020,3022,2987,2986,0,4,3021,3023,3022,3020,0,4,3002,3003,3023,3021,0,4,2996,2997,3026,3024,0,4,3024,3026,3027,3025,0,4,3025,3027,3013,3012,0,4,2997,2998,3028,3026,0,4,3026,3028,3029,3027,0,4,3027,3029,3014,3013,0,4,2998,2999,3030,3028,0,4,3028,3030,3031,3029,0,4,3029,3031,3015,3014,0,4,2988,3032,3016,2984,0,4,2992,3033,3032,2988,0,4,2996,3024,3033,2992,0,4,3032,3034,3017,3016,0,4,3033,3035,3034,3032,0,4,3024,3025,3035,3033,0,4,3034,3004,3000,3017,0,4,3035,3008,3004,3034,0,4,3025,3012,3008,3035,0,4,2987,3022,3036,2991,0,4,2991,3036,3037,2995,0,4,2995,3037,3030,2999,0,4,3022,3023,3038,3036,0,4,3036,3038,3039,3037,0,4,3037,3039,3031,3030,0,4,3023,3003,3007,3038,0,4,3038,3007,3011,3039,0,4,3039,3011,3015,3031,0,4,3041,3045,3044,3040,0,4,3042,3046,3045,3041,0,4,3043,3047,3046,3042,0,4,3045,3049,3048,3044,0,4,3046,3050,3049,3045,0,4,3047,3051,3050,3046,0,4,3049,3053,3052,3048,0,4,3050,3054,3053,3049,0,4,3051,3055,3054,3050,0,4,3056,3060,3061,3057,0,4,3057,3061,3062,3058,0,4,3058,3062,3063,3059,0,4,3060,3064,3065,3061,0,4,3061,3065,3066,3062,0,4,3062,3066,3067,3063,0,4,3064,3068,3069,3065,0,4,3065,3069,3070,3066,0,4,3066,3070,3071,3067,0,4,3072,3074,3041,3040,0,4,3073,3075,3074,3072,0,4,3056,3057,3075,3073,0,4,3074,3076,3042,3041,0,4,3075,3077,3076,3074,0,4,3057,3058,3077,3075,0,4,3076,3078,3043,3042,0,4,3077,3079,3078,3076,0,4,3058,3059,3079,3077,0,4,3052,3053,3082,3080,0,4,3080,3082,3083,3081,0,4,3081,3083,3069,3068,0,4,3053,3054,3084,3082,0,4,3082,3084,3085,3083,0,4,3083,3085,3070,3069,0,4,3054,3055,3086,3084,0,4,3084,3086,3087,3085,0,4,3085,3087,3071,3070,0,4,3044,3088,3072,3040,0,4,3048,3089,3088,3044,0,4,3052,3080,3089,3048,0,4,3088,3090,3073,3072,0,4,3089,3091,3090,3088,0,4,3080,3081,3091,3089,0,4,3090,3060,3056,3073,0,4,3091,3064,3060,3090,0,4,3081,3068,3064,3091,0,4,3043,3078,3092,3047,0,4,3047,3092,3093,3051,0,4,3051,3093,3086,3055,0,4,3078,3079,3094,3092,0,4,3092,3094,3095,3093,0,4,3093,3095,3087,3086,0,4,3079,3059,3063,3094,0,4,3094,3063,3067,3095,0,4,3095,3067,3071,3087,0,4,3097,3101,3100,3096,0,4,3098,3102,3101,3097,0,4,3099,3103,3102,3098,0,4,3101,3105,3104,3100,0,4,3102,3106,3105,3101,0,4,3103,3107,3106,3102,0,4,3105,3109,3108,3104,0,4,3106,3110,3109,3105,0,4,3107,3111,3110,3106,0,4,3112,3116,3117,3113,0,4,3113,3117,3118,3114,0,4,3114,3118,3119,3115,0,4,3116,3120,3121,3117,0,4,3117,3121,3122,3118,0,4,3118,3122,3123,3119,0,4,3120,3124,3125,3121,0,4,3121,3125,3126,3122,0,4,3122,3126,3127,3123,0,4,3128,3130,3097,3096,0,4,3129,3131,3130,3128,0,4,3112,3113,3131,3129,0,4,3130,3132,3098,3097,0,4,3131,3133,3132,3130,0,4,3113,3114,3133,3131,0,4,3132,3134,3099,3098,0,4,3133,3135,3134,3132,0,4,3114,3115,3135,3133,0,4,3108,3109,3138,3136,0,4,3136,3138,3139,3137,0,4,3137,3139,3125,3124,0,4,3109,3110,3140,3138,0,4,3138,3140,3141,3139,0,4,3139,3141,3126,3125,0,4,3110,3111,3142,3140,0,4,3140,3142,3143,3141,0,4,3141,3143,3127,3126,0,4,3100,3144,3128,3096,0,4,3104,3145,3144,3100,0,4,3108,3136,3145,3104,0,4,3144,3146,3129,3128,0,4,3145,3147,3146,3144,0,4,3136,3137,3147,3145,0,4,3146,3116,3112,3129,0,4,3147,3120,3116,3146,0,4,3137,3124,3120,3147,0,4,3099,3134,3148,3103,0,4,3103,3148,3149,3107,0,4,3107,3149,3142,3111,0,4,3134,3135,3150,3148,0,4,3148,3150,3151,3149,0,4,3149,3151,3143,3142,0,4,3135,3115,3119,3150,0,4,3150,3119,3123,3151,0,4,3151,3123,3127,3143,0,4,3153,3157,3156,3152,0,4,3154,3158,3157,3153,0,4,3155,3159,3158,3154,0,4,3157,3161,3160,3156,0,4,3158,3162,3161,3157,0,4,3159,3163,3162,3158,0,4,3161,3165,3164,3160,0,4,3162,3166,3165,3161,0,4,3163,3167,3166,3162,0,4,3168,3172,3173,3169,0,4,3169,3173,3174,3170,0,4,3170,3174,3175,3171,0,4,3172,3176,3177,3173,0,4,3173,3177,3178,3174,0,4,3174,3178,3179,3175,0,4,3176,3180,3181,3177,0,4,3177,3181,3182,3178,0,4,3178,3182,3183,3179,0,4,3184,3186,3153,3152,0,4,3185,3187,3186,3184,0,4,3168,3169,3187,3185,0,4,3186,3188,3154,3153,0,4,3187,3189,3188,3186,0,4,3169,3170,3189,3187,0,4,3188,3190,3155,3154,0,4,3189,3191,3190,3188,0,4,3170,3171,3191,3189,0,4,3164,3165,3194,3192,0,4,3192,3194,3195,3193,0,4,3193,3195,3181,3180,0,4,3165,3166,3196,3194,0,4,3194,3196,3197,3195,0,4,3195,3197,3182,3181,0,4,3166,3167,3198,3196,0,4,3196,3198,3199,3197,0,4,3197,3199,3183,3182,0,4,3156,3200,3184,3152,0,4,3160,3201,3200,3156,0,4,3164,3192,3201,3160,0,4,3200,3202,3185,3184,0,4,3201,3203,3202,3200,0,4,3192,3193,3203,3201,0,4,3202,3172,3168,3185,0,4,3203,3176,3172,3202,0,4,3193,3180,3176,3203,0,4,3155,3190,3204,3159,0,4,3159,3204,3205,3163,0,4,3163,3205,3198,3167,0,4,3190,3191,3206,3204,0,4,3204,3206,3207,3205,0,4,3205,3207,3199,3198,0,4,3191,3171,3175,3206,0,4,3206,3175,3179,3207,0,4,3207,3179,3183,3199,0,4,3209,3213,3212,3208,0,4,3210,3214,3213,3209,0,4,3211,3215,3214,3210,0,4,3213,3217,3216,3212,0,4,3214,3218,3217,3213,0,4,3215,3219,3218,3214,0,4,3217,3221,3220,3216,0,4,3218,3222,3221,3217,0,4,3219,3223,3222,3218,0,4,3224,3228,3229,3225,0,4,3225,3229,3230,3226,0,4,3226,3230,3231,3227,0,4,3228,3232,3233,3229,0,4,3229,3233,3234,3230,0,4,3230,3234,3235,3231,0,4,3232,3236,3237,3233,0,4,3233,3237,3238,3234,0,4,3234,3238,3239,3235,0,4,3240,3242,3209,3208,0,4,3241,3243,3242,3240,0,4,3224,3225,3243,3241,0,4,3242,3244,3210,3209,0,4,3243,3245,3244,3242,0,4,3225,3226,3245,3243,0,4,3244,3246,3211,3210,0,4,3245,3247,3246,3244,0,4,3226,3227,3247,3245,0,4,3220,3221,3250,3248,0,4,3248,3250,3251,3249,0,4,3249,3251,3237,3236,0,4,3221,3222,3252,3250,0,4,3250,3252,3253,3251,0,4,3251,3253,3238,3237,0,4,3222,3223,3254,3252,0,4,3252,3254,3255,3253,0,4,3253,3255,3239,3238,0,4,3212,3256,3240,3208,0,4,3216,3257,3256,3212,0,4,3220,3248,3257,3216,0,4,3256,3258,3241,3240,0,4,3257,3259,3258,3256,0,4,3248,3249,3259,3257,0,4,3258,3228,3224,3241,0,4,3259,3232,3228,3258,0,4,3249,3236,3232,3259,0,4,3211,3246,3260,3215,0,4,3215,3260,3261,3219,0,4,3219,3261,3254,3223,0,4,3246,3247,3262,3260,0,4,3260,3262,3263,3261,0,4,3261,3263,3255,3254,0,4,3247,3227,3231,3262,0,4,3262,3231,3235,3263,0,4,3263,3235,3239,3255,0,4,3265,3269,3268,3264,0,4,3266,3270,3269,3265,0,4,3267,3271,3270,3266,0,4,3269,3273,3272,3268,0,4,3270,3274,3273,3269,0,4,3271,3275,3274,3270,0,4,3273,3277,3276,3272,0,4,3274,3278,3277,3273,0,4,3275,3279,3278,3274,0,4,3280,3284,3285,3281,0,4,3281,3285,3286,3282,0,4,3282,3286,3287,3283,0,4,3284,3288,3289,3285,0,4,3285,3289,3290,3286,0,4,3286,3290,3291,3287,0,4,3288,3292,3293,3289,0,4,3289,3293,3294,3290,0,4,3290,3294,3295,3291,0,4,3296,3298,3265,3264,0,4,3297,3299,3298,3296,0,4,3280,3281,3299,3297,0,4,3298,3300,3266,3265,0,4,3299,3301,3300,3298,0,4,3281,3282,3301,3299,0,4,3300,3302,3267,3266,0,4,3301,3303,3302,3300,0,4,3282,3283,3303,3301,0,4,3276,3277,3306,3304,0,4,3304,3306,3307,3305,0,4,3305,3307,3293,3292,0,4,3277,3278,3308,3306,0,4,3306,3308,3309,3307,0,4,3307,3309,3294,3293,0,4,3278,3279,3310,3308,0,4,3308,3310,3311,3309,0,4,3309,3311,3295,3294,0,4,3268,3312,3296,3264,0,4,3272,3313,3312,3268,0,4,3276,3304,3313,3272,0,4,3312,3314,3297,3296,0,4,3313,3315,3314,3312,0,4,3304,3305,3315,3313,0,4,3314,3284,3280,3297,0,4,3315,3288,3284,3314,0,4,3305,3292,3288,3315,0,4,3267,3302,3316,3271,0,4,3271,3316,3317,3275,0,4,3275,3317,3310,3279,0,4,3302,3303,3318,3316,0,4,3316,3318,3319,3317,0,4,3317,3319,3311,3310,0,4,3303,3283,3287,3318,0,4,3318,3287,3291,3319,0,4,3319,3291,3295,3311,0,4,3321,3325,3324,3320,0,4,3322,3326,3325,3321,0,4,3323,3327,3326,3322,0,4,3325,3329,3328,3324,0,4,3326,3330,3329,3325,0,4,3327,3331,3330,3326,0,4,3329,3333,3332,3328,0,4,3330,3334,3333,3329,0,4,3331,3335,3334,3330,0,4,3336,3340,3341,3337,0,4,3337,3341,3342,3338,0,4,3338,3342,3343,3339,0,4,3340,3344,3345,3341,0,4,3341,3345,3346,3342,0,4,3342,3346,3347,3343,0,4,3344,3348,3349,3345,0,4,3345,3349,3350,3346,0,4,3346,3350,3351,3347,0,4,3352,3354,3321,3320,0,4,3353,3355,3354,3352,0,4,3336,3337,3355,3353,0,4,3354,3356,3322,3321,0,4,3355,3357,3356,3354,0,4,3337,3338,3357,3355,0,4,3356,3358,3323,3322,0,4,3357,3359,3358,3356,0,4,3338,3339,3359,3357,0,4,3332,3333,3362,3360,0,4,3360,3362,3363,3361,0,4,3361,3363,3349,3348,0,4,3333,3334,3364,3362,0,4,3362,3364,3365,3363,0,4,3363,3365,3350,3349,0,4,3334,3335,3366,3364,0,4,3364,3366,3367,3365,0,4,3365,3367,3351,3350,0,4,3324,3368,3352,3320,0,4,3328,3369,3368,3324,0,4,3332,3360,3369,3328,0,4,3368,3370,3353,3352,0,4,3369,3371,3370,3368,0,4,3360,3361,3371,3369,0,4,3370,3340,3336,3353,0,4,3371,3344,3340,3370,0,4,3361,3348,3344,3371,0,4,3323,3358,3372,3327,0,4,3327,3372,3373,3331,0,4,3331,3373,3366,3335,0,4,3358,3359,3374,3372,0,4,3372,3374,3375,3373,0,4,3373,3375,3367,3366,0,4,3359,3339,3343,3374,0,4,3374,3343,3347,3375,0,4,3375,3347,3351,3367,0,4,3377,3381,3380,3376,0,4,3378,3382,3381,3377,0,4,3379,3383,3382,3378,0,4,3381,3385,3384,3380,0,4,3382,3386,3385,3381,0,4,3383,3387,3386,3382,0,4,3385,3389,3388,3384,0,4,3386,3390,3389,3385,0,4,3387,3391,3390,3386,0,4,3392,3396,3397,3393,0,4,3393,3397,3398,3394,0,4,3394,3398,3399,3395,0,4,3396,3400,3401,3397,0,4,3397,3401,3402,3398,0,4,3398,3402,3403,3399,0,4,3400,3404,3405,3401,0,4,3401,3405,3406,3402,0,4,3402,3406,3407,3403,0,4,3408,3410,3377,3376,0,4,3409,3411,3410,3408,0,4,3392,3393,3411,3409,0,4,3410,3412,3378,3377,0,4,3411,3413,3412,3410,0,4,3393,3394,3413,3411,0,4,3412,3414,3379,3378,0,4,3413,3415,3414,3412,0,4,3394,3395,3415,3413,0,4,3388,3389,3418,3416,0,4,3416,3418,3419,3417,0,4,3417,3419,3405,3404,0,4,3389,3390,3420,3418,0,4,3418,3420,3421,3419,0,4,3419,3421,3406,3405,0,4,3390,3391,3422,3420,0,4,3420,3422,3423,3421,0,4,3421,3423,3407,3406,0,4,3380,3424,3408,3376,0,4,3384,3425,3424,3380,0,4,3388,3416,3425,3384,0,4,3424,3426,3409,3408,0,4,3425,3427,3426,3424,0,4,3416,3417,3427,3425,0,4,3426,3396,3392,3409,0,4,3427,3400,3396,3426,0,4,3417,3404,3400,3427,0,4,3379,3414,3428,3383,0,4,3383,3428,3429,3387,0,4,3387,3429,3422,3391,0,4,3414,3415,3430,3428,0,4,3428,3430,3431,3429,0,4,3429,3431,3423,3422,0,4,3415,3395,3399,3430,0,4,3430,3399,3403,3431,0,4,3431,3403,3407,3423,0,4,3433,3437,3436,3432,0,4,3434,3438,3437,3433,0,4,3435,3439,3438,3434,0,4,3437,3441,3440,3436,0,4,3438,3442,3441,3437,0,4,3439,3443,3442,3438,0,4,3441,3445,3444,3440,0,4,3442,3446,3445,3441,0,4,3443,3447,3446,3442,0,4,3448,3452,3453,3449,0,4,3449,3453,3454,3450,0,4,3450,3454,3455,3451,0,4,3452,3456,3457,3453,0,4,3453,3457,3458,3454,0,4,3454,3458,3459,3455,0,4,3456,3460,3461,3457,0,4,3457,3461,3462,3458,0,4,3458,3462,3463,3459,0,4,3464,3466,3433,3432,0,4,3465,3467,3466,3464,0,4,3448,3449,3467,3465,0,4,3466,3468,3434,3433,0,4,3467,3469,3468,3466,0,4,3449,3450,3469,3467,0,4,3468,3470,3435,3434,0,4,3469,3471,3470,3468,0,4,3450,3451,3471,3469,0,4,3444,3445,3474,3472,0,4,3472,3474,3475,3473,0,4,3473,3475,3461,3460,0,4,3445,3446,3476,3474,0,4,3474,3476,3477,3475,0,4,3475,3477,3462,3461,0,4,3446,3447,3478,3476,0,4,3476,3478,3479,3477,0,4,3477,3479,3463,3462,0,4,3436,3480,3464,3432,0,4,3440,3481,3480,3436,0,4,3444,3472,3481,3440,0,4,3480,3482,3465,3464,0,4,3481,3483,3482,3480,0,4,3472,3473,3483,3481,0,4,3482,3452,3448,3465,0,4,3483,3456,3452,3482,0,4,3473,3460,3456,3483,0,4,3435,3470,3484,3439,0,4,3439,3484,3485,3443,0,4,3443,3485,3478,3447,0,4,3470,3471,3486,3484,0,4,3484,3486,3487,3485,0,4,3485,3487,3479,3478,0,4,3471,3451,3455,3486,0,4,3486,3455,3459,3487,0,4,3487,3459,3463,3479,0,4,3489,3493,3492,3488,0,4,3490,3494,3493,3489,0,4,3491,3495,3494,3490,0,4,3493,3497,3496,3492,0,4,3494,3498,3497,3493,0,4,3495,3499,3498,3494,0,4,3497,3501,3500,3496,0,4,3498,3502,3501,3497,0,4,3499,3503,3502,3498,0,4,3504,3508,3509,3505,0,4,3505,3509,3510,3506,0,4,3506,3510,3511,3507,0,4,3508,3512,3513,3509,0,4,3509,3513,3514,3510,0,4,3510,3514,3515,3511,0,4,3512,3516,3517,3513,0,4,3513,3517,3518,3514,0,4,3514,3518,3519,3515,0,4,3520,3522,3489,3488,0,4,3521,3523,3522,3520,0,4,3504,3505,3523,3521,0,4,3522,3524,3490,3489,0,4,3523,3525,3524,3522,0,4,3505,3506,3525,3523,0,4,3524,3526,3491,3490,0,4,3525,3527,3526,3524,0,4,3506,3507,3527,3525,0,4,3500,3501,3530,3528,0,4,3528,3530,3531,3529,0,4,3529,3531,3517,3516,0,4,3501,3502,3532,3530,0,4,3530,3532,3533,3531,0,4,3531,3533,3518,3517,0,4,3502,3503,3534,3532,0,4,3532,3534,3535,3533,0,4,3533,3535,3519,3518,0,4,3492,3536,3520,3488,0,4,3496,3537,3536,3492,0,4,3500,3528,3537,3496,0,4,3536,3538,3521,3520,0,4,3537,3539,3538,3536,0,4,3528,3529,3539,3537,0,4,3538,3508,3504,3521,0,4,3539,3512,3508,3538,0,4,3529,3516,3512,3539,0,4,3491,3526,3540,3495,0,4,3495,3540,3541,3499,0,4,3499,3541,3534,3503,0,4,3526,3527,3542,3540,0,4,3540,3542,3543,3541,0,4,3541,3543,3535,3534,0,4,3527,3507,3511,3542,0,4,3542,3511,3515,3543,0,4,3543,3515,3519,3535,6,4,3545,3549,3548,3544,6,4,3546,3550,3549,3545,6,4,3547,3551,3550,3546,6,4,3549,3553,3552,3548,6,4,3550,3554,3553,3549,6,4,3551,3555,3554,3550,6,4,3553,3557,3556,3552,6,4,3554,3558,3557,3553,6,4,3555,3559,3558,3554,6,4,3560,3564,3565,3561,6,4,3561,3565,3566,3562,6,4,3562,3566,3567,3563,6,4,3564,3568,3569,3565,6,4,3565,3569,3570,3566,6,4,3566,3570,3571,3567,6,4,3568,3572,3573,3569,6,4,3569,3573,3574,3570,6,4,3570,3574,3575,3571,6,4,3576,3578,3545,3544,6,4,3577,3579,3578,3576,6,4,3560,3561,3579,3577,6,4,3578,3580,3546,3545,6,4,3579,3581,3580,3578,6,4,3561,3562,3581,3579,6,4,3580,3582,3547,3546,6,4,3581,3583,3582,3580,6,4,3562,3563,3583,3581,6,4,3556,3557,3586,3584,6,4,3584,3586,3587,3585,6,4,3585,3587,3573,3572,6,4,3557,3558,3588,3586,6,4,3586,3588,3589,3587,6,4,3587,3589,3574,3573,6,4,3558,3559,3590,3588,6,4,3588,3590,3591,3589,6,4,3589,3591,3575,3574,6,4,3548,3592,3576,3544,6,4,3552,3593,3592,3548,6,4,3556,3584,3593,3552,6,4,3592,3594,3577,3576,6,4,3593,3595,3594,3592,6,4,3584,3585,3595,3593,6,4,3594,3564,3560,3577,6,4,3595,3568,3564,3594,6,4,3585,3572,3568,3595,6,4,3547,3582,3596,3551,6,4,3551,3596,3597,3555,6,4,3555,3597,3590,3559,6,4,3582,3583,3598,3596,6,4,3596,3598,3599,3597,6,4,3597,3599,3591,3590,6,4,3583,3563,3567,3598,6,4,3598,3567,3571,3599,6,4,3599,3571,3575,3591,2,4,3600,3601,3633,3632,2,4,3601,3602,3634,3633,2,4,3602,3603,3635,3634,2,4,3603,3604,3636,3635,2,4,3604,3605,3637,3636,2,4,3605,3606,3638,3637,2,4,3606,3607,3639,3638,2,4,3607,3608,3640,3639,2,4,3608,3609,3641,3640,2,4,3609,3610,3642,3641,2,4,3610,3611,3643,3642,2,4,3611,3612,3644,3643,2,4,3612,3613,3645,3644,2,4,3613,3614,3646,3645,2,4,3614,3615,3647,3646,2,4,3615,3616,3648,3647,2,4,3616,3617,3649,3648,2,4,3617,3618,3650,3649,2,4,3618,3619,3651,3650,2,4,3619,3620,3652,3651,2,4,3620,3621,3653,3652,2,4,3621,3622,3654,3653,2,4,3622,3623,3655,3654,2,4,3623,3624,3656,3655,2,4,3624,3625,3657,3656,2,4,3625,3626,3658,3657,2,4,3626,3627,3659,3658,2,4,3627,3628,3660,3659,2,4,3628,3629,3661,3660,2,4,3629,3630,3662,3661,2,4,3630,3631,3663,3662,2,4,3631,3600,3632,3663,2,32,3631,3630,3629,3628,3627,3626,3625,3624,3623,3622,3621,3620,3619,3618,3617,3616,3615,3614,3613,3612,3611,3610,3609,3608,3607,3606,3605,3604,3603,3602,3601,3600,2,32,3632,3633,3634,3635,3636,3637,3638,3639,3640,3641,3642,3643,3644,3645,3646,3647,3648,3649,3650,3651,3652,3653,3654,3655,3656,3657,3658,3659,3660,3661,3662,3663,1,4,3664,3665,3697,3696,1,4,3665,3666,3698,3697,1,4,3666,3667,3699,3698,1,4,3667,3668,3700,3699,1,4,3668,3669,3701,3700,1,4,3669,3670,3702,3701,1,4,3670,3671,3703,3702,1,4,3671,3672,3704,3703,1,4,3672,3673,3705,3704,1,4,3673,3674,3706,3705,1,4,3674,3675,3707,3706,1,4,3675,3676,3708,3707,1,4,3676,3677,3709,3708,1,4,3677,3678,3710,3709,1,4,3678,3679,3711,3710,1,4,3679,3680,3712,3711,1,4,3680,3681,3713,3712,1,4,3681,3682,3714,3713,1,4,3682,3683,3715,3714,1,4,3683,3684,3716,3715,1,4,3684,3685,3717,3716,1,4,3685,3686,3718,3717,1,4,3686,3687,3719,3718,1,4,3687,3688,3720,3719,1,4,3688,3689,3721,3720,1,4,3689,3690,3722,3721,1,4,3690,3691,3723,3722,1,4,3691,3692,3724,3723,1,4,3692,3693,3725,3724,1,4,3693,3694,3726,3725,1,4,3694,3695,3727,3726,1,4,3695,3664,3696,3727,1,32,3695,3694,3693,3692,3691,3690,3689,3688,3687,3686,3685,3684,3683,3682,3681,3680,3679,3678,3677,3676,3675,3674,3673,3672,3671,3670,3669,3668,3667,3666,3665,3664,1,32,3696,3697,3698,3699,3700,3701,3702,3703,3704,3705,3706,3707,3708,3709,3710,3711,3712,3713,3714,3715,3716,3717,3718,3719,3720,3721,3722,3723,3724,3725,3726,3727,9,4,3728,3729,3761,3760,9,4,3729,3730,3762,3761,9,4,3730,3731,3763,3762,9,4,3731,3732,3764,3763,9,4,3732,3733,3765,3764,9,4,3733,3734,3766,3765,9,4,3734,3735,3767,3766,9,4,3735,3736,3768,3767,9,4,3736,3737,3769,3768,9,4,3737,3738,3770,3769,9,4,3738,3739,3771,3770,9,4,3739,3740,3772,3771,9,4,3740,3741,3773,3772,9,4,3741,3742,3774,3773,9,4,3742,3743,3775,3774,9,4,3743,3744,3776,3775,9,4,3744,3745,3777,3776,9,4,3745,3746,3778,3777,9,4,3746,3747,3779,3778,9,4,3747,3748,3780,3779,9,4,3748,3749,3781,3780,9,4,3749,3750,3782,3781,9,4,3750,3751,3783,3782,9,4,3751,3752,3784,3783,9,4,3752,3753,3785,3784,9,4,3753,3754,3786,3785,9,4,3754,3755,3787,3786,9,4,3755,3756,3788,3787,9,4,3756,3757,3789,3788,9,4,3757,3758,3790,3789,9,4,3758,3759,3791,3790,9,4,3759,3728,3760,3791,9,32,3759,3758,3757,3756,3755,3754,3753,3752,3751,3750,3749,3748,3747,3746,3745,3744,3743,3742,3741,3740,3739,3738,3737,3736,3735,3734,3733,3732,3731,3730,3729,3728,9,32,3760,3761,3762,3763,3764,3765,3766,3767,3768,3769,3770,3771,3772,3773,3774,3775,3776,3777,3778,3779,3780,3781,3782,3783,3784,3785,3786,3787,3788,3789,3790,3791,3,4,3793,3797,3796,3792,3,4,3794,3798,3797,3793,3,4,3795,3799,3798,3794,3,4,3797,3801,3800,3796,3,4,3798,3802,3801,3797,3,4,3799,3803,3802,3798,3,4,3801,3805,3804,3800,3,4,3802,3806,3805,3801,3,4,3803,3807,3806,3802,3,4,3808,3812,3813,3809,3,4,3809,3813,3814,3810,3,4,3810,3814,3815,3811,3,4,3812,3816,3817,3813,3,4,3813,3817,3818,3814,3,4,3814,3818,3819,3815,3,4,3816,3820,3821,3817,3,4,3817,3821,3822,3818,3,4,3818,3822,3823,3819,3,4,3824,3826,3793,3792,3,4,3825,3827,3826,3824,3,4,3808,3809,3827,3825,3,4,3826,3828,3794,3793,3,4,3827,3829,3828,3826,3,4,3809,3810,3829,3827,3,4,3828,3830,3795,3794,3,4,3829,3831,3830,3828,3,4,3810,3811,3831,3829,3,4,3804,3805,3834,3832,3,4,3832,3834,3835,3833,3,4,3833,3835,3821,3820,3,4,3805,3806,3836,3834,3,4,3834,3836,3837,3835,3,4,3835,3837,3822,3821,3,4,3806,3807,3838,3836,3,4,3836,3838,3839,3837,3,4,3837,3839,3823,3822,3,4,3796,3840,3824,3792,3,4,3800,3841,3840,3796,3,4,3804,3832,3841,3800,3,4,3840,3842,3825,3824,3,4,3841,3843,3842,3840,3,4,3832,3833,3843,3841,3,4,3842,3812,3808,3825,3,4,3843,3816,3812,3842,3,4,3833,3820,3816,3843,3,4,3795,3830,3844,3799,3,4,3799,3844,3845,3803,3,4,3803,3845,3838,3807,3,4,3830,3831,3846,3844,3,4,3844,3846,3847,3845,3,4,3845,3847,3839,3838,3,4,3831,3811,3815,3846,3,4,3846,3815,3819,3847,3,4,3847,3819,3823,3839,3,4,3849,3853,3852,3848,3,4,3850,3854,3853,3849,3,4,3851,3855,3854,3850,3,4,3853,3857,3856,3852,3,4,3854,3858,3857,3853,3,4,3855,3859,3858,3854,3,4,3857,3861,3860,3856,3,4,3858,3862,3861,3857,3,4,3859,3863,3862,3858,3,4,3864,3868,3869,3865,3,4,3865,3869,3870,3866,3,4,3866,3870,3871,3867,3,4,3868,3872,3873,3869,3,4,3869,3873,3874,3870,3,4,3870,3874,3875,3871,3,4,3872,3876,3877,3873,3,4,3873,3877,3878,3874,3,4,3874,3878,3879,3875,3,4,3880,3882,3849,3848,3,4,3881,3883,3882,3880,3,4,3864,3865,3883,3881,3,4,3882,3884,3850,3849,3,4,3883,3885,3884,3882,3,4,3865,3866,3885,3883,3,4,3884,3886,3851,3850,3,4,3885,3887,3886,3884,3,4,3866,3867,3887,3885,3,4,3860,3861,3890,3888,3,4,3888,3890,3891,3889,3,4,3889,3891,3877,3876,3,4,3861,3862,3892,3890,3,4,3890,3892,3893,3891,3,4,3891,3893,3878,3877,3,4,3862,3863,3894,3892,3,4,3892,3894,3895,3893,3,4,3893,3895,3879,3878,3,4,3852,3896,3880,3848,3,4,3856,3897,3896,3852,3,4,3860,3888,3897,3856,3,4,3896,3898,3881,3880,3,4,3897,3899,3898,3896,3,4,3888,3889,3899,3897,3,4,3898,3868,3864,3881,3,4,3899,3872,3868,3898,3,4,3889,3876,3872,3899,3,4,3851,3886,3900,3855,3,4,3855,3900,3901,3859,3,4,3859,3901,3894,3863,3,4,3886,3887,3902,3900,3,4,3900,3902,3903,3901,3,4,3901,3903,3895,3894,3,4,3887,3867,3871,3902,3,4,3902,3871,3875,3903,3,4,3903,3875,3879,3895,3,4,3905,3909,3908,3904,3,4,3906,3910,3909,3905,3,4,3907,3911,3910,3906,3,4,3909,3913,3912,3908,3,4,3910,3914,3913,3909,3,4,3911,3915,3914,3910,3,4,3913,3917,3916,3912,3,4,3914,3918,3917,3913,3,4,3915,3919,3918,3914,3,4,3920,3924,3925,3921,3,4,3921,3925,3926,3922,3,4,3922,3926,3927,3923,3,4,3924,3928,3929,3925,3,4,3925,3929,3930,3926,3,4,3926,3930,3931,3927,3,4,3928,3932,3933,3929,3,4,3929,3933,3934,3930,3,4,3930,3934,3935,3931,3,4,3936,3938,3905,3904,3,4,3937,3939,3938,3936,3,4,3920,3921,3939,3937,3,4,3938,3940,3906,3905,3,4,3939,3941,3940,3938,3,4,3921,3922,3941,3939,3,4,3940,3942,3907,3906,3,4,3941,3943,3942,3940,3,4,3922,3923,3943,3941,3,4,3916,3917,3946,3944,3,4,3944,3946,3947,3945,3,4,3945,3947,3933,3932,3,4,3917,3918,3948,3946,3,4,3946,3948,3949,3947,3,4,3947,3949,3934,3933,3,4,3918,3919,3950,3948,3,4,3948,3950,3951,3949,3,4,3949,3951,3935,3934,3,4,3908,3952,3936,3904,3,4,3912,3953,3952,3908,3,4,3916,3944,3953,3912,3,4,3952,3954,3937,3936,3,4,3953,3955,3954,3952,3,4,3944,3945,3955,3953,3,4,3954,3924,3920,3937,3,4,3955,3928,3924,3954,3,4,3945,3932,3928,3955,3,4,3907,3942,3956,3911,3,4,3911,3956,3957,3915,3,4,3915,3957,3950,3919,3,4,3942,3943,3958,3956,3,4,3956,3958,3959,3957,3,4,3957,3959,3951,3950,3,4,3943,3923,3927,3958,3,4,3958,3927,3931,3959,3,4,3959,3931,3935,3951,3,4,3961,3965,3964,3960,3,4,3962,3966,3965,3961,3,4,3963,3967,3966,3962,3,4,3965,3969,3968,3964,3,4,3966,3970,3969,3965,3,4,3967,3971,3970,3966,3,4,3969,3973,3972,3968,3,4,3970,3974,3973,3969,3,4,3971,3975,3974,3970,3,4,3976,3980,3981,3977,3,4,3977,3981,3982,3978,3,4,3978,3982,3983,3979,3,4,3980,3984,3985,3981,3,4,3981,3985,3986,3982,3,4,3982,3986,3987,3983,3,4,3984,3988,3989,3985,3,4,3985,3989,3990,3986,3,4,3986,3990,3991,3987,3,4,3992,3994,3961,3960,3,4,3993,3995,3994,3992,3,4,3976,3977,3995,3993,3,4,3994,3996,3962,3961,3,4,3995,3997,3996,3994,3,4,3977,3978,3997,3995,3,4,3996,3998,3963,3962,3,4,3997,3999,3998,3996,3,4,3978,3979,3999,3997,3,4,3972,3973,4002,4000,3,4,4000,4002,4003,4001,3,4,4001,4003,3989,3988,3,4,3973,3974,4004,4002,3,4,4002,4004,4005,4003,3,4,4003,4005,3990,3989,3,4,3974,3975,4006,4004,3,4,4004,4006,4007,4005,3,4,4005,4007,3991,3990,3,4,3964,4008,3992,3960,3,4,3968,4009,4008,3964,3,4,3972,4000,4009,3968,3,4,4008,4010,3993,3992,3,4,4009,4011,4010,4008,3,4,4000,4001,4011,4009,3,4,4010,3980,3976,3993,3,4,4011,3984,3980,4010,3,4,4001,3988,3984,4011,3,4,3963,3998,4012,3967,3,4,3967,4012,4013,3971,3,4,3971,4013,4006,3975,3,4,3998,3999,4014,4012,3,4,4012,4014,4015,4013,3,4,4013,4015,4007,4006,3,4,3999,3979,3983,4014,3,4,4014,3983,3987,4015,3,4,4015,3987,3991,4007,3,4,4017,4021,4020,4016,3,4,4018,4022,4021,4017,3,4,4019,4023,4022,4018,3,4,4021,4025,4024,4020,3,4,4022,4026,4025,4021,3,4,4023,4027,4026,4022,3,4,4025,4029,4028,4024,3,4,4026,4030,4029,4025,3,4,4027,4031,4030,4026,3,4,4032,4036,4037,4033,3,4,4033,4037,4038,4034,3,4,4034,4038,4039,4035,3,4,4036,4040,4041,4037,3,4,4037,4041,4042,4038,3,4,4038,4042,4043,4039,3,4,4040,4044,4045,4041,3,4,4041,4045,4046,4042,3,4,4042,4046,4047,4043,3,4,4048,4050,4017,4016,3,4,4049,4051,4050,4048,3,4,4032,4033,4051,4049,3,4,4050,4052,4018,4017,3,4,4051,4053,4052,4050,3,4,4033,4034,4053,4051,3,4,4052,4054,4019,4018,3,4,4053,4055,4054,4052,3,4,4034,4035,4055,4053,3,4,4028,4029,4058,4056,3,4,4056,4058,4059,4057,3,4,4057,4059,4045,4044,3,4,4029,4030,4060,4058,3,4,4058,4060,4061,4059,3,4,4059,4061,4046,4045,3,4,4030,4031,4062,4060,3,4,4060,4062,4063,4061,3,4,4061,4063,4047,4046,3,4,4020,4064,4048,4016,3,4,4024,4065,4064,4020,3,4,4028,4056,4065,4024,3,4,4064,4066,4049,4048,3,4,4065,4067,4066,4064,3,4,4056,4057,4067,4065,3,4,4066,4036,4032,4049,3,4,4067,4040,4036,4066,3,4,4057,4044,4040,4067,3,4,4019,4054,4068,4023,3,4,4023,4068,4069,4027,3,4,4027,4069,4062,4031,3,4,4054,4055,4070,4068,3,4,4068,4070,4071,4069,3,4,4069,4071,4063,4062,3,4,4055,4035,4039,4070,3,4,4070,4039,4043,4071,3,4,4071,4043,4047,4063,2,4,4073,4077,4076,4072,2,4,4074,4078,4077,4073,2,4,4075,4079,4078,4074,2,4,4077,4081,4080,4076,2,4,4078,4082,4081,4077,2,4,4079,4083,4082,4078,2,4,4081,4085,4084,4080,2,4,4082,4086,4085,4081,2,4,4083,4087,4086,4082,2,4,4088,4092,4093,4089,2,4,4089,4093,4094,4090,2,4,4090,4094,4095,4091,2,4,4092,4096,4097,4093,2,4,4093,4097,4098,4094,2,4,4094,4098,4099,4095,2,4,4096,4100,4101,4097,2,4,4097,4101,4102,4098,2,4,4098,4102,4103,4099,2,4,4104,4106,4073,4072,2,4,4105,4107,4106,4104,2,4,4088,4089,4107,4105,2,4,4106,4108,4074,4073,2,4,4107,4109,4108,4106,2,4,4089,4090,4109,4107,2,4,4108,4110,4075,4074,2,4,4109,4111,4110,4108,2,4,4090,4091,4111,4109,2,4,4084,4085,4114,4112,2,4,4112,4114,4115,4113,2,4,4113,4115,4101,4100,2,4,4085,4086,4116,4114,2,4,4114,4116,4117,4115,2,4,4115,4117,4102,4101,2,4,4086,4087,4118,4116,2,4,4116,4118,4119,4117,2,4,4117,4119,4103,4102,2,4,4076,4120,4104,4072,2,4,4080,4121,4120,4076,2,4,4084,4112,4121,4080,2,4,4120,4122,4105,4104,2,4,4121,4123,4122,4120,2,4,4112,4113,4123,4121,2,4,4122,4092,4088,4105,2,4,4123,4096,4092,4122,2,4,4113,4100,4096,4123,2,4,4075,4110,4124,4079,2,4,4079,4124,4125,4083,2,4,4083,4125,4118,4087,2,4,4110,4111,4126,4124,2,4,4124,4126,4127,4125,2,4,4125,4127,4119,4118,2,4,4111,4091,4095,4126,2,4,4126,4095,4099,4127,2,4,4127,4099,4103,4119,9,4,4129,4131,4130,4128,9,4,4132,4134,4135,4133,9,4,4132,4133,4129,4128,9,4,4130,4131,4135,4134,9,4,4130,4134,4132,4128,9,4,4129,4133,4135,4131,3,4,4136,4137,4145,4144,3,4,4137,4138,4146,4145,3,4,4138,4139,4147,4146,3,4,4139,4140,4148,4147,3,4,4140,4141,4149,4148,3,4,4141,4142,4150,4149,3,4,4142,4143,4151,4150,3,4,4143,4136,4144,4151,3,8,4143,4142,4141,4140,4139,4138,4137,4136,3,8,4144,4145,4146,4147,4148,4149,4150,4151,3,4,4152,4153,4161,4160,3,4,4153,4154,4162,4161,3,4,4154,4155,4163,4162,3,4,4155,4156,4164,4163,3,4,4156,4157,4165,4164,3,4,4157,4158,4166,4165,3,4,4158,4159,4167,4166,3,4,4159,4152,4160,4167,3,8,4159,4158,4157,4156,4155,4154,4153,4152,3,8,4160,4161,4162,4163,4164,4165,4166,4167,3,4,4168,4169,4177,4176,3,4,4169,4170,4178,4177,3,4,4170,4171,4179,4178,3,4,4171,4172,4180,4179,3,4,4172,4173,4181,4180,3,4,4173,4174,4182,4181,3,4,4174,4175,4183,4182,3,4,4175,4168,4176,4183,3,8,4175,4174,4173,4172,4171,4170,4169,4168,3,8,4176,4177,4178,4179,4180,4181,4182,4183]],"jiang":[[-11983,-689,564,-11980,-722,712,-2932,-722,37208,-2866,-689,37340,-12022,-545,541,-12051,-545,730,-3004,-545,37225,-2890,-545,37379,-12022,545,541,-12051,545,730,-3004,545,37225,-2890,545,37379,-11983,689,564,-11980,722,712,-2932,722,37208,-2866,689,37340,-10674,-689,240,-10608,-722,372,-1560,-722,36868,-1557,-689,37016,-10650,-545,201,-10536,-545,355,-1489,-545,36850,-1518,-545,37039,-10650,545,201,-10536,545,355,-1489,545,36850,-1518,545,37039,-10674,689,240,-10608,722,372,-1560,722,36868,-1557,689,37016,-11851,-722,498,-10822,-722,243,-11808,-795,670,-10779,-795,415,-2761,-795,37165,-1732,-795,36910,-2718,-722,37337,-1689,-722,37082,-11851,722,498,-10822,722,243,-11808,795,670,-10779,795,415,-2761,795,37165,-1732,795,36910,-2718,722,37337,-1689,722,37082,-11868,-545,427,-11868,545,427,-10839,-545,172,-10839,545,172,-2701,-545,37408,-2701,545,37408,-1672,-545,37153,-1672,545,37153,-12163,-827,486,-12160,-863,652,-11746,-863,2321,-11672,-827,2469,-12207,-665,460,-12239,-665,671,-11825,-665,2341,-11698,-665,2513,-12207,665,460,-12239,665,671,-11825,665,2341,-11698,665,2513,-12163,827,486,-12160,863,652,-11746,863,2321,-11672,827,2469,-10568,-827,91,-10494,-863,239,-10080,-863,1908,-10077,-827,2074,-10542,-665,47,-10415,-665,219,-10001,-665,1889,-10033,-665,2100,-10542,665,47,-10415,665,219,-10001,665,1889,-10033,665,2100,-10568,827,91,-10494,863,239,-10080,863,1908,-10077,827,2074,-12015,-863,412,-10734,-863,94,-11968,-945,604,-10686,-945,286,-11554,-945,2274,-10272,-945,1956,-11506,-863,2466,-10225,-863,2148,-12015,863,412,-10734,863,94,-11968,945,604,-10686,945,286,-11554,945,2274,-10272,945,1956,-11506,863,2466,-10225,863,2148,-12035,-665,332,-12035,665,332,-10754,-665,15,-10754,665,15,-11486,-665,2545,-11486,665,2545,-10205,-665,2228,-10205,665,2228,10674,-689,240,10608,-722,372,1560,-722,36868,1557,-689,37016,10650,-545,201,10536,-545,355,1489,-545,36850,1518,-545,37039,10650,545,201,10536,545,355,1489,545,36850,1518,545,37039,10674,689,240,10608,722,372,1560,722,36868,1557,689,37016,11983,-689,564,11980,-722,712,2932,-722,37208,2866,-689,37340,12022,-545,541,12051,-545,730,3004,-545,37225,2890,-545,37379,12022,545,541,12051,545,730,3004,545,37225,2890,545,37379,11983,689,564,11980,722,712,2932,722,37208,2866,689,37340,10822,-722,243,11851,-722,498,10779,-795,415,11808,-795,670,1732,-795,36910,2761,-795,37165,1689,-722,37082,2718,-722,37337,10822,722,243,11851,722,498,10779,795,415,11808,795,670,1732,795,36910,2761,795,37165,1689,722,37082,2718,722,37337,10839,-545,172,10839,545,172,11868,-545,427,11868,545,427,1672,-545,37153,1672,545,37153,2701,-545,37408,2701,545,37408,10568,-827,91,10494,-863,239,10080,-863,1908,10077,-827,2074,10542,-665,47,10415,-665,219,10001,-665,1889,10033,-665,2100,10542,665,47,10415,665,219,10001,665,1889,10033,665,2100,10568,827,91,10494,863,239,10080,863,1908,10077,827,2074,12163,-827,486,12160,-863,652,11746,-863,2321,11672,-827,2469,12207,-665,460,12239,-665,671,11825,-665,2341,11698,-665,2513,12207,665,460,12239,665,671,11825,665,2341,11698,665,2513,12163,827,486,12160,863,652,11746,863,2321,11672,827,2469,10734,-863,94,12015,-863,412,10686,-945,286,11968,-945,604,10272,-945,1956,11554,-945,2274,10225,-863,2148,11506,-863,2466,10734,863,94,12015,863,412,10686,945,286,11968,945,604,10272,945,1956,11554,945,2274,10225,863,2148,11506,863,2466,10754,-665,15,10754,665,15,12035,-665,332,12035,665,332,10205,-665,2228,10205,665,2228,11486,-665,2545,11486,665,2545,-877,503,4653,-906,474,4780,-906,474,41440,-877,503,41567,-906,630,4624,-970,630,4780,-970,630,41440,-906,630,41596,-906,1890,4624,-970,1890,4780,-970,1890,41440,-906,1890,41596,-877,2017,4653,-906,2046,4780,-906,2046,41440,-877,2017,41567,877,503,4653,906,474,4780,906,474,41440,877,503,41567,906,630,4624,970,630,4780,970,630,41440,906,630,41596,906,1890,4624,970,1890,4780,970,1890,41440,906,1890,41596,877,2017,4653,906,2046,4780,906,2046,41440,877,2017,41567,-750,474,4624,750,474,4624,-750,410,4780,750,410,4780,-750,410,41440,750,410,41440,-750,474,41596,750,474,41596,-750,2046,4624,750,2046,4624,-750,2110,4780,750,2110,4780,-750,2110,41440,750,2110,41440,-750,2046,41596,750,2046,41596,-750,630,4560,-750,1890,4560,750,630,4560,750,1890,4560,-750,630,41660,-750,1890,41660,750,630,41660,750,1890,41660,-10367,798,5763,-10388,777,5855,-10388,777,7565,-10367,798,7657,-10388,890,5742,-10435,890,5855,-10435,890,7565,-10388,890,7678,-10388,2070,5742,-10435,2070,5855,-10435,2070,7565,-10388,2070,7678,-10367,2162,5763,-10388,2183,5855,-10388,2183,7565,-10367,2162,7657,10367,798,5763,10388,777,5855,10388,777,7565,10367,798,7657,10388,890,5742,10435,890,5855,10435,890,7565,10388,890,7678,10388,2070,5742,10435,2070,5855,10435,2070,7565,10388,2070,7678,10367,2162,5763,10388,2183,5855,10388,2183,7565,10367,2162,7657,-10275,777,5742,10275,777,5742,-10275,730,5855,10275,730,5855,-10275,730,7565,10275,730,7565,-10275,777,7678,10275,777,7678,-10275,2183,5742,10275,2183,5742,-10275,2230,5855,10275,2230,5855,-10275,2230,7565,10275,2230,7565,-10275,2183,7678,10275,2183,7678,-10275,890,5695,-10275,2070,5695,10275,890,5695,10275,2070,5695,-10275,890,7725,-10275,2070,7725,10275,890,7725,10275,2070,7725,-4507,738,35448,-4536,709,35575,-4536,709,36825,-4507,738,36952,-4536,865,35419,-4600,865,35575,-4600,865,36825,-4536,865,36981,-4536,2115,35419,-4600,2115,35575,-4600,2115,36825,-4536,2115,36981,-4507,2242,35448,-4536,2271,35575,-4536,2271,36825,-4507,2242,36952,4507,738,35448,4536,709,35575,4536,709,36825,4507,738,36952,4536,865,35419,4600,865,35575,4600,865,36825,4536,865,36981,4536,2115,35419,4600,2115,35575,4600,2115,36825,4536,2115,36981,4507,2242,35448,4536,2271,35575,4536,2271,36825,4507,2242,36952,-4380,709,35419,4380,709,35419,-4380,645,35575,4380,645,35575,-4380,645,36825,4380,645,36825,-4380,709,36981,4380,709,36981,-4380,2271,35419,4380,2271,35419,-4380,2335,35575,4380,2335,35575,-4380,2335,36825,4380,2335,36825,-4380,2271,36981,4380,2271,36981,-4380,865,35355,-4380,2115,35355,4380,865,35355,4380,2115,35355,-4380,865,37045,-4380,2115,37045,4380,865,37045,4380,2115,37045,1020,2170,36300,721,1482,36085,0,1196,35996,-721,1482,36085,-1020,2170,36300,-721,2858,36515,0,3144,36604,721,2858,36515,1020,13290,670,721,12602,455,0,12316,366,-721,12602,455,-1020,13290,670,-721,13978,885,0,14264,974,721,13978,885,-9663,1582,6740,-9700,1620,6613,-9790,1710,6560,-9880,1800,6613,-9917,1838,6740,-9880,1800,6867,-9790,1710,6920,-9700,1620,6867,127,11282,6740,90,11320,6613,0,11410,6560,-90,11500,6613,-127,11538,6740,-90,11500,6867,0,11410,6920,90,11320,6867,9917,1838,6740,9880,1800,6613,9790,1710,6560,9700,1620,6613,9663,1582,6740,9700,1620,6867,9790,1710,6920,9880,1800,6867,127,11538,6740,90,11500,6613,0,11410,6560,-90,11320,6613,-127,11282,6740,-90,11320,6867,0,11410,6920,90,11500,6867,-15084,-6724,11376,-15115,-6755,11515,-15115,-6755,12465,-15084,-6724,12604,-15115,-6585,11345,-15185,-6585,11515,-15185,-6585,12465,-15115,-6585,12635,-15115,205,11345,-15185,205,11515,-15185,205,12465,-15115,205,12635,-15084,344,11376,-15115,375,11515,-15115,375,12465,-15084,344,12604,15084,-6724,11376,15115,-6755,11515,15115,-6755,12465,15084,-6724,12604,15115,-6585,11345,15185,-6585,11515,15185,-6585,12465,15115,-6585,12635,15115,205,11345,15185,205,11515,15185,205,12465,15115,205,12635,15084,344,11376,15115,375,11515,15115,375,12465,15084,344,12604,-14945,-6755,11345,14945,-6755,11345,-14945,-6825,11515,14945,-6825,11515,-14945,-6825,12465,14945,-6825,12465,-14945,-6755,12635,14945,-6755,12635,-14945,375,11345,14945,375,11345,-14945,445,11515,14945,445,11515,-14945,445,12465,14945,445,12465,-14945,375,12635,14945,375,12635,-14945,-6585,11275,-14945,205,11275,14945,-6585,11275,14945,205,11275,-14945,-6585,12705,-14945,205,12705,14945,-6585,12705,14945,205,12705,-15090,-6845,12020,-15116,-6871,12135,-15116,-6871,13125,-15090,-6845,13240,-15116,-6730,11994,-15175,-6730,12135,-15175,-6730,13125,-15116,-6730,13266,-15116,-6510,11994,-15175,-6510,12135,-15175,-6510,13125,-15116,-6510,13266,-15090,-6395,12020,-15116,-6369,12135,-15116,-6369,13125,-15090,-6395,13240,15090,-6845,12020,15116,-6871,12135,15116,-6871,13125,15090,-6845,13240,15116,-6730,11994,15175,-6730,12135,15175,-6730,13125,15116,-6730,13266,15116,-6510,11994,15175,-6510,12135,15175,-6510,13125,15116,-6510,13266,15090,-6395,12020,15116,-6369,12135,15116,-6369,13125,15090,-6395,13240,-14975,-6871,11994,14975,-6871,11994,-14975,-6930,12135,14975,-6930,12135,-14975,-6930,13125,14975,-6930,13125,-14975,-6871,13266,14975,-6871,13266,-14975,-6369,11994,14975,-6369,11994,-14975,-6310,12135,14975,-6310,12135,-14975,-6310,13125,14975,-6310,13125,-14975,-6369,13266,14975,-6369,13266,-14975,-6730,11935,-14975,-6510,11935,14975,-6730,11935,14975,-6510,11935,-14975,-6730,13325,-14975,-6510,13325,14975,-6730,13325,14975,-6510,13325,-3255,-4290,34150,-3272,-4307,34225,-3272,-4307,35235,-3255,-4290,35310,-3272,-4215,34133,-3310,-4215,34225,-3310,-4215,35235,-3272,-4215,35327,-3272,215,34133,-3310,215,34225,-3310,215,35235,-3272,215,35327,-3255,290,34150,-3272,307,34225,-3272,307,35235,-3255,290,35310,3255,-4290,34150,3272,-4307,34225,3272,-4307,35235,3255,-4290,35310,3272,-4215,34133,3310,-4215,34225,3310,-4215,35235,3272,-4215,35327,3272,215,34133,3310,215,34225,3310,215,35235,3272,215,35327,3255,290,34150,3272,307,34225,3272,307,35235,3255,290,35310,-3180,-4307,34133,3180,-4307,34133,-3180,-4345,34225,3180,-4345,34225,-3180,-4345,35235,3180,-4345,35235,-3180,-4307,35327,3180,-4307,35327,-3180,307,34133,3180,307,34133,-3180,345,34225,3180,345,34225,-3180,345,35235,3180,345,35235,-3180,307,35327,3180,307,35327,-3180,-4215,34095,-3180,215,34095,3180,-4215,34095,3180,215,34095,-3180,-4215,35365,-3180,215,35365,3180,-4215,35365,3180,215,35365,-8940,1025,6740,-9018,1025,7030,-9230,1025,7242,-9520,1025,7320,-9810,1025,7242,-10022,1025,7030,-10100,1025,6740,-10022,1025,6450,-9810,1025,6238,-9520,1025,6160,-9230,1025,6238,-9018,1025,6450,-8940,215,6740,-9018,215,7030,-9230,215,7242,-9520,215,7320,-9810,215,7242,-10022,215,7030,-10100,215,6740,-10022,215,6450,-9810,215,6238,-9520,215,6160,-9230,215,6238,-9018,215,6450,10100,1025,6740,10022,1025,7030,9810,1025,7242,9520,1025,7320,9230,1025,7242,9018,1025,7030,8940,1025,6740,9018,1025,6450,9230,1025,6238,9520,1025,6160,9810,1025,6238,10022,1025,6450,10100,215,6740,10022,215,7030,9810,215,7242,9520,215,7320,9230,215,7242,9018,215,7030,8940,215,6740,9018,215,6450,9230,215,6238,9520,215,6160,9810,215,6238,10022,215,6450,580,-4365,34700,502,-4365,34990,290,-4365,35202,0,-4365,35280,-290,-4365,35202,-502,-4365,34990,-580,-4365,34700,-502,-4365,34410,-290,-4365,34198,0,-4365,34120,290,-4365,34198,502,-4365,34410,580,-5175,34700,502,-5175,34990,290,-5175,35202,0,-5175,35280,-290,-5175,35202,-502,-5175,34990,-580,-5175,34700,-502,-5175,34410,-290,-5175,34198,0,-5175,34120,290,-5175,34198,502,-5175,34410,-7840,-6565,12300,-7918,-6565,12590,-8130,-6565,12802,-8420,-6565,12880,-8710,-6565,12802,-8922,-6565,12590,-9000,-6565,12300,-8922,-6565,12010,-8710,-6565,11798,-8420,-6565,11720,-8130,-6565,11798,-7918,-6565,12010,-7840,-7375,12300,-7918,-7375,12590,-8130,-7375,12802,-8420,-7375,12880,-8710,-7375,12802,-8922,-7375,12590,-9000,-7375,12300,-8922,-7375,12010,-8710,-7375,11798,-8420,-7375,11720,-8130,-7375,11798,-7918,-7375,12010,9000,-6565,12300,8922,-6565,12590,8710,-6565,12802,8420,-6565,12880,8130,-6565,12802,7918,-6565,12590,7840,-6565,12300,7918,-6565,12010,8130,-6565,11798,8420,-6565,11720,8710,-6565,11798,8922,-6565,12010,9000,-7375,12300,8922,-7375,12590,8710,-7375,12802,8420,-7375,12880,8130,-7375,12802,7918,-7375,12590,7840,-7375,12300,7918,-7375,12010,8130,-7375,11798,8420,-7375,11720,8710,-7375,11798,8922,-7375,12010,-13314,-2749,12851,-13354,-2789,13030,-13354,-2789,33770,-13314,-2749,33949,-13354,-2570,12811,-13445,-2570,13030,-13445,-2570,33770,-13354,-2570,33989,-13354,-1250,12811,-13445,-1250,13030,-13445,-1250,33770,-13354,-1250,33989,-13314,-1071,12851,-13354,-1031,13030,-13354,-1031,33770,-13314,-1071,33949,13314,-2749,12851,13354,-2789,13030,13354,-2789,33770,13314,-2749,33949,13354,-2570,12811,13445,-2570,13030,13445,-2570,33770,13354,-2570,33989,13354,-1250,12811,13445,-1250,13030,13445,-1250,33770,13354,-1250,33989,13314,-1071,12851,13354,-1031,13030,13354,-1031,33770,13314,-1071,33949,-13135,-2789,12811,13135,-2789,12811,-13135,-2880,13030,13135,-2880,13030,-13135,-2880,33770,13135,-2880,33770,-13135,-2789,33989,13135,-2789,33989,-13135,-1031,12811,13135,-1031,12811,-13135,-940,13030,13135,-940,13030,-13135,-940,33770,13135,-940,33770,-13135,-1031,33989,13135,-1031,33989,-13135,-2570,12720,-13135,-1250,12720,13135,-2570,12720,13135,-1250,12720,-13135,-2570,34080,-13135,-1250,34080,13135,-2570,34080,13135,-1250,34080,-12605,-2990,13580,-12605,-2990,33220,-12605,-2850,13580,-12605,-2850,33220,12605,-2990,13580,12605,-2990,33220,12605,-2850,13580,12605,-2850,33220,9280,-2970,27980,9218,-2970,28614,9033,-2970,29224,8732,-2970,29786,8328,-2970,30278,7836,-2970,30682,7274,-2970,30983,6664,-2970,31168,6030,-2970,31230,5396,-2970,31168,4786,-2970,30983,4224,-2970,30682,3732,-2970,30278,3328,-2970,29786,3027,-2970,29224,2842,-2970,28614,2780,-2970,27980,2842,-2970,27346,3027,-2970,26736,3328,-2970,26174,3732,-2970,25682,4224,-2970,25278,4786,-2970,24977,5396,-2970,24792,6030,-2970,24730,6664,-2970,24792,7274,-2970,24977,7836,-2970,25278,8328,-2970,25682,8732,-2970,26174,9033,-2970,26736,9218,-2970,27346,9280,-3090,27980,9218,-3090,28614,9033,-3090,29224,8732,-3090,29786,8328,-3090,30278,7836,-3090,30682,7274,-3090,30983,6664,-3090,31168,6030,-3090,31230,5396,-3090,31168,4786,-3090,30983,4224,-3090,30682,3732,-3090,30278,3328,-3090,29786,3027,-3090,29224,2842,-3090,28614,2780,-3090,27980,2842,-3090,27346,3027,-3090,26736,3328,-3090,26174,3732,-3090,25682,4224,-3090,25278,4786,-3090,24977,5396,-3090,24792,6030,-3090,24730,6664,-3090,24792,7274,-3090,24977,7836,-3090,25278,8328,-3090,25682,8732,-3090,26174,9033,-3090,26736,9218,-3090,27346,-1490,-3070,29340,-1678,-3070,29467,-2223,-3070,29581,-3073,-3070,29672,-4143,-3070,29730,-5330,-3070,29750,-6517,-3070,29730,-7587,-3070,29672,-8437,-3070,29581,-8982,-3070,29467,-9170,-3070,29340,-8982,-3070,29213,-8437,-3070,29099,-7587,-3070,29008,-6517,-3070,28950,-5330,-3070,28930,-4143,-3070,28950,-3073,-3070,29008,-2223,-3070,29099,-1678,-3070,29213,-1490,-3170,29340,-1678,-3170,29467,-2223,-3170,29581,-3073,-3170,29672,-4143,-3170,29730,-5330,-3170,29750,-6517,-3170,29730,-7587,-3170,29672,-8437,-3170,29581,-8982,-3170,29467,-9170,-3170,29340,-8982,-3170,29213,-8437,-3170,29099,-7587,-3170,29008,-6517,-3170,28950,-5330,-3170,28930,-4143,-3170,28950,-3073,-3170,29008,-2223,-3170,29099,-1678,-3170,29213,-6305,-3070,30140,-6372,-3070,30267,-6568,-3070,30381,-6872,-3070,30472,-7255,-3070,30530,-7680,-3070,30550,-8105,-3070,30530,-8488,-3070,30472,-8792,-3070,30381,-8988,-3070,30267,-9055,-3070,30140,-8988,-3070,30013,-8792,-3070,29899,-8488,-3070,29808,-8105,-3070,29750,-7680,-3070,29730,-7255,-3070,29750,-6872,-3070,29808,-6568,-3070,29899,-6372,-3070,30013,-6305,-3170,30140,-6372,-3170,30267,-6568,-3170,30381,-6872,-3170,30472,-7255,-3170,30530,-7680,-3170,30550,-8105,-3170,30530,-8488,-3170,30472,-8792,-3170,30381,-8988,-3170,30267,-9055,-3170,30140,-8988,-3170,30013,-8792,-3170,29899,-8488,-3170,29808,-8105,-3170,29750,-7680,-3170,29730,-7255,-3170,29750,-6872,-3170,29808,-6568,-3170,29899,-6372,-3170,30013,11030,-3070,25990,10798,-3070,26117,10125,-3070,26231,9076,-3070,26322,7755,-3070,26380,6290,-3070,26400,4825,-3070,26380,3504,-3070,26322,2455,-3070,26231,1782,-3070,26117,1550,-3070,25990,1782,-3070,25863,2455,-3070,25749,3504,-3070,25658,4825,-3070,25600,6290,-3070,25580,7755,-3070,25600,9076,-3070,25658,10125,-3070,25749,10798,-3070,25863,11030,-3170,25990,10798,-3170,26117,10125,-3170,26231,9076,-3170,26322,7755,-3170,26380,6290,-3170,26400,4825,-3170,26380,3504,-3170,26322,2455,-3170,26231,1782,-3170,26117,1550,-3170,25990,1782,-3170,25863,2455,-3170,25749,3504,-3170,25658,4825,-3170,25600,6290,-3170,25580,7755,-3170,25600,9076,-3170,25658,10125,-3170,25749,10798,-3170,25863,10575,-3070,26760,10496,-3070,26887,10268,-3070,27001,9913,-3070,27092,9466,-3070,27150,8970,-3070,27170,8474,-3070,27150,8027,-3070,27092,7672,-3070,27001,7444,-3070,26887,7365,-3070,26760,7444,-3070,26633,7672,-3070,26519,8027,-3070,26428,8474,-3070,26370,8970,-3070,26350,9466,-3070,26370,9913,-3070,26428,10268,-3070,26519,10496,-3070,26633,10575,-3170,26760,10496,-3170,26887,10268,-3170,27001,9913,-3170,27092,9466,-3170,27150,8970,-3170,27170,8474,-3170,27150,8027,-3170,27092,7672,-3170,27001,7444,-3170,26887,7365,-3170,26760,7444,-3170,26633,7672,-3170,26519,8027,-3170,26428,8474,-3170,26370,8970,-3170,26350,9466,-3170,26370,9913,-3170,26428,10268,-3170,26519,10496,-3170,26633,-2160,-3190,26900,-12590,-3190,21720,8580,-3190,21720,-2160,-3210,26900,-12590,-3210,21720,-4090,-3210,21720,8510,-3230,25540,2700,-3230,21720,12600,-3230,21720,8510,-3250,25540,2700,-3250,21720,6580,-3250,21720,-8440,-3270,28300,-12600,-3270,21720,1200,-3270,21720,-8440,-3290,28300,-12600,-3290,21720,-10370,-3290,21720,12640,-3310,24820,5420,-3310,21720,12600,-3310,21720,12640,-3330,24820,5420,-3330,21720,10710,-3330,21720,-12605,-3470,13575,-12605,-3470,21805,-12605,-3350,13575,-12605,-3350,21805,12605,-3470,13575,12605,-3470,21805,12605,-3350,13575,12605,-3350,21805,-12255,-3570,19310,-12255,-3570,19530,-12255,-3490,19310,-12255,-3490,19530,-7245,-3570,19310,-7245,-3570,19530,-7245,-3490,19310,-7245,-3490,19530,3665,-3570,20960,3665,-3570,21180,3665,-3490,20960,3665,-3490,21180,7875,-3570,20960,7875,-3570,21180,7875,-3490,20960,7875,-3490,21180,4570,-3570,20250,4570,-3570,20470,4570,-3490,20250,4570,-3490,20470,7710,-3570,20250,7710,-3570,20470,7710,-3490,20250,7710,-3490,20470,5320,-3570,19660,5320,-3570,19880,5320,-3490,19660,5320,-3490,19880,6860,-3570,19660,6860,-3570,19880,6860,-3490,19660,6860,-3490,19880,6685,-3570,15790,6685,-3570,16010,6685,-3490,15790,6685,-3490,16010,10975,-3570,15790,10975,-3570,16010,10975,-3490,15790,10975,-3490,16010,-4310,-3570,15340,-4310,-3570,15560,-4310,-3490,15340,-4310,-3490,15560,1310,-3570,15340,1310,-3570,15560,1310,-3490,15340,1310,-3490,15560,-8195,-3570,16400,-8195,-3570,16620,-8195,-3490,16400,-8195,-3490,16620,-5465,-3570,16400,-5465,-3570,16620,-5465,-3490,16400,-5465,-3490,16620,-150,-3570,18390,-150,-3570,18610,-150,-3490,18390,-150,-3490,18610,2530,-3570,18390,2530,-3570,18610,2530,-3490,18390,2530,-3490,18610,-1440,-3510,29750,-1403,-3478,29818,-1387,-3400,29846,-1403,-3322,29818,-1440,-3290,29750,-1477,-3322,29682,-1493,-3400,29654,-1477,-3478,29682,-2350,-3510,30250,-2313,-3478,30318,-2297,-3400,30346,-2313,-3322,30318,-2350,-3290,30250,-2387,-3322,30182,-2403,-3400,30154,-2387,-3478,30182,-1440,-3510,29750,-1403,-3478,29682,-1387,-3400,29654,-1403,-3322,29682,-1440,-3290,29750,-1477,-3322,29818,-1493,-3400,29846,-1477,-3478,29818,-530,-3510,30250,-493,-3478,30182,-477,-3400,30154,-493,-3322,30182,-530,-3290,30250,-567,-3322,30318,-583,-3400,30346,-567,-3478,30318,1030,-3510,30800,1067,-3478,30868,1083,-3400,30896,1067,-3322,30868,1030,-3290,30800,993,-3322,30732,977,-3400,30704,993,-3478,30732,120,-3510,31300,157,-3478,31368,173,-3400,31396,157,-3322,31368,120,-3290,31300,83,-3322,31232,67,-3400,31204,83,-3478,31232,1030,-3510,30800,1067,-3478,30732,1083,-3400,30704,1067,-3322,30732,1030,-3290,30800,993,-3322,30868,977,-3400,30896,993,-3478,30868,1940,-3510,31300,1977,-3478,31232,1993,-3400,31204,1977,-3322,31232,1940,-3290,31300,1903,-3322,31368,1887,-3400,31396,1903,-3478,31368,1700,-3510,28920,1737,-3478,28988,1753,-3400,29016,1737,-3322,28988,1700,-3290,28920,1663,-3322,28852,1647,-3400,28824,1663,-3478,28852,790,-3510,29420,827,-3478,29488,843,-3400,29516,827,-3322,29488,790,-3290,29420,753,-3322,29352,737,-3400,29324,753,-3478,29352,1700,-3510,28920,1737,-3478,28852,1753,-3400,28824,1737,-3322,28852,1700,-3290,28920,1663,-3322,28988,1647,-3400,29016,1663,-3478,28988,2610,-3510,29420,2647,-3478,29352,2663,-3400,29324,2647,-3322,29352,2610,-3290,29420,2573,-3322,29488,2557,-3400,29516,2573,-3478,29488,-4900,-3600,18800,-4900,-3600,23730,-7720,-3600,18800,-4610,-3600,18800,-2410,-3600,18800,-4610,-3600,22720,-8050,-3690,18005,-8050,-3690,18595,-8050,-3510,18005,-8050,-3510,18595,-1930,-3690,18005,-1930,-3690,18595,-1930,-3510,18005,-1930,-3510,18595,-4100,-7115,10810,-4238,-7115,11597,-4647,-7115,12345,-5304,-7115,13016,-6178,-7115,13576,-7225,-7115,13998,-8392,-7115,14260,-9620,-7115,14348,-10848,-7115,14260,-12015,-7115,13998,-13062,-7115,13576,-13936,-7115,13016,-14593,-7115,12345,-15002,-7115,11597,-15140,-7115,10810,-15002,-7115,10023,-14593,-7115,9275,-13936,-7115,8604,-13062,-7115,8044,-12015,-7115,7622,-10848,-7115,7360,-9620,-7115,7272,-8392,-7115,7360,-7225,-7115,7622,-6178,-7115,8044,-5304,-7115,8604,-4647,-7115,9275,-4238,-7115,10023,-4100,-7925,10810,-4238,-7925,11597,-4647,-7925,12345,-5304,-7925,13016,-6178,-7925,13576,-7225,-7925,13998,-8392,-7925,14260,-9620,-7925,14348,-10848,-7925,14260,-12015,-7925,13998,-13062,-7925,13576,-13936,-7925,13016,-14593,-7925,12345,-15002,-7925,11597,-15140,-7925,10810,-15002,-7925,10023,-14593,-7925,9275,-13936,-7925,8604,-13062,-7925,8044,-12015,-7925,7622,-10848,-7925,7360,-9620,-7925,7272,-8392,-7925,7360,-7225,-7925,7622,-6178,-7925,8044,-5304,-7925,8604,-4647,-7925,9275,-4238,-7925,10023,-4860,-7835,10810,-5020,-7835,11166,-5440,-7835,11387,-5960,-7835,11387,-6380,-7835,11166,-6540,-7835,10810,-6380,-7835,10454,-5960,-7835,10233,-5440,-7835,10233,-5020,-7835,10454,-4860,-8585,10810,-5020,-8585,11166,-5440,-8585,11387,-5960,-8585,11387,-6380,-8585,11166,-6540,-8585,10810,-6380,-8585,10454,-5960,-8585,10233,-5440,-8585,10233,-5020,-8585,10454,-6864,-7835,12764,-7024,-7835,13121,-7444,-7835,13341,-7963,-7835,13341,-8383,-7835,13121,-8544,-7835,12764,-8383,-7835,12408,-7963,-7835,12187,-7444,-7835,12187,-7024,-7835,12408,-6864,-8585,12764,-7024,-8585,13121,-7444,-8585,13341,-7963,-8585,13341,-8383,-8585,13121,-8544,-8585,12764,-8383,-8585,12408,-7963,-8585,12187,-7444,-8585,12187,-7024,-8585,12408,-10826,-7835,12721,-10987,-7835,13077,-11407,-7835,13297,-11926,-7835,13297,-12346,-7835,13077,-12506,-7835,12721,-12346,-7835,12364,-11926,-7835,12144,-11407,-7835,12144,-10987,-7835,12364,-10826,-8585,12721,-10987,-8585,13077,-11407,-8585,13297,-11926,-8585,13297,-12346,-8585,13077,-12506,-8585,12721,-12346,-8585,12364,-11926,-8585,12144,-11407,-8585,12144,-10987,-8585,12364,-12697,-7835,10724,-12858,-7835,11080,-13278,-7835,11301,-13797,-7835,11301,-14217,-7835,11080,-14377,-7835,10724,-14217,-7835,10368,-13797,-7835,10147,-13278,-7835,10147,-12858,-7835,10368,-12697,-8585,10724,-12858,-8585,11080,-13278,-8585,11301,-13797,-8585,11301,-14217,-8585,11080,-14377,-8585,10724,-14217,-8585,10368,-13797,-8585,10147,-13278,-8585,10147,-12858,-8585,10368,-10564,-7835,8815,-10724,-7835,9172,-11144,-7835,9392,-11663,-7835,9392,-12083,-7835,9172,-12244,-7835,8815,-12083,-7835,8459,-11663,-7835,8239,-11144,-7835,8239,-10724,-7835,8459,-10564,-8585,8815,-10724,-8585,9172,-11144,-8585,9392,-11663,-8585,9392,-12083,-8585,9172,-12244,-8585,8815,-12083,-8585,8459,-11663,-8585,8239,-11144,-8585,8239,-10724,-8585,8459,-6790,-8035,9170,-6909,-8035,9489,-7235,-8035,9723,-7680,-8035,9808,-8125,-8035,9723,-8451,-8035,9489,-8570,-8035,9170,-8451,-8035,8851,-8125,-8035,8617,-7680,-8035,8532,-7235,-8035,8617,-6909,-8035,8851,-6790,-8165,9170,-6909,-8165,9489,-7235,-8165,9723,-7680,-8165,9808,-8125,-8165,9723,-8451,-8165,9489,-8570,-8165,9170,-8451,-8165,8851,-8125,-8165,8617,-7680,-8165,8532,-7235,-8165,8617,-6909,-8165,8851,14590,-4780,12715,14526,-4293,12715,14338,-3840,12715,14039,-3451,12715,13650,-3152,12715,13197,-2964,12715,12710,-2900,12715,12223,-2964,12715,11770,-3152,12715,11381,-3451,12715,11082,-3840,12715,10894,-4293,12715,10830,-4780,12715,10894,-5267,12715,11082,-5720,12715,11381,-6109,12715,11770,-6408,12715,12223,-6596,12715,12710,-6660,12715,13197,-6596,12715,13650,-6408,12715,14039,-6109,12715,14338,-5720,12715,14526,-5267,12715,14590,-4780,17745,14526,-4293,17745,14338,-3840,17745,14039,-3451,17745,13650,-3152,17745,13197,-2964,17745,12710,-2900,17745,12223,-2964,17745,11770,-3152,17745,11381,-3451,17745,11082,-3840,17745,10894,-4293,17745,10830,-4780,17745,10894,-5267,17745,11082,-5720,17745,11381,-6109,17745,11770,-6408,17745,12223,-6596,17745,12710,-6660,17745,13197,-6596,17745,13650,-6408,17745,14039,-6109,17745,14338,-5720,17745,14526,-5267,17745,14780,-4780,17410,14709,-4244,17410,14503,-3745,17410,14174,-3316,17410,13745,-2987,17410,13246,-2781,17410,12710,-2710,17410,12174,-2781,17410,11675,-2987,17410,11246,-3316,17410,10917,-3745,17410,10711,-4244,17410,10640,-4780,17410,10711,-5316,17410,10917,-5815,17410,11246,-6244,17410,11675,-6573,17410,12174,-6779,17410,12710,-6850,17410,13246,-6779,17410,13745,-6573,17410,14174,-6244,17410,14503,-5815,17410,14709,-5316,17410,14780,-4780,17810,14709,-4244,17810,14503,-3745,17810,14174,-3316,17810,13745,-2987,17810,13246,-2781,17810,12710,-2710,17810,12174,-2781,17810,11675,-2987,17810,11246,-3316,17810,10917,-3745,17810,10711,-4244,17810,10640,-4780,17810,10711,-5316,17810,10917,-5815,17810,11246,-6244,17810,11675,-6573,17810,12174,-6779,17810,12710,-6850,17810,13246,-6779,17810,13745,-6573,17810,14174,-6244,17810,14503,-5815,17810,14709,-5316,17810,12095,-4670,17783,12029,-4500,17759,11870,-4430,17700,11711,-4500,17641,11645,-4670,17617,11711,-4840,17641,11870,-4910,17700,12029,-4840,17759,10575,-4670,21902,10509,-4500,21877,10350,-4430,21819,10191,-4500,21760,10125,-4670,21735,10191,-4840,21760,10350,-4910,21819,10509,-4840,21877,10967,-4670,21215,10901,-4453,21190,10728,-4318,21126,10513,-4318,21047,10339,-4453,20983,10273,-4670,20959,10339,-4887,20983,10513,-5022,21047,10728,-5022,21126,10901,-4887,21190,10782,-4670,21978,10699,-4400,21947,10484,-4233,21868,10217,-4233,21769,10001,-4400,21690,9919,-4670,21659,10001,-4940,21690,10217,-5107,21769,10484,-5107,21868,10699,-4940,21947,10735,-4670,21960,10661,-4429,21933,10469,-4280,21862,10231,-4280,21775,10039,-4429,21704,9966,-4670,21677,10039,-4911,21704,10231,-5060,21775,10469,-5060,21862,10661,-4911,21933,10513,-4670,22763,10427,-4388,22732,10202,-4213,22649,9924,-4213,22546,9699,-4388,22463,9613,-4670,22431,9699,-4952,22463,9924,-5127,22546,10202,-5127,22649,10427,-4952,22732,9825,-4670,23501,9809,-4617,23495,9767,-4584,23479,9715,-4584,23460,9673,-4617,23445,9657,-4670,23439,9673,-4723,23445,9715,-4756,23460,9767,-4756,23479,9809,-4723,23495,12950,-4530,17700,12880,-4360,17700,12710,-4290,17700,12540,-4360,17700,12470,-4530,17700,12540,-4700,17700,12710,-4770,17700,12880,-4700,17700,12950,-4530,23590,12880,-4360,23590,12710,-4290,23590,12540,-4360,23590,12470,-4530,23590,12540,-4700,23590,12710,-4770,23590,12880,-4700,23590,13080,-4530,22810,13009,-4313,22810,12824,-4178,22810,12596,-4178,22810,12411,-4313,22810,12340,-4530,22810,12411,-4747,22810,12596,-4882,22810,12824,-4882,22810,13009,-4747,22810,13170,-4530,23590,13082,-4260,23590,12852,-4093,23590,12568,-4093,23590,12338,-4260,23590,12250,-4530,23590,12338,-4800,23590,12568,-4967,23590,12852,-4967,23590,13082,-4800,23590,13120,-4530,23590,13042,-4289,23590,12837,-4140,23590,12583,-4140,23590,12378,-4289,23590,12300,-4530,23590,12378,-4771,23590,12583,-4920,23590,12837,-4920,23590,13042,-4771,23590,13190,-4530,24420,13098,-4248,24420,12858,-4073,24420,12562,-4073,24420,12322,-4248,24420,12230,-4530,24420,12322,-4812,24420,12562,-4987,24420,12858,-4987,24420,13098,-4812,24420,12800,-4530,25350,12783,-4477,25350,12738,-4444,25350,12682,-4444,25350,12637,-4477,25350,12620,-4530,25350,12637,-4583,25350,12682,-4616,25350,12738,-4616,25350,12783,-4583,25350,13775,-4390,17617,13709,-4220,17641,13550,-4150,17700,13391,-4220,17759,13325,-4390,17783,13391,-4560,17759,13550,-4630,17700,13709,-4560,17641,15510,-4390,22317,15444,-4220,22341,15284,-4150,22400,15125,-4220,22459,15059,-4390,22483,15125,-4560,22459,15284,-4630,22400,15444,-4560,22341,15361,-4390,21540,15295,-4173,21565,15122,-4038,21629,14907,-4038,21708,14734,-4173,21772,14667,-4390,21797,14734,-4607,21772,14907,-4742,21708,15122,-4742,21629,15295,-4607,21565,15716,-4390,22241,15634,-4120,22271,15418,-3953,22351,15151,-3953,22449,14935,-4120,22529,14853,-4390,22559,14935,-4660,22529,15151,-4827,22449,15418,-4827,22351,15634,-4660,22271,15669,-4390,22258,15596,-4149,22285,15403,-4000,22356,15166,-4000,22444,14973,-4149,22515,14900,-4390,22542,14973,-4631,22515,15166,-4780,22444,15403,-4780,22356,15596,-4631,22285,16022,-4390,23013,15936,-4108,23044,15711,-3933,23128,15433,-3933,23230,15207,-4108,23313,15121,-4390,23345,15207,-4672,23313,15433,-4847,23230,15711,-4847,23128,15936,-4672,23044,15978,-4390,24020,15962,-4337,24026,15920,-4304,24042,15868,-4304,24061,15825,-4337,24077,15809,-4390,24083,15825,-4443,24077,15868,-4476,24061,15920,-4476,24042,15962,-4443,24026],[12,4,1,5,4,0,12,4,2,6,5,1,12,4,3,7,6,2,12,4,5,9,8,4,12,4,6,10,9,5,12,4,7,11,10,6,12,4,9,13,12,8,12,4,10,14,13,9,12,4,11,15,14,10,12,4,16,20,21,17,12,4,17,21,22,18,12,4,18,22,23,19,12,4,20,24,25,21,12,4,21,25,26,22,12,4,22,26,27,23,12,4,24,28,29,25,12,4,25,29,30,26,12,4,26,30,31,27,12,4,32,34,1,0,12,4,33,35,34,32,12,4,16,17,35,33,12,4,34,36,2,1,12,4,35,37,36,34,12,4,17,18,37,35,12,4,36,38,3,2,12,4,37,39,38,36,12,4,18,19,39,37,12,4,12,13,42,40,12,4,40,42,43,41,12,4,41,43,29,28,12,4,13,14,44,42,12,4,42,44,45,43,12,4,43,45,30,29,12,4,14,15,46,44,12,4,44,46,47,45,12,4,45,47,31,30,12,4,4,48,32,0,12,4,8,49,48,4,12,4,12,40,49,8,12,4,48,50,33,32,12,4,49,51,50,48,12,4,40,41,51,49,12,4,50,20,16,33,12,4,51,24,20,50,12,4,41,28,24,51,12,4,3,38,52,7,12,4,7,52,53,11,12,4,11,53,46,15,12,4,38,39,54,52,12,4,52,54,55,53,12,4,53,55,47,46,12,4,39,19,23,54,12,4,54,23,27,55,12,4,55,27,31,47,2,4,57,61,60,56,2,4,58,62,61,57,2,4,59,63,62,58,2,4,61,65,64,60,2,4,62,66,65,61,2,4,63,67,66,62,2,4,65,69,68,64,2,4,66,70,69,65,2,4,67,71,70,66,2,4,72,76,77,73,2,4,73,77,78,74,2,4,74,78,79,75,2,4,76,80,81,77,2,4,77,81,82,78,2,4,78,82,83,79,2,4,80,84,85,81,2,4,81,85,86,82,2,4,82,86,87,83,2,4,88,90,57,56,2,4,89,91,90,88,2,4,72,73,91,89,2,4,90,92,58,57,2,4,91,93,92,90,2,4,73,74,93,91,2,4,92,94,59,58,2,4,93,95,94,92,2,4,74,75,95,93,2,4,68,69,98,96,2,4,96,98,99,97,2,4,97,99,85,84,2,4,69,70,100,98,2,4,98,100,101,99,2,4,99,101,86,85,2,4,70,71,102,100,2,4,100,102,103,101,2,4,101,103,87,86,2,4,60,104,88,56,2,4,64,105,104,60,2,4,68,96,105,64,2,4,104,106,89,88,2,4,105,107,106,104,2,4,96,97,107,105,2,4,106,76,72,89,2,4,107,80,76,106,2,4,97,84,80,107,2,4,59,94,108,63,2,4,63,108,109,67,2,4,67,109,102,71,2,4,94,95,110,108,2,4,108,110,111,109,2,4,109,111,103,102,2,4,95,75,79,110,2,4,110,79,83,111,2,4,111,83,87,103,12,4,113,117,116,112,12,4,114,118,117,113,12,4,115,119,118,114,12,4,117,121,120,116,12,4,118,122,121,117,12,4,119,123,122,118,12,4,121,125,124,120,12,4,122,126,125,121,12,4,123,127,126,122,12,4,128,132,133,129,12,4,129,133,134,130,12,4,130,134,135,131,12,4,132,136,137,133,12,4,133,137,138,134,12,4,134,138,139,135,12,4,136,140,141,137,12,4,137,141,142,138,12,4,138,142,143,139,12,4,144,146,113,112,12,4,145,147,146,144,12,4,128,129,147,145,12,4,146,148,114,113,12,4,147,149,148,146,12,4,129,130,149,147,12,4,148,150,115,114,12,4,149,151,150,148,12,4,130,131,151,149,12,4,124,125,154,152,12,4,152,154,155,153,12,4,153,155,141,140,12,4,125,126,156,154,12,4,154,156,157,155,12,4,155,157,142,141,12,4,126,127,158,156,12,4,156,158,159,157,12,4,157,159,143,142,12,4,116,160,144,112,12,4,120,161,160,116,12,4,124,152,161,120,12,4,160,162,145,144,12,4,161,163,162,160,12,4,152,153,163,161,12,4,162,132,128,145,12,4,163,136,132,162,12,4,153,140,136,163,12,4,115,150,164,119,12,4,119,164,165,123,12,4,123,165,158,127,12,4,150,151,166,164,12,4,164,166,167,165,12,4,165,167,159,158,12,4,151,131,135,166,12,4,166,135,139,167,12,4,167,139,143,159,2,4,169,173,172,168,2,4,170,174,173,169,2,4,171,175,174,170,2,4,173,177,176,172,2,4,174,178,177,173,2,4,175,179,178,174,2,4,177,181,180,176,2,4,178,182,181,177,2,4,179,183,182,178,2,4,184,188,189,185,2,4,185,189,190,186,2,4,186,190,191,187,2,4,188,192,193,189,2,4,189,193,194,190,2,4,190,194,195,191,2,4,192,196,197,193,2,4,193,197,198,194,2,4,194,198,199,195,2,4,200,202,169,168,2,4,201,203,202,200,2,4,184,185,203,201,2,4,202,204,170,169,2,4,203,205,204,202,2,4,185,186,205,203,2,4,204,206,171,170,2,4,205,207,206,204,2,4,186,187,207,205,2,4,180,181,210,208,2,4,208,210,211,209,2,4,209,211,197,196,2,4,181,182,212,210,2,4,210,212,213,211,2,4,211,213,198,197,2,4,182,183,214,212,2,4,212,214,215,213,2,4,213,215,199,198,2,4,172,216,200,168,2,4,176,217,216,172,2,4,180,208,217,176,2,4,216,218,201,200,2,4,217,219,218,216,2,4,208,209,219,217,2,4,218,188,184,201,2,4,219,192,188,218,2,4,209,196,192,219,2,4,171,206,220,175,2,4,175,220,221,179,2,4,179,221,214,183,2,4,206,207,222,220,2,4,220,222,223,221,2,4,221,223,215,214,2,4,207,187,191,222,2,4,222,191,195,223,2,4,223,195,199,215,13,4,225,229,228,224,13,4,226,230,229,225,13,4,227,231,230,226,13,4,229,233,232,228,13,4,230,234,233,229,13,4,231,235,234,230,13,4,233,237,236,232,13,4,234,238,237,233,13,4,235,239,238,234,13,4,240,244,245,241,13,4,241,245,246,242,13,4,242,246,247,243,13,4,244,248,249,245,13,4,245,249,250,246,13,4,246,250,251,247,13,4,248,252,253,249,13,4,249,253,254,250,13,4,250,254,255,251,13,4,256,258,225,224,13,4,257,259,258,256,13,4,240,241,259,257,13,4,258,260,226,225,13,4,259,261,260,258,13,4,241,242,261,259,13,4,260,262,227,226,13,4,261,263,262,260,13,4,242,243,263,261,13,4,236,237,266,264,13,4,264,266,267,265,13,4,265,267,253,252,13,4,237,238,268,266,13,4,266,268,269,267,13,4,267,269,254,253,13,4,238,239,270,268,13,4,268,270,271,269,13,4,269,271,255,254,13,4,228,272,256,224,13,4,232,273,272,228,13,4,236,264,273,232,13,4,272,274,257,256,13,4,273,275,274,272,13,4,264,265,275,273,13,4,274,244,240,257,13,4,275,248,244,274,13,4,265,252,248,275,13,4,227,262,276,231,13,4,231,276,277,235,13,4,235,277,270,239,13,4,262,263,278,276,13,4,276,278,279,277,13,4,277,279,271,270,13,4,263,243,247,278,13,4,278,247,251,279,13,4,279,251,255,271,12,4,281,285,284,280,12,4,282,286,285,281,12,4,283,287,286,282,12,4,285,289,288,284,12,4,286,290,289,285,12,4,287,291,290,286,12,4,289,293,292,288,12,4,290,294,293,289,12,4,291,295,294,290,12,4,296,300,301,297,12,4,297,301,302,298,12,4,298,302,303,299,12,4,300,304,305,301,12,4,301,305,306,302,12,4,302,306,307,303,12,4,304,308,309,305,12,4,305,309,310,306,12,4,306,310,311,307,12,4,312,314,281,280,12,4,313,315,314,312,12,4,296,297,315,313,12,4,314,316,282,281,12,4,315,317,316,314,12,4,297,298,317,315,12,4,316,318,283,282,12,4,317,319,318,316,12,4,298,299,319,317,12,4,292,293,322,320,12,4,320,322,323,321,12,4,321,323,309,308,12,4,293,294,324,322,12,4,322,324,325,323,12,4,323,325,310,309,12,4,294,295,326,324,12,4,324,326,327,325,12,4,325,327,311,310,12,4,284,328,312,280,12,4,288,329,328,284,12,4,292,320,329,288,12,4,328,330,313,312,12,4,329,331,330,328,12,4,320,321,331,329,12,4,330,300,296,313,12,4,331,304,300,330,12,4,321,308,304,331,12,4,283,318,332,287,12,4,287,332,333,291,12,4,291,333,326,295,12,4,318,319,334,332,12,4,332,334,335,333,12,4,333,335,327,326,12,4,319,299,303,334,12,4,334,303,307,335,12,4,335,307,311,327,12,4,337,341,340,336,12,4,338,342,341,337,12,4,339,343,342,338,12,4,341,345,344,340,12,4,342,346,345,341,12,4,343,347,346,342,12,4,345,349,348,344,12,4,346,350,349,345,12,4,347,351,350,346,12,4,352,356,357,353,12,4,353,357,358,354,12,4,354,358,359,355,12,4,356,360,361,357,12,4,357,361,362,358,12,4,358,362,363,359,12,4,360,364,365,361,12,4,361,365,366,362,12,4,362,366,367,363,12,4,368,370,337,336,12,4,369,371,370,368,12,4,352,353,371,369,12,4,370,372,338,337,12,4,371,373,372,370,12,4,353,354,373,371,12,4,372,374,339,338,12,4,373,375,374,372,12,4,354,355,375,373,12,4,348,349,378,376,12,4,376,378,379,377,12,4,377,379,365,364,12,4,349,350,380,378,12,4,378,380,381,379,12,4,379,381,366,365,12,4,350,351,382,380,12,4,380,382,383,381,12,4,381,383,367,366,12,4,340,384,368,336,12,4,344,385,384,340,12,4,348,376,385,344,12,4,384,386,369,368,12,4,385,387,386,384,12,4,376,377,387,385,12,4,386,356,352,369,12,4,387,360,356,386,12,4,377,364,360,387,12,4,339,374,388,343,12,4,343,388,389,347,12,4,347,389,382,351,12,4,374,375,390,388,12,4,388,390,391,389,12,4,389,391,383,382,12,4,375,355,359,390,12,4,390,359,363,391,12,4,391,363,367,383,12,4,392,393,401,400,12,4,393,394,402,401,12,4,394,395,403,402,12,4,395,396,404,403,12,4,396,397,405,404,12,4,397,398,406,405,12,4,398,399,407,406,12,4,399,392,400,407,12,8,399,398,397,396,395,394,393,392,12,8,400,401,402,403,404,405,406,407,2,4,408,409,417,416,2,4,409,410,418,417,2,4,410,411,419,418,2,4,411,412,420,419,2,4,412,413,421,420,2,4,413,414,422,421,2,4,414,415,423,422,2,4,415,408,416,423,2,8,415,414,413,412,411,410,409,408,2,8,416,417,418,419,420,421,422,423,2,4,424,425,433,432,2,4,425,426,434,433,2,4,426,427,435,434,2,4,427,428,436,435,2,4,428,429,437,436,2,4,429,430,438,437,2,4,430,431,439,438,2,4,431,424,432,439,2,8,431,430,429,428,427,426,425,424,2,8,432,433,434,435,436,437,438,439,13,4,441,445,444,440,13,4,442,446,445,441,13,4,443,447,446,442,13,4,445,449,448,444,13,4,446,450,449,445,13,4,447,451,450,446,13,4,449,453,452,448,13,4,450,454,453,449,13,4,451,455,454,450,13,4,456,460,461,457,13,4,457,461,462,458,13,4,458,462,463,459,13,4,460,464,465,461,13,4,461,465,466,462,13,4,462,466,467,463,13,4,464,468,469,465,13,4,465,469,470,466,13,4,466,470,471,467,13,4,472,474,441,440,13,4,473,475,474,472,13,4,456,457,475,473,13,4,474,476,442,441,13,4,475,477,476,474,13,4,457,458,477,475,13,4,476,478,443,442,13,4,477,479,478,476,13,4,458,459,479,477,13,4,452,453,482,480,13,4,480,482,483,481,13,4,481,483,469,468,13,4,453,454,484,482,13,4,482,484,485,483,13,4,483,485,470,469,13,4,454,455,486,484,13,4,484,486,487,485,13,4,485,487,471,470,13,4,444,488,472,440,13,4,448,489,488,444,13,4,452,480,489,448,13,4,488,490,473,472,13,4,489,491,490,488,13,4,480,481,491,489,13,4,490,460,456,473,13,4,491,464,460,490,13,4,481,468,464,491,13,4,443,478,492,447,13,4,447,492,493,451,13,4,451,493,486,455,13,4,478,479,494,492,13,4,492,494,495,493,13,4,493,495,487,486,13,4,479,459,463,494,13,4,494,463,467,495,13,4,495,467,471,487,12,4,497,501,500,496,12,4,498,502,501,497,12,4,499,503,502,498,12,4,501,505,504,500,12,4,502,506,505,501,12,4,503,507,506,502,12,4,505,509,508,504,12,4,506,510,509,505,12,4,507,511,510,506,12,4,512,516,517,513,12,4,513,517,518,514,12,4,514,518,519,515,12,4,516,520,521,517,12,4,517,521,522,518,12,4,518,522,523,519,12,4,520,524,525,521,12,4,521,525,526,522,12,4,522,526,527,523,12,4,528,530,497,496,12,4,529,531,530,528,12,4,512,513,531,529,12,4,530,532,498,497,12,4,531,533,532,530,12,4,513,514,533,531,12,4,532,534,499,498,12,4,533,535,534,532,12,4,514,515,535,533,12,4,508,509,538,536,12,4,536,538,539,537,12,4,537,539,525,524,12,4,509,510,540,538,12,4,538,540,541,539,12,4,539,541,526,525,12,4,510,511,542,540,12,4,540,542,543,541,12,4,541,543,527,526,12,4,500,544,528,496,12,4,504,545,544,500,12,4,508,536,545,504,12,4,544,546,529,528,12,4,545,547,546,544,12,4,536,537,547,545,12,4,546,516,512,529,12,4,547,520,516,546,12,4,537,524,520,547,12,4,499,534,548,503,12,4,503,548,549,507,12,4,507,549,542,511,12,4,534,535,550,548,12,4,548,550,551,549,12,4,549,551,543,542,12,4,535,515,519,550,12,4,550,519,523,551,12,4,551,523,527,543,13,4,553,557,556,552,13,4,554,558,557,553,13,4,555,559,558,554,13,4,557,561,560,556,13,4,558,562,561,557,13,4,559,563,562,558,13,4,561,565,564,560,13,4,562,566,565,561,13,4,563,567,566,562,13,4,568,572,573,569,13,4,569,573,574,570,13,4,570,574,575,571,13,4,572,576,577,573,13,4,573,577,578,574,13,4,574,578,579,575,13,4,576,580,581,577,13,4,577,581,582,578,13,4,578,582,583,579,13,4,584,586,553,552,13,4,585,587,586,584,13,4,568,569,587,585,13,4,586,588,554,553,13,4,587,589,588,586,13,4,569,570,589,587,13,4,588,590,555,554,13,4,589,591,590,588,13,4,570,571,591,589,13,4,564,565,594,592,13,4,592,594,595,593,13,4,593,595,581,580,13,4,565,566,596,594,13,4,594,596,597,595,13,4,595,597,582,581,13,4,566,567,598,596,13,4,596,598,599,597,13,4,597,599,583,582,13,4,556,600,584,552,13,4,560,601,600,556,13,4,564,592,601,560,13,4,600,602,585,584,13,4,601,603,602,600,13,4,592,593,603,601,13,4,602,572,568,585,13,4,603,576,572,602,13,4,593,580,576,603,13,4,555,590,604,559,13,4,559,604,605,563,13,4,563,605,598,567,13,4,590,591,606,604,13,4,604,606,607,605,13,4,605,607,599,598,13,4,591,571,575,606,13,4,606,575,579,607,13,4,607,579,583,599,0,4,608,609,621,620,0,4,609,610,622,621,0,4,610,611,623,622,0,4,611,612,624,623,0,4,612,613,625,624,0,4,613,614,626,625,0,4,614,615,627,626,0,4,615,616,628,627,0,4,616,617,629,628,0,4,617,618,630,629,0,4,618,619,631,630,0,4,619,608,620,631,0,12,619,618,617,616,615,614,613,612,611,610,609,608,0,12,620,621,622,623,624,625,626,627,628,629,630,631,0,4,632,633,645,644,0,4,633,634,646,645,0,4,634,635,647,646,0,4,635,636,648,647,0,4,636,637,649,648,0,4,637,638,650,649,0,4,638,639,651,650,0,4,639,640,652,651,0,4,640,641,653,652,0,4,641,642,654,653,0,4,642,643,655,654,0,4,643,632,644,655,0,12,643,642,641,640,639,638,637,636,635,634,633,632,0,12,644,645,646,647,648,649,650,651,652,653,654,655,0,4,656,657,669,668,0,4,657,658,670,669,0,4,658,659,671,670,0,4,659,660,672,671,0,4,660,661,673,672,0,4,661,662,674,673,0,4,662,663,675,674,0,4,663,664,676,675,0,4,664,665,677,676,0,4,665,666,678,677,0,4,666,667,679,678,0,4,667,656,668,679,0,12,667,666,665,664,663,662,661,660,659,658,657,656,0,12,668,669,670,671,672,673,674,675,676,677,678,679,0,4,680,681,693,692,0,4,681,682,694,693,0,4,682,683,695,694,0,4,683,684,696,695,0,4,684,685,697,696,0,4,685,686,698,697,0,4,686,687,699,698,0,4,687,688,700,699,0,4,688,689,701,700,0,4,689,690,702,701,0,4,690,691,703,702,0,4,691,680,692,703,0,12,691,690,689,688,687,686,685,684,683,682,681,680,0,12,692,693,694,695,696,697,698,699,700,701,702,703,0,4,704,705,717,716,0,4,705,706,718,717,0,4,706,707,719,718,0,4,707,708,720,719,0,4,708,709,721,720,0,4,709,710,722,721,0,4,710,711,723,722,0,4,711,712,724,723,0,4,712,713,725,724,0,4,713,714,726,725,0,4,714,715,727,726,0,4,715,704,716,727,0,12,715,714,713,712,711,710,709,708,707,706,705,704,0,12,716,717,718,719,720,721,722,723,724,725,726,727,3,4,729,733,732,728,3,4,730,734,733,729,3,4,731,735,734,730,3,4,733,737,736,732,3,4,734,738,737,733,3,4,735,739,738,734,3,4,737,741,740,736,3,4,738,742,741,737,3,4,739,743,742,738,3,4,744,748,749,745,3,4,745,749,750,746,3,4,746,750,751,747,3,4,748,752,753,749,3,4,749,753,754,750,3,4,750,754,755,751,3,4,752,756,757,753,3,4,753,757,758,754,3,4,754,758,759,755,3,4,760,762,729,728,3,4,761,763,762,760,3,4,744,745,763,761,3,4,762,764,730,729,3,4,763,765,764,762,3,4,745,746,765,763,3,4,764,766,731,730,3,4,765,767,766,764,3,4,746,747,767,765,3,4,740,741,770,768,3,4,768,770,771,769,3,4,769,771,757,756,3,4,741,742,772,770,3,4,770,772,773,771,3,4,771,773,758,757,3,4,742,743,774,772,3,4,772,774,775,773,3,4,773,775,759,758,3,4,732,776,760,728,3,4,736,777,776,732,3,4,740,768,777,736,3,4,776,778,761,760,3,4,777,779,778,776,3,4,768,769,779,777,3,4,778,748,744,761,3,4,779,752,748,778,3,4,769,756,752,779,3,4,731,766,780,735,3,4,735,780,781,739,3,4,739,781,774,743,3,4,766,767,782,780,3,4,780,782,783,781,3,4,781,783,775,774,3,4,767,747,751,782,3,4,782,751,755,783,3,4,783,755,759,775,15,4,785,787,786,784,15,4,788,790,791,789,15,4,788,789,785,784,15,4,786,787,791,790,15,4,786,790,788,784,15,4,785,789,791,787,21,4,792,793,825,824,21,4,793,794,826,825,21,4,794,795,827,826,21,4,795,796,828,827,21,4,796,797,829,828,21,4,797,798,830,829,21,4,798,799,831,830,21,4,799,800,832,831,21,4,800,801,833,832,21,4,801,802,834,833,21,4,802,803,835,834,21,4,803,804,836,835,21,4,804,805,837,836,21,4,805,806,838,837,21,4,806,807,839,838,21,4,807,808,840,839,21,4,808,809,841,840,21,4,809,810,842,841,21,4,810,811,843,842,21,4,811,812,844,843,21,4,812,813,845,844,21,4,813,814,846,845,21,4,814,815,847,846,21,4,815,816,848,847,21,4,816,817,849,848,21,4,817,818,850,849,21,4,818,819,851,850,21,4,819,820,852,851,21,4,820,821,853,852,21,4,821,822,854,853,21,4,822,823,855,854,21,4,823,792,824,855,21,32,823,822,821,820,819,818,817,816,815,814,813,812,811,810,809,808,807,806,805,804,803,802,801,800,799,798,797,796,795,794,793,792,21,32,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840,841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,16,4,856,857,877,876,16,4,857,858,878,877,16,4,858,859,879,878,16,4,859,860,880,879,16,4,860,861,881,880,16,4,861,862,882,881,16,4,862,863,883,882,16,4,863,864,884,883,16,4,864,865,885,884,16,4,865,866,886,885,16,4,866,867,887,886,16,4,867,868,888,887,16,4,868,869,889,888,16,4,869,870,890,889,16,4,870,871,891,890,16,4,871,872,892,891,16,4,872,873,893,892,16,4,873,874,894,893,16,4,874,875,895,894,16,4,875,856,876,895,16,20,875,874,873,872,871,870,869,868,867,866,865,864,863,862,861,860,859,858,857,856,16,20,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,16,4,896,897,917,916,16,4,897,898,918,917,16,4,898,899,919,918,16,4,899,900,920,919,16,4,900,901,921,920,16,4,901,902,922,921,16,4,902,903,923,922,16,4,903,904,924,923,16,4,904,905,925,924,16,4,905,906,926,925,16,4,906,907,927,926,16,4,907,908,928,927,16,4,908,909,929,928,16,4,909,910,930,929,16,4,910,911,931,930,16,4,911,912,932,931,16,4,912,913,933,932,16,4,913,914,934,933,16,4,914,915,935,934,16,4,915,896,916,935,16,20,915,914,913,912,911,910,909,908,907,906,905,904,903,902,901,900,899,898,897,896,16,20,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,16,4,936,937,957,956,16,4,937,938,958,957,16,4,938,939,959,958,16,4,939,940,960,959,16,4,940,941,961,960,16,4,941,942,962,961,16,4,942,943,963,962,16,4,943,944,964,963,16,4,944,945,965,964,16,4,945,946,966,965,16,4,946,947,967,966,16,4,947,948,968,967,16,4,948,949,969,968,16,4,949,950,970,969,16,4,950,951,971,970,16,4,951,952,972,971,16,4,952,953,973,972,16,4,953,954,974,973,16,4,954,955,975,974,16,4,955,936,956,975,16,20,955,954,953,952,951,950,949,948,947,946,945,944,943,942,941,940,939,938,937,936,16,20,956,957,958,959,960,961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,16,4,976,977,997,996,16,4,977,978,998,997,16,4,978,979,999,998,16,4,979,980,1000,999,16,4,980,981,1001,1000,16,4,981,982,1002,1001,16,4,982,983,1003,1002,16,4,983,984,1004,1003,16,4,984,985,1005,1004,16,4,985,986,1006,1005,16,4,986,987,1007,1006,16,4,987,988,1008,1007,16,4,988,989,1009,1008,16,4,989,990,1010,1009,16,4,990,991,1011,1010,16,4,991,992,1012,1011,16,4,992,993,1013,1012,16,4,993,994,1014,1013,16,4,994,995,1015,1014,16,4,995,976,996,1015,16,20,995,994,993,992,991,990,989,988,987,986,985,984,983,982,981,980,979,978,977,976,16,20,996,997,998,999,1000,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,17,3,1016,1017,1018,6,3,1019,1020,1021,17,3,1022,1023,1024,6,3,1025,1026,1027,19,3,1028,1029,1030,6,3,1031,1032,1033,19,3,1034,1035,1036,6,3,1037,1038,1039,18,4,1041,1043,1042,1040,18,4,1044,1046,1047,1045,18,4,1044,1045,1041,1040,18,4,1042,1043,1047,1046,18,4,1042,1046,1044,1040,18,4,1041,1045,1047,1043,16,4,1049,1051,1050,1048,16,4,1052,1054,1055,1053,16,4,1052,1053,1049,1048,16,4,1050,1051,1055,1054,16,4,1050,1054,1052,1048,16,4,1049,1053,1055,1051,16,4,1057,1059,1058,1056,16,4,1060,1062,1063,1061,16,4,1060,1061,1057,1056,16,4,1058,1059,1063,1062,16,4,1058,1062,1060,1056,16,4,1057,1061,1063,1059,16,4,1065,1067,1066,1064,16,4,1068,1070,1071,1069,16,4,1068,1069,1065,1064,16,4,1066,1067,1071,1070,16,4,1066,1070,1068,1064,16,4,1065,1069,1071,1067,16,4,1073,1075,1074,1072,16,4,1076,1078,1079,1077,16,4,1076,1077,1073,1072,16,4,1074,1075,1079,1078,16,4,1074,1078,1076,1072,16,4,1073,1077,1079,1075,16,4,1081,1083,1082,1080,16,4,1084,1086,1087,1085,16,4,1084,1085,1081,1080,16,4,1082,1083,1087,1086,16,4,1082,1086,1084,1080,16,4,1081,1085,1087,1083,16,4,1089,1091,1090,1088,16,4,1092,1094,1095,1093,16,4,1092,1093,1089,1088,16,4,1090,1091,1095,1094,16,4,1090,1094,1092,1088,16,4,1089,1093,1095,1091,16,4,1097,1099,1098,1096,16,4,1100,1102,1103,1101,16,4,1100,1101,1097,1096,16,4,1098,1099,1103,1102,16,4,1098,1102,1100,1096,16,4,1097,1101,1103,1099,16,4,1105,1107,1106,1104,16,4,1108,1110,1111,1109,16,4,1108,1109,1105,1104,16,4,1106,1107,1111,1110,16,4,1106,1110,1108,1104,16,4,1105,1109,1111,1107,19,4,1112,1113,1121,1120,19,4,1113,1114,1122,1121,19,4,1114,1115,1123,1122,19,4,1115,1116,1124,1123,19,4,1116,1117,1125,1124,19,4,1117,1118,1126,1125,19,4,1118,1119,1127,1126,19,4,1119,1112,1120,1127,19,8,1119,1118,1117,1116,1115,1114,1113,1112,19,8,1120,1121,1122,1123,1124,1125,1126,1127,19,4,1128,1129,1137,1136,19,4,1129,1130,1138,1137,19,4,1130,1131,1139,1138,19,4,1131,1132,1140,1139,19,4,1132,1133,1141,1140,19,4,1133,1134,1142,1141,19,4,1134,1135,1143,1142,19,4,1135,1128,1136,1143,19,8,1135,1134,1133,1132,1131,1130,1129,1128,19,8,1136,1137,1138,1139,1140,1141,1142,1143,19,4,1144,1145,1153,1152,19,4,1145,1146,1154,1153,19,4,1146,1147,1155,1154,19,4,1147,1148,1156,1155,19,4,1148,1149,1157,1156,19,4,1149,1150,1158,1157,19,4,1150,1151,1159,1158,19,4,1151,1144,1152,1159,19,8,1151,1150,1149,1148,1147,1146,1145,1144,19,8,1152,1153,1154,1155,1156,1157,1158,1159,19,4,1160,1161,1169,1168,19,4,1161,1162,1170,1169,19,4,1162,1163,1171,1170,19,4,1163,1164,1172,1171,19,4,1164,1165,1173,1172,19,4,1165,1166,1174,1173,19,4,1166,1167,1175,1174,19,4,1167,1160,1168,1175,19,8,1167,1166,1165,1164,1163,1162,1161,1160,19,8,1168,1169,1170,1171,1172,1173,1174,1175,19,4,1176,1177,1185,1184,19,4,1177,1178,1186,1185,19,4,1178,1179,1187,1186,19,4,1179,1180,1188,1187,19,4,1180,1181,1189,1188,19,4,1181,1182,1190,1189,19,4,1182,1183,1191,1190,19,4,1183,1176,1184,1191,19,8,1183,1182,1181,1180,1179,1178,1177,1176,19,8,1184,1185,1186,1187,1188,1189,1190,1191,19,4,1192,1193,1201,1200,19,4,1193,1194,1202,1201,19,4,1194,1195,1203,1202,19,4,1195,1196,1204,1203,19,4,1196,1197,1205,1204,19,4,1197,1198,1206,1205,19,4,1198,1199,1207,1206,19,4,1199,1192,1200,1207,19,8,1199,1198,1197,1196,1195,1194,1193,1192,19,8,1200,1201,1202,1203,1204,1205,1206,1207,16,3,1208,1209,1210,20,3,1211,1212,1213,19,4,1215,1217,1216,1214,19,4,1218,1220,1221,1219,19,4,1218,1219,1215,1214,19,4,1216,1217,1221,1220,19,4,1216,1220,1218,1214,19,4,1215,1219,1221,1217,13,4,1222,1223,1251,1250,13,4,1223,1224,1252,1251,13,4,1224,1225,1253,1252,13,4,1225,1226,1254,1253,13,4,1226,1227,1255,1254,13,4,1227,1228,1256,1255,13,4,1228,1229,1257,1256,13,4,1229,1230,1258,1257,13,4,1230,1231,1259,1258,13,4,1231,1232,1260,1259,13,4,1232,1233,1261,1260,13,4,1233,1234,1262,1261,13,4,1234,1235,1263,1262,13,4,1235,1236,1264,1263,13,4,1236,1237,1265,1264,13,4,1237,1238,1266,1265,13,4,1238,1239,1267,1266,13,4,1239,1240,1268,1267,13,4,1240,1241,1269,1268,13,4,1241,1242,1270,1269,13,4,1242,1243,1271,1270,13,4,1243,1244,1272,1271,13,4,1244,1245,1273,1272,13,4,1245,1246,1274,1273,13,4,1246,1247,1275,1274,13,4,1247,1248,1276,1275,13,4,1248,1249,1277,1276,13,4,1249,1222,1250,1277,13,28,1249,1248,1247,1246,1245,1244,1243,1242,1241,1240,1239,1238,1237,1236,1235,1234,1233,1232,1231,1230,1229,1228,1227,1226,1225,1224,1223,1222,13,28,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,16,4,1278,1279,1289,1288,16,4,1279,1280,1290,1289,16,4,1280,1281,1291,1290,16,4,1281,1282,1292,1291,16,4,1282,1283,1293,1292,16,4,1283,1284,1294,1293,16,4,1284,1285,1295,1294,16,4,1285,1286,1296,1295,16,4,1286,1287,1297,1296,16,4,1287,1278,1288,1297,16,10,1287,1286,1285,1284,1283,1282,1281,1280,1279,1278,16,10,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,9,4,1298,1299,1309,1308,9,4,1299,1300,1310,1309,9,4,1300,1301,1311,1310,9,4,1301,1302,1312,1311,9,4,1302,1303,1313,1312,9,4,1303,1304,1314,1313,9,4,1304,1305,1315,1314,9,4,1305,1306,1316,1315,9,4,1306,1307,1317,1316,9,4,1307,1298,1308,1317,9,10,1307,1306,1305,1304,1303,1302,1301,1300,1299,1298,9,10,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,21,4,1318,1319,1329,1328,21,4,1319,1320,1330,1329,21,4,1320,1321,1331,1330,21,4,1321,1322,1332,1331,21,4,1322,1323,1333,1332,21,4,1323,1324,1334,1333,21,4,1324,1325,1335,1334,21,4,1325,1326,1336,1335,21,4,1326,1327,1337,1336,21,4,1327,1318,1328,1337,21,10,1327,1326,1325,1324,1323,1322,1321,1320,1319,1318,21,10,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,6,4,1338,1339,1349,1348,6,4,1339,1340,1350,1349,6,4,1340,1341,1351,1350,6,4,1341,1342,1352,1351,6,4,1342,1343,1353,1352,6,4,1343,1344,1354,1353,6,4,1344,1345,1355,1354,6,4,1345,1346,1356,1355,6,4,1346,1347,1357,1356,6,4,1347,1338,1348,1357,6,10,1347,1346,1345,1344,1343,1342,1341,1340,1339,1338,6,10,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,19,4,1358,1359,1369,1368,19,4,1359,1360,1370,1369,19,4,1360,1361,1371,1370,19,4,1361,1362,1372,1371,19,4,1362,1363,1373,1372,19,4,1363,1364,1374,1373,19,4,1364,1365,1375,1374,19,4,1365,1366,1376,1375,19,4,1366,1367,1377,1376,19,4,1367,1358,1368,1377,19,10,1367,1366,1365,1364,1363,1362,1361,1360,1359,1358,19,10,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,14,4,1378,1379,1391,1390,14,4,1379,1380,1392,1391,14,4,1380,1381,1393,1392,14,4,1381,1382,1394,1393,14,4,1382,1383,1395,1394,14,4,1383,1384,1396,1395,14,4,1384,1385,1397,1396,14,4,1385,1386,1398,1397,14,4,1386,1387,1399,1398,14,4,1387,1388,1400,1399,14,4,1388,1389,1401,1400,14,4,1389,1378,1390,1401,14,12,1389,1388,1387,1386,1385,1384,1383,1382,1381,1380,1379,1378,14,12,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,6,4,1402,1403,1427,1426,6,4,1403,1404,1428,1427,6,4,1404,1405,1429,1428,6,4,1405,1406,1430,1429,6,4,1406,1407,1431,1430,6,4,1407,1408,1432,1431,6,4,1408,1409,1433,1432,6,4,1409,1410,1434,1433,6,4,1410,1411,1435,1434,6,4,1411,1412,1436,1435,6,4,1412,1413,1437,1436,6,4,1413,1414,1438,1437,6,4,1414,1415,1439,1438,6,4,1415,1416,1440,1439,6,4,1416,1417,1441,1440,6,4,1417,1418,1442,1441,6,4,1418,1419,1443,1442,6,4,1419,1420,1444,1443,6,4,1420,1421,1445,1444,6,4,1421,1422,1446,1445,6,4,1422,1423,1447,1446,6,4,1423,1424,1448,1447,6,4,1424,1425,1449,1448,6,4,1425,1402,1426,1449,6,24,1425,1424,1423,1422,1421,1420,1419,1418,1417,1416,1415,1414,1413,1412,1411,1410,1409,1408,1407,1406,1405,1404,1403,1402,6,24,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1443,1444,1445,1446,1447,1448,1449,0,4,1450,1451,1475,1474,0,4,1451,1452,1476,1475,0,4,1452,1453,1477,1476,0,4,1453,1454,1478,1477,0,4,1454,1455,1479,1478,0,4,1455,1456,1480,1479,0,4,1456,1457,1481,1480,0,4,1457,1458,1482,1481,0,4,1458,1459,1483,1482,0,4,1459,1460,1484,1483,0,4,1460,1461,1485,1484,0,4,1461,1462,1486,1485,0,4,1462,1463,1487,1486,0,4,1463,1464,1488,1487,0,4,1464,1465,1489,1488,0,4,1465,1466,1490,1489,0,4,1466,1467,1491,1490,0,4,1467,1468,1492,1491,0,4,1468,1469,1493,1492,0,4,1469,1470,1494,1493,0,4,1470,1471,1495,1494,0,4,1471,1472,1496,1495,0,4,1472,1473,1497,1496,0,4,1473,1450,1474,1497,0,24,1473,1472,1471,1470,1469,1468,1467,1466,1465,1464,1463,1462,1461,1460,1459,1458,1457,1456,1455,1454,1453,1452,1451,1450,0,24,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,14,4,1498,1499,1507,1506,14,4,1499,1500,1508,1507,14,4,1500,1501,1509,1508,14,4,1501,1502,1510,1509,14,4,1502,1503,1511,1510,14,4,1503,1504,1512,1511,14,4,1504,1505,1513,1512,14,4,1505,1498,1506,1513,14,8,1505,1504,1503,1502,1501,1500,1499,1498,14,8,1506,1507,1508,1509,1510,1511,1512,1513,4,4,1514,1515,1525,1524,4,4,1515,1516,1526,1525,4,4,1516,1517,1527,1526,4,4,1517,1518,1528,1527,4,4,1518,1519,1529,1528,4,4,1519,1520,1530,1529,4,4,1520,1521,1531,1530,4,4,1521,1522,1532,1531,4,4,1522,1523,1533,1532,4,4,1523,1514,1524,1533,4,10,1523,1522,1521,1520,1519,1518,1517,1516,1515,1514,4,10,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,21,4,1534,1535,1545,1544,21,4,1535,1536,1546,1545,21,4,1536,1537,1547,1546,21,4,1537,1538,1548,1547,21,4,1538,1539,1549,1548,21,4,1539,1540,1550,1549,21,4,1540,1541,1551,1550,21,4,1541,1542,1552,1551,21,4,1542,1543,1553,1552,21,4,1543,1534,1544,1553,21,4,1544,1545,1555,1554,21,4,1545,1546,1556,1555,21,4,1546,1547,1557,1556,21,4,1547,1548,1558,1557,21,4,1548,1549,1559,1558,21,4,1549,1550,1560,1559,21,4,1550,1551,1561,1560,21,4,1551,1552,1562,1561,21,4,1552,1553,1563,1562,21,4,1553,1544,1554,1563,21,10,1543,1542,1541,1540,1539,1538,1537,1536,1535,1534,21,10,1554,1555,1556,1557,1558,1559,1560,1561,1562,1563,14,4,1564,1565,1573,1572,14,4,1565,1566,1574,1573,14,4,1566,1567,1575,1574,14,4,1567,1568,1576,1575,14,4,1568,1569,1577,1576,14,4,1569,1570,1578,1577,14,4,1570,1571,1579,1578,14,4,1571,1564,1572,1579,14,8,1571,1570,1569,1568,1567,1566,1565,1564,14,8,1572,1573,1574,1575,1576,1577,1578,1579,4,4,1580,1581,1591,1590,4,4,1581,1582,1592,1591,4,4,1582,1583,1593,1592,4,4,1583,1584,1594,1593,4,4,1584,1585,1595,1594,4,4,1585,1586,1596,1595,4,4,1586,1587,1597,1596,4,4,1587,1588,1598,1597,4,4,1588,1589,1599,1598,4,4,1589,1580,1590,1599,4,10,1589,1588,1587,1586,1585,1584,1583,1582,1581,1580,4,10,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,16,4,1600,1601,1611,1610,16,4,1601,1602,1612,1611,16,4,1602,1603,1613,1612,16,4,1603,1604,1614,1613,16,4,1604,1605,1615,1614,16,4,1605,1606,1616,1615,16,4,1606,1607,1617,1616,16,4,1607,1608,1618,1617,16,4,1608,1609,1619,1618,16,4,1609,1600,1610,1619,16,4,1610,1611,1621,1620,16,4,1611,1612,1622,1621,16,4,1612,1613,1623,1622,16,4,1613,1614,1624,1623,16,4,1614,1615,1625,1624,16,4,1615,1616,1626,1625,16,4,1616,1617,1627,1626,16,4,1617,1618,1628,1627,16,4,1618,1619,1629,1628,16,4,1619,1610,1620,1629,16,10,1609,1608,1607,1606,1605,1604,1603,1602,1601,1600,16,10,1620,1621,1622,1623,1624,1625,1626,1627,1628,1629,14,4,1630,1631,1639,1638,14,4,1631,1632,1640,1639,14,4,1632,1633,1641,1640,14,4,1633,1634,1642,1641,14,4,1634,1635,1643,1642,14,4,1635,1636,1644,1643,14,4,1636,1637,1645,1644,14,4,1637,1630,1638,1645,14,8,1637,1636,1635,1634,1633,1632,1631,1630,14,8,1638,1639,1640,1641,1642,1643,1644,1645,4,4,1646,1647,1657,1656,4,4,1647,1648,1658,1657,4,4,1648,1649,1659,1658,4,4,1649,1650,1660,1659,4,4,1650,1651,1661,1660,4,4,1651,1652,1662,1661,4,4,1652,1653,1663,1662,4,4,1653,1654,1664,1663,4,4,1654,1655,1665,1664,4,4,1655,1646,1656,1665,4,10,1655,1654,1653,1652,1651,1650,1649,1648,1647,1646,4,10,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,9,4,1666,1667,1677,1676,9,4,1667,1668,1678,1677,9,4,1668,1669,1679,1678,9,4,1669,1670,1680,1679,9,4,1670,1671,1681,1680,9,4,1671,1672,1682,1681,9,4,1672,1673,1683,1682,9,4,1673,1674,1684,1683,9,4,1674,1675,1685,1684,9,4,1675,1666,1676,1685,9,4,1676,1677,1687,1686,9,4,1677,1678,1688,1687,9,4,1678,1679,1689,1688,9,4,1679,1680,1690,1689,9,4,1680,1681,1691,1690,9,4,1681,1682,1692,1691,9,4,1682,1683,1693,1692,9,4,1683,1684,1694,1693,9,4,1684,1685,1695,1694,9,4,1685,1676,1686,1695,9,10,1675,1674,1673,1672,1671,1670,1669,1668,1667,1666,9,10,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695]]}};
;
'use strict';
(()=>{



function buildView(canvas,id){
 const context=canvas.getContext('2d');
 const [input,indices]=window.giftMeshes.parts[id];
 const colors=window.giftMeshes.colors.map(([rgb,metal,rough])=>{
  const c=parseInt(rgb,16);return [c>>16,c>>8&255,c&255,metal,rough]
 });
 const p=Float64Array.from(input),out=new Float64Array(p.length);
 let radius=0;
 for(let k=0;k<3;k++){
  let a=Infinity,b=-Infinity;
  for(let i=k;i<p.length;i+=3){a=Math.min(a,p[i]);b=Math.max(b,p[i])}
  for(let i=k;i<p.length;i+=3)p[i]-=(a+b)*.5;
 }
 for(let i=0;i<p.length;i+=3)radius=Math.max(radius,Math.hypot(p[i],p[i+1],p[i+2]));
 const faces=[];
 for(let i=0;i<indices.length;){
  const material=colors[indices[i++]],n=indices[i++];
  const poly=indices.slice(i,i+n).map(j=>j*3);i+=n;
  const [a,b,c]=poly;
  const x=p[b]-p[a],y=p[b+1]-p[a+1],z=p[b+2]-p[a+2];
  const u=p[c]-p[a],v=p[c+1]-p[a+1],w=p[c+2]-p[a+2];
  const dx=y*w-z*v,dy=z*u-x*w,dz=x*v-y*u,norm=Math.hypot(dx,dy,dz);
  if(norm)faces.push({material,poly,nx:dx/norm,ny:dy/norm,nz:dz/norm})
 }
 const size=Math.max(480,Math.min(1050,Math.round(Math.max(canvas.offsetWidth,410)*1.85)));
 canvas.width=canvas.height=size;
 const frame=context.createImageData(size,size),pixels=frame.data,depth=new Float32Array(size*size);
 function tri(a,b,c,r,g,blue){

  if(out[a+1]>out[b+1]){const t=a;a=b;b=t}
  if(out[b+1]>out[c+1]){const t=b;b=c;c=t}
  if(out[a+1]>out[b+1]){const t=a;a=b;b=t}
  const x0=out[a],y0=out[a+1],z0=out[a+2],x1=out[b],y1=out[b+1],z1=out[b+2],x2=out[c],y2=out[c+1],z2=out[c+2];
  const end=Math.min(size,Math.ceil(y2));
  for(let j=Math.max(0,Math.ceil(y0));j<end;j++){
   const t=(j-y0)/(y2-y0);
   let lo=x0+(x2-x0)*t,near=z0+(z2-z0)*t,hi,far;
   if(j<y1){
    const t1=(j-y0)/(y1-y0);hi=x0+(x1-x0)*t1;far=z0+(z1-z0)*t1;
   }else{
    const t1=(j-y1)/(y2-y1);hi=x1+(x2-x1)*t1;far=z1+(z2-z1)*t1;
   }
   if(hi<lo){let tmp=hi;hi=lo;lo=tmp;tmp=far;far=near;near=tmp}
   const first=Math.max(0,Math.ceil(lo)),last=Math.min(size,Math.ceil(hi)),step=(far-near)/(hi-lo);
   let z=near+(first-lo)*step;
   for(let x=first;x<last;x++,z+=step){
    const index=j*size+x;if(z>=depth[index])continue;
    depth[index]=z;
    const offset=index*4;
    pixels[offset]=r;pixels[offset+1]=g;pixels[offset+2]=blue;pixels[offset+3]=255
   }
  }
 }
 return (yaw,tilt,zoom)=>{
  depth.fill(Infinity);pixels.fill(0);
  const cy=Math.cos(yaw),sy=Math.sin(yaw),ct=Math.cos(tilt),st=Math.sin(tilt);
  const scale=(size*.49/radius)*zoom;
  for(let i=0;i<p.length;i+=3){
   const x=p[i]*cy-p[i+1]*sy,y=p[i]*sy+p[i+1]*cy;
   out[i]=size*.5+scale*x;out[i+1]=size*.5-scale*(p[i+2]*ct+y*st);out[i+2]=y*ct-p[i+2]*st;
  }
  for(const face of faces){
   const {poly,nx,ny,nz,material}=face;
   const x=nx*cy-ny*sy,y=nx*sy+ny*cy;
   const front=nz*st-y*ct,z=nz*ct+y*st;
   if(front<=0)continue;
   const [red,green,blue,metal,rough]=material;
   const key=Math.max(0,-x*.48+front*.63+z*.61),fill=Math.max(0,x*.74+front*.14+z*.5);
   const light=.52+.56*key+.28*fill+.075*z;
   const stripe=Math.pow(Math.max(0,-x*.287+front*.902+z*.322),62-rough*45);
   const rim=Math.pow(1-front,3);
   const glow=(stripe*112+rim*59)*(.26+.91*metal)+metal*(13+17*z);
   const r=red*light+glow+key*4,g=green*light+glow,b=blue*light+glow+fill*15+rim*6;
   for(let i=2;i<poly.length;i++)tri(poly[0],poly[i-1],poly[i],r,g,b);
  }
  context.putImageData(frame,0,0)
 }
}

const memoirs={
 shen:['半格相机','FRAME BY FRAME','背面的便签还空着。林夏，把第一次见面的日期写上去吧。我怕过了好多年，记得光线，却忘了是哪一天。','把第一格底片留给他和林夏的合照。'],
 chen:['海风麦克风','ON THE AIR','看见正中的五道音频线了吗？我说「林夏，放学啦」刚好五个字。以后听到这一句，就来窗边找我。','金色的音频线里，藏着五个字的放学暗号。'],
 jiang:['风景画架','WIND AT THE PIER','船为什么这么小？得留点位置，画另一只。你挑个颜色吧，过了那座山我就追不上你了。','画上还差一艘船，江凛在等她挑颜色。']
};
window.giftsOpen=function(k=who()){
 if(!cast.includes(k))k=who();
 const [title,sub,quote,teaser]=memoirs[k],got=id=>owned(id).some(c=>finished(c.id));
 const unlocked=got(k),target=owned(k).length?'dates':'draw';
 dateScreen('gifts',makeBG(k+'Sun')+head('夏日纪念物','KEEPSAKES　/　0'+cast.filter(got).length+' · 03')+`
 <section class="gift-show">
  <div class="gift-model">
   <div class="gift-stage">
    <canvas tabindex="0" aria-label="${title}三维模型，拖动或按方向键旋转"></canvas>
   </div>
   <div class="gift-tools">
    <button data-gift-spin></button><button data-gift-reset>${ic('continue')}复位</button><button data-gift-zoom>${ic('show')}放大</button>
   </div>
   <small>拖动纪念物，或用方向键旋转</small>
  </div>
  <article class="gift-note">
   <div class="gift-badge">${art(k+'Sun')}<span>${routes[k].name}<small>${routes[k].roman}</small></span><em>${unlocked?'已收藏':'预览'}</em></div>
   <h1>${title}</h1><div class="kicker">0${cast.indexOf(k)+1}　/　${sub}</div>
   <p>${unlocked?'“'+quote+'”':teaser}</p>
   ${unlocked?'':`<label>和${routes[k].name}完成一次约会，解锁他的留言。</label>`}
   <button data-gift-go class="ivory">${ic('heart')}${unlocked?'再次赴约':target==='dates'?'一起赴约':'去收来信'}${ic('next')}</button>
  </article>
 </section>
 <nav class="gift-tabs">${cast.map(id=>`<button data-gift="${id}" aria-pressed="${id===k}">${ic(boys[id].icon)}${memoirs[id][0]}${got(id)?'<b>✦</b>':''}</button>`).join('')}</nav>`);
 music(k);
 const canvas=$('.gift-stage canvas'),render=buildView(canvas,k);
 const spin=$('[data-gift-spin]'),zoomButton=$('[data-gift-zoom]');
 let yaw=-.35,tilt=.19,zoom=1,auto=!!prefs.animate,drag=null,frame=0,last=0,alive=true;
 const paint=()=>render(yaw,tilt,zoom);
 const tick=now=>{
  if(!alive||!auto)return;
  if(now-last>39){
   yaw+=Math.min(74,now-last)*.00022;
   paint();last=now;
  }
  frame=requestAnimationFrame(tick);
 };
 function toggle(on){
  auto=on;cancelAnimationFrame(frame);
  spin.innerHTML=ic(auto?'pause':'auto')+(auto?'暂停':'旋转');
  spin.setAttribute('aria-pressed',String(auto));
  if(auto){last=performance.now();frame=requestAnimationFrame(tick)}
 }
 function rotate(dx,dy){
  yaw+=dx;tilt=Math.max(-1.5,Math.min(1.5,tilt+dy));paint()
 }
 function changeZoom(next){
  zoom=next;
  zoomButton.innerHTML=ic('show')+(zoom>1?'缩小':'放大');
  paint()
 }
 canvas.onpointerdown=e=>{
  if(drag)return;
  canvas.setPointerCapture(e.pointerId);
  drag={id:e.pointerId,x:e.clientX,y:e.clientY};
  toggle(false);
 };
 canvas.onpointermove=e=>{
  if(drag?.id!==e.pointerId)return;
  const scale=4.6/canvas.offsetWidth;
  rotate((e.clientX-drag.x)*scale,(e.clientY-drag.y)*scale);
  drag.x=e.clientX;drag.y=e.clientY;
 };
 canvas.onlostpointercapture=()=>{drag=null};
 canvas.onkeydown=e=>{
  const step={ArrowLeft:[-.17,0],ArrowRight:[.17,0],ArrowUp:[0,-.12],ArrowDown:[0,.12]}[e.key];
  if(step){e.preventDefault();toggle(false);rotate(...step)}
 };
 spin.onclick=()=>toggle(!auto);
 $('[data-gift-reset]').onclick=()=>{yaw=-.35;tilt=.19;changeZoom(1);toggle(false)};
 zoomButton.onclick=()=>changeZoom(zoom===1?1.46:1);
 for(const btn of app.querySelectorAll('[data-gift]'))btn.onclick=()=>giftsOpen(btn.dataset.gift);
 $('[data-gift-go]').onclick=()=>{data.current=k;persist();if(target==='draw')draw();else dates()};
 paint();toggle(auto);
 teardown=()=>{alive=false;cancelAnimationFrame(frame)}
};
})();
;
'use strict';

function animatePhoto(canvas,id,img=null){
 const ctx=canvas.getContext('2d'),ratio=2*Math.PI,sz=img?600:0;
 const {sin,cos,PI}=Math;
 let elapsed=0,last=0,req=0,paused=!prefs.animate,alive=true,dx=0,dy=0,mx=0,my=0;
 function aim(e){
  const b=canvas.getBoundingClientRect();
  mx=(e.clientX-b.left)/b.width-.5;my=(e.clientY-b.top)/b.height-.5
 }
 if(img){canvas.addEventListener('pointermove',aim);canvas.addEventListener('pointerleave',()=>mx=my=0)}
 function paint(stamp){
  if(!alive)return;
  if(stamp-last<32&&!paused&&last){req=requestAnimationFrame(paint);return}
  if(last&&!paused)elapsed+=Math.min(120,stamp-last)/6000;
  last=stamp;
  const t=elapsed%1,a=t*ratio,w=sz||Math.round(canvas.clientWidth*1.25),h=sz?900:Math.round(canvas.clientHeight*1.25);
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
  if(!w||!h){req=requestAnimationFrame(paint);return}
  dx+=(mx-dx)*.09;dy+=(my-dy)*.09;
  ctx.clearRect(0,0,w,h);ctx.save();
  if(img&&img.naturalWidth){
   const s=Math.max(w/img.naturalWidth,h/img.naturalHeight)*(1.054-.023*cos(a)),iw=img.naturalWidth*s,ih=img.naturalHeight*s;
   ctx.drawImage(img,(w-iw)/2+(sin(a)*.008+dx*.012)*w,(h-ih)*.4+(sin(a)*.004+dy*.012)*h,iw,ih)
  }
  ctx.scale(w/600,h/900);
  const night=['shen7','shen8','chen8','jiang4','jiang8'].includes(id);
  const halo=(x,y,r,c)=>{
   const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,c);g.addColorStop(1,'transparent');
   ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r)
  };
  const ring=(x,y,r,f=1)=>{ctx.beginPath();ctx.ellipse(x,y,r,r*f,0,0,ratio);ctx.stroke()};
  const path=(...pts)=>{ctx.beginPath();ctx.moveTo(pts[0],pts[1]);for(let j=2;j<pts.length;j+=2)ctx.lineTo(pts[j],pts[j+1]);ctx.stroke()};
  ctx.globalCompositeOperation='screen';
  halo(55+130*sin(a)-dx*50,140+90*cos(a),338,night?'#95a3fe62':'#ffd48353');
  halo(575+100*cos(a),650+125*sin(a)-dy*60,230,'#ffd8a740');
  ctx.lineWidth=2;ctx.strokeStyle='#fff8d2';ctx.fillStyle='#fff6d0';
  if(id==='shen1'){
   ctx.globalAlpha=.65;let r=26+8*sin(a);for(let i=0;i<4;i++){ctx.save();ctx.translate(300,469);ctx.rotate(i*PI/2);path(r-15,r,r,r,r,r-15);ctx.restore()}
   if(t<.05)halo(510,215,700,'#ffffffbd')
  }
  if(id==='shen3'||id==='shen4'){
   ctx.globalAlpha=.38;ctx.translate(0,900*t);for(let i=-12;i<10;i++)ctx.fillRect(11,i*90+8,13,27);ctx.translate(0,-900*t);
   if(id==='shen4')halo(470,400+170*cos(a),320,'#ff9130aa')
  }
  if(id==='chen1'||id==='chen7'){
   ctx.globalAlpha=.72;for(let i=0;i<52;i++){
    const d=(id==='chen1'?34:13)*(1+sin(i*.45+a*3))*Math.abs(sin(i*.7-a));ctx.fillRect(44+i*10,740-d,4,d*2+3)
   }
  }
  if(id==='chen2'||id==='chen8'){
   ctx.save();ctx.globalAlpha=.64;ctx.translate(562,681);ctx.rotate(a/4);
   for(let j=0;j<12;j++){ctx.rotate(PI/6);if(id==='chen8'){path(0,0,0,161);halo(0,161,18,'#ffb470')}else ring(0,0,60+j*9)}
   if(id==='chen8')ring(0,0,161);ctx.restore()
  }
  if(id==='chen6'){ctx.globalAlpha=.75;ctx.font='italic 52px Georgia';ctx.fillText('0'+(6-Math.floor(6*t)),490,754);path(483,769,570,769)}
  if(id==='jiang1'){
   ctx.globalAlpha=.48;for(let i=0;i<6;i++)halo(135+94*i+25*sin(a+i),680+45*cos(a+i*.5),70,['#95b8f6','#ffc782','#ffc7c0'][i%3])
  }
  if(id==='jiang5'){
   ctx.globalAlpha=.4;
   for(let i=0;i<7;i++){ctx.strokeStyle=['#8befeb','#a5d0ff','#f5f2c1'][i%3];ctx.beginPath();ctx.moveTo(-25,742+i*11);ctx.bezierCurveTo(170,640+120*sin(a+i*.12),425,930,664,590+i*14);ctx.stroke()}
  }
  const n={shen2:65,shen5:11,shen7:6,shen8:6,chen4:10,chen5:72,chen7:6,jiang2:3,jiang6:6,jiang7:5,jiang8:4}[id]||28;
  for(let i=0;i<n;i++){
   const p=(t+i*.38197)%1,f=p*ratio,x=(i*173+47)%614,y=(i*431+68)%838;
   ctx.save();ctx.globalAlpha=Math.sin(p*PI)*.8;
   const side=i%2?514-i%5*17:44+i%5*18;
   ctx.translate(dx*(i%3)*17,dy*18);

   if(['shen2','chen3','chen5','jiang3'].includes(id)&&x>110&&x<490)ctx.globalAlpha*=.19;
   switch(id){
    case 'shen2':path(x,930*p-26,x-6,930*p);break;
    case 'shen5':ctx.translate(side+40*sin(f),-36+p*960);ctx.rotate(f);ctx.scale(1,cos(f));ctx.fillRect(-15,-19,30,38);break;
    case 'shen6':ctx.lineWidth=1+i%4;path(x+26*sin(f)-13,600+y*.31,x+26*sin(f)+14,600+y*.31);break;
    case 'shen7':if((p>.24&&p<.87)&&y*.45+288*p>137)ctx.globalAlpha*=.08;
     ctx.translate(610-665*p,y*.45+288*p);halo(0,0,8,'#d9edff');path(0,0,67,-29);break;
    case 'shen8':ctx.translate(side+35*sin(f),853-805*p);halo(0,0,64,'#ffb340');ctx.fillStyle='#ffce68';ctx.fillRect(-12,-19,24,38);path(0,20,0,35);break;
    case 'chen4':case 'chen7':ctx.font=(18+i%4*6)+'px Georgia';ctx.fillText(i%2?'♫':'♪',side+25*sin(f),900-900*p);break;
    case 'chen3':case 'chen5':ctx.beginPath();ctx.arc(x+23*cos(f),id==='chen5'?918*p:906*(1-p),id==='chen5'?2+i%3:5+i%7,0,ratio);id==='chen5'?ctx.fill():ctx.stroke();break;
    case 'jiang2':case 'jiang7':ctx.translate(720-895*p,93+y*.39+38*sin(f));ctx.scale(1,1.6*cos(f*3));if(id==='jiang2')path(30,-16,-22,7,12,17,30,-16,-5,12);else path(-18,-6,0,2,16,-8);break;
    case 'jiang3':ctx.translate(x+33*sin(f),940*p);ctx.rotate(f);ctx.fillStyle='#ffd6bf';ctx.beginPath();ctx.ellipse(0,0,6,14,0,0,ratio);ctx.fill();break;
    case 'jiang6':ring(side,y*.3+590,p*116,.28);break;
    case 'jiang8':ctx.translate(side,135+(i%3)*195);ctx.strokeStyle=['#ffd279','#94faff','#ff95b9','#ffeabd'][i];ctx.rotate(i*.43);
     for(let j=0;j<29;j++){ctx.rotate(ratio/29);const r=155*Math.pow(p,.6)*(1-.25*(j%2));path(0,r-9,0,r)}break;
    default:halo(x+17*sin(f),y+46*cos(f),i%3?4:13,id==='jiang4'?'#c2eaff':'#fff6d2');
     if(id==='jiang4'){path(x+17*sin(f),y+46*cos(f)-6,x+17*sin(f),y+46*cos(f)+6);path(x+17*sin(f)-6,y+46*cos(f),x+17*sin(f)+6,y+46*cos(f))}
   }
   ctx.restore()
  }
  ctx.restore();
  if(!paused)req=requestAnimationFrame(paint)
 }
 function play(value){paused=!value;last=0;cancelAnimationFrame(req);req=requestAnimationFrame(paint)}
 if(img)img.onload=()=>play(!paused);
 play(!paused);
 const stop=()=>{alive=false;cancelAnimationFrame(req)};
 stop.play=play;return stop
}
function livePhoto(id){
 const c=cardById[id];if(!data.cards[id])return;
 const img=new Image();img.src=Fest.picture(id);
 dateScreen('livePhoto',makeBG(id)+head('动态照片',routes[c.boy].name,'detail')+
  `<div class="liveWrap"><canvas aria-label="${c.title}"></canvas><div><h2>${c.title}</h2>
  <button id="lpPlay" class="glass"></button>
  ${window.MediaRecorder&&HTMLCanvasElement.prototype.captureStream?'<button class="ivory" id="lpSave">保存 6 秒短片</button>':''}</div></div>`);
 const cn=$('.liveWrap canvas'),pause=$('#lpPlay'),save=$('#lpSave'),stop=animatePhoto(cn,id,img);
 let playing=prefs.animate,rec=null,timer=null,stream=null;
 function toggle(){stop.play(playing);pause.innerHTML=playing?ic('pause')+'暂停':ic('auto')+'播放'}
 pause.onclick=()=>{playing=!playing;toggle()};toggle();
 if(save)save.onclick=async()=>{
  if(rec)return;
  try{
   await img.decode();if(!cn.isConnected)return;
   const type=['video/webm;codecs=vp9','video/webm','video/mp4'].find(t=>MediaRecorder.isTypeSupported(t));
   if(!type)throw Error();
   pause.disabled=save.disabled=true;playing=true;toggle();
   stream=cn.captureStream(30);rec=new MediaRecorder(stream,{mimeType:type,videoBitsPerSecond:3600000});const parts=[];
   rec.ondataavailable=e=>{if(e.data.size)parts.push(e.data)};
   rec.onstop=()=>{
    stream.getTracks().forEach(t=>t.stop());if(!cn.isConnected)return;
    if(parts.length){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(parts,{type}));a.download=routes[c.boy].name+'·'+c.title+(type.includes('mp4')?'.mp4':'.webm');a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}else toast('浏览器无法保存短片');
    pause.disabled=save.disabled=false;save.textContent='保存 6 秒短片';rec=null
   };
   rec.start();let n=6;save.textContent='录制中 6';timer=setInterval(()=>{if(--n)save.textContent='录制中 '+n;else{clearInterval(timer);if(rec?.state==='recording')rec.stop()}},1000)
  }catch{stream?.getTracks().forEach(t=>t.stop());pause.disabled=save.disabled=false;rec=null;toast('当前浏览器不支持录制，可直接观看动态照片')}
 };
 teardown=()=>{stop();clearInterval(timer);if(rec?.state==='recording')rec.stop();stream?.getTracks().forEach(t=>t.stop())}
}
;
'use strict';
function training(id,bloomed=false){
 const c=cardById[id];if(!data.cards[id]||!c)return;
 const [_,skill,effect,quote]=Fest.sheet[id],evo=Fest.evolved(id),lv=Fest.level(id),price=Fest.cost(id);
 const need=lv===5&&!finished(id),short=Fest.ink()<price;
 dateScreen('training',makeBG(id)+head('心动培养','油墨　'+Fest.ink(),'detail')+
 `<div class="cardScene ${bloomed?'awaken':''}"><button class="bigCard" data-act="photo" aria-label="动态照片">${frame(c)}</button>
 <article class="received"><div class="kicker">${routes[c.boy].name}　·　${evo?'已升阶':'Lv. '+lv+' / 5'}</div>
 <h1>${c.title}</h1><p>“${evo?quote:c.start}”</p>
 <div class="abilities">${Fest.stats(id).map((v,i)=>`<div>${Fest.traits[i]} <b>${v}</b><i><s style="width:${v*3}%"></s></i></div>`).join('')}</div>
 <section>${ic('spark')}<strong>${skill}</strong> ${effect}</section>
 <small>${evo?'新卡面和他的专属简讯已解锁':need?'先完成本卡约会，再升阶。':short?'油墨不足。首次约会、毕业展和筹备室任务可获取。':lv===5?'升阶后全属性 +5，解锁第二张插图和简讯。':'每次升级全属性 +2，满级完成约会后可升阶。'}</small>
 <div class="actRow">${evo?`<button class="ivory" id="skin">${data.fest.plain.includes(id)?'升阶卡面':'初始卡面'}</button>${action('messages','查看简讯','chat','glass')}`:
  `<button class="ivory" id="grow" ${need||short?'disabled':''}>${lv===5?'升阶':'升级'}　${price} 油墨</button>
  ${need?action('play','去约会','heart','glass'):action('map','毕业展制作','pin','glass')}`}</div></article></div>`+dust());
 const big=$('.bigCard .collectible');big.insertAdjacentHTML('beforeend','<canvas class="photoFX"></canvas>');teardown=animatePhoto(big.querySelector('canvas'),id);
 if(evo)$('#skin').onclick=()=>{Fest.changeSkin(id);training(id)};
 else $('#grow').onclick=()=>{if(Fest.grow(id)){sound.effect(lv===5?'bell':'clue');training(id,lv===5);toast(lv===5?'升阶成功　·　收到新简讯':'全属性 +2')}}
}
;
'use strict';
(()=>{
 const groups=[7,5,6,8,1,2,3,4];
 const num=n=>String(n).padStart(2,'0');
 function card(k,group){
  const id=k+group,c=cardById[id],got=!!data.cards[id],bloom=got&&Fest.evolved(id);
  const face=(back,open,src)=>`<span class="tt-face ${back?'tt-verse':'tt-recto'}">
   <img draggable="false" src="${src}" alt="">
   ${open?`<i>${back?'✦':'◇'}　${routes[k].roman}</i>`:''}
  </span>`;
  const deck=dateArt('deck');
  return `<article class="tt-piece">
   <button class="tt-flip" data-turn="${id}" aria-label="翻转${routes[k].name}的卡牌" aria-pressed="false">
    <span class="tt-foil">${face(false,got,got?dateArt(id):deck)}
    ${face(true,bloom,bloom?asset('festival/'+id+'.webp'):deck)}</span>
   </button>
   <span class="tt-stand"></span>
   <h3>${routes[k].name}</h3>
   <p aria-live="polite">${got?c.title:'待收集'}</p>
   <button class="tt-open" data-open="${id}">${got?'卡牌详情':'抽取心动卡'}${ic('next')}</button>
  </article>`
 }
 window.showCards=function(){
  let current=Math.max(0,groups.findIndex(n=>cast.some(k=>data.cards[k+n])));
  dateScreen('turntable',makeBG(who()+'Sun')+head('双面展台','DUAL MEMORIES','album')+`
   <section class="tt-body">
    <div class="tt-label"><span></span><em>Summer, Unsent</em><span></span></div>
    <div class="tt-shelf"></div>
    <p class="tt-info">轻触卡牌翻面　·　升阶后解锁背面插图</p>
    <nav class="tt-nav" aria-label="切换卡组">
     <button data-tt-prev>${ic('back')}上一组</button>
     <div><b aria-live="polite"></b><div class="tt-index">${groups.map((_,i)=>`<button data-tt-page="${i}" aria-label="第 ${i+1} 组"></button>`).join('')}</div></div>
     <button data-tt-next>下一组${ic('next')}</button>
    </nav>
   </section>`);
  const change=i=>{
   current=(i+groups.length)%groups.length;
   const n=groups[current],shelf=$('.tt-shelf');
   shelf.innerHTML=cast.map(k=>card(k,n)).join('');
   $('.tt-nav b').textContent='VOL. '+num(current+1)+'　/　08';
   app.querySelectorAll('[data-tt-page]').forEach((b,i)=>b.setAttribute('aria-pressed',String(current===i)));
   for(const b of shelf.querySelectorAll('[data-turn]')){
    const id=b.dataset.turn;
    b.onclick=()=>{
     const back=b.getAttribute('aria-pressed')==='false';
     b.setAttribute('aria-pressed',String(back));
     b.parentElement.querySelector('p').textContent=!data.cards[id]?(back?'尚未取得':'待收集'):
      !back?cardById[id].title:Fest.evolved(id)?'✦ 升阶卡面':'升阶后解锁';
    };
   }
  };
  $('[data-tt-prev]').onclick=()=>change(current-1);
  $('[data-tt-next]').onclick=()=>change(current+1);
  for(const b of app.querySelectorAll('[data-tt-page]'))b.onclick=()=>change(+b.dataset.ttPage);
  const arrows=e=>{
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    e.preventDefault();change(current+(e.key==='ArrowLeft'?-1:1));
   }
  };
  document.addEventListener('keydown',arrows);
  teardown=()=>document.removeEventListener('keydown',arrows);
  change(current);music(who());
 };
})();
;
'use strict';
function panelBox(title,html){
 overlay.innerHTML=`<header><h2>${title}</h2>${btn('close','关闭','close','close',true)}</header><div class="pages">${html}</div>`;
 if(!overlay.open)overlay.showModal()
}
function profile(){
 const k=who(),b=boys[k],r=routes[k];
 panelBox('人物档案',`<div class="boyBio">${art(k+'Sun')}<h2>${r.name}　${tally(k)}</h2><small>${r.roman}　/　${r.club}</small>
 <p>${r.bio}</p><p>“${r.quote}”</p>
 <div class="profileBtns">${inkButton('poster','人物海报','gallery')}${hasEnd(k)?inkButton('day',data.night[k]?'换回日间':'换上晚景','spark'):''}
 ${data.effects[k]?inkButton('off','关闭'+cardById[data.effects[k]].effect,'hide'):''}</div></div>`)
}
function settings(){
 panelBox('设置',`<div class="prefs">
 ${[['music','音乐音量'],['fx','音效音量']].map(([key,label])=>`<label>${label}<input type="range" min="0" max="100" data-pref="${key}" value="${prefs[key]}"><output>${prefs[key]}</output></label>`).join('')}
 <div class="toggles">${action('opening',prefs.opening===false?'开场 PV 已关':'开场 PV 已开',prefs.opening===false?'close':'pv')}
 ${action('motion',prefs.animate?'动画已开':'动画已关',prefs.animate?'check':'close')}
 ${action('mute',prefs.muted?'开启声音':'静音',prefs.muted?'mute':'music')}
 ${action('slots','存档与读取','save')}${action('about','关于游戏','credits')}</div>
 <p class="tip">选择他的头像，再点「抽取心动卡」。每张卡会解锁一场不同的约会。每人完成 4 场约会开启毕业之约。去「毕业展制作」选方案、组队闯关。约会和制作都能赚取油墨，卡册里可培养卡牌。升阶可解锁背面插图和简讯，在卡册的「双面展台」翻卡。</p>
 ${action('reset','清除新版进度','','danger')}</div>`)
}
function slotsPage(){
 panelBox('存档与读取',`<div class="dateSlots"><p>进度自动保存。手动读取会恢复当时的卡册、简讯与纪念册。</p>${Array.from({length:7},(_,i)=>{
 const d=i?readJSON(KEY+'.'+i,null):data;
 return `<section><span>${i?'存档 0'+i:'自动进度'}<small>${d?Object.keys(d.cards).length+' 张卡　·　'+new Date(d.saved).toLocaleString('zh-CN'):'空白'}</small></span>
 ${i?`<button data-save="${i}">保存</button>${d?`<button data-load="${i}">读取</button>`:''}`:'正在使用'}</section>`
 }).join('')}</div>${inkButton('settings','返回','back')}`)
}
function configure(){
 panelBox('未寄出的夏日',`<div class="boyBio">
 <h2>夏日心动　3.0</h2>
 <p>林夏在六月的临川中学筹备毕业展。打开一封来信，和喜欢的人完成一件小事。点他的名字查看档案，点人物听他聊聊今天。每人八张卡，免费翻开、不会重复。</p>
 <p>原作、三位角色设定板与姓名对应由委托人提供。游戏设计、文字、交互及音乐程序由 Codex 制作。新卡面与场景依照设定板使用 OpenAI 图像生成。没有配音。</p>
 <p>游戏进度保存在当前浏览器。更换设备、清除网站数据或切换网址后，原来的存档不会自动转移。</p>${inkButton('settings','返回设置','back')}</div>`)
}
function viewArt(id){
 const poster=id.startsWith('poster:');
 const src=poster?posterURL(id.slice(7)):cardById[id]?Fest.picture(id):dateArt(id);
 viewer.innerHTML=`<img alt="收藏画面" src="${src}">${circle('zoomOut','关闭大图','close')}`;
 viewer.showModal()
}
function resetProgress(){
 confirmAction('清除新版进度？','心动卡、约会、毕业展、筹备室、手机和结局将清空，保留手动槽。','继续',()=>{
  confirmAction('再次确认清除','自动进度将重新开始。','确认清除',()=>{
   Object.assign(data,freshDates());Fest.sync();persist();overlay.close();home()
  })
 })
}
function flush(){
 if(mode==='pv'){stopOpening();sound.pause(false)}
 if(overlay.open)overlay.close();
 home()
}
function chooseBoy(k){
 if(k!==who()){data.current=k;persist()}
 if(mode==='messages')messages();else if(mode==='dateList')dates();else if(mode==='pickingCards'&&remain(k).length)draw();else if(mode==='pickingCards'){filter=k;album()}else home()
}
function like(id,b){
 if(data.liked.includes(id))data.liked=data.liked.filter(t=>t!==id);else data.liked.push(id);
 persist();b.classList.toggle('on',data.liked.includes(id));
 if(mode==='collection'&&filter==='liked')album()
}
function mute(){
 prefs.muted=!prefs.muted;options();
 if(overlay.open)settings();
 const b=app.querySelector('[data-act=mute]');
 if(b){b.title=prefs.muted?'开启声音':'静音';b.setAttribute('aria-label',b.title);b.innerHTML=ic(prefs.muted?'mute':'music')}
}
const commands={
 home:flush,profile,settings,slots:slotsPage,about:configure,reset:resetProgress,
 close:()=>overlay.close(),zoomOut:()=>viewer.close(),
 mute,motion:()=>{prefs.animate=!prefs.animate;options();settings()},
 opening:()=>{prefs.opening=prefs.opening===false;options();settings()},
 full:async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{toast('当前浏览器无法切换全屏')}},
 clean:()=>app.classList.toggle('noUI'),talk,draw,
 off:()=>{delete data.effects[who()];persist();flush()},
 day:()=>{data.night[who()]=!data.night[who()];persist();flush()},
 poster:()=>viewArt('poster:'+who()),
 album:()=>{filter='all';album()},dates,messages:()=>phoneOpen(),endings:endingsBook,
 showcase:()=>showCards(),room:roomOpen,map:()=>mapOpen(),gifts:()=>giftsOpen(who()),train:()=>training(selected),photo:()=>livePhoto(selected),
 rechat:()=>{delete data.replies[who()];persist();messages()},
 play:()=>play(),again:respond,memory:()=>result(),detail:()=>detail(selected),
 last,together:()=>allEnded()?post('together'):toast('先与三位同学各完成一次毕业之约'),
 equip:()=>{const k=who(),on=data.effects[k]===selected;data.effects[k]=on?'':selected;persist();detail(selected);toast(on?'已关闭主页特效':'已启用「'+cardById[selected].effect+'」')},
 trailer:()=>openPV(),enter:flush,return:flush,skip:()=>pvLaunch?flush():seekPV(OP_SECONDS),
 pvSound:pvToggleAudio,
 pvPlay:()=>{if(pvTime>=36){seekPV(0);pausePV(false)}else pausePV(!pvPaused)},
 restart:()=>{seekPV(0);pausePV(false)}
};
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||b.disabled||!b.isConnected||b.closest('.mini'))return;
 const d=b.dataset;sound.effect('click');
 if(d.act)commands[d.act]?.();
 else if(d.boy)chooseBoy(d.boy);
 else if(d.offer!==undefined)flip(+d.offer);
 else if(d.view)viewArt(d.view);
 else if(d.open||d.date){
  const id=d.open||d.date;data.current=cardById[id].boy;persist();origin=d.open?'album':'dates';
  if(!data.cards[id])draw();
  else if(d.date&&!finished(id)){selected=id;play()}else detail(id)
 }else if(d.like)like(d.like,b);
 else if(d.filter){filter=d.filter;album()}
 else if(d.answer!==undefined&&mode==='response'){const first=reply(selected,+d.answer);sound.effect('clue');result(first)}
 else if(d.chat){data.replies[who()]=+d.chat;persist();messages()}
 else if(d.end)post(d.end);
 else if(d.route){
  const k=d.route.slice(0,-1);data.current=k;persist();
  if(data.ends.includes(d.route))post(d.route);else if(bond(k)===100)last();else dates()
 }else if(d.save){
  const key=KEY+'.'+d.save;
  const save=()=>{persist();put(key,data);slotsPage();toast(volatile?'当前浏览器禁止持久存储':'保存成功')};
  if(readJSON(key,null))confirmAction('覆盖这份存档？','将保存当前进度。','覆盖',save);else save()
 }else if(d.load)confirmAction('读取这份存档？','当前自动进度会被替换。','读取',()=>{Object.assign(data,freshDates(),readJSON(KEY+'.'+d.load,data));Fest.sync();persist();flush()})
});
document.addEventListener('input',e=>{const key=e.target.dataset.pref;if(key){prefs[key]=+e.target.value;e.target.nextElementSibling.value=prefs[key];options()}});
document.addEventListener('pointerdown',e=>{
 if(!e.target.closest('[data-act=pvSound]')&&(!sound.ctx||sound.ctx.state!=='running'))audioGesture()
});
document.addEventListener('keydown',e=>{
 if(e.repeat||overlay.open||viewer.open||ask.open)return;
 if(!e.target.closest('[data-act=pvSound]'))audioGesture();
 if(e.key==='Escape'){
  if(app.classList.contains('noUI'))commands.clean();
  else if(mode==='lobby')settings();else flush()
 }
 if(e.key===' '&&mode==='pv'&&!e.target.matches('button,input')){e.preventDefault();commands.pvPlay()}
});
document.addEventListener('visibilitychange',suspendOpening);
app.addEventListener('pointermove',e=>{
 if(!prefs.animate||e.pointerType!=='mouse'||mode!=='lobby')return;
 app.style.setProperty('--mx',((.5-e.clientX/innerWidth)*10).toFixed(1)+'px');
 app.style.setProperty('--my',((.5-e.clientY/innerHeight)*6).toFixed(1)+'px')
});
if(!data.saved)persist();
options();
if(prefs.opening===false)home();else openPV(true);