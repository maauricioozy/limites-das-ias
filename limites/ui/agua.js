// Maré e a resposta ao ponteiro de todos os temas que reagem. Usa pill, card, liTheme e menuOpen de pilula.js.
const liTide=(()=>{
  // Ondas estacionárias em um recipiente de paredes rígidas.
  // A velocidade inicial depende do ponto atingido. Cada modo reflete e perde energia.
  const limit=(n,lo=0,hi=1)=>Math.max(lo,Math.min(hi,n));
  const tau=2*Math.PI;
  const lifetime=1620;
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const skins=[
    ['#ffebae','#ffb148','#f68719','#ffd75b'],
    ['#cfeaff','#67acff','#247de7','#78cbff'],
    ['#c9f7e9','#56d5b8','#00a489','#60e9d9']
  ];
  const pixels=Math.min(4,Math.max(2,Math.ceil((window.devicePixelRatio||1)*1.5)));
  class Vessel {
    constructor(node,index,pct,wide=false){
      this.node=node;this.i=index;this.p=pct;this.wide=wide;
      this.w=wide?234:60;this.h=wide?74:66;
      this.n=wide?112:52;
      this.topRadius=wide?16:index===0?19:13;
      this.bottomRadius=wide?16:index===2?19:13;
      this.samples=Array.from({length:this.n+1},(_,i)=>{
        const u=i/this.n,x=this.w*u;
        const pad=r=>{const dx=Math.max(0,r-Math.min(x,this.w-x));return r-Math.sqrt(r*r-dx*dx)};
        return {x,u,lo:pad(this.topRadius),hi:this.h-pad(this.bottomRadius),basis:[1,2,3,4,5].map(k=>Math.cos(k*Math.PI*u))};
      });
      this.target=(1-this.p)*this.h;
      this.dryArea=this.samples.reduce((a,s)=>a+limit(this.target,s.lo,s.hi)-s.lo,0);
      this.ctx=node.getContext('2d');
      this.hits=[];
      this.resize();
    }
    resize(){
      this.node.width=Math.ceil(this.w*pixels);
      this.node.height=Math.ceil(this.h*pixels);
      this.ctx.setTransform(this.node.width/this.w,0,0,this.node.height/this.h,0,0);
      this.draw(0,true);
    }
    hit(t,x,amp=1){
      if(!this.p)return;
      const source=limit(x,.06,.94);
      const modes=[1,.67,.32,.18,.08].map((v,k)=>v*Math.cos((k+1)*Math.PI*source));
      this.hits.push({t,source,modes,amp});
      if(this.hits.length>3)this.hits.shift();
    }
    // Ajusta a altura média considerando inclusive os cantos arredondados.
    // Uma onda que encosta no teto não pode apagar nem inventar saldo.
    balance(points){
      if(!this.p||this.p===1)return points.fill(this.target);
      let a=-80,b=80;
      for(let iteration=0;iteration<17;iteration++){
        const offset=(a+b)/2;
        let area=0;
        for(let i=0;i<=this.n;i++){
          const s=this.samples[i];
          area+=limit(points[i]+offset,s.lo,s.hi)-s.lo;
        }
        if(area<this.dryArea)a=offset;else b=offset;
      }
      const dy=(a+b)/2;
      return points.map(y=>y+dy);
    }
    motionAt(t,still){
      const f=[0,0,0,0,0];
      let power=0,reflection=0;
      if(!still)for(const hit of this.hits){
        const age=(t-hit.t)/1000;
        if(age<0||age>lifetime/1000)continue;
        const fade=hit.amp*Math.exp(-2.65*age)*limit((1.62-age)*4);
        const freq=(this.wide?10.4:12.35)*(.76+.24*Math.sqrt(this.p));
        power+=fade*Math.min(1,age*16);
        reflection+=fade*Math.sin(freq*age)*Math.cos(Math.PI*hit.source);
        for(let j=0;j<5;j++){
          const k=j+1;
          const omega=freq*Math.sqrt(k*(1+.043*k*k)*Math.tanh(k*(.7+this.p*2.4)));
          f[j]+=fade*hit.modes[j]*Math.sin(age*omega)*Math.exp(-age*j*1.08);
        }
      }
      const amplitude=(this.wide?14.5:12.0)*limit(Math.sqrt(Math.min(this.p,1-this.p)*9),.54,1);
      const idle=Math.min(this.wide?3.2:2.4,this.p*this.h*.5,(1-this.p)*this.h*.5);
      const front=[],rear=[];
      for(const s of this.samples){
        const wave=s.basis.reduce((sum,c,k)=>sum+f[k]*c,0);
        const resting=idle*Math.sin(tau*s.u+.35);
        front.push(this.target+resting+amplitude*wave);
        rear.push(this.target-.85*resting+amplitude*(.6*wave+.25*f[1]*s.basis[0]));
      }
      return {front:this.balance(front),rear:this.balance(rear),power:Math.min(1.4,power),reflection};
    }
    draw(now,still=false){
      const g=this.ctx,w=this.w,h=this.h;
      g.clearRect(0,0,w,h);
      if(!this.p)return;
      const [top,bottom,deep,shine]=this.palette||skins[this.i];
      const {front,rear,power,reflection}=this.motionAt(now,still);
      const path=(points,dy,solid)=>{
        g.beginPath();
        for(let k=0;k<=this.n;k++)g.lineTo(this.samples[k].x,points[k]+dy);
        if(solid){g.lineTo(w,h+2);g.lineTo(0,h+2);g.closePath()}
      };
      g.save();
      path(rear,-.7,true);
      g.fillStyle=deep;g.globalAlpha=.33;g.fill();g.globalAlpha=1;
      path(front,0,true);
      const water=g.createLinearGradient(0,Math.max(0,this.target-4),w*.18,h);
      water.addColorStop(0,top);water.addColorStop(.84,bottom);water.addColorStop(1,shine);
      g.fillStyle=water;g.fill();
      g.clip();
      const depth=g.createLinearGradient(0,0,w,h*.35);
      depth.addColorStop(0,'#ffffff60');depth.addColorStop(.55,'#ffffff10');depth.addColorStop(1,deep+'30');
      g.fillStyle=depth;g.fillRect(0,0,w,h);
      if(power>.002){
        // Reflexo interno e bolhas, visíveis até com o reservatório cheio.
        const glowX=w*(.49+.59*reflection),gy=h*.6;
        const halo=g.createRadialGradient(glowX,gy,0,glowX,gy,Math.max(w*.45,h*.7));
        halo.addColorStop(0,'#ffffff75');halo.addColorStop(1,'#ffffff00');
        g.globalAlpha=Math.min(1,power*1.3);g.fillStyle=halo;g.fillRect(0,0,w,h);
        const glint=this.samples.map((s,k)=>Math.max(0,front[k])+4+4*power+2*s.basis[2]*reflection);
        path(glint,0,false);g.strokeStyle='#fff9';g.lineWidth=1+power;g.stroke();
        g.globalAlpha=1;
      }
      if(!still&&this.p>.1)for(const hit of this.hits)this.bubbles(hit,now,front);
      g.restore();
      if(this.p<1){
        path(front,.55,false);g.lineWidth=1.1;g.strokeStyle='#ffffffeb';g.stroke();
      }
    }
    bubbles(hit,now,front){
      const g=this.ctx,t=(now-hit.t)/1000;
      for(let j=0;j<4;j++){
        const f=(t-.05-j*.085)/(.72+j*.108);
        if(f<0||f>=1)continue;
        const a=hit.source<.5?1:-1;
        const u=limit(hit.source+a*(.05+j*.081+.055*Math.sin(6*f+j)),.08,.92);
        const radius=(this.wide?1.65:1.32)*[1.1,.66,1.4,.75][j]*Math.min(1,hit.amp)*Math.sin(Math.PI*f)**.46;
        const x=this.w*u,y=this.h-3-f*(this.h-this.target+4);
        if(y-radius<front[Math.round(u*this.n)]||radius<.12)continue;
        g.beginPath();g.arc(x,y,radius,0,tau);
        g.fillStyle='#ffffff5e';g.fill();g.strokeStyle='#ffffffb5';g.lineWidth=.52;g.stroke();
      }
    }
  }
  const BadgeVessel=liThemes.badge(Vessel);
  const vessels=new WeakMap();
  const moving=new Set();
  let frame=0,lastCell=null,lastX=0,lastY=0,lastTime=0;
  const palette={claude:0,codex:1,antigravity:2};
  const canvas='<canvas class="li-water" aria-hidden="true"></canvas>';
  function bind(container,id,available,wide=false){
    const node=container.querySelector('canvas.li-water');
    const old=vessels.get(container),index=palette[id]??0;
    // Atualizações de sessão não devem reiniciar a onda do cartão.
    if(node&&old&&old.theme===liTheme&&old.i===index&&old.p===available&&old.wide===wide){
      if(node!==old.node)node.replaceWith(old.node);
      return;
    }
    if(old){moving.delete(old);vessels.delete(container)}
    if(!node)return;
    const vessel=liTheme==='emblema'?new BadgeVessel(node,index,available,wide):
      liThemes.custom(liTheme)?new liThemes.Material(node,index,available,wide,liTheme,pixels):
      new Vessel(node,index,available,wide);
    vessel.theme=liTheme;
    vessels.set(container,vessel);
  }
  function tick(now){
    frame=0;
    for(const v of moving){
      if(!v.node.isConnected){moving.delete(v);continue}
      v.hits=v.hits.filter(h=>now-h.t<(v.duration||lifetime));
      v.draw(now);
      if(!v.hits.length)moving.delete(v);
    }
    if(moving.size)frame=requestAnimationFrame(tick);
  }
  function leave(){lastCell=null}
  function settle(){
    if(frame)cancelAnimationFrame(frame);
    frame=0;
    for(const v of moving){
      v.hits=[];
      if(v.node.isConnected)v.draw(0,true);
    }
    moving.clear();
    leave();
  }
  function move(id,clientX,press=false,clientY){
    if(!id||menuOpen||motion.matches){leave();return}
    const cell=pill.querySelector('.li-unit[data-p="'+id+'"]');
    const v=cell&&vessels.get(cell);
    if(!v?.p){leave();return}
    const r=cell.getBoundingClientRect(),x=limit((clientX-r.left)/r.width),now=performance.now();
    const y=Number.isFinite(clientY)?limit((clientY-r.top)/r.height):.5;
    const same=lastCell===cell;
    const material=liThemes.custom(liTheme);
    if(material){
      if(same&&!press&&(Math.hypot(x-lastX,y-lastY)<.065||now-lastTime<66))return;
    }else{
      if(same&&!press&&(Math.abs(x-lastX)<=.46||now-lastTime<=290))return;
      if(same&&press&&now-lastTime<230)return;
    }
    const energy=material?(press?1.38:1):press?1.14:same?.65:1;
    lastCell=cell;lastX=x;lastY=y;lastTime=now;
    v.hit(now,x,energy,y);
    moving.add(v);
    const hero=vessels.get(card);
    if(hero&&hero.node.isConnected&&hero.i===v.i&&card.classList.contains('show')){
      hero.hit(now+68,1-x,energy*.89,y);
      moving.add(hero);
    }
    if(!frame)frame=requestAnimationFrame(tick);
  }
  motion.addEventListener('change',settle);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)settle()});
  return {canvas,bind,move,leave,settle};
})();
