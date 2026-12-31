// Os 63 visuais. O menu da pílula e a janela de ajustes usam esta mesma lista.
// Cada desenho recebe a fração que resta (k) e o tempo desde o toque (t), sem imagem externa.
const liThemes=(()=>{
  'use strict';
  // id, nome e legenda em português, nome e legenda em inglês
  const list=[
    ['mare','Maré','Ondas de água','Tide','Water waves'],
    ['luar','Luar','Fases da lua','Moonlight','Moon phases'],
    ['aquario','Aquário','Carpas na água','Aquarium','Koi in water'],
    ['ima','Ímã','Metal líquido','Magnet','Liquid metal'],
    ['duna','Duna','Areia ao vento','Dune','Sand in the wind'],
    ['aurora','Aurora','Luzes polares','Aurora','Polar lights'],
    ['soda','Soda','Bolhas de gás','Soda','Rising bubbles'],
    ['emblema','Emblema','Ícones flutuantes','Badge','Floating marks'],
    ['origami','Origami','Ave de papel','Origami','Paper bird'],
    ['giro','Giro','Ponteiro e luz','Gauge','Needle and light'],
    ['jardim','Jardim','Flores ao vento','Garden','Flowers in the wind'],
    ['arcade','Arcade','Nave em pixels','Arcade','Pixel ship'],
    ['vitral','Vitral','Vidro colorido','Stained glass','Colored glass'],
    ['neve','Neve','Flocos ao vento','Snow','Drifting flakes'],
    ['vinil','Vinil','Disco em rotação','Vinyl','Spinning record'],
    ['lava','Lava','Luz e cera','Lava','Light and wax'],
    ['pisca','Pisca-pisca','Luzes de Natal','Fairy lights','Christmas lights'],
    ['enfeite','Enfeite','Bola de Natal','Ornament','Christmas ball'],
    ['quasar','Quasar','Luz em órbita','Quasar','Orbiting light'],
    ['foguete','Foguete','Decola e pousa','Rocket','Lifts off and lands'],
    ['donut','Donut','Granulado que salta','Donut','Jumping sprinkles'],
    ['holograma','Holograma','Globo projetado','Hologram','Projected globe'],
    ['chip','Chip','Dados no circuito','Chip','Data on the circuit'],
    ['escudo','Escudo','Campo de força','Shield','Force field'],
    ['neon','Neon','Cidade futurista','Neon','Futuristic city'],
    ['prisma','Prisma','Vidro canelado','Prism','Fluted glass'],
    ['nanquim','Nanquim','Pincel e tinta','Ink','Brush and ink'],
    ['voo','Voo','Janela nas nuvens','Flight','Window on clouds'],
    ['perola','Pérola','Esfera que respira','Pearl','Breathing sphere'],
    ['marmore','Mármore','Pedra viva e ouro','Marble','Stone and gold'],
    ['seda','Seda','Cetim que ondula','Silk','Rippling satin'],
    ['cromo','Cromo','Metal que escorre','Chrome','Flowing metal'],
    ['orbita','Órbita','O sol nasce no espaço','Orbit','Sunrise in space'],
    ['tempestade','Tempestade','Raio dentro da nuvem','Storm','Lightning in clouds'],
    ['nevoa','Névoa','Montanhas em tinta','Mist','Ink mountains'],
    ['calibre','Calibre','Relógio em porcelana','Caliber','Porcelain watch'],
    ['dragao','Dragão','Fogo sob as escamas','Dragon','Fire under scales'],
    ['eclipse','Eclipse','Coroas de luz','Eclipse','Light rings'],
    ['hanami','Hanami','Cerejeira ao vento','Hanami','Cherry blossoms'],
    ['pulso','Pulso','Painel de âmbar','Pulse','Amber display'],
    ['gota','Gota','Água em cristal','Droplet','Crystal and water'],
    ['farol','Farol','Luz sobre o mar','Beacon','Lighthouse at sea'],
    ['shinobi','Shinobi','Armas ninja','Shinobi','Ninja tools'],
    ['esferas','Sete Esferas','Esferas no ar','Seven Orbs','Flying orbs'],
    ['corsario','Corsário','Viagem pirata','Corsair','Pirate voyage'],
    ['nitro','Nitro','Corrida de rua','Nitro','Street race'],
    ['salto','Salto Estelar','Voo no espaço','Star Jump','Space flight'],
    ['lumina','Lumina','Luz e magia','Lumina','Magic and light'],
    ['clutch','Clutch','Radar tático','Clutch','Tactical radar'],
    ['bioma','Bioma','Mundo em blocos','Biome','Block world'],
    ['aereo','Aéreo','Carro a jato','Aerial','Rocket car'],
    ['poente','Poente','Velho Oeste','Sundown','Western sunset'],
    ['nordico','Fimbul','Gelo e aço','Fimbul','Ice and steel'],
    ['dobra','Dobra','Buraco negro','Warp','Black hole'],
    ['avesso','Avesso','Luzes e raios','Other Side','Strange lights'],
    ['ambar','Âmbar','Fóssil em resina','Amber','Fossil in resin'],
    ['dalgona','Dalgona','Doce e bolinhas','Dalgona','Sugar and glass'],
    ['escolha','Escolha','Chuva de código','Choice','Digital rain'],
    ['teia','Teia','Cidade em HQ','Web','Comic skyline'],
    ['vigilia','Vigília','Chuva e luar','Night Watch','Bats and rain'],
    ['forja','Forja','Reatores','Forge','Energy cores'],
    ['tridente','Tridente','Fundo do mar','Trident','Sea currents'],
    ['arcano','Arcano','Portal de fogo','Arcane','Ring of fire']
  ];
  // Os códigos dos temas são estáveis. A ordem de "Ver todos" continua a do catálogo.
  const categories=[
    {key:'anime',pt:'Animes',en:'Anime',ids:'shinobi esferas corsario',
      path:'M12 2l2.6 6.9L22 12l-7.4 2.7L12 22l-2.8-7.3L2 12l7.2-3.1z M12 10a2 2 0 1 0 .01 0'},
    {key:'games',pt:'Jogos',en:'Games',ids:'clutch bioma aereo poente nordico arcade',
      path:'M7 6h10q3 0 4 6l1 5a2.5 2.5 0 0 1-4 2l-3-3H9l-3 3a2.5 2.5 0 0 1-4-2l1-5q1-6 4-6z M6 11h4M8 9v4M15 12h.3M18 10h.3'},
    {key:'screen',pt:'Filmes e séries',en:'Movies & TV',ids:'lumina dobra salto escolha avesso ambar dalgona nitro',
      path:'M3 10h18v10H3z M3 10L2 6l18-4 1 4z M7 5l3 3M13 4l3 3'},
    {key:'heroes',pt:'Super-heróis',en:'Superheroes',ids:'teia vigilia forja tridente arcano',
      path:'M12 2l8 3v6c0 5-4 9-8 11-4-2-8-6-8-11V5z M13 7l-4 5h6l-4 5'},
    {key:'nature',pt:'Natureza',en:'Nature',ids:'mare aquario duna jardim neve hanami tempestade nevoa gota farol voo aurora',
      path:'M4 14C3 5 14 7 20 3c1 8-1 17-10 16a7 7 0 0 1-6-5z M3 21l12-11'},
    {key:'space',pt:'Espaço',en:'Space',ids:'luar orbita eclipse quasar foguete',
      path:'M19 12a7 7 0 1 1-14 0 7 7 0 1 1 14 0z M5 12C-6 22 10 16 16 12 23 7 24 3 18 6'},
    {key:'art',pt:'Arte e texturas',en:'Art & textures',ids:'origami vitral nanquim dragao ima prisma perola marmore seda cromo',
      path:'M9 14L19 3a1.5 1.5 0 0 1 2 2L12 16M9 14c-6-1-3 5-7 6 6 2 11 0 10-4z'},
    {key:'tech',pt:'Tecnologia',en:'Technology',ids:'chip holograma escudo neon emblema giro pulso',
      path:'M5 5h14v14H5z M9 9h6v6H9z M9 2v3m6-3v3m4 4h3m-3 6h3M9 19v3m6-3v3M2 9h3m-3 6h3'},
    {key:'objects',pt:'Objetos',en:'Objects',ids:'vinil calibre lava soda donut pisca enfeite',
      path:'M3 7l9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5M12 12v10M7.5 4.5l9 5'},
  ];
  const catalog=new Map(list.map((row,rank)=>[row[0],{row,rank}]));
  const known=id=>catalog.has(id);
  const custom=id=>id!=='luar'&&id!=='mare'&&known(id);
  const swatches=new Map();
  const samples={origami:0,giro:0,jardim:2,arcade:1,vitral:1,neve:0,vinil:1,lava:0,pisca:0,enfeite:1,quasar:0,foguete:1,donut:0,holograma:0,chip:1,escudo:2,neon:0,prisma:1,nanquim:0,voo:1,perola:0,marmore:0,seda:1,cromo:0,orbita:1,tempestade:1,nevoa:0,calibre:0,dragao:0,eclipse:1,hanami:0,pulso:1,gota:2,farol:1,shinobi:2,esferas:2,corsario:2,nitro:2,salto:2,lumina:2,clutch:2,bioma:2,aereo:2,poente:2,nordico:2,dobra:2,avesso:2,ambar:2,dalgona:2,escolha:2,teia:2,vigilia:2,forja:2,tridente:2,arcano:2};
  function cenaComDetalhe(id){
    return Object.hasOwn(colecaoPop,id)||Object.hasOwn(colecaoJogos,id)||
      Object.hasOwn(colecaoCinema,id)||Object.hasOwn(colecaoHerois,id);
  }
  function swatch(id){
    if(samples[id]===undefined)return '';
    if(!swatches.has(id)){
      const c=document.createElement('canvas');
      const round=['giro','vinil','enfeite','quasar','donut','perola'].includes(id);
      [c.width,c.height]=round?[72,72]:id==='escudo'?[78,68]:[64,68];
      if(cenaComDetalhe(id)){
        const ctx=c.getContext('2d',{willReadFrequently:true});
        ctx.translate(-151,-3);
        renderers[id](ctx,234,74,samples[id],.65,0,.5,.5,0);
      }else renderers[id](c.getContext('2d',{willReadFrequently:true}),c.width,c.height,samples[id],.65,0,.5,.5,0);
      swatches.set(id,'<img alt="" src="'+c.toDataURL()+'">');
    }
    return swatches.get(id);
  }
  // Uma miniatura por vez depois da partida, para o menu abrir sem espera já no primeiro clique.
  function aquece(){
    const id=Object.keys(samples).find(id=>!swatches.has(id));
    if(id){swatch(id);setTimeout(aquece,60)}
  }
  setTimeout(aquece,2500);
  // A prévia só muda o desenho desta janela. Só o clique pede para gravar.
  function picker(card,paint,save,failed){
    let saved='mare', preview=null, timer=0, grid, labels, sections;
    // A grade completa e as categorias compartilham os mesmos botões e imagens.
    const current=()=>preview?.dataset.theme||saved;
    function describe(){
      if(!grid?.isConnected)return;
      const b=preview||grid.querySelector('[aria-pressed=true]');
      const head=card.querySelector('.li-picker'), hint=card.querySelector('.li-hint');
      head.classList.toggle('preview',!!preview);
      head.querySelector('.c-title').textContent=preview?labels.preview:labels.title;
      head.querySelector('.li-name').textContent=b.getAttribute('aria-label');
      hint.firstElementChild.textContent=preview?b.dataset.note:labels.hint;
      hint.querySelector('b').textContent=preview?labels.apply:'';
      const toggle=hint.querySelector('.li-toggle');
      toggle.hidden=!!preview;
      toggle.textContent=grid.classList.contains('li-all')?labels.categories:labels.all;
    }
    function show(b,redraw=true){
      clearTimeout(timer);
      if(b?.dataset.theme===saved)b=null;
      if(b===preview)return;
      preview?.removeAttribute('data-preview');
      preview=b;
      preview?.setAttribute('data-preview','');
      describe();
      if(redraw)paint(current());
    }
    function cancel(){show(null)}
    function select(id){
      const next=known(id)?id:'mare';
      if(next!==saved){
        show(null,false);
        saved=next;
      }
    }
    function expand(section){
      for(const set of grid.querySelectorAll('details'))set.open=set===section;
    }
    function reveal(){
      const active=grid.querySelector('[aria-pressed=true]').closest('details');
      expand(active);
    }
    function mode(all){
      cancel();
      grid.classList.toggle('li-all',all);
      if(all){
        const tiles=sections.flatMap(group=>group.tiles);
        grid.replaceChildren(...tiles.sort((a,b)=>catalog.get(a.dataset.theme).rank-catalog.get(b.dataset.theme).rank));
      }else{
        for(const {items,tiles} of sections)items.replaceChildren(...tiles);
        grid.replaceChildren(...sections.map(group=>group.set));
        reveal();
      }
      describe();
    }
    function close(){
      cancel();
      if(!grid?.isConnected)return;
      if(grid.classList.contains('li-all'))mode(false);
      else reveal();
    }
    function mount(el,text){
      labels=text;
      const fresh=el!==grid;
      if(fresh){
        show(null,false);
        grid=el;
        sections=[...grid.querySelectorAll('details')].map(set=>{
          const items=set.querySelector('.li-items');
          return {set,items,tiles:[...items.children]};
        });
        const toggle=card.querySelector('.li-toggle');
        toggle.onclick=()=>mode(!grid.classList.contains('li-all'));
        grid.addEventListener('click',e=>{
          const title=e.target.closest('summary');
          if(!title)return;
          e.preventDefault();
          cancel();
          expand(title.parentElement);
        });
        grid.addEventListener('keydown',e=>{
          if(!e.target.matches('summary'))return;
          const titles=[...grid.querySelectorAll('summary')], at=titles.indexOf(e.target);
          const next={ArrowDown:(at+1)%titles.length,ArrowUp:(at+titles.length-1)%titles.length,Home:0,End:titles.length-1}[e.key];
          if(next!==undefined){e.preventDefault();titles[next].focus()}
        });
        grid.addEventListener('pointerover',e=>{
          if(e.pointerType==='touch')return;
          if(e.target.closest('summary')){cancel();return}
          const b=e.target.closest('button');
          if(b?.contains(e.relatedTarget))return;
          clearTimeout(timer);
          // Não desenha todos os temas no caminho até a miniatura.
          timer=setTimeout(()=>{if(grid===el&&el.isConnected&&card.classList.contains('show'))show(b)},80);
        });
        grid.addEventListener('pointerleave',cancel);
        grid.addEventListener('pointercancel',cancel);
        grid.addEventListener('focusin',e=>{
          if(e.target.matches('summary'))cancel();
          else if(e.target.matches('button:focus-visible'))show(e.target);
        });
        grid.addEventListener('focusout',e=>{if(!el.contains(e.relatedTarget))cancel()});
        grid.addEventListener('click',e=>{
          clearTimeout(timer);
          const b=e.target.closest('button');
          if(!b||b.dataset.theme===saved){cancel();return}
          show(b);
          save(b.dataset.theme).catch(()=>{if(b===preview)cancel();failed()});
        });
      }
      const changed=grid.querySelector('[aria-pressed=true]')?.dataset.theme!==saved;
      if(fresh||changed){
        for(const b of grid.querySelectorAll('[data-theme]'))b.setAttribute('aria-pressed',String(b.dataset.theme===saved));
        if(!grid.classList.contains('li-all'))reveal();
      }
      describe();
    }
    window.addEventListener('keydown',e=>{if(e.key==='Escape')cancel()});
    window.addEventListener('blur',cancel);
    document.addEventListener('visibilitychange',()=>{if(document.hidden)cancel()});
    return {mount,select,current,cancel,close};
  }
  const nameOf=(id,lang)=>(catalog.get(id)?.row||list[0])[lang==='pt'?1:3];
  function options(lang,full=false){
    return categories.map(group=>{
      const ids=group.ids.split(' '), label=lang==='pt'?group.pt:group.en;
      const tiles=ids.map(id=>{
        const {row}=catalog.get(id);
        const [name,note]=lang==='pt'?row.slice(1):row.slice(3);
        const info=full?'<span>'+name+'<span class="mode-sub">'+note+'</span></span>':'';
        const attrs=full?' class="mode"':' aria-label="'+name+'" data-note="'+note+'"';
        return '<button type="button" data-theme="'+id+'" aria-pressed="false"'+attrs+'>'+
          '<i class="li-swatch" aria-hidden="true">'+swatch(id)+'</i>'+info+'</button>';
      }).join('');
      if(full)return '<span class="li-division" role="heading" aria-level="3">'+label+'</span>'+tiles;
      const columns=ids.length>6?Math.ceil(ids.length/2):ids.length;
      return '<details class="li-set" data-category="'+group.key+'">'+
        '<summary><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+group.path+'"/></svg>'+
        '<span>'+label+'</span><small>'+ids.length+'</small></summary>'+
        '<div class="li-items" style="--columns:'+columns+'" role="group" aria-label="'+label+'">'+tiles+'</div></details>';
    }).join('');
  }
  // No Emblema, o símbolo fica em uma plaqueta que balança com a água.
  const plate=mark=>'<span class="li-plate" aria-hidden="true">'+mark+'</span>';
  const limit=(v,lo=0,hi=1)=>Math.max(lo,Math.min(hi,v));
  const tau=2*Math.PI;
  // Um sistema de coordenadas em pixels lógicos mantém a simulação idêntica nas duas escalas.
  function grad(g,x,y,X,Y,...stops){
    const paint=g.createLinearGradient(x,y,X,Y);
    stops.forEach((color,i)=>paint.addColorStop(i/(stops.length-1),color));
    return paint;
  }
  function dot(g,x,y,r,fill){
    if(r<=0)return;
    g.beginPath();g.arc(x,y,r,0,tau);g.fillStyle=fill;g.fill();
  }
  function curve(g,w,h,fn,fill,dy=0){
    g.beginPath();
    for(let n=0;n<=64;n++){
      const u=n/64;
      g.lineTo(w*u,fn(u)+dy);
    }
    if(fill){g.lineTo(w,h+2);g.lineTo(0,h+2);g.closePath();g.fillStyle=fill;g.fill()}
  }
  function seed(n){
    const v=Math.sin(n*17.29+7.51)*2554.32;
    return v-Math.floor(v);
  }
  function envelope(t,rise=.13,fall=1.1){
    return (1-Math.exp(-t/rise))*Math.exp(-fall*t)*limit((2.4-t)*2.2);
  }

  // Aquário. Superfície com reflexo, pequenas cáusticas e uma carpa articulada.
  function koi(g,x,y,dir,a,phase,scale){
    g.save();g.translate(x,y);g.scale(dir*scale,scale);g.rotate(a);
    const sway=Math.sin(phase)*Math.min(1,Math.abs(scale));
    const fin=(path,c)=>{g.fillStyle=c;g.fill(new Path2D(path))};
    g.save();g.translate(-5,.12);g.rotate(.52*sway);
    fin('M1 -.35 Q-1.7 -2.8 -5 -3.1 Q-4 -.7 -3.1 .1 Q-4 1 -4.7 3 Q-1.9 2.8 1 .45Z','#fff6da');
    fin('M0 -.4 Q-2.4 -2.1 -3.6 -2.1 L-2 0 L-3.6 2.1 Q-2 2 0 .4Z','#f5702e');
    g.restore();
    fin('M-3 0 Q-3 -2 -4 -3 Q-.5 -3 2 -1 L3 -1 Q.5 -3.6 -.35 -4 Q3 -4.4 4 -.5 L3 .4 Q1 3 0 3.4 Q-1.5 2 .4 1Z','#ffeed0');
    g.shadowColor='#65311c4d';g.shadowBlur=2;g.shadowOffsetY=.8;
    g.beginPath();g.moveTo(-5.75,0);g.bezierCurveTo(-2,-3.8,4,-4.6,6,-.8);
    g.bezierCurveTo(6.6,2.6,.8,4.5,-5.75,0);g.closePath();
    g.fillStyle=grad(g,0,-3,0,3,'#fffdf4','#fff8de','#ffcc85');g.fill();
    g.shadowColor='transparent';g.clip();
    fin('M4 -4 Q6 -2 3 .1 Q1 .65 1.4 3 L-1 2 Q-.7 -1 -3 -3Z','#fa6026');
    fin('M-7 -1 L-3.8 -2.7 L-2 0 L-4.9 1.4Z','#ef4115');
    dot(g,4.55,-.82,.82,'#412516');dot(g,4.76,-1.1,.23,'#fff');g.restore();
  }
  function aquario(g,w,h,i,k,t,x,y,power){
    const [sky,surface,mid,bed,weed]=[
      ['#fff3dd','#fff2b0','#ffba59','#e47629','#ac461a'],
      ['#e5f4ff','#a8f3ff','#59beff','#3168cd','#133e96'],
      ['#dcfbf5','#bcfff2','#57dfc8','#1494a1','#006064']
    ][i];
    const amount=h*k,level=h-amount;
    const impulse=envelope(t,.055,1.55)*power;
    const lift=limit(Math.min(amount,h-amount)*.56,0,8);
    const wave=u=>level+lift*(.23*Math.sin(tau*u+.3)+impulse*(1.45*Math.cos(3.14*u)*Math.sin(11*t+1.6)*(x-.5)*2+.68*Math.cos(tau*(u-x))*Math.sin(t*16)));
    g.fillStyle=grad(g,0,0,0,h,'#ffffff',sky);g.fillRect(0,0,w,h);
    if(k<=0)return;
    g.save();
    curve(g,w,h,u=>wave(1-u),mid+'81');
    curve(g,w,h,wave,grad(g,0,level,0,h,surface,mid,bed));g.clip();
    const shine=g.createLinearGradient(-8,10,w,h*.6);
    [['#ffffff5c',0],['#ffffff30',.22],['#ffffff00',.6],[bed+'52',1]].forEach(([c,p])=>shine.addColorStop(p,c));
    g.fillStyle=shine;g.fillRect(0,0,w,h);
    for(let j=0;j<6;j++){
      const depth=j/5;
      curve(g,w,h,u=>level+3+depth*amount+2.1*Math.sin(4*u+j*2.5+impulse*3)+1.25*Math.cos(10*u-j+impulse*5),null);
      g.lineWidth=j===0?.95:.5;g.strokeStyle=j===0?'#ffffff7d':'#ffffff39';g.stroke();
    }
    for(let n=0;n<8;n++){
      const flip=n>3,b=flip?w-2-(n%4)*2.5:3+n*2.4,d=3+seed(n+i)*8;
      g.beginPath();g.moveTo(b,h+1);
      g.quadraticCurveTo(b-3,h-d*.6,b+1+impulse*Math.sin(12*t+n)*4,h-d);
      g.quadraticCurveTo(b+2.7,h-d*.48,b+2.2,h+1);
      g.fillStyle=weed+'8c';g.fill();
    }
    const ease=u=>.5-.5*Math.cos(Math.PI*limit(u));
    const swim=power?ease(t/.39)*ease((2.2-t)/.88)*Math.min(1,power*1.45):0;
    const home=[.35,.66,.44][i],end=limit(x,.21,.79),right=end>=home?1:-1;
    const fx=w*(home+(end-home)*swim+.065*impulse*Math.sin(7*t));
    const fy=h-8.2+swim*limit((y-.9)*amount*.35,-12,0)+1.1*impulse*Math.sin(t*12);
    const rest=i===1?-1:1;
    const turn=right*(1-2*ease((t-1.24)/.16));
    const steer=power?ease(t/.1)*ease((2.3-t)/.16):0;
    const dir=rest*(1-steer)+turn*steer;
    if(amount>6)koi(g,fx,Math.max(Math.min(h-3,level+4),fy),dir,impulse*.29*Math.cos(t*10),power?Math.PI*14*limit(t/2.3):0,Math.min(1,amount/13));
    for(let j=0;j<7;j++){
      const life=(t-j*.085)/(1.1+.05*j);
      const f=power&&life>0&&life<1?Math.sin(Math.PI*life):0;
      if(j>2&&!f)continue;
      const px=f?limit(fx+dir*6+Math.sin(life*7+j)*4,3,w-3):[.16,.82,.79][j]*w;
      const py=f?h-8-life*(amount-6):h-[12,10,15][j];
      const r=(.65+seed(j)*1.45)*(f?f:1);
      dot(g,px,py,r,'#ffffff32');g.lineWidth=.55;g.strokeStyle='#ffffffe6';g.stroke();
    }
    g.restore();
    if(k<1){curve(g,w,h,wave,null,.35);g.strokeStyle='#fffffff2';g.lineWidth=1;g.stroke()}
  }

  // Duna. Camadas de areia com deslocamento lateral e grãos em voo balístico.
  function duna(g,w,h,i,k,t,x,y,power){
    const [paper,bone,ridge,slope,floor]=[
      ['#fff9e5','#f5d6a2','#f8ca7c','#e88a4b','#bd512a'],
      ['#f4f8ff','#cedff9','#a8d7ec','#699de0','#365e9b'],
      ['#faffed','#cbead6','#a3deba','#4eb696','#197874']
    ][i];
    const lev=h*(1-k),from=x<.5?1:-1,blow=envelope(t,.075,1.18)*power;
    g.fillStyle=grad(g,1,1,6,h,paper,paper,bone);g.fillRect(0,0,w,h);
    if(!k)return;
    const top=(u,l)=>{
      const dune=.69*Math.cos(u*5+1.9*l+.5*i)+.29*Math.sin(u*10+.7*l);
      const slope=(.5-u)*2*Math.sin(t*6+.1)*from;
      const hollow=Math.exp(-Math.pow(u-x,2)*12)-.44;
      const delta=blow*(1.45*slope+1.7*hollow*Math.sin(t*9));
      return lev+l*h*k+limit(h*k*.32,0,l?8:Math.min(5,lev*.7))*(dune+delta);
    };
    const sands=[grad(g,0,lev,w,h/2,bone,ridge),grad(g,w,lev,0,h,ridge,bone),grad(g,0,0,w,h,bone,ridge),grad(g,4,0,w,h,slope,ridge),grad(g,0,h,w,h,slope,floor)];
    for(let n=0;n<5;n++){
      const a=[.0,.22,.48,.71,.88][n];
      const line=u=>top(n%2?1-u:u,a);
      curve(g,w,h,line,sands[n]);
      curve(g,w,h,line,null,.3);
      g.strokeStyle=n===0?floor+'9c':'#fffce6ac';g.lineWidth=.73;g.stroke();
      if(n>0){
        curve(g,w,h,line,null,2.25);g.lineWidth=.35;g.strokeStyle='#fff5dc7d';g.stroke();
      }
    }
    for(let j=0;j<370;j++){
      const u=seed(j+189),b=seed(j*2.65),cy=top(u,0);
      g.fillStyle=j%3===0?'#fffbed8e':floor+'45';
      g.fillRect(u*w,cy+b*(h-cy),.4+seed(j+12)*.49,.5);
    }
    if(!blow)return;
    for(let n=0;n<70;n++){
      const f=(t-seed(n)*.42)/(.7+seed(433+n)*.76);
      if(f<=0||f>=1)continue;
      const u=(.1+.8*x)+(seed(n+58)-.5)*.33+from*f*(.24+.5*seed(n+88));
      const yy=top(limit(u),.78)-4*f*(1-f)*(7+seed(n+188)*24)*power;
      dot(g,u*w,yy,(.33+.57*seed(n+22))*Math.sin(Math.PI*f)**.42,n%2?'#fff7cf':floor+'d9');
    }
  }

  // Aurora. O horizonte de luz tem camadas com profundidades diferentes e uma cortina de partículas.
  function aurora(g,w,h,i,k,t,x,y,power){
    const [night,deep,glow,lip,secondary]=[
      ['#180f28','#7e2459','#fc6228','#ffdb78','#ff3e86'],
      ['#090f2e','#302e8f','#4c7eff','#71f3ff','#bb59ff'],
      ['#051928','#065677','#00cb9b','#b7ffad','#1bbff3']
    ][i];
    g.fillStyle=grad(g,0,0,w,h,night,deep,night);g.fillRect(0,0,w,h);
    const A=power*envelope(t,.05,1.34);
    for(let n=0;n<55;n++){
      const r=seed(n+2)*.56+.07;
      dot(g,seed(54+n)*w,seed(22+n)*h,r,'#fff9');
    }
    if(!k)return;
    const crest=u=>{
      const v=h*(1-k),du=u-x;
      const amp=Math.min(6,h*k*.44,v*.66);
      return v+amp*(.75*Math.sin(5*u+i)+.25*Math.cos(10*u)+
        2.1*A*Math.sin(8*du-10*t)*Math.cos(2.1*du));
    };
    curve(g,w,h,crest,grad(g,0,h*(1-k),w*.16,h,deep,night,night));
    g.save();g.globalCompositeOperation='screen';
    for(let j=0;j<3;j++){
      const band=(u)=>{
        const amp=A*(y*12+9)*Math.sin(t*9-j-6*(u-x))*Math.exp(-3.8*(u-x)**2);
        return j===0?crest(u):h*(1-k)+k*h*(j===1?.76:.87)+
          Math.min(1,k*4)*((j===1?6:4)*Math.sin(u*5+j*2.4+i)+amp);
      };
      const tint=j===2?secondary:glow;
      const clip=Math.min(1,k*8);
      for(let n=0;n<w*2;n++){
        const u=n/(2*w),edge=band(u);
        const len=(9+12*seed(Math.floor(n/3))+5*Math.sin(13*u+9*t*A)+9*A)*clip;
        const line=grad(g,0,edge-len,0,edge+3,tint+'00',tint+'2d',tint+'ac',tint+'00');
        g.fillStyle=line;g.globalAlpha=(j===0?.57:.69)+.1*Math.sin(7*u);
        g.fillRect(n/2,edge-len,.57,len+3);
      }
      g.globalAlpha=.84;curve(g,w,h,band,null);
      g.strokeStyle=j===2?secondary:lip;g.lineWidth=j===2?.85:1.15;g.stroke();
    }
    if(A){
      const px=w*limit(x+(1-x)*Math.sin(5*t)*.37),py=h*limit(y+.17*Math.sin(9*t));
      const light=g.createRadialGradient(px,py,0,px,py,22);
      light.addColorStop(0,lip+'80');light.addColorStop(1,glow+'00');
      g.fillStyle=light;g.globalAlpha=A*.85;g.fillRect(0,0,w,h);
      for(let j=0;j<20;j++){
        const f=seed(j+15)*tau,r=t*(16+seed(j)*29);
        dot(g,x*w+r*Math.cos(f),y*h+r*Math.sin(f),.85*seed(j+43),lip);
      }
    }
    g.restore();
  }

  // Ímã: ferrofluido preto em fileiras. O cursor puxa os picos, segura por um instante e solta.
  function ima(ctx, w, h, i, k, t, x, y, power) {
    const [spark, hot, hue, aura, deep, ink, dusk] = [
      ['255,242,220', '255,160,70', '250,92,24', '255,52,86', '146,42,10', '18,8,7', '32,21,18'],
      ['230,244,255', '104,190,255', '36,108,255', '128,88,255', '18,48,164', '5,8,22', '17,22,37'],
      ['224,255,246', '78,244,206', '0,184,162', '20,172,236', '0,90,86', '2,15,16', '12,29,30']
    ][i];
    const rgba = (rgb, a) => 'rgba(' + rgb + ',' + a + ')';
    const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
    const tint = (gradient, ...stops) => {
      for (const [at, rgb, a] of stops) gradient.addColorStop(at, rgba(rgb, a));
      return gradient;
    };
    const wash = (style, alpha) => {
      ctx.globalAlpha = alpha; ctx.fillStyle = style; ctx.fillRect(0, 0, w, h); ctx.globalAlpha = 1;
    };

    const depth = clamp(k, 0, 1) * h, top = h - depth;
    const end = clamp((2.4 - t) / .9, 0, 1);
    const force = power > 0 ? Math.pow(power, .6) * end * end * (3 - 2 * end) * (1 - .2 * Math.exp(-28 * t)) : 0;
    const sx = force ? x * w : w / 2, sy = force ? y * h : h / 2;
    const free = Math.max(0, t - .22);                         // tempo desde que o ímã soltou
    const light = Math.min(1, force * Math.exp(-2.1 * free));  // claridade do ímã, sem oscilar
    const wide = 11 + 22 * (1 - Math.exp(-2 * free));          // a onda se espalha depois de solta
    const lag = .06 * (1 - Math.exp(-6 * free));               // e chega atrasada aos picos distantes

    // Câmara escura, com um horizonte de luz atrás do fluido e a claridade do ímã.
    wash(tint(ctx.createLinearGradient(0, 0, 0, h), [0, dusk, 1], [1, ink, 1]), 1);
    if (depth < .01) return;
    wash(tint(ctx.createLinearGradient(0, top - 26, 0, top + 5), [0, aura, 0], [.5, aura, .12], [1, hue, .52]), 1);
    const lamp = tint(ctx.createRadialGradient(sx, sy, 0, sx, sy, 30), [0, hot, .6], [.4, hue, .34], [1, aura, 0]);
    const calmRim = tint(ctx.createLinearGradient(0, 0, w, 0), [0, hue, .4], [.3, hot, 1], [.65, hue, 1], [1, aura, .6]);
    const litRim = tint(ctx.createRadialGradient(sx, sy, 0, sx, sy, 38),
      [0, spark, 1], [.35, hot, 1], [.7, hue, .7], [1, hue, 0]);
    wash(lamp, light);

    const rows = depth < 10 ? 1 : Math.max(2, Math.round(depth / 16)), step = depth / rows;
    ctx.lineJoin = 'round';
    for (let r = 0; r < rows; r++) {
      // Cada fileira mira o cursor: a que fica logo abaixo dele cresce mais.
      const base = top + r * step, count = 7 - r, gap = base - sy - 15;
      const near = Math.exp(-Math.pow(r ? gap : Math.min(0, gap), 2) / 170);
      const pull = force * Math.min(depth * 1.3, r ? 5 + 14 * near : 9 + 11 * near);
      const calm = r ? 2.3 : Math.min(4.2, top * .95, depth * .4);
      const peaks = [];
      for (let j = 0; j < count; j++) {
        const c = (j + .5) * w / count, d = c - sx;
        const a = pull * Math.exp(-d * d / (2 * wide * wide) - 2.5 * free) * Math.cos(15 * free - lag * Math.abs(d));
        peaks.push({
          c: c - .75 * light * d * Math.exp(-d * d / 44),      // a malha se aperta em volta do ímã
          a: a > 0 ? a : .45 * a,                              // na volta, vira uma cratera rasa
          s: 1.8 + .04 * Math.max(0, a) + .25 * r,
          rest: calm * (.5 + .5 * Math.sin(Math.PI * c / w))
        });
      }
      const rise = u => peaks.reduce((z, p) => {
        const d = Math.hypot(u - p.c, .8) - .8;
        return z + p.rest * Math.exp(-d / (2 + .4 * r)) + p.a * Math.exp(p.a > 0 ? -d / p.s : -d * d / 40);
      }, 0);
      const lean = (u, z) => u + .3 * light * z * clamp((sx - u) / 14, -1, 1);

      // O volume se conserva: pico que sobe baixa o nível em volta. Junto ao teto, a queda é maior.
      const heights = [], crest = new Path2D();
      for (let u = -3; u <= w + 3; u += .5) heights.push([u, rise(u)]);
      const inside = heights.slice(6, -6), mean = inside.reduce((sum, [, z]) => sum + z, 0) / inside.length;
      const tall = Math.max(1, ...heights.map(([, z]) => z));
      const line = base + mean * (r ? 1 : 1 + light * Math.max(0, 1 - top / 16));
      for (const [u, z] of heights) crest.lineTo(lean(u, z), line - z);

      // Luz principal à esquerda e cor de apoio à direita; o corpo entra deslocado e cobre o resto do traço.
      const rim = (style, alpha, dx) => {
        ctx.save(); ctx.translate(dx, 0); ctx.globalAlpha = alpha;
        ctx.strokeStyle = style; ctx.stroke(crest); ctx.restore();
      };
      ctx.lineWidth = r ? 1.3 : 1.7;
      rim(rgba(aura, 1), r ? .3 + .4 * light : .85, .8);
      rim(calmRim, r ? .42 : 1, 0);
      rim(litRim, light, 0);
      const body = new Path2D(crest), hip = tall / (tall + step + 5);
      body.lineTo(w + 4, h + 4); body.lineTo(-4, h + 4); body.closePath();
      ctx.fillStyle = tint(ctx.createLinearGradient(0, line - tall, 0, line + step + 5),
        [0, ink, 1], [hip, deep, 1], [hip + .7 * (1 - hip), ink, 1]);
      ctx.save(); ctx.translate(.4, .75); ctx.fill(body); ctx.restore();
      wash(lamp, light * (r === rows - 1 ? .5 : .2));

      // Brilho na ponta de cada pico.
      ctx.fillStyle = rgba(spark, 1);
      for (const p of peaks) {
        const z = rise(p.c), quiet = r ? 0 : calm / 4.2 * (.8 - Math.abs(p.c / w - .36));
        const glint = ctx.globalAlpha = clamp(light * p.a / 12 + quiet, 0, 1);
        ctx.beginPath(); ctx.arc(lean(p.c, z), line - z + .3, .4 + .5 * glint, 0, 7); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    // Luz que vem de baixo e sombra nas laterais, para dar volume.
    wash(tint(ctx.createRadialGradient(w / 2, h + 12, 6, w / 2, h + 12, 44),
      [0, hue, .62], [.5, hue, .2], [1, hue, 0]), Math.min(1, depth / 14));
    wash(tint(ctx.createLinearGradient(0, 0, w, 0), [0, ink, .5], [.16, ink, 0], [.84, ink, 0], [1, ink, .5]), 1);
  }

  // Soda: bebida clara e translúcida. O toque junta uma nuvem de gás, que sobe e estoura na superfície.
  function soda(ctx, w, h, i, k, t, x, y, power) {
    const [foam, pale, body, rich, shade] = [
      ['255,252,246', '255,219,164', '255,183,100', '255,145,54', '172,66,2'],
      ['248,252,255', '194,227,255', '134,197,255', '74,156,250', '12,68,170'],
      ['245,255,252', '180,246,230', '108,230,204', '34,203,175', '0,100,90']
    ][i];
    const TAU = Math.PI * 2;
    const rgba = (rgb, a) => 'rgba(' + rgb + ',' + a + ')';
    const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
    const rnd = n => { const s = Math.sin(n * 127.1 + i * 311.7 + 3) * 43758.5453; return s - Math.floor(s); };
    const tint = (gradient, ...stops) => {
      for (const [at, rgb, a] of stops) gradient.addColorStop(at, rgba(rgb, a));
      return gradient;
    };
    const wash = (style, alpha) => {
      ctx.globalAlpha = alpha; ctx.fillStyle = style; ctx.fillRect(0, 0, w, h); ctx.globalAlpha = 1;
    };

    const depth = clamp(k, 0, 1) * h, top = h - depth;
    const end = clamp((2.4 - t) / .5, 0, 1), fade = end * end * (3 - 2 * end);
    const force = power > 0 ? Math.pow(power, .6) * fade : 0;
    const sx = force ? x * w : w / 2;
    const sy = Math.min(h - 6, Math.max(force ? y * h : 0, top + Math.min(18, depth * .55)));
    const free = Math.max(0, t - .22), light = Math.min(1, force * Math.exp(-1.7 * free));
    wash(rgba(foam, 1), 1);
    if (depth < .01) return;

    // Superfície em disco, com menisco nas paredes. Perto do teto o toque afunda, porque falta ar para subir.
    const edge = 21 - Math.sqrt(441 - Math.pow(Math.max(0, 21 - top, top - h + 21), 2));
    const lens = Math.min(1.3, top * .8, depth * .3), half = w / 2 - edge + .5;
    const spread = 10 + 22 * (1 - Math.exp(-1.8 * free)), even = Math.min(.9, spread * 2.5 / w);
    const swell = force * (top > 8 ? Math.min(4.2, depth * .3) : -6.5) * Math.exp(-2.3 * free) * Math.cos(10.5 * free);
    const surface = (u, side) => top + side * lens * Math.sqrt(Math.max(0, 1 - Math.pow((u - w / 2) / half, 2)))
      - swell * (side > 0 ? 1 : .6) * (Math.exp(-Math.pow(u - sx, 2) / (2 * spread * spread)) - even)
      - .6 * light * Math.sin(u * .52 - t * 12 + side)
      - 1.6 * (Math.exp(-Math.max(0, u - edge) / 2.6) + Math.exp(-Math.max(0, w - edge - u) / 2.6));
    const trace = (side, dy) => {
      ctx.beginPath();
      for (let u = -2; u <= w + 2; u++) ctx.lineTo(u, surface(u, side) + dy);
    };
    const pour = style => {
      ctx.lineTo(w + 2, h + 2); ctx.lineTo(-2, h + 2); ctx.closePath(); ctx.fillStyle = style; ctx.fill();
    };
    const contour = (side, dy, rgb, a, width) => {
      trace(side, dy); ctx.strokeStyle = rgba(rgb, a); ctx.lineWidth = width; ctx.stroke();
    };
    trace(-1, 0); pour(rgba(body, .55));
    trace(1, 0); pour(tint(ctx.createLinearGradient(w * .4, top, w * .6, h),
      [0, body, 1], [Math.min(.3, 5 / depth), pale, 1], [.62, body, 1], [1, rich, 1]));

    // Luz que atravessa o copo, cáustica no fundo e claridade da efervescência.
    const glow = (gx, gy, r) => tint(ctx.createRadialGradient(gx, gy, 0, gx, gy, r), [0, foam, 1], [.5, foam, .35], [1, foam, 0]);
    const lush = .6 * Math.min(1, .35 + depth / 70);
    ctx.save(); ctx.clip();
    wash(glow(w * .3, top + depth * .34, 12 + depth * .34), lush);
    wash(glow(w * .68, h + 3, 8 + depth * .25), lush);
    wash(glow(sx, sy, 22), .6 * light);
    ctx.restore();
    wash(tint(ctx.createLinearGradient(0, 0, w, 0), [0, shade, .22], [.13, shade, 0], [.87, shade, 0], [1, shade, .22]), 1);
    contour(-1, 0, rich, .5, .8);
    contour(1, 0, rich, .95, 1);
    contour(1, 1.15, foam, .95, 1);

    // Bolha de cristal: aro no tom da bebida, luz refratada embaixo e brilho em cima.
    const glass = tint(ctx.createRadialGradient(.34, .4, .05, 0, 0, 1), [0, foam, .95], [.5, foam, .4], [1, foam, .14]);
    const gem = (gx, gy, r, a) => {
      ctx.save(); ctx.translate(gx, gy); ctx.scale(r, r); ctx.globalAlpha = a;
      ctx.beginPath(); ctx.arc(0, 0, 1, 0, TAU); ctx.fillStyle = glass; ctx.fill();
      ctx.strokeStyle = rgba(shade, .55); ctx.lineWidth = .55 / r; ctx.stroke();
      ctx.beginPath(); ctx.arc(-.36, -.38, .27, 0, TAU); ctx.fillStyle = '#fff'; ctx.fill();
      ctx.restore();
    };

    // Gás em repouso, preso às paredes e ao fundo, mais o colar de espuma na superfície.
    const resting = [[9.5, 45, 1.6], [7, 37.5, .9], [13, 53.5, 2.4], [18, 59.2, 1.2], [25, 61.8, .8], [39, 61.6, 1], [46, 58, 2],
      [51.5, 51.5, 1.2], [55, 43, 1.9], [56.5, 35, .9], [53.5, 27, 1.2], [7.5, 26, 1.2], [54, 18.5, .8], [10.5, 18, .8]];
    resting.forEach(([gx, gy, r], n) => {
      const bx = i === 1 ? w - gx : gx, by = gy + .8 * i;
      const sway = light * Math.exp(-(Math.pow(bx - sx, 2) + Math.pow(by - sy, 2)) / 500) * Math.sin(t * 17 + n);
      gem(bx + sway, by, r, .95 * clamp((by - r - surface(bx, 1) - .2) / .8, 0, 1));
    });
    const collar = [[edge + 2.8, 1.5], [edge + 5.5, 1], [edge + 7.4, .7], [w - edge - 2.6, 1.2], [w - edge - 4.8, .75]];
    for (const [bx, r] of collar) gem(bx, surface(bx, 1) - r * .15, r * Math.min(1, depth / 6), 1);

    // Efervescência: a nuvem nasce no toque e três filetes sobem do fundo. A bolha encosta, espera e estoura.
    const cloud = Math.round((15 + 7 * power) * clamp(depth / 40, .5, 1));
    for (let n = 0; force && n < cloud + 9; n++) {
      const train = n >= cloud, a = rnd(n), b = rnd(n + 40), turn = n * 2.4 + a + .05 * sx;
      const far = (1.2 + 2.1 * Math.sqrt(n)) * (.85 + .3 * b);
      const r = (train ? .7 + .4 * a : (1 + 2.3 * a * a) * (.8 + .2 * Math.min(1, t * 12))) * Math.min(1, depth / 12);
      const bx = train ? w * (.24 + .26 * (n % 3)) + 2 * a : clamp(sx + 1.2 * far * Math.cos(turn), r + 2, w - r - 2);
      const by = train ? h - 3 : clamp(sy + .85 * far * Math.sin(turn), top + r + 2.5, h - r - 1.5);
      const age = Math.max(0, t - (train ? .15 + .08 * (n - cloud) : .1 + .5 * rnd(n + 80)));
      const speed = 38 + 14 * r + 14 * b, rise = Math.max(.5, by - top);
      const arrival = (rise + Math.sqrt(rise * rise + .8 * speed * rise)) / (2 * speed);
      const way = Math.min(1, age / arrival), burst = (age - arrival - .09) / .32;
      const px = bx + 1.3 * Math.sin(age * 8 + n) * Math.min(1, age * 3);
      const line = surface(px, 1), alpha = fade * (train ? Math.min(1, age * 8) : 1);
      if (burst < 0) {
        const lift = way < 1 ? speed * age * age / (age + .2) : rise;
        gem(px, by - lift + (line - top) * way * way, r * (1 + .15 * way), alpha);
      } else if (burst < 1) {
        const jump = 4 * burst * (1 - burst) * Math.min(top + 3, 5 + 9 * b), drop = .9 - .3 * burst;
        ctx.globalAlpha = alpha * (1 - burst); ctx.lineWidth = .8;
        ctx.fillStyle = ctx.strokeStyle = rgba(rich, 1);
        ctx.beginPath(); ctx.ellipse(px, line, r * (1 + 2 * burst), r * (.4 + .6 * burst), 0, 0, TAU); ctx.stroke();
        for (const side of r > 1.6 ? [-1, 0, 1] : [0]) {
          ctx.beginPath(); ctx.arc(px + side * (1 + 4.5 * burst), line - jump * (side ? .6 : 1), drop, 0, TAU); ctx.fill();
        }
        ctx.globalAlpha = 1;
      }
    }
  }

  // Origami. O nível é a aresta superior das dobras. A ave levanta voo com o toque.
  function origami(g,w,h,i,k,t,x,y,power){
    const [paper,light,mid,ridge,ink,sun]=[
      ['#fff7e8','#ffe1cc','#faac86','#cf543d','#812738','#ee6648'],
      ['#f4f8ff','#d7e7ff','#9cbde9','#446bb1','#233a78','#ee6e58'],
      ['#f6fcef','#d2f2e3','#96cfbd','#238673','#155969','#f6995d']
    ][i];
    const wide=w>110,H=h*(1-k),s=wide?1.48:1;
    const a=power*envelope(t,.1,1.65),dir=x<.5?-1:1;
    const flight=power*Math.sin(Math.PI*limit(t/2.4))**2*Math.exp(-.52*t);
    const wind=dir*(a+flight*.55);
    const poly=(paint,...p)=>{
      g.beginPath();g.moveTo(p[0],p[1]);
      for(let j=2;j<p.length;j+=2)g.lineTo(p[j],p[j+1]);
      g.closePath();g.fillStyle=paint;g.fill();
    };
    g.fillStyle=grad(g,0,0,w,h,paper,'#fffdf7',light);
    g.fillRect(0,0,w,h);
    if(k){
      // Duas faces por dobra, com luz vinda do alto à esquerda.
      const N=wide?11:4;
      const fold=Math.min(6,H*.46,(h-H)*.33);
      for(let row=0;row<4;row++){
        const points=[];
        const base=H+(h-H)*[0,.35,.64,.81][row];
        for(let j=0;j<=N;j++){
          const u=j/N;
          const px=u*(w+8)-4+wind*3*Math.sin(j+row*5);
          const dy=(j%2?1:-1)*(.45+.54*seed(j*7+row*3));
          const r=row===0?fold:Math.min(7,(h-H)*.18);
          const amt=Math.exp(-((u-x)**2)*8)*a*Math.sin(t*8+j*1.4)*.86;
          points.push([px,limit(base+r*(dy+amt),0,h)]);
        }
        const end=row===3?h+1:base+(h-H)*.5;
        const color=[light,light,mid,ridge][row];
        for(let j=0;j<N;j++){
          const [p,b]=points[j],[q,c]=points[j+1],split=(p+q)*.5+((row+j)%2?1:-1)*4;
          poly(grad(g,p,b,q,end,color,[light,mid,mid,ridge][row]),p-.3,b,q+.3,c,q+.3,end,p-.3,end);
          poly((row+j)%2?ink+'14':'#fff9',p,b,q,c,split,end);
          poly('#fff9',p,b,q,c,q,c+.46,p,b+.46);
        }
      }
    }
    const sx=w-(wide?27:9.2)+wind*2.5,sy=wide?20:9.5;
    dot(g,sx,sy,wide?10:4.65,sun);
    for(let j=0;j<3;j++){
      g.fillStyle='#ffffffbd';
      g.fillRect(sx-12+j*5,sy+2+j*2,13-j,.66);
    }
    for(let j=0;j<(wide?215:85);j++){
      g.fillStyle=j%2?'#ffffffb0':ink+'1c';
      g.fillRect(w*seed(j+5),h*seed(311+j),seed(j*4+1)*2+.4,.32);
    }
    // Cada asa gira em uma dobra independente no dorso da ave.
    const cx=w-(wide?50:15)+flight*(x-.81)*(wide?40:28)+2.7*wind;
    const cy=h-(wide?20:9.4)-s*flight*(11+(1-y)*19)-s*a*2;
    const wing=(.5+.5*Math.sin(14*t))*(a+.55*flight);
    g.save();g.translate(cx,cy);g.scale(-s,s);
    g.rotate(-.1*wind+.1*flight*Math.cos(t*6));
    g.save();g.translate(-1.5,3.9);g.scale(1,.29);
    dot(g,0,0,6.3,ink+'29');g.restore();
    poly(ink,-2,1,-12,-4,-5,2);
    poly(ridge,-2,.8,-10,-3,-4,-1);
    poly(ink,-4,0,2,-10+wing*7,4,1);
    poly(sun,-5,-.4,1,-9.7+wing*7,-.5,-.4);
    poly(ink,1,1,6,-5.8,9.6,-3.2,6.1,-4,4,1.2);
    poly('#fff9ed',-6,-.7,4,-1,2.5,2.4,-1,3.2);
    poly(sun,-4,0,2,1.2,-1,3);
    poly(ridge,-4,.5,-9,-8.2+10*wing,3,.3);
    poly('#fffaf4',-3,.3,-8.6,-8+10*wing,-.4,-1.6);
    poly(ink+'8c',-3,0,-.4,-1.6,2,.4);
    g.restore();
    for(let j=0;j<7&&flight>.001;j++){
      const f=(t*.74+j*.141)%1;
      g.save();g.globalAlpha=limit(2*flight*Math.sin(f*Math.PI));
      g.translate(cx+dir*f*26+3*Math.sin(j),cy+5-f*28+Math.sin(j*19)*6);
      g.rotate(-f*5+j*3);poly(j%2?sun:ink,-1,0,1,-.65,.5,.5);
      g.restore();
    }
  }

  // Giro. A escala iluminada é fixa. Um segundo ponteiro corre até o cursor e volta.
  function giro(g,w,h,i,k,t,x,y,power){
    const [hot,dim,tip,accent]=[
      ['#ffc667','#bc4b14','#fff7cd','#ff6a35'],
      ['#81dfff','#1b6bcc','#e4f8ff','#3b94ff'],
      ['#65ffcf','#00826e','#f4ffde','#23c790']
    ][i];
    const wide=w>110,cx=wide?w-42:w*.5,cy=h*.5,r=Math.min(h,wide?h-5:w)*.5;
    const begin=Math.PI*.73,span=Math.PI*1.54;
    const sweep=limit(power*(1-Math.exp(-9*t))*Math.exp(-1.4*t)*limit((2.4-t)*3)*1.55);
    const radial=(R,...colors)=>{
      const p=g.createRadialGradient(0,0,0,0,0,R);
      colors.forEach((c,j)=>p.addColorStop(j/(colors.length-1),c));return p;
    };
    const line=(a,lo,hi,color,size)=>{
      const X=Math.cos(a),Y=Math.sin(a);
      g.beginPath();g.moveTo(lo*X,lo*Y);g.lineTo(hi*X,hi*Y);
      g.strokeStyle=color;g.lineWidth=size;g.stroke();
    };
    const arc=(a,b,R,color,size)=>{
      if(b<=a)return;
      g.beginPath();g.arc(0,0,R,a,b);g.lineWidth=size;g.strokeStyle=color;g.stroke();
    };
    g.fillStyle=grad(g,0,0,w*.6,h,'#19202a','#101317','#090c12');
    g.fillRect(0,0,w,h);
    if(wide){
      for(let j=0;j<32;j++){
        g.fillStyle=j<Math.round(k*32)?hot:dim+'55';
        g.fillRect(13+j*3.9,h-9,2.7,3.1);
      }
    }
    g.save();g.translate(cx,cy);
    const shift=sweep*11*(x-.5);
    dot(g,0,0,r,grad(g,-28+shift,-29,24,26,'#f7f7ff','#5d6674','#edf2f8','#37414c','#151e2e','#a7acb7'));
    for(let j=0;j<80;j++)line(tau*j/80,r-1.7,r-.44,j%2?'#070b12a0':'#ffffff88',.54);
    dot(g,0,0,r-2.15,radial(r-2,'#27303a','#151c28','#0c111b','#06080c'));
    const rail=r-5.3;
    arc(begin,begin+span,rail,'#343b44',3.9);
    arc(begin,begin+span*k,rail,grad(g,-r,r,r,.08*r,dim,hot,hot,accent),3.2);
    for(let j=0;j<=40;j++){
      const a=begin+span*j/40,major=j%4===0;
      line(a,rail-(major?3.5:1.6),rail+2.4,'#030610e7',major?1.05:.64);
      if(major)line(a+.025,rail-3,rail+.5,j<=40*k?tip:'#adb3bf',.54);
    }
    const value=begin+span*k;
    if(k){
      dot(g,Math.cos(value)*rail,Math.sin(value)*rail,2.35,dim);
      dot(g,Math.cos(value)*rail,Math.sin(value)*rail,1.58,tip);
    }
    const angle=Math.atan2(y-.5,x-.5);
    const to=limit(((angle-begin+tau)%tau)/span);
    const probe=limit(k+(to-k)*sweep*(1+.16*Math.sin(19*t)));
    if(sweep>.002){
      const a=begin+probe*span;
      g.save();g.globalAlpha=limit(sweep*2.2);
      const x0=rail*Math.cos(a),y0=rail*Math.sin(a);
      const halo=g.createRadialGradient(x0,y0,.2,x0,y0,13);
      halo.addColorStop(0,tip+'ee');halo.addColorStop(.38,hot+'9a');halo.addColorStop(1,dim+'00');
      dot(g,x0,y0,13,halo);
      line(a,rail-6,rail+3,'#04060a',2.9);line(a,rail-5.7,rail+2.5,tip,1.6);
      g.restore();
    }
    // Indicadores de aceleração na base do mostrador.
    for(let j=-2;j<=2;j++){
      const n=limit(k*5-(j+2));
      const size=1.9+sweep*(2+1.75*Math.sin(18*t-j));
      g.fillStyle=n?hot:'#4b5662';
      g.fillRect(j*3.4-1,rail+1-size,2,size);
    }
    if(wide){
      g.save();g.rotate(begin+probe*span);
      g.beginPath();g.moveTo(-5,1.8);g.lineTo(rail-1,0);g.lineTo(-5,-1.8);
      g.closePath();g.fillStyle=accent;g.fill();
      g.restore();dot(g,0,0,5.4,'#080c10');dot(g,0,0,3.7,'#7c8691');dot(g,0,0,2,'#141820');
    }
    g.restore();
  }

  // Jardim. A haste à direita cresce com o saldo. O vento solta pétalas e pólen.
  function jardim(g,w,h,i,k,t,x,y,power){
    const [paper,leaf,tint,petal,heart,vein]=[
      ['#fff4d9','#478964','#e2e6a4','#f6703f','#9e381e','#224f43'],
      ['#eaf6ff','#25817a','#b6e5dc','#7168dd','#372575','#184e61'],
      ['#efffe3','#198765','#bced93','#e3508a','#852154','#10605d']
    ][i];
    const wide=w>110,wind=power*envelope(t,.12,1.35),from=x<.5?1:-1;
    const breeze=(u,z)=>wind*(.62+Math.exp(-13*(u-x)**2))*(.61+.46*y)*
      (.57*from+.52*Math.sin(7.3*t-z));
    const sky=grad(g,0,1,0,h,paper,'#fffdf4',paper,tint);
    g.fillStyle=sky;g.fillRect(0,0,w,h);
    for(let j=1;j<=23;j++){
      const a=seed(j*11),b=seed(j*16);
      dot(g,a*w,h*b,1+seed(j)*2+(j%3===0?1:0),'#ffffff84');
    }
    const stroke=(line,color,width)=>{
      g.lineWidth=width;g.strokeStyle=color;g.beginPath();line();g.stroke();
    };
    function frond(px,py,length,angle,shade,side){
      g.save();g.translate(px,py);g.rotate(angle);g.scale(length/10,length/10);
      g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(5,-3.5,10,.4);
      g.quadraticCurveTo(3.8,4.6,0,0);g.closePath();g.fillStyle=shade;g.fill();
      g.beginPath();g.moveTo(.7,0);g.quadraticCurveTo(4.5,-.47,9.4,.24);
      g.quadraticCurveTo(4.5,side*3.8,.7,0);g.fillStyle='#f6ffc467';g.fill();g.restore();
    }
    function bloom(px,py,r,z,pale=false){
      g.save();g.translate(px,py);g.rotate(z);
      const petals=pale?6:8;
      for(let j=0;j<petals;j++){
        g.rotate(tau/petals);
        g.beginPath();g.ellipse(0,-.55*r,.252*r,.54*r,0,0,tau);
        g.fillStyle=pale?'#fffdf4':j%2?petal:heart;g.fill();
        if(!pale){
          g.beginPath();g.ellipse(0,-.71*r,.18*r,.32*r,.06,0,tau);
          g.fillStyle=j%2?'#ffdfac61':petal;g.fill();
        }
      }
      dot(g,0,0,r*.41,heart);dot(g,0,-.2,r*.29,'#ffda62');
      dot(g,-r*.08,-r*.16,.087*r,'#fff4bc');g.restore();
    }
    // O primeiro plano tem folhas, ramos e flores em profundidades diferentes.
    g.lineCap='round';
    const soil=h-4;
    const top=soil-k*(soil-9),edge=w-4.9;
    stroke(()=>{g.moveTo(edge,soil);g.lineTo(edge,9)},leaf+'28',1.5);
    if(k){
      stroke(()=>{g.moveTo(edge,soil);g.lineTo(edge,top)},leaf,1.6);
      for(let j=0;j<6;j++){
        const yy=soil-10*j-5;
        const a=limit((yy-top)/8);
        if(a>0)frond(edge,yy,6*a,-2.26+.32*breeze(.95,j),j%2?leaf:vein,1);
      }
      if(k>.12)bloom(edge-.25,top,2.8,.4*breeze(.95,.5));
    }
    const count=wide?32:13;
    for(let j=0;j<count;j++){
      const u=j/(count-1),a=seed(j*4+17),v=seed(j*13+2);
      const length=(5+6*v+3*k+9*Math.abs(2*u-1)**5)*(wide?1.18:1);
      const px=w*u,tilt=(u-.5)*.82+(v-.5)+.39*breeze(u,a);
      frond(px,h+1,length,-Math.PI/2-tilt,j%3?leaf:vein,j%2?-1:1);
    }
    const branches=wide?[[.72,17,6],[.81,35,8],[.925,22,7],[.867,14,5],[.62,9,3]]:
      [[.09,18,4],[.225,8,4.1],[.73,7,3.4],[.865,12,5.4],[.49,4.7,2.6]];
    branches.forEach(([u,height,r],j)=>{
      const sway=breeze(u,j*.53);
      const px=limit(w*u+height*.24*sway,r,w-r),py=h-height+.7*sway;
      stroke(()=>{g.moveTo(u*w,h+1);g.quadraticCurveTo(px-4,h-height*.48,px,py)},vein,1);
      frond(px-.6,py+height*.59,5.5,-2.58+sway*.3,leaf,1);
      bloom(px,py,r,.5*j+sway*.5,j===2||j===0);
    });
    if(wind<=.001)return;
    g.save();
    for(let j=0;j<14;j++){
      const f=limit((t-.38*seed(33+j))/(.86+seed(17+j)));
      if(f===0||f===1)continue;
      const u=branches[j%branches.length][0];
      const X=w*u+(x-u)*f*w*.48+from*(f*9+3*Math.sin(8*f+j));
      const Y=h-8-(wide?12:3)*seed(j)-f*(24+23*seed(123+j)+9*y)-10*Math.sin(f*Math.PI);
      g.globalAlpha=limit(1.3*power*Math.sin(f*Math.PI));
      if(j%3){
        dot(g,X,Y,.66+seed(15+j)*.5,j%2?'#eda020':'#ffffff');
      }else{
        g.beginPath();g.ellipse(X,Y,.9,1.96,9*f+j,0,tau);g.fillStyle=petal;g.fill();
      }
    }
    g.restore();
  }

  // Arcade. Paisagem em paralaxe. A nave dá impulso e o medidor continua indicando a cota.
  function arcade(g,w,h,i,k,t,x,y,power){
    const [night,dusk,horizon,rock,jet,glow]=[
      ['#191432','#522065','#ff7651','#33184e','#ff9857','#ffe183'],
      ['#080d2c','#222079','#af66eb','#1d1765','#4aa7ff','#83faff'],
      ['#0a1835','#163572','#16bcba','#072c49','#34eea4','#d9ff93']
    ][i];
    const wide=w>110,lift=power*envelope(t,.115,1.22),dir=x>=.5?1:-1;
    const f=limit(t/2.4),travel=Math.sin(f*Math.PI)**2*power;
    const dx=(10*lift+11*travel)*dir;
    const pix=(X,Y,W,H,fill)=>{
      g.fillStyle=fill;g.fillRect(Math.round(X),Math.round(Y),W,H);
    };
    g.fillStyle=grad(g,0,0,0,h,night,night,dusk,horizon);
    g.fillRect(0,0,w,h);
    const wrap=(n,size)=>((Math.round(n)%size)+size)%size;
    for(let j=0;j<(wide?86:36);j++){
      const px=wrap(w*seed(j+3)-dx*(j%3+1)*.22,w),py=seed(j*6.1+2)*h*.72;
      if(!wide&&px>10&&px<w-9&&py>11&&py<h-21)continue;
      pix(px,py,1,1,j%4?'#fffad5c9':glow);
      if(j%11===0){
        pix(px-1,py,3,1,'#fffc');pix(px,py-1,1,3,'#fffc');
      }
    }
    // Meia esfera escalonada e linhas do horizonte de um monitor de fósforo.
    const sunX=w-(wide?33:8)-dx*.09,sunY=h-(wide?30:19),radius=wide?16:6;
    for(let j=-radius;j<=radius;j++){
      const half=Math.floor(Math.sqrt(radius*radius-j*j));
      if(j>0&&j%3===0)continue;
      pix(sunX-half,sunY+j,2*half+1,1,j<0?glow:horizon);
    }
    for(let row=0;row<2;row++){
      const base=h-10+row*2;
      for(let col=0;col<w;col+=2){
        const u=col+dx*(row+1)*.6+row*51;
        const top=base-Math.round((1+Math.sin(.21*u)+.62*Math.sin(.43*u))*2.5)-(wide?4:0);
        pix(col,top,2,h-top,row?night:rock);
        if(!row)pix(col,top,2,1,horizon);
      }
    }
    // Sprite original de nove colunas. A fuselagem é branca nas três telas.
    const sprite=[
      '  a      ',
      '  wa     ',
      ' owwwc   ',
      ' wwwwccc ',
      ' owwwwwww',
      '  wa     ',
      '  a      '
    ];
    const unit=wide?2:1;
    const centerX=wide?w-70:15;
    const px=limit(centerX+(w*x-centerX)*limit(travel*.91)+dir*6*lift,7*unit,w-6*unit);
    const py=h-(wide?29:15)-lift*5-travel*(5+(1-y)*17);
    const colors={a:jet,o:horizon,w:'#fffbf1',c:'#7efaff'};
    g.save();g.translate(Math.round(px),Math.round(py));g.scale((travel>.14||lift>.25?dir:1)*unit,unit);
    const trail=3+Math.round(lift*4+travel*5);
    pix(-trail-3,0,trail,1,glow);pix(-trail-2,1,trail-2,1,jet);
    if(lift>.02)for(let j=0;j<8;j++){
      const z=(t*2.6+seed(j+49))%1;
      g.globalAlpha=limit((1-z)*lift*1.75);
      pix(-5-z*22,(j%3-1)*(1+z*4),2,1,j%2?glow:jet);
    }
    g.globalAlpha=1;
    sprite.forEach((row,j)=>{
      for(let c=0;c<row.length;c++)if(row[c]!==' ')pix(c-4,j-3,1,1,colors[row[c]]);
    });
    g.restore();
    pix(0,h-9,w,9,night);
    const n=wide?32:13,span=w-12, step=span/n;
    for(let j=0;j<n;j++){
      const a=Math.floor(j*step),b=Math.floor((j+1)*step)-1;
      const pct=limit(k*n-j);
      pix(6+a,h-6,b-a,3,'#ffffff28');
      if(pct>0){
        pix(6+a,h-6,(b-a)*pct,3,jet);pix(6+a,h-6,(b-a)*pct,1,glow);
      }
    }
    for(let n=0;n<h;n+=3)pix(0,n,w,1,'#0b00131a');
  }

  // Interpolação e cores para os quatro materiais a seguir.
  const suave = v => { const u = limit(v); return u * u * (3 - 2 * u); };
  const mix = (a, b, p) => a.map((v, n) => v + (b[n] - v) * p);
  const cor = (c, a = 1) => `rgba(${c.map(v => Math.round(v)).join(',')},${limit(a).toFixed(3)})`;

  // Vitral art nouveau: cada vidro acende conforme k e o toque solta um feixe que se quebra de faceta em faceta.
  function vitral(g, w, h, i, k, t, x, y, power) {
    const largo = w > 100, cota = limit(k), branco = [255, 255, 255];
    const paletas = [
      { vidro: [[222, 84, 34], [245, 148, 36], [252, 198, 84], [188, 50, 34], [238, 152, 108]], folha: [134, 152, 58], metal: [82, 45, 26], ouro: [255, 220, 170], leite: [255, 249, 236], fumo: [217, 207, 191], luz: [242, 136, 34] },
      { vidro: [[36, 82, 214], [70, 134, 242], [134, 188, 252], [34, 52, 160], [124, 114, 230]], folha: [62, 154, 178], metal: [34, 44, 78], ouro: [212, 228, 255], leite: [245, 249, 255], fumo: [201, 208, 222], luz: [48, 110, 242] },
      { vidro: [[10, 148, 134], [40, 194, 160], [140, 222, 156], [8, 106, 118], [178, 218, 92]], folha: [52, 142, 82], metal: [22, 66, 60], ouro: [204, 248, 228], leite: [243, 253, 248], fumo: [199, 213, 206], luz: [8, 170, 148] }
    ];
    const tons = paletas[i] || paletas[0];
    // Papoula, íris e lótus. Cada pétala: ângulo, alcance, largura, ponta, cor.
    const flores = [
      [[-1.3, .86, .56, 1.15, 3], [1.3, .86, .56, 1.15, 3], [-.66, 1, .58, 1.15, 0], [.66, 1, .58, 1.15, 0], [0, .98, .6, 1.15, 1]],
      [[-1.85, .95, .56, .9, 4], [1.85, .95, .56, .9, 4], [-.5, 1.05, .56, .5, 1], [.5, 1.05, .56, .5, 1], [0, 1.1, .6, .3, 0]],
      [[-1.42, .92, .6, .06, 3], [1.42, .92, .6, .06, 3], [-.94, 1, .62, .06, 0], [.94, 1, .62, .06, 0], [-.47, 1.05, .62, .06, 1], [.47, 1.05, .62, .06, 1], [0, 1.1, .66, .06, 2]]
    ];

    // O feixe nasce no toque, recua um nada, ganha embalo até a outra margem e se apaga.
    const px = Number.isFinite(x) ? limit(x) : .5, py = Number.isFinite(y) ? limit(y) : .5;
    const vivo = power > 0 && t > 0 && t < 2.4, forca = vivo ? Math.min(1.4, power) : 0;
    const brilho = vivo ? forca * suave(t / .12) * (1 - suave((t - 1.65) / .75)) : 0;
    const eixo = 1.13, ax = Math.cos(eixo), ay = Math.sin(eixo), nx = ay, ny = -ax;
    const tx = px * w, ty = py * h, alvo = tx * nx + ty * ny, rumo = px < .5 ? 1 : -1, meia = largo ? 17 : 11.5;
    const vao = (rumo > 0 ? w * nx - alvo : alvo - h * ny) + 12;
    const frente = vivo ? alvo + rumo * (vao * suave((t - .16) / 2.1) - 6 * Math.sin(Math.PI * limit(t / .64))) : 0;

    // Quanto de luz chega a um ponto: clarão na frente do feixe e um rastro que esfria atrás.
    const banho = (a, b) => {
      if (!brilho) return 0;
      const d = (a * nx + b * ny - frente) * rumo;
      return brilho * (d > 0 ? Math.exp(-2 * d * d / (meia * meia)) : Math.exp(d / (meia * 1.6)));
    };
    const prisma = (d, f) => {
      const m = rumo * meia, luz = (c, q) => `rgba(${c},${limit(q * f * brilho).toFixed(3)})`;
      return grad(g, nx * (d + m), ny * (d + m), nx * (d - m), ny * (d - m),
        luz('255,64,96', 0), luz('255,108,62', .52), luz('255,218,84', .72), luz('255,255,255', .96),
        luz('255,255,255', .96), luz('66,200,255', .62), luz('112,88,255', .52), luz('112,64,255', 0));
    };
    const faixa = () => {
      const a = nx * frente, b = ny * frente, u = ax * 340, v = ay * 340, m = nx * meia * .75, n = ny * meia * .75;
      g.beginPath();
      g.moveTo(a - u - m, b - v - n); g.lineTo(a + u - m, b + v - n);
      g.lineTo(a + u + m, b + v + n); g.lineTo(a - u + m, b - v + n); g.closePath();
    };

    // Uma peça de vidro soprado: cor própria, veios e o feixe desviado pela inclinação só dela.
    let peca = 0;
    const vidro = (traco, cx, cy, tom, aceso, raio) => {
      const n = ++peca, luz = banho(cx, cy), giro = seed(n * 13 + 5) * tau;
      const ux = Math.cos(giro) * raio, uy = Math.sin(giro) * raio;
      const base = mix(mix(tons.fumo, tom, .13), tom, limit(aceso + luz * .42 * (1 - aceso)));
      g.beginPath(); traco();
      g.fillStyle = grad(g, cx - ux, cy - uy, cx + ux, cy + uy,
        cor(mix(base, branco, limit(.3 + luz * .28))), cor(base), cor(mix(base, tons.metal, .1 + .13 * aceso)));
      g.fill();
      g.save(); g.clip();
      g.beginPath();
      for (const s of [-1, 1]) {
        const ox = -uy * .38 * s, oy = ux * .38 * s;
        g.moveTo(cx - ux + ox, cy - uy + oy);
        g.quadraticCurveTo(cx + ox * 2.2, cy + oy * 2.2, cx + ux + ox, cy + uy + oy);
      }
      g.strokeStyle = cor(branco, .3); g.lineWidth = .6; g.stroke();
      if (brilho) {
        const d = frente - cx * nx - cy * ny + (seed(n * 7 + 2) - .5) * (largo ? 14 : 9);
        if (Math.abs(d) < meia + raio) {
          g.translate(cx, cy); g.rotate((seed(n * 5 + 1) - .5) * .6);
          g.fillStyle = prisma(d, .92); g.fillRect(-90, -90, 180, 180);
        }
      }
      g.restore();
    };

    // Vidro leitoso do centro: claro para o texto, recebe manchas coloridas projetadas pelas facetas.
    const leite = (traco, cx, cy, r) => {
      const f = g.createRadialGradient(cx - r * .2, cy - r * .3, r * .08, cx, cy, r);
      f.addColorStop(0, cor(mix(tons.leite, branco, .7)));
      f.addColorStop(.6, cor(tons.leite));
      f.addColorStop(1, cor(mix(tons.leite, tons.vidro[2], .36)));
      g.beginPath(); traco(); g.fillStyle = f; g.fill();
      g.save(); g.clip();
      g.lineWidth = largo ? 3 : 2;
      for (let n = 0; n < 5; n++) {
        const yy = h * (.1 + n * .2), d = (seed(n + 80) - .5) * 14;
        g.beginPath(); g.moveTo(-4, yy);
        g.bezierCurveTo(w * .3, yy - 9 + d, w * .6, yy + 9 - d, w + 4, yy + d * .5);
        g.strokeStyle = n % 2 ? cor(branco, .55) : cor(tons.vidro[2], .1); g.stroke();
      }
      if (brilho) {
        const centro = tx * ax + ty * ay;
        for (let n = 0; n < 7; n++) {
          const a = centro + (n - 3) * 10.5 + (seed(n + 40) - .5) * 6, s = frente - rumo * (3 + seed(n + 50) * meia * 1.1);
          const l = 5 + seed(n + 60) * 3.5, e = 3 + seed(n + 70) * 2.4;
          g.save(); g.translate(nx * s + ax * a, ny * s + ay * a); g.rotate(eixo + (seed(n + 90) - .5) * 1.2);
          g.beginPath(); g.moveTo(-l, 0); g.quadraticCurveTo(0, -e * 1.7, l, 0); g.quadraticCurveTo(0, e * 1.7, -l, 0); g.closePath();
          g.fillStyle = cor(tons.vidro[n % 5], .34 * brilho); g.fill(); g.restore();
        }
        g.fillStyle = prisma(frente, .8); g.fillRect(0, 0, w, h);
      }
      g.restore();
    };

    // Filete de metal: alma escura, fio de ouro e o clarão onde o feixe encosta.
    const chumbo = (traco, l) => {
      g.lineCap = 'round'; g.lineJoin = 'round';
      g.beginPath(); traco(); g.strokeStyle = cor(tons.metal); g.lineWidth = l; g.stroke();
      g.save(); g.translate(-.15, -.2);
      g.beginPath(); traco(); g.strokeStyle = cor(tons.ouro, .62); g.lineWidth = l * .32; g.stroke();
      g.restore();
      if (brilho) {
        g.save(); faixa(); g.clip();
        g.beginPath(); traco(); g.strokeStyle = cor(mix(tons.ouro, branco, .6), brilho * .9); g.lineWidth = l * .62; g.stroke();
        g.restore();
      }
    };
    const joia = (cx, cy, r, aceso, tom = tons.luz) => {
      const c = mix(mix(tons.fumo, tom, .2), tom, limit(aceso + banho(cx, cy) * .4));
      dot(g, cx, cy, r + .75, cor(tons.metal));
      dot(g, cx, cy, r, cor(c));
      dot(g, cx, cy + r * .3, r * .6, cor(mix(c, branco, .38)));
      dot(g, cx - r * .32, cy - r * .36, r * .3, cor(branco, .92));
    };
    const estrela = (cx, cy, r, a) => {
      if (a < .04 || r < .3) return;
      g.beginPath();
      for (let s = 0; s < 8; s++) { const q = s % 2 ? r * .17 : r, b = s / 8 * tau; g.lineTo(cx + Math.sin(b) * q, cy - Math.cos(b) * q); }
      g.closePath(); g.fillStyle = cor(branco, a); g.fill();
      g.strokeStyle = cor(tons.luz, a * .8); g.lineWidth = .35; g.stroke();
    };

    // Pétala em qualquer ângulo: ponta perto de 0 afia, perto de 1 arredonda.
    const petala = (cx, cy, a, r, l, ponta) => () => {
      g.save(); g.translate(cx, cy); g.rotate(a);
      g.moveTo(0, 0);
      g.bezierCurveTo(-l, -r * .3, -l * ponta, -r, 0, -r);
      g.bezierCurveTo(l * ponta, -r, l, -r * .3, 0, 0);
      g.closePath(); g.restore();
    };
    const flor = (cx, cy, r, giro, aceso) => {
      for (const [a, q, l, ponta, c] of flores[i] || flores[0]) {
        const b = a + giro, p = petala(cx, cy, b, r * q, r * l, ponta);
        vidro(p, cx + Math.sin(b) * r * q * .58, cy - Math.cos(b) * r * q * .58, tons.vidro[c], aceso, r * .55);
        chumbo(p, .75);
      }
      joia(cx, cy, r * .17, aceso, tons.vidro[2]);
    };
    const folha = (cx, cy, a, r, aceso) => {
      const p = petala(cx, cy, a, r, r * .62, .06), s = Math.sin(a), c = -Math.cos(a);
      vidro(p, cx + s * r * .5, cy + c * r * .5, tons.folha, aceso, r * .5);
      chumbo(() => { p(); g.moveTo(cx, cy); g.lineTo(cx + s * r * .72, cy + c * r * .72); }, .65);
    };
    // Linha em chicote: um traço que engorda e afina, assinatura do estilo.
    const vara = (p, e0, e1) => {
      const cima = [], baixo = [];
      for (let s = 0; s <= 20; s++) {
        const u = s / 20, v = 1 - u, b0 = v * v * v, b1 = 3 * v * v * u, b2 = 3 * v * u * u, b3 = u * u * u;
        const a = b0 * p[0] + b1 * p[2] + b2 * p[4] + b3 * p[6], b = b0 * p[1] + b1 * p[3] + b2 * p[5] + b3 * p[7];
        const dx = v * v * (p[2] - p[0]) + 2 * v * u * (p[4] - p[2]) + u * u * (p[6] - p[4]);
        const dy = v * v * (p[3] - p[1]) + 2 * v * u * (p[5] - p[3]) + u * u * (p[7] - p[5]);
        const q = Math.hypot(dx, dy) || 1, e = (e0 + (e1 - e0) * u) / 2;
        cima.push([a - dy / q * e, b + dx / q * e]); baixo.unshift([a + dy / q * e, b - dx / q * e]);
      }
      g.beginPath();
      cima.concat(baixo).forEach((q, n) => { if (n) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); });
      g.closePath(); g.fillStyle = cor(tons.metal); g.fill();
      g.strokeStyle = cor(tons.ouro, .5); g.lineWidth = .28; g.stroke();
    };
    const caracol = (cx, cy, r, a, s) => {
      for (let n = 0; n <= 16; n++) {
        const b = a + s * n * .5, q = r * (1 - n / 18), u = cx + Math.cos(b) * q, v = cy + Math.sin(b) * q;
        if (n) g.lineTo(u, v); else g.moveTo(u, v);
      }
    };
    // Medidor exato: o filete do anel se enche de luz do topo, em sentido horário, até k.
    const medidor = ponto => {
      const linha = u => {
        for (let s = 0; s <= 80; s++) { const q = ponto(u * tau * s / 80); if (s) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); }
      };
      chumbo(() => linha(1), largo ? 2.4 : 2.1);
      if (cota <= 0) return;
      g.beginPath(); linha(cota); g.strokeStyle = cor(tons.luz); g.lineWidth = largo ? 1.55 : 1.3; g.stroke();
      g.beginPath(); linha(cota); g.strokeStyle = cor(mix(tons.luz, branco, .72)); g.lineWidth = .5; g.stroke();
      if (cota < 1) { const q = ponto(cota * tau); joia(q[0], q[1], largo ? 1.9 : 1.6, 1); }
    };

    const celula = () => {
      const cx = w / 2, cy = h * .464, rx = w / 2 - 6.6, ry = h * .376, N = 20, b = h - 68;
      const borda = a => {
        const sx = Math.sin(a), sy = -Math.cos(a);
        const q = Math.pow(Math.pow(Math.abs(sx) / rx, 3.2) + Math.pow(Math.abs(sy) / ry, 3.2), -1 / 3.2);
        return [cx + sx * q, cy + sy * q];
      };
      const fora = (a, r) => [cx + Math.sin(a) * r, cy - Math.cos(a) * r];
      const corte = j => {
        const m = Math.min(j, N - j);
        return (j + (m && m * 2 < N ? (seed(m * 3 + 11) - .5) * .44 * (j * 2 < N ? 1 : -1) : 0)) / N * tau;
      };
      const nervura = j => { const a = corte(j), s = Math.sin(a); return [borda(a), fora(a + .08 * s, 37), fora(a - .26 * s, 70)]; };
      leite(() => {
        for (let s = 0; s < 72; s++) { const q = borda(s / 72 * tau); if (s) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); }
        g.closePath();
      }, cx, cy, 37);
      for (let j = 0; j < N; j++) {
        const a0 = corte(j), a1 = corte(j + 1), A = nervura(j), B = nervura(j + 1), p = borda((a0 + a1) / 2), m = Math.min(j, N - 1 - j);
        const f = Math.min((p[0] > cx ? w - cx : cx) / Math.max(.01, Math.abs(p[0] - cx)), (p[1] > cy ? h - cy : cy) / Math.max(.01, Math.abs(p[1] - cy)));
        const ex = cx + (p[0] - cx) * f, ey = cy + (p[1] - cy) * f, my = (p[1] + ey) / 2;
        const tom = m === 4 || m === 6 ? tons.folha : tons.vidro[m * 3 % 5];
        vidro(() => {
          g.moveTo(A[0][0], A[0][1]); g.quadraticCurveTo(A[1][0], A[1][1], A[2][0], A[2][1]);
          g.lineTo(B[2][0], B[2][1]); g.quadraticCurveTo(B[1][0], B[1][1], B[0][0], B[0][1]);
          for (let s = 1; s < 5; s++) { const q = borda(a1 + (a0 - a1) * s / 5); g.lineTo(q[0], q[1]); }
          g.closePath();
        }, (p[0] + ex) / 2, my, my < h * .34 ? mix(tom, branco, .3) : tom, limit(cota * N - j), Math.hypot(ex - p[0], ey - p[1]) / 2 + 4);
      }
      chumbo(() => {
        for (let j = 0; j < N; j++) { const [p, c, q] = nervura(j); g.moveTo(p[0], p[1]); g.quadraticCurveTo(c[0], c[1], q[0], q[1]); }
      }, 1.05);
      for (const e of [false, true]) {
        const m = v => e ? w - v : v, s = e ? -1 : 1, acende = limit(cota * 21 - (e ? 7.86 : 12.14));
        vara([m(31), 64.8 + b, m(25), 69.5 + b, m(18), 67.5 + b, m(9.5), 62 + b], .5, 1.8);
        vara([m(8), 58 + b, m(1), 48 + b, m(5.6), 37, m(3.2), 25], 1.7, .5);
        chumbo(() => caracol(m(4.9), 25, 1.7, e ? 0 : Math.PI, s), .75);
        folha(m(23), 66.4 + b, -1.02 * s, 8.6, limit(cota * 21 - (e ? 9 : 11)));
        flor(m(9.2), 63.4 + b, 10.2, -.5 * s, acende);
      }
      medidor(borda);
      joia(cx, 63.2 + b, 2.2, limit(cota * 21 - 10));
      joia(cx, 2.9, 1.4, limit(cota * 20));
      if (brilho) for (let j = 0; j < N; j++) { const p = borda(corte(j)), q = banho(p[0], p[1]); if (q > .35) estrela(p[0], p[1], 3.1 * q, q * .9); }
    };

    const painel = () => {
      const cx = w - 47, cy = h / 2, R = h / 2 - 3.4, r1 = R - 7.8, r0 = 11.2, M = 14, F = 160, q0 = tau / 4;
      const em = (a, r) => [cx + Math.sin(a) * r, cy - Math.cos(a) * r];
      const onda = v => h - 7.4 + 1.5 * Math.sin(v * .047 + .4);
      leite(() => g.rect(0, 0, w, h), 78, 30, 178);
      // Friso inferior: a mesma cota, da esquerda para a direita.
      const junta = j => j <= 0 ? -4 : j >= M ? F : (j + (seed(j + 21) - .5) * .5) * F / M;
      for (let j = 0; j < M; j++) {
        const a = junta(j), b = junta(j + 1);
        vidro(() => {
          g.moveTo(a, onda(a));
          for (let s = 1; s <= 4; s++) { const v = a + (b - a) * s / 4; g.lineTo(v, onda(v)); }
          g.lineTo(b - 3, h + 2); g.lineTo(a - 3, h + 2); g.closePath();
        }, (a + b) / 2 - 1, h - 3.4, j % 4 === 2 ? tons.folha : tons.vidro[j * 3 % 5], limit(cota * M - j), 6);
      }
      chumbo(() => {
        g.moveTo(-2, onda(-2));
        for (let v = 4; v <= F; v += 6) g.lineTo(v, onda(v));
        g.quadraticCurveTo(F + 5, onda(F) - .4, F + 8, h - 12);
        for (let j = 1; j < M; j++) { const a = junta(j); g.moveTo(a, onda(a)); g.lineTo(a - 3, h + 2); }
      }, 1.15);
      // Cunhas que abraçam a rosácea até a borda do cartão.
      const cunha = j => -.6 + j * .3625;
      for (let j = 0; j < 12; j++) {
        const a0 = cunha(j), a1 = cunha(j + 1), am = (a0 + a1) / 2, m = em(am, R + 6);
        vidro(() => {
          let q = em(a0, R); g.moveTo(q[0], q[1]);
          q = em(a0 - .16 * Math.sin(a0), 82); g.lineTo(q[0], q[1]);
          q = em(a1 - .16 * Math.sin(a1), 82); g.lineTo(q[0], q[1]);
          g.arc(cx, cy, R, a1 - q0, a0 - q0, true); g.closePath();
        }, m[0], m[1], mix(j % 2 ? tons.folha : tons.vidro[j % 5], branco, .22), limit(cota * 25 - (am + tau) % tau / tau * 24), 14);
      }
      chumbo(() => {
        for (let j = 0; j <= 12; j++) { const a = cunha(j), p = em(a, R), q = em(a - .16 * Math.sin(a), 82); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); }
      }, 1.05);
      // Rosácea em três coroas: fundo, ladrilhos e pétalas góticas.
      for (let j = 0; j < 12; j++) {
        const a0 = j / 12 * tau, a1 = a0 + tau / 12, m = em((a0 + a1) / 2, 20);
        vidro(() => { g.arc(cx, cy, r1, a0 - q0, a1 - q0); g.arc(cx, cy, r0, a1 - q0, a0 - q0, true); g.closePath(); },
          m[0], m[1], tons.vidro[j % 2 ? 3 : 0], limit(cota * 12 - j), 9);
      }
      for (let j = 0; j < 24; j++) {
        const a0 = j / 24 * tau, a1 = a0 + tau / 24, m = em((a0 + a1) / 2, (R + r1) / 2);
        vidro(() => { g.arc(cx, cy, R, a0 - q0, a1 - q0); g.arc(cx, cy, r1, a1 - .1 - q0, a0 - .1 - q0, true); g.closePath(); },
          m[0], m[1], tons.vidro[[1, 2, 4][j % 3]], limit(cota * 24 - j), 5.5);
      }
      for (let j = 0; j < 12; j++) {
        const a = (j + .5) / 12 * tau, b = em(a, r0 - .8), m = em(a, 19), p = petala(b[0], b[1], a, r1 - r0 + .6, 8.2, .3);
        vidro(p, m[0], m[1], j % 3 === 1 ? tons.folha : tons.vidro[j % 2 ? 2 : 1], limit(cota * 12 - j), 8);
        chumbo(p, .8);
      }
      vidro(() => g.arc(cx, cy, r0, 0, tau), cx, cy, mix(tons.folha, branco, .25), cota, r0);
      chumbo(() => {
        for (let j = 0; j < 24; j++) { const a = j / 24 * tau, p = em(a - .1, r1), q = em(a, R); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); }
        for (const r of [r0, r1]) { g.moveTo(cx + r, cy); g.arc(cx, cy, r, 0, tau); }
      }, 1);
      const n = i === 2 ? 8 : 6;
      for (let j = 0; j < n; j++) {
        const a = (j + .5) / n * tau, alt = i === 1 && j % 2 ? 8 : 10.4;
        const p = petala(cx, cy, a, alt, i === 2 ? 6.4 : i === 1 ? 7.4 : 5.6, i === 2 ? .1 : i === 1 ? .7 : 1.1);
        vidro(p, cx + Math.sin(a) * 6, cy - Math.cos(a) * 6, tons.vidro[j % 2 ? 1 : 0], cota, 6);
        chumbo(p, .7);
      }
      joia(cx, cy, 2.9, cota);
      // Ramos em chicote saindo da rosácea.
      vara([cx - 21, 10.8, cx - 48, -3.5, cx - 88, 10.4, cx - 136, 4.6], 2, .45);
      chumbo(() => caracol(cx - 136, 6.7, 2.1, -q0, -1), .8);
      folha(cx - 58, 3.6, -1.85, 10, limit(cota * 25 - 21));
      folha(cx - 94, 6.2, -1.28, 8.4, limit(cota * 25 - 20));
      vara([w - 8, h - 8, w + 1, h * .62, w - 8, h * .42, w - 4.4, 13], 1.9, .5);
      chumbo(() => caracol(w - 6.6, 13, 2.2, 0, -1), .8);
      flor(w - 8.5, h - 3, 13, -.42, limit(cota * 25 - 8.7));
      medidor(a => em(a, R));
      if (brilho) for (let j = 0; j < 24; j += 2) { const p = em(j / 24 * tau, R), q = banho(p[0], p[1]); if (q > .35) estrela(p[0], p[1], 4 * q, q * .9); }
    };

    if (largo) painel(); else celula();

    // Clarão do toque: anel de dispersão e uma estrela curta.
    if (vivo) {
      const clarao = forca * suave(t / .08) * (1 - suave((t - .3) / .8)), anel = 3 + 24 * suave(t / .95);
      for (const [c, d] of [['255,104,70', 0], ['255,206,70', -1.1], ['64,190,255', -2.2], ['120,92,255', -3.3]]) {
        g.beginPath(); g.arc(tx, ty, Math.max(.2, anel + d), 0, tau);
        g.strokeStyle = `rgba(${c},${limit(clarao * .55).toFixed(3)})`; g.lineWidth = 1.15; g.stroke();
      }
      estrela(tx, ty, (largo ? 13 : 10) * clarao, limit(clarao));
    }
  }

  // Diorama alpino noturno: k é a espessura real da neve, lida na estaca; o toque arremessa flocos que rodopiam, caem e assentam.
  function neve(g, w, h, i, k, t, x, y, power) {
    const largo = w > 100, cota = limit(k), branco = [255, 255, 255];
    const paletas = [
      { ceu: [[15, 12, 36], [44, 28, 68], [112, 62, 78]], serra: [[66, 48, 92], [36, 26, 58]], neve: [[255, 242, 238], [182, 164, 210], [84, 70, 126]], mata: [[24, 19, 40], [46, 38, 66]], terra: [[62, 45, 60], [22, 16, 30]], luz: [255, 178, 86], marca: [240, 112, 48] },
      { ceu: [[6, 11, 34], [14, 30, 80], [46, 86, 164]], serra: [[40, 64, 128], [20, 35, 82]], neve: [[241, 248, 255], [146, 176, 232], [54, 82, 152]], mata: [[9, 17, 40], [22, 39, 76]], terra: [[40, 51, 82], [12, 17, 36]], luz: [150, 204, 255], marca: [58, 122, 255] },
      { ceu: [[4, 17, 28], [8, 44, 58], [28, 108, 110]], serra: [[24, 82, 92], [11, 48, 60]], neve: [[239, 255, 251], [136, 202, 200], [40, 104, 116]], mata: [[6, 25, 32], [16, 53, 56]], terra: [[30, 66, 64], [8, 24, 28]], luz: [140, 255, 216], marca: [24, 200, 162] }
    ];
    const tons = paletas[i] || paletas[0];

    const px = Number.isFinite(x) ? limit(x) : .5, py = Number.isFinite(y) ? limit(y) : .5;
    const vivo = power > 0 && t > 0 && t < 2.4, forca = vivo ? Math.min(1.4, power) : 0;
    const tx = px * w, ty = py * h, fim = vivo ? 1 - suave((t - 1.75) / .65) : 0;
    const abalo = vivo ? forca * suave(t / .16) * Math.exp(-1.25 * t) * fim : 0;
    // Rajada: empurra as copas para longe do dedo e amortece.
    const vento = v => vivo ? forca * (v < tx ? -1 : 1) * Math.exp(-Math.abs(v - tx) / (largo ? 42 : 30)) * Math.sin(8.2 * t) * Math.exp(-1.7 * t) * fim : 0;
    // Fração da neve que se solta dos galhos e depois volta.
    const solta = v => vivo ? limit(.85 * forca * Math.exp(-Math.abs(v - tx) / 26) * suave(t / .18) * (1 - suave((t - .7) / 1.55))) : 0;

    // Relevo do vale e espessura do manto com k = 1.
    const xc = largo ? w - 47 : 44;
    const solo = v => {
      if (!largo) return h - 5 - 8 * Math.pow(limit(Math.abs(v - w / 2) / (w / 2), 0, 1.2), 2.2);
      const r = limit((v - w + 36) / 36), l = limit((16 - v) / 16);
      return h - 5 + .8 * Math.sin(v * .07) - 3.2 * Math.exp(-Math.pow((v - w + 77) / 17, 2)) - 6 * Math.pow(r, 1.3) - 2.5 * l;
    };
    const manto = v => {
      if (!largo) return (5 + 25 * Math.pow(limit(Math.abs(v - w / 2) / (w / 2), 0, 1.2), 2.6)) * (1 - .68 * Math.exp(-Math.pow((v - xc) / 6.5, 2)));
      const r = limit((v - w + 36) / 36), l = limit((16 - v) / 16);
      return (6.5 + 9 * Math.exp(-Math.pow((v - w + 77) / 13, 2)) + 22 * Math.pow(r, 1.4) + 9 * Math.pow(l, 1.6)) * (1 - .55 * Math.exp(-Math.pow((v - xc) / 14, 2)));
    };
    // Superfície viva: a cova do toque abre, forma borda e se preenche.
    const cova = vivo ? forca * suave(t / .1) * (1 - suave((t - .45) / 1.75)) : 0;
    const linha = v => {
      const e = manto(v) * cota;
      if (!cova) return solo(v) - e;
      const d = Math.abs(v - tx) / (largo ? 8 : 6.5);
      const relevo = cova * (2.6 * Math.exp(-Math.pow(d - 1.75, 2) * 2.6) - 4.6 * Math.exp(-d * d)) * Math.min(1, e / 4);
      return solo(v) - e - Math.max(-e * .85, relevo);
    };

    // Céu e estrelas.
    g.fillStyle = grad(g, 0, 0, 0, h * .92, cor(tons.ceu[0]), cor(tons.ceu[1]), cor(mix(tons.ceu[1], tons.ceu[2], .38)), cor(tons.ceu[2]));
    g.fillRect(0, 0, w, h);
    for (let n = 0; n < (largo ? 36 : 15); n++) {
      dot(g, seed(n * 3 + 1) * w, 2 + seed(n * 3 + 2) * h * .42, .22 + seed(n * 3 + 3) * .4, cor(tons.neve[0], .3 + .5 * seed(n * 3 + 4)));
    }

    // Montanha de duas faces: a linha de neve desce do cume conforme k.
    const pico = (ax, ay, lx, rx, base, f, n) => {
      const alt = base - ay;
      const lado = (borda, m) => [1, 2, 3].map(q => [ax + (borda - ax) * (q / 4 + (seed(n * 17 + q + m) - .5) * .13), ay + alt * q / 4]);
      const e = lado(lx, 0), d = lado(rx, 7);
      g.beginPath(); g.moveTo(ax, ay);
      for (const p of d) g.lineTo(p[0], p[1]);
      g.lineTo(rx, base); g.lineTo(lx, base);
      for (let q = 2; q >= 0; q--) g.lineTo(e[q][0], e[q][1]);
      g.closePath();
      g.fillStyle = grad(g, 0, ay, 0, base, cor(mix(tons.serra[0], tons.ceu[1], 1 - f)), cor(mix(tons.serra[1], tons.ceu[1], 1 - f)));
      g.fill();
      g.save(); g.clip();
      if (cota > 0) {
        const yl = ay + alt * .92 * cota, amp = Math.min(3, alt * .08) * suave(cota * 5);
        g.beginPath(); g.moveTo(lx - 3, ay - 3); g.lineTo(rx + 3, ay - 3);
        for (let s = 0; s <= 10; s++) g.lineTo(rx + 3 - (rx - lx + 6) * s / 10, yl + (s % 2 ? amp : -amp) * (.35 + .65 * seed(n * 31 + s)));
        g.closePath();
        g.fillStyle = grad(g, 0, ay, 0, base, cor(tons.neve[0], .78 * f), cor(tons.neve[1], .5 * f)); g.fill();
      }
      g.beginPath(); g.moveTo(ax, ay - 1);
      for (let q = 1; q <= 4; q++) g.lineTo(ax + alt * (.05 * q + (seed(n * 23 + q) - .5) * .14), ay + alt * q / 4);
      g.lineTo(rx + 4, base); g.lineTo(rx + 4, ay - 1); g.closePath();
      g.fillStyle = cor(tons.serra[1], .52); g.fill();
      g.restore();
    };

    // Pinheiro em saias: a neve cobre da ponta para baixo e a copa verga com a rajada.
    const pinheiro = (cx, alt, brilho) => {
      const base = solo(cx) + 1.5, camadas = alt > 28 ? 6 : 5, curva = vento(cx) * alt * .2, carga = cota * (1 - solta(cx));
      const eixo = f => cx + curva * f * f;
      g.fillStyle = cor(mix(tons.mata[0], tons.terra[0], .45));
      g.fillRect(cx - alt * .03, base - alt * .2, alt * .06, alt * .2);
      for (let c = 0; c < camadas; c++) {
        const f0 = .1 + c / camadas * .8, f1 = Math.min(1, f0 + 1.7 / camadas), l = alt * .26 * (1 - c / (camadas + .4));
        const yb = base - alt * f0, yt = base - alt * f1, xb = eixo(f0), xt = eixo(f1), q = yb - yt;
        g.beginPath(); g.moveTo(xt, yt);
        g.quadraticCurveTo(xb - l * .3, yt + q * .62, xb - l, yb + .9);
        g.quadraticCurveTo(xb, yb - q * .16, xb + l, yb + .9);
        g.quadraticCurveTo(xb + l * .3, yt + q * .62, xt, yt);
        g.closePath();
        g.fillStyle = grad(g, xb - l, yb, xb + l, yb, cor(mix(tons.mata[1], tons.serra[0], .3)), cor(tons.mata[0])); g.fill();
        const cheio = limit(carga * camadas - (camadas - 1 - c));
        if (cheio > .01) {
          const m = q * (.72 - .44 * cheio);
          g.beginPath(); g.moveTo(xt, yt - .3);
          g.quadraticCurveTo(xb - l * .3, yt + q * .6, xb - l * .95, yb + .5);
          g.quadraticCurveTo(xb - l * .42, yb - m * 1.45, xb, yb - m);
          g.quadraticCurveTo(xb + l * .42, yb - m * 1.45, xb + l * .95, yb + .5);
          g.quadraticCurveTo(xb + l * .3, yt + q * .6, xt, yt - .3);
          g.closePath();
          g.fillStyle = grad(g, xb - l, yb, xb + l, yb, cor(tons.neve[0], cheio * brilho), cor(tons.neve[1], cheio * brilho)); g.fill();
        }
      }
    };

    // Cabana acesa, com fumaça, toras, caixilhos e neve no telhado.
    const cabana = s => {
      const base = solo(xc) + .8, l = 5.6 * s, alt = 5.2 * s, topo = base - alt, cume = topo - 4.7 * s, aba = l + 1.5 * s, a = topo + .8 * s;
      const pulsa = 1 + .4 * abalo * Math.sin(13 * t || 0), meio = base - alt * .5, r = 17 * s;
      const f = g.createRadialGradient(xc, meio, 1, xc, meio, r);
      f.addColorStop(0, cor(tons.luz, .42 * pulsa)); f.addColorStop(1, cor(tons.luz, 0));
      g.fillStyle = f; g.fillRect(xc - r, meio - r, r * 2, r * 2);
      const sx = xc + l * .42 + .9 * s, sy = cume + .4 * s, sopro = vento(xc) * 9;
      g.lineCap = 'round'; g.lineJoin = 'round';
      for (const [de, ate, largura, alfa] of [[0, .46, 1.1, .26], [.32, .76, 1.9, .17], [.6, 1, 2.9, .1]]) {
        g.beginPath();
        for (let n = 0; n <= 8; n++) {
          const u = de + (ate - de) * n / 8, v = sx + s * (1.9 * Math.sin(u * 4.4) + 3.4 * u) + sopro * u, b = sy - u * 13 * s;
          if (n) g.lineTo(v, b); else g.moveTo(v, b);
        }
        g.strokeStyle = cor(tons.neve[0], alfa); g.lineWidth = largura * s; g.stroke();
      }
      g.fillStyle = cor(mix(tons.mata[0], tons.terra[0], .6)); g.fillRect(xc + l * .42, cume + .5 * s, 1.8 * s, 3.4 * s);
      const madeira = mix(tons.mata[1], tons.luz, .2);
      g.beginPath(); g.moveTo(xc - l, base + 1); g.lineTo(xc - l, topo); g.lineTo(xc, cume + .8 * s); g.lineTo(xc + l, topo); g.lineTo(xc + l, base + 1); g.closePath();
      g.fillStyle = grad(g, xc - l, topo, xc + l, topo, cor(madeira), cor(mix(madeira, tons.mata[0], .55))); g.fill();
      g.beginPath();
      for (let n = 1; n < 4; n++) { const v = topo + alt * n / 4; g.moveTo(xc - l, v); g.lineTo(xc + l, v); }
      g.strokeStyle = cor(tons.mata[0], .6); g.lineWidth = .3 * s; g.stroke();
      for (const q of [-.54, .54]) {
        const m = 2.4 * s, u = xc + l * q - m / 2, v = topo + 1.1 * s;
        g.fillStyle = grad(g, u, v, u, v + m, cor(mix(tons.luz, branco, limit(.55 * pulsa))), cor(tons.luz)); g.fillRect(u, v, m, m);
        g.beginPath(); g.moveTo(u + m / 2, v); g.lineTo(u + m / 2, v + m); g.moveTo(u, v + m / 2); g.lineTo(u + m, v + m / 2);
        g.strokeStyle = cor(tons.mata[0], .8); g.lineWidth = .32 * s; g.stroke();
      }
      g.fillStyle = cor(tons.mata[0]); g.fillRect(xc - .95 * s, topo + 1.5 * s, 1.9 * s, 3.8 * s);
      dot(g, xc + .5 * s, topo + 3.4 * s, .24 * s, cor(tons.luz));
      dot(g, xc, topo - 1.2 * s, .8 * s, cor(mix(tons.luz, branco, .3)));
      g.beginPath(); g.moveTo(xc - aba, a); g.lineTo(xc, cume); g.lineTo(xc + aba, a);
      g.lineTo(xc + aba - .5 * s, a + s); g.lineTo(xc, cume + 1.6 * s); g.lineTo(xc - aba + .5 * s, a + s); g.closePath();
      g.fillStyle = cor(mix(tons.mata[0], tons.terra[0], .35)); g.fill();
      const e = 2.3 * s * cota * (1 - .6 * solta(xc));
      if (e > .04) {
        const y8 = cume + (a - cume) * .8 - e, y1 = cume + .46 * s - e;
        g.beginPath(); g.moveTo(xc - aba, a + .3 * s); g.lineTo(xc, cume + .3 * s); g.lineTo(xc + aba, a + .3 * s);
        g.quadraticCurveTo(xc + aba + e * .4, a - e * .8, xc + aba * .8, y8);
        g.lineTo(xc + .6 * s, y1); g.quadraticCurveTo(xc, cume - e, xc - .6 * s, y1); g.lineTo(xc - aba * .8, y8);
        g.quadraticCurveTo(xc - aba - e * .4, a - e * .8, xc - aba, a + .3 * s);
        g.closePath();
        g.fillStyle = grad(g, xc - aba, a, xc + aba, a, cor(tons.neve[0]), cor(mix(tons.neve[0], tons.neve[1], .75))); g.fill();
      }
    };

    // Estaca de cinco faixas: a neve sobe por ela exatamente até k.
    const estaca = cx => {
      const base = solo(cx), alt = manto(cx), r = largo ? 1.15 : 1;
      for (let n = 0; n < 5; n++) {
        g.fillStyle = grad(g, cx - r, 0, cx + r, 0, cor(n % 2 ? mix(branco, tons.neve[1], .1) : mix(tons.marca, branco, .2)), cor(n % 2 ? tons.neve[1] : mix(tons.marca, tons.mata[0], .3)));
        g.fillRect(cx - r, base - alt * (n + 1) / 5, r * 2, alt / 5 + .1);
      }
      dot(g, cx, base - alt - 1.5, 3.6, cor(tons.luz, .22 + .2 * abalo));
      dot(g, cx, base - alt - 1.5, 1.45, cor(mix(tons.luz, branco, .35)));
    };

    // Teleférico do cartão largo: um pêndulo pendurado no cabo.
    const teleferico = () => {
      const p = [w - 92, 35], q = [w - 48, 31], f = [w + 4, 13], u = .4, v = 1 - u;
      const gx = v * v * p[0] + 2 * u * v * q[0] + u * u * f[0], gy = v * v * p[1] + 2 * u * v * q[1] + u * u * f[1];
      g.lineCap = 'round';
      g.beginPath(); g.moveTo(p[0] - 1.6, solo(p[0]) + 1); g.lineTo(p[0], p[1]); g.lineTo(p[0] + 1.6, solo(p[0]) + 1);
      for (let n = 1; n < 5; n++) { const b = p[1] + n * 6, r = n * .36; g.moveTo(p[0] - r, b); g.lineTo(p[0] + r, b - 2.6); }
      g.moveTo(p[0] - 3, p[1]); g.lineTo(p[0] + 3, p[1]);
      g.strokeStyle = cor(mix(tons.serra[0], tons.neve[1], .35)); g.lineWidth = .7; g.stroke();
      g.beginPath(); g.moveTo(p[0], p[1]); g.quadraticCurveTo(q[0], q[1], f[0], f[1]);
      g.strokeStyle = cor(tons.neve[1], .6); g.lineWidth = .5; g.stroke();
      g.save(); g.translate(gx, gy);
      g.rotate(vivo ? forca * .62 * (tx < gx ? -1 : 1) * Math.exp(-Math.abs(tx - gx) / 90) * Math.sin(5.6 * t) * Math.exp(-1.2 * t) * fim : 0);
      g.beginPath(); g.moveTo(0, -.6); g.lineTo(0, 3.4); g.strokeStyle = cor(tons.neve[1]); g.lineWidth = .7; g.stroke();
      g.beginPath(); g.moveTo(-3.4, 3.4); g.lineTo(3.4, 3.4); g.quadraticCurveTo(4.8, 6.6, 3.5, 9.8); g.lineTo(-3.5, 9.8); g.quadraticCurveTo(-4.8, 6.6, -3.4, 3.4); g.closePath();
      g.fillStyle = grad(g, -4, 3, 4, 10, cor(mix(tons.marca, branco, .22)), cor(mix(tons.marca, tons.mata[0], .45))); g.fill();
      g.fillStyle = cor(mix(tons.luz, branco, .45)); g.fillRect(-2.9, 4.7, 2.5, 2.3); g.fillRect(.4, 4.7, 2.5, 2.3);
      if (cota > 0) { g.beginPath(); g.moveTo(-3.7, 3.6); g.quadraticCurveTo(0, 3.4 - 2.6 * cota, 3.7, 3.6); g.closePath(); g.fillStyle = cor(tons.neve[0]); g.fill(); }
      g.restore();
    };

    // Cenário, do fundo para a frente.
    if (largo) {
      pico(38, 35, -14, 96, 68, .3, 1); pico(100, 39, 44, 158, 68, .28, 2);
      pico(w - 71, 21, w - 108, w - 34, 69, .7, 3); pico(w - 5, 18, w - 34, w + 32, 69, .75, 4); pico(w - 35, 6, w - 86, w + 14, 69, .95, 5);
      teleferico();
      for (let n = 0; n < 17; n++) {
        const v = 17 + n * 7 + seed(n + 300) * 4, a = 3.2 + seed(n + 320) * 4.6, b = linha(v) + .8;
        g.beginPath(); g.moveTo(v, b - a); g.lineTo(v + a * .32, b); g.lineTo(v - a * .32, b); g.closePath();
        g.fillStyle = cor(tons.mata[1], .9); g.fill();
      }
      pinheiro(w - 87, 25, .85); pinheiro(w - 77.5, 37, .95); pinheiro(3, 27, .85); pinheiro(w - 26, 31, .9);
      cabana(1.95);
      pinheiro(w - 67.5, 26, 1); pinheiro(w - 3, 42, .95); pinheiro(w - 15.5, 43, 1);
      estaca(w - 8);
    } else {
      pico(14, 25, -14, 42, 60, .42, 1); pico(50, 19, 20, 82, 60, .46, 2); pico(33, 34, 10, 57, 60, .36, 3);
      pinheiro(54.6, 19, .85); pinheiro(-.5, 38, .8); pinheiro(62.8, 36, .95);
      cabana(1);
      pinheiro(12.6, 19, .8);
      estaca(5.6);
    }

    // Terreno: chão nu, plano nevado da frente e o manto com a espessura exata.
    const passo = largo ? 2.4 : 1.5;
    const varre = (f, volta) => {
      if (volta) for (let v = w + 2; v >= -2; v -= passo) g.lineTo(v, f(v));
      else { g.moveTo(-2, f(-2)); for (let v = -2 + passo; v <= w + 2; v += passo) g.lineTo(v, f(v)); g.lineTo(w + 2, f(w + 2)); }
    };
    const plano = () => { g.beginPath(); varre(solo); g.lineTo(w + 2, h + 2); g.lineTo(-2, h + 2); g.closePath(); };
    plano(); g.fillStyle = grad(g, 0, h - 14, 0, h, cor(tons.terra[0]), cor(tons.terra[1])); g.fill();
    for (let n = 0; n < (largo ? 26 : 10); n++) {
      const v = seed(n * 4 + 500) * w, b = solo(v), r = .5 + seed(n * 4 + 501) * 1.1;
      if (n % 2) { g.beginPath(); g.ellipse(v, b + 1.6 + seed(n * 4 + 502) * 3, r * 1.5, r * .8, 0, 0, tau); g.fillStyle = cor(mix(tons.terra[0], tons.serra[0], .5), .8); g.fill(); }
      else { g.beginPath(); for (const q of [-1, 0, 1]) { g.moveTo(v, b + .4); g.lineTo(v + q * 1.1, b - 1.7 - r * .7); } g.strokeStyle = cor(mix(tons.terra[0], tons.luz, .3), .85); g.lineWidth = .35; g.stroke(); }
    }
    if (cota > 0) {
      const veu = limit(cota * 9);
      plano(); g.fillStyle = grad(g, 0, h - 12, 0, h, cor(mix(tons.neve[1], tons.neve[2], .5), veu), cor(mix(tons.neve[2], tons.ceu[0], .28), veu)); g.fill();
      g.beginPath(); varre(linha); varre(v => solo(v) + .5, true); g.closePath();
      g.fillStyle = grad(g, 0, h * .35, 0, h, cor(mix(tons.neve[0], tons.neve[1], .55)), cor(mix(tons.neve[1], tons.neve[2], .4)), cor(mix(tons.neve[1], tons.neve[2], .72)), cor(mix(tons.neve[1], tons.neve[2], .6)));
      g.fill();
      // Ondas de vento no plano da frente e o fio de luar na crista.
      g.lineCap = 'round'; g.lineJoin = 'round';
      g.beginPath(); varre(v => solo(v) + 2.7 + .7 * Math.sin(v * .19)); g.strokeStyle = cor(tons.neve[0], .26 * veu); g.lineWidth = .7; g.stroke();
      g.beginPath(); varre(v => linha(v) + 1.5); g.strokeStyle = cor(tons.neve[0], .3 * limit(cota * 5)); g.lineWidth = 1.1; g.stroke();
      g.beginPath(); varre(v => linha(v) + .2); g.strokeStyle = cor(tons.neve[0], .97 * limit(cota * 12)); g.lineWidth = 1.05; g.stroke();
      for (let n = 0; n < (largo ? 34 : 15); n++) {
        const v = seed(n * 3 + 600) * w, d = 1.8 + seed(n * 3 + 601) * 8;
        if (d < manto(v) * cota - 1) dot(g, v, linha(v) + d, .3, cor(branco, .85));
      }
      // Pegadas que saem da porta.
      const s = largo ? 1.9 : 1;
      for (let n = 0; n < 8; n++) {
        const v = xc - 1.5 * s - n * 3.3 * s;
        g.beginPath(); g.ellipse(v, solo(v) + 1.5 + (n % 2) * 1.05 + n * .12, .85 * s, .42 * s, -.15, 0, tau);
        g.fillStyle = cor(mix(tons.neve[2], tons.ceu[0], .55), .75 * veu); g.fill();
      }
    }
    // Luz da janela derramada no chão.
    {
      const s = largo ? 1.9 : 1, a = Math.min(linha(xc) + 2.6 * s, h - 1.5), r = 9.5 * s;
      g.save(); g.translate(xc, a); g.scale(1, .36);
      const f = g.createRadialGradient(0, 0, 0, 0, 0, r);
      f.addColorStop(0, cor(tons.luz, .5 + .25 * abalo)); f.addColorStop(1, cor(tons.luz, 0));
      g.fillStyle = f; g.fillRect(-r, -r, r * 2, r * 2); g.restore();
    }

    // Flocos do ar: parados no repouso; no toque dão voltas inteiras em torno do dedo e param no mesmo lugar.
    const giro = u => 1 - (1 + 3.2 * u) * Math.exp(-3.2 * u);
    const volta = vivo ? tau * (px < .5 ? 1 : -1) * giro(t) / giro(2.4) : 0;
    for (let n = 0; n < (largo ? 62 : 24); n++) {
      let fx = seed(n * 5 + 200) * w, fy = 3 + seed(n * 5 + 201) * h * .76;
      const r = .4 + seed(n * 5 + 202) * .65;
      const beira = largo ? (fx > 142 ? 1 : .2) : limit((Math.abs(fx - w / 2) / (w / 2) - .3) / .5);
      if (vivo) {
        const dx = fx - tx, dy = fy - ty, d = Math.hypot(dx, dy), voltas = d < 15 ? 2 : d < (largo ? 48 : 38) ? 1 : 0;
        const q = 1 + .55 * abalo * Math.exp(-d / 26), c = Math.cos(volta * voltas), s = Math.sin(volta * voltas);
        fx = tx + (dx * c - dy * s) * q + (voltas ? 0 : 5 * abalo * Math.sin(3.2 * t + n));
        fy = ty + (dx * s + dy * c) * q + (voltas ? 0 : 3 * abalo * Math.cos(2.6 * t + n * 2));
      }
      const a = (.26 + .6 * beira + .3 * abalo) * limit((linha(fx) - fy) / 1.5);
      if (a > .01) dot(g, fx, fy, r, cor(tons.neve[0], a));
    }

    // Neve arremessada: sai do chão e do dedo, freia no ar, cai em velocidade terminal e some ao assentar.
    if (vivo) {
      const c = 3.3, freio = Math.exp(-c * t), q = (1 - freio) / c, esc = largo ? 1.15 : 1;
      const chao = v => solo(v) - manto(v) * cota, foco = Math.min(ty, chao(tx) - 1);
      const po = .34 * forca * Math.sqrt(cota) * suave(t / .1) * (1 - suave((t - .2) / 1.1));
      if (po > .004) for (let n = 0; n < 6; n++) {
        const a = (n + .5) / 6 * Math.PI, d = (largo ? 18 : 13) * suave(t / .7) * (.6 + .5 * seed(n + 460)), r = 3.5 + 7.5 * suave(t / 1.1);
        const u = tx + Math.cos(a) * d, v = chao(tx) - 2 - Math.sin(a) * d * .65, f = g.createRadialGradient(u, v, 0, u, v, r);
        f.addColorStop(0, cor(tons.neve[0], po)); f.addColorStop(1, cor(tons.neve[0], 0));
        g.fillStyle = f; g.fillRect(u - r, v - r, r * 2, r * 2);
      }
      g.lineCap = 'round';
      for (let n = 0; n < (largo ? 96 : 62); n++) {
        const a = seed(n * 7 + 400), b = seed(n * 7 + 401), d = seed(n * 7 + 402), doChao = n % 5 < 3;
        if (doChao && seed(n * 7 + 403) > Math.sqrt(cota)) continue;
        const x0 = tx + (a - .5) * (doChao ? 17 * esc : 5), y0 = doChao ? chao(x0) : foco + (d - .5) * 4;
        const ang = doChao ? (a - .5) * 1.9 + (b - .5) * .7 : b * tau, v0 = (doChao ? 85 + 150 * d : 50 + 110 * d) * forca * esc;
        const vx = Math.sin(ang) * v0, queda = 27 + 16 * seed(n * 7 + 404), vy = -Math.cos(ang) * v0 - (doChao ? 0 : 35) - queda;
        const fx = x0 + vx * q + Math.sin(t * 5.2 + n) * 1.7 * limit(t * 1.4), fy = y0 + queda * t + vy * q;
        const alfa = .96 * limit(t / .07) * (1 - suave((t - 1.95) / .42)) * limit((linha(fx) - fy) / 1.7);
        if (alfa < .01) continue;
        g.beginPath(); g.moveTo(fx - vx * freio * .016, fy - (queda + vy * freio) * .016); g.lineTo(fx, fy + .02);
        g.strokeStyle = cor(tons.neve[0], alfa); g.lineWidth = .9 + 1.3 * d; g.stroke();
      }
    }
  }

  // Vinil noturno: o arco da faixa acende até k; o toque faz um scratch, deixa a digital no sulco e o prato completa uma volta exata.
  function vinil(g, w, h, i, k, t, x, y, power) {
    const largo = w > 100, cota = limit(k), branco = [255, 255, 255];
    const paletas = [
      { vivo: [255, 134, 56], claro: [255, 220, 172], selo: [[170, 76, 30], [92, 34, 16]], mesa: [[46, 29, 23], [14, 10, 11]] },
      { vivo: [72, 136, 255], claro: [196, 220, 255], selo: [[40, 84, 196], [18, 34, 108]], mesa: [[22, 31, 60], [8, 10, 21]] },
      { vivo: [36, 216, 176], claro: [196, 255, 236], selo: [[12, 128, 110], [5, 66, 66]], mesa: [[15, 44, 44], [6, 14, 17]] }
    ];
    const tons = paletas[i] || paletas[0];
    const cx = largo ? w - 53 : w / 2, cy = h / 2, R = Math.min(w, h) / 2 - (largo ? 3 : .3), rs = largo ? 11.4 : 11.6;

    // Movimento: a mão puxa e empurra, solta, e o motor leva o prato até fechar 360 graus.
    const px = Number.isFinite(x) ? limit(x) : .5, py = Number.isFinite(y) ? limit(y) : .5;
    const vivo = power > 0 && t > 0 && t < 2.4, forca = vivo ? Math.min(1.4, power) : 0;
    const tx = px * w, ty = py * h, dx = tx - cx, dy = ty - cy, fim = vivo ? 1 - suave((t - 1.7) / .7) : 0;
    const mao = Math.atan2(dy, dx), dist = Math.hypot(dx, dy), rt = limit(dist, rs + 4.5, R - 7);
    const sentido = (px - .5) * (py - .5) >= 0 ? -1 : 1;
    const motor = u => u <= 0 ? 0 : 1 - (1 + 3.4 * u) * Math.exp(-3.4 * u);
    const angulo = s => {
      if (!vivo || s <= 0) return 0;
      return tau * motor(s - .38) / motor(2.02) + forca * .85 * sentido * Math.sin(15 * s) * Math.exp(-3.2 * s) * suave(s / .05) * (1 - suave((s - 1.3) / .8));
    };
    const giro = angulo(t), arraste = vivo ? giro - angulo(t - .024) : 0;
    const aperto = vivo ? forca * suave(t / .07) * Math.exp(-2.2 * t) * fim : 0;
    const balanco = vivo ? forca * Math.sin(12 * t) * Math.exp(-2 * t) * fim : 0;

    // Fundo: a mesa do toca-discos.
    g.fillStyle = grad(g, 0, 0, w * .5, h, cor(tons.mesa[0]), cor(tons.mesa[1])); g.fillRect(0, 0, w, h);
    g.lineCap = 'round'; g.lineJoin = 'round';
    if (largo) {
      g.beginPath();
      for (let n = 0; n < 24; n++) { const v = 1.5 + n * 3.1, a = seed(n + 700) * 70; g.moveTo(a - 30, v); g.lineTo(a + 60 + seed(n + 730) * 120, v); }
      g.strokeStyle = 'rgba(255,255,255,.022)'; g.lineWidth = .6; g.stroke();
      // Ondas de som: anéis fracos que o scratch empurra para fora.
      const onda = R + 6 + 190 * suave(t / 1.9 || 0);
      for (let n = 0; n < 15; n++) {
        const r = R + 8 + n * 11.5, a = .085 * Math.pow(1 - n / 16, 1.3) + (vivo ? .34 * forca * Math.exp(-Math.pow((r - onda) / 11, 2)) * suave(t / .1) * fim : 0);
        g.beginPath(); g.arc(cx, cy, r, 0, tau); g.strokeStyle = cor(tons.vivo, a); g.lineWidth = .8; g.stroke();
      }
      // Sulco visto na lupa: aceso da esquerda até k, vibra onde o dedo passou.
      const x0 = 9, x1 = 136, yb = h - 6.6;
      const sulco = ate => {
        g.beginPath();
        for (let v = x0; v <= ate; v += .8) {
          const env = .35 + .65 * Math.abs(Math.sin(v * .083) * Math.cos(v * .031 + .6));
          const perto = vivo ? 1.7 * forca * Math.exp(-Math.pow((v - tx) / 20, 2)) * suave(t / .09) * Math.exp(-1.5 * t) * fim : 0;
          const b = yb + Math.sin(v * 1.12 - giro * 7) * 2.1 * env * (1 + perto);
          if (v === x0) g.moveTo(v, b); else g.lineTo(v, b);
        }
      };
      sulco(x1); g.strokeStyle = 'rgba(255,255,255,.17)'; g.lineWidth = .8; g.stroke();
      if (cota > 0) { sulco(x0 + (x1 - x0) * cota); g.strokeStyle = cor(tons.vivo, .92); g.lineWidth = 1.05; g.stroke(); }
      // Sombra e prato com pontos de estroboscópio.
      const f = g.createRadialGradient(cx + 1.5, cy + 3, R * .8, cx + 1.5, cy + 3, R + 9);
      f.addColorStop(0, 'rgba(0,0,0,.75)'); f.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = f; g.fillRect(cx - R - 12, 0, R * 2 + 26, h);
      dot(g, cx, cy, R + 2.4, cor(mix(tons.mesa[0], branco, .16)));
      for (let n = 0; n < 60; n++) { const a = n / 60 * tau + giro; dot(g, cx + Math.cos(a) * (R + 1.35), cy + Math.sin(a) * (R + 1.35), .42, cor(n % 5 ? tons.claro : tons.vivo, .75)); }
    }

    // Corpo do disco.
    const corpo = g.createRadialGradient(cx - R * .25, cy - R * .35, R * .1, cx, cy, R);
    corpo.addColorStop(0, '#1d1d22'); corpo.addColorStop(.62, '#0d0d10'); corpo.addColorStop(.93, '#08080a'); corpo.addColorStop(1, '#1b1b20');
    dot(g, cx, cy, R, corpo);

    // Reflexo anisotrópico: dois lóbulos opostos presos à lâmpada, com o arco-íris aberto por faixa.
    // A pressão do dedo entorta o reflexo só no sulco tocado e o resto balança com o prato.
    const luz0 = largo ? -2.25 : -2.42, r0 = rs + 1.5, r1 = R - 5;
    const espectro = [[-1, '120,76,255', 0], [-.74, '128,92,255', .46], [-.46, '58,170,255', .6], [-.2, '134,255,220', .64], [0, '255,255,255', .86], [.2, '255,246,150', .64], [.46, '255,164,78', .6], [.74, '255,84,122', .46], [1, '255,70,150', 0]];
    const leque = (desvio, f, abre) => {
      if (!g.createConicGradient) return cor([190, 205, 255], f * .1);
      const c = g.createConicGradient(luz0 + desvio - tau / 4, cx, cy);
      for (const [meio, q] of [[.25, 1], [.75, .74]]) for (const [u, rgb, a] of espectro) c.addColorStop(meio + u * abre, `rgba(${rgb},${limit(a * q * f).toFixed(3)})`);
      return c;
    };
    const faixas = 15, largura = (r1 - r0) / faixas;
    for (let n = 0; n < faixas; n++) {
      const r = r0 + (n + .5) * largura, q = r / R, mossa = Math.exp(-Math.pow((r - rt) / 4.4, 2));
      const desvio = (seed(n + 30) - .5) * .14 + balanco * (.1 + .52 * mossa) + (vivo ? .05 * Math.sin(giro + n * .5) * suave(t / .2) * fim : 0);
      const f = Math.pow(q, largo ? 1.3 : 2) * (.66 + .34 * seed(n + 60)) * (1 + .55 * mossa * aperto);
      g.beginPath(); g.arc(cx, cy, r, 0, tau);
      g.strokeStyle = leque(desvio, f, .05 + .022 * seed(n + 90) + .02 * mossa * aperto); g.lineWidth = largura + .12; g.stroke();
    }
    // Sulcos finos e as pausas lisas entre as músicas.
    const aneis = (de, ate, salto) => { g.beginPath(); for (let r = de; r < ate; r += salto) { g.moveTo(cx + r, cy); g.arc(cx, cy, r, 0, tau); } };
    aneis(r0 + .4, r1, 1.02); g.strokeStyle = 'rgba(0,0,0,.52)'; g.lineWidth = .42; g.stroke();
    aneis(r0 + .82, r1, 1.02); g.strokeStyle = 'rgba(255,255,255,.055)'; g.lineWidth = .3; g.stroke();
    for (const q of [.2, .43, .61, .84]) {
      const r = r0 + (r1 - r0) * q;
      g.beginPath(); g.arc(cx, cy, r, 0, tau); g.strokeStyle = 'rgba(6,6,9,.78)'; g.lineWidth = 1.15; g.stroke();
      g.beginPath(); g.arc(cx, cy, r + .62, 0, tau); g.strokeStyle = 'rgba(255,255,255,.12)'; g.lineWidth = .28; g.stroke();
    }

    // O que gira junto: poeira, riscos, selo e a fita de marcação do DJ.
    g.save(); g.translate(cx, cy); g.rotate(giro);
    for (let n = 0; n < 13; n++) {
      const r = r0 + 1.5 + seed(n * 3 + 100) * (r1 - r0 - 3), a = seed(n * 3 + 101) * tau, rastro = Math.min(1.1, Math.abs(arraste));
      g.beginPath(); g.arc(0, 0, r, a - (arraste > 0 ? rastro : 0), a + (arraste < 0 ? rastro : 0) + .012);
      g.strokeStyle = cor(branco, (.26 + .4 * seed(n * 3 + 102)) / (1 + rastro * 2.2)); g.lineWidth = .4 + .4 * seed(n * 3 + 103); g.stroke();
    }
    g.beginPath();
    for (let n = 0; n < 3; n++) { const a = seed(n + 150) * tau, r = r0 + 3 + seed(n + 160) * (r1 - r0 - 9); g.moveTo(Math.cos(a) * r, Math.sin(a) * r); g.quadraticCurveTo(Math.cos(a + .07) * (r + 3), Math.sin(a + .07) * (r + 3), Math.cos(a + .1) * (r + 6), Math.sin(a + .1) * (r + 6)); }
    g.strokeStyle = 'rgba(255,255,255,.17)'; g.lineWidth = .3; g.stroke();
    dot(g, 0, 0, rs, grad(g, -rs, -rs, rs, rs, cor(tons.selo[0]), cor(tons.selo[1])));
    g.save(); g.beginPath(); g.arc(0, 0, rs - .1, 0, tau); g.clip();
    // Sol listrado no selo: metade clara, metade cortada por faixas.
    g.beginPath(); g.arc(0, 0, rs, -.5, -.5 + Math.PI); g.closePath(); g.fillStyle = cor(mix(tons.selo[1], [0, 0, 0], .3), .72); g.fill();
    g.rotate(-.5);
    for (let n = 0; n < 4; n++) { g.fillStyle = cor(tons.vivo, (largo ? .8 : .42) - n * .07); g.fillRect(-rs, 1.7 + n * 2.3, rs * 2, 1.35 - n * .22); }
    for (let n = 0; n < 9; n++) {
      const a = Math.PI + (n + .5) / 9 * Math.PI;
      g.beginPath(); g.moveTo(Math.cos(a - .07) * 4.6, Math.sin(a - .07) * 4.6); g.lineTo(Math.cos(a - .05) * (rs - 1.6), Math.sin(a - .05) * (rs - 1.6)); g.lineTo(Math.cos(a + .05) * (rs - 1.6), Math.sin(a + .05) * (rs - 1.6)); g.lineTo(Math.cos(a + .07) * 4.6, Math.sin(a + .07) * 4.6); g.closePath();
      g.fillStyle = cor(tons.claro, largo ? .5 : .2); g.fill();
    }
    g.restore();
    g.beginPath(); g.arc(0, 0, rs - .7, 0, tau); g.strokeStyle = cor(tons.claro, .4); g.lineWidth = .4; g.stroke();
    g.save(); g.rotate(-.95); g.fillStyle = cor(mix(tons.vivo, branco, .25)); g.fillRect(rs - 3.4, -1, 5.6, 2); g.fillStyle = 'rgba(255,255,255,.4)'; g.fillRect(rs - 3.4, -1, 5.6, .5); g.restore();
    // A digital fica colada no disco, viaja com ele e evapora.
    if (vivo) {
      const a = .62 * Math.min(1, forca) * suave(t / .06) * (1 - suave((t - .5) / 1.35));
      g.save(); g.rotate(mao); g.translate(rt, 0); g.rotate(.5);
      g.fillStyle = `rgba(225,235,255,${(a * .2).toFixed(3)})`; g.beginPath(); g.ellipse(0, 0, 3.6, 5, 0, 0, tau); g.fill();
      g.beginPath();
      for (let n = 1; n <= 5; n++) { g.moveTo(n * .68, .4); g.ellipse(0, .4, n * .68, n * .94, 0, 0, Math.PI * 1.82); }
      g.strokeStyle = `rgba(236,242,255,${a.toFixed(3)})`; g.lineWidth = .32; g.stroke(); g.restore();
    }
    g.restore();
    // Volume fixo do selo e pino central.
    const volume = g.createRadialGradient(cx - 4, cy - 5, 1, cx, cy, rs);
    volume.addColorStop(0, 'rgba(255,255,255,.17)'); volume.addColorStop(.6, 'rgba(255,255,255,0)'); volume.addColorStop(1, 'rgba(0,0,0,.3)');
    dot(g, cx, cy, rs, volume);
    dot(g, cx, cy, 1.75, 'rgba(0,0,0,.6)');
    dot(g, cx, cy, 1.15, grad(g, cx - 1, cy - 1, cx + 1, cy + 1, '#ffffff', '#8b8d98', '#2c2d34'));

    // Arco da faixa: medida exata de k, do topo em sentido horário, com dez divisões.
    const rg = R - 2.45, topo = -tau / 4, ponta = topo + tau * cota;
    g.lineCap = 'butt';
    g.beginPath(); g.arc(cx, cy, rg, 0, tau); g.strokeStyle = 'rgba(255,255,255,.12)'; g.lineWidth = 2.5; g.stroke();
    if (cota > 0) {
      g.beginPath(); g.arc(cx, cy, rg, topo, ponta); g.strokeStyle = cor(tons.vivo, .24 + .14 * aperto); g.lineWidth = 4.9; g.stroke();
      g.beginPath(); g.arc(cx, cy, rg, topo, ponta); g.strokeStyle = cor(tons.vivo); g.lineWidth = 2.5; g.stroke();
      g.beginPath(); g.arc(cx, cy, rg + .45, topo, ponta); g.strokeStyle = cor(tons.claro, .85); g.lineWidth = .6; g.stroke();
    }
    g.beginPath();
    for (let n = 0; n < 10; n++) { const a = topo + n / 10 * tau; g.moveTo(cx + Math.cos(a) * (rg - 1.4), cy + Math.sin(a) * (rg - 1.4)); g.lineTo(cx + Math.cos(a) * (rg + 1.4), cy + Math.sin(a) * (rg + 1.4)); }
    g.strokeStyle = '#0a0a0d'; g.lineWidth = .7; g.stroke();
    if (cota > 0 && cota < 1) {
      const u = cx + Math.cos(ponta) * rg, v = cy + Math.sin(ponta) * rg;
      dot(g, u, v, 2.45, '#0a0a0d'); dot(g, u, v, 1.95, '#ffffff'); dot(g, u, v, .95, cor(tons.vivo));
    }
    g.beginPath(); g.arc(cx, cy, R - .35, 0, tau);
    g.strokeStyle = grad(g, cx - R, cy - R, cx + R, cy + R, 'rgba(255,255,255,.5)', 'rgba(255,255,255,.04)', 'rgba(255,255,255,.2)'); g.lineWidth = .5; g.stroke();

    // Rastro do scratch: cometa de luz preso ao sulco, seguindo a mão.
    g.lineCap = 'round';
    if (vivo) {
      const a = Math.min(1, forca) * suave(t / .05) * (1 - suave((t - .5) / 1));
      for (let n = 7; n >= 0; n--) {
        const de = mao + angulo(t - (n + 1) * .026), ate = mao + angulo(t - n * .026), q = a * Math.pow(1 - n / 8, 1.5);
        if (q < .01) continue;
        g.beginPath(); g.arc(cx, cy, rt, Math.min(de, ate), Math.max(de, ate) + .004);
        g.strokeStyle = cor(tons.vivo, q * .5); g.lineWidth = 4.2 - n * .28; g.stroke();
        g.strokeStyle = cor(mix(tons.claro, branco, .4), q * .95); g.lineWidth = 1.25 - n * .08; g.stroke();
      }
      // Anéis curtos no ponto tocado, inclusive fora do disco.
      for (let n = 0; n < 3; n++) {
        const u = limit((t - n * .09) / .75), q = .6 * Math.min(1.2, forca) * suave(u * 6) * Math.pow(1 - u, 1.5);
        if (q > .01) { g.beginPath(); g.arc(tx, ty, 2 + (largo ? 23 : 15) * (1 - Math.pow(1 - u, 2)), 0, tau); g.strokeStyle = cor(n ? tons.vivo : tons.claro, q); g.lineWidth = 1.1 - n * .25; g.stroke(); }
      }
    }

    // Braço do cartão largo: a agulha pousa na borda com k = 1 e chega ao selo com k = 0.
    if (largo) {
      const ax = w - 8.5, ay = 12.5, D = Math.hypot(ax - cx, ay - cy), L = D - 1.2;
      const rn = r0 + 1.6 + (r1 - r0 - 2.6) * cota + (vivo ? .7 * forca * Math.sin(44 * t) * Math.exp(-4 * t) * fim : 0);
      const an = Math.atan2(ay - cy, ax - cx) + Math.acos(limit((D * D + rn * rn - L * L) / (2 * D * rn), -1, 1));
      const nx = cx + Math.cos(an) * rn, ny = cy + Math.sin(an) * rn, ab = Math.atan2(ny - ay, nx - ax), av = ab + .34;
      const jx = nx - Math.cos(av) * 9.5, jy = ny - Math.sin(av) * 9.5, ux = Math.cos(ab), uy = Math.sin(ab);
      const braco = () => { g.beginPath(); g.moveTo(ax - ux * 7, ay - uy * 7); g.lineTo(ax, ay); g.quadraticCurveTo(ax + ux * 30, ay + uy * 30, jx, jy); g.lineTo(nx - Math.cos(av) * 3, ny - Math.sin(av) * 3); };
      g.save(); g.translate(1.6, 2.4); braco(); g.strokeStyle = 'rgba(0,0,0,.42)'; g.lineWidth = 2.8; g.stroke(); g.restore();
      dot(g, ax, ay, 6.6, 'rgba(0,0,0,.45)');
      dot(g, ax, ay, 5.7, grad(g, ax - 4, ay - 5, ax + 4, ay + 5, '#6d7080', '#2a2b33', '#15151a'));
      braco(); g.strokeStyle = '#5b5e6c'; g.lineWidth = 2; g.stroke();
      g.save(); g.translate(-.3, -.35); braco(); g.strokeStyle = 'rgba(255,255,255,.82)'; g.lineWidth = .7; g.stroke(); g.restore();
      g.lineCap = 'butt';
      g.beginPath(); g.moveTo(ax - ux * 6, ay - uy * 6); g.lineTo(ax - ux * 11.5, ay - uy * 11.5);
      g.strokeStyle = grad(g, ax - 5, ay - 9, ax + 8, ay, '#c9ccd8', '#4a4c58'); g.lineWidth = 5.4; g.stroke();
      dot(g, ax, ay, 2.5, grad(g, ax - 2, ay - 2, ax + 2, ay + 2, '#f3f4f8', '#7c7f8c'));
      dot(g, ax, ay, .9, cor(tons.vivo));
      g.save(); g.translate(nx, ny); g.rotate(av);
      g.beginPath(); g.moveTo(-9.6, -1.5); g.lineTo(-7.4, -2.5); g.lineTo(-.6, -2.2); g.lineTo(.9, 0); g.lineTo(-.6, 2.2); g.lineTo(-7.4, 2.5); g.lineTo(-9.6, 1.5); g.closePath();
      g.fillStyle = grad(g, -8, -2.5, -4, 2.5, cor(mix(tons.vivo, branco, .35)), cor(tons.vivo), cor(mix(tons.vivo, [0, 0, 0], .45))); g.fill();
      g.beginPath(); g.moveTo(-5.4, -2.3); g.lineTo(-4.6, -4.3); g.strokeStyle = '#d9dbe4'; g.lineWidth = .6; g.stroke();
      dot(g, 0, 0, 2.6, cor(tons.vivo, .3 + .25 * aperto)); dot(g, 0, 0, .95, '#ffffff');
      g.restore();
    }
  }

  // Lava translúcida: nível do tanque e volume das bolhas seguem k; o toque puxa um filamento que afina, vira gota e cai de volta.
  function lava(g, w, h, i, k, t, x, y, power) {
    const largo = w > 100, cota = limit(k), branco = [255, 255, 255];
    const paletas = [
      { liq: [[22, 8, 32], [54, 14, 48], [136, 34, 44]], cera: [[176, 42, 46], [186, 48, 38], [194, 58, 32], [228, 96, 36], [255, 184, 82]], quente: [255, 212, 122], brasa: [255, 122, 46] },
      { liq: [[8, 8, 32], [20, 20, 82], [30, 62, 176]], cera: [[56, 58, 190], [46, 66, 204], [40, 82, 220], [60, 128, 246], [158, 222, 255]], quente: [196, 236, 255], brasa: [72, 134, 255] },
      { liq: [[4, 18, 26], [6, 46, 54], [12, 110, 100]], cera: [[10, 106, 108], [8, 114, 106], [8, 124, 106], [20, 164, 128], [160, 250, 198]], quente: [208, 255, 226], brasa: [36, 214, 162] }
    ];
    const tons = paletas[i] || paletas[0];

    // Tempo do toque: a cera sobe rápido, hesita e desce com peso.
    const px = Number.isFinite(x) ? limit(x) : .5, py = Number.isFinite(y) ? limit(y) : .5;
    const vivo = power > 0 && t > 0 && t < 2.4, forca = vivo ? Math.min(1.4, power) : 0;
    const tx = px * w, ty = py * h, fim = vivo ? 1 - suave((t - 1.75) / .65) : 0;
    const fase = vivo ? 1 - Math.pow(1 - t / 2.4, 1.7) : 0, sobe = Math.pow(Math.sin(Math.PI * fase), 2);
    const calor = vivo ? forca * suave(t / .08) * Math.exp(-1.7 * t) * fim : 0;
    const arco = vivo ? (1 - Math.pow(1 - limit(t / .6), 3)) * (1 - suave((t - .92) / 1.12)) : 0;
    const puxao = vivo ? suave(t / .28) * (1 - suave((t - .8) / 1.2)) : 0;
    const empurra = vivo ? suave(t / .2) * Math.exp(-1.5 * t) * (1 + .3 * Math.sin(7 * t)) * fim : 0;
    const treme = vivo ? suave(t / .15) * Math.exp(-1.2 * t) * fim : 0;

    const cheia = largo ? 22 : 24, K = 14, yL = h - cheia * cota + 1.2 * forca * arco * limit(cota * 4), H = yL - 6;
    const massa = (.35 + .65 * Math.sqrt(cota)) * limit(cota * 14), foco = largo ? w - 46 : w / 2;
    const alto = limit(ty, 10, Math.max(10, yL - 17));

    // Líquido, lâmpada embaixo e fachos subindo pelo vidro.
    g.fillStyle = grad(g, 0, 0, 0, h, cor(tons.liq[0]), cor(tons.liq[1]), cor(tons.liq[2])); g.fillRect(0, 0, w, h);
    const brilhoDe = (a, b, r, c, alfa) => {
      const f = g.createRadialGradient(a, b, 0, a, b, r);
      f.addColorStop(0, cor(c, alfa)); f.addColorStop(.45, cor(c, alfa * .45)); f.addColorStop(1, cor(c, 0));
      g.fillStyle = f; g.fillRect(a - r, b - r, r * 2, r * 2);
    };
    brilhoDe(foco, h + 6, largo ? 74 : 46, tons.brasa, .56 + .14 * calor);
    for (const [a, b, q] of [[-.34, .2, .055], [-.05, .15, .07], [.24, .24, .05]]) {
      const r = largo ? 62 : 40;
      g.beginPath(); g.moveTo(foco + a * 14, h); g.lineTo(foco + a * r * 2, -2); g.lineTo(foco + (a + b) * r * 2, -2); g.lineTo(foco + (a + b) * 14 + 3, h); g.closePath();
      g.fillStyle = grad(g, 0, h, 0, 0, cor(tons.quente, q * 2.2), cor(tons.quente, q), cor(tons.quente, 0)); g.fill();
    }
    // Cera ao fundo, fora de foco: só profundidade, sem disputar com o texto.
    const longe = largo
      ? [[34, .42, 8], [62, .8, 6], [88, .34, 7], [118, .66, 9], [140, .92, 6], [178, .88, 8], [198, .26, 7], [218, .84, 6]]
      : [[23, .38, 7], [42, .7, 6], [32, 1, 8]];
    if (cota > 0) longe.forEach(([a, f, r], n) => {
      const b = h - 8 - f * (h - 14) - 6 * forca * sobe * Math.sin(n * 1.9 + 1), q = r * (.5 + .5 * Math.sqrt(cota)) * 1.25, c = mix(tons.liq[1], tons.cera[2], .44);
      const m = g.createRadialGradient(a, b, 0, a, b, q);
      m.addColorStop(0, cor(c, .66 * limit(cota * 4))); m.addColorStop(.6, cor(c, .5 * limit(cota * 4))); m.addColorStop(1, cor(c, 0));
      g.fillStyle = m; g.fillRect(a - q, b - q, q * 2, q * 2);
    });

    // Bolhinhas: as próximas do dedo sobem uma volta completa na corrente quente e param onde estavam.
    const passo = u => 1 - (1 + 2.7 * u) * Math.exp(-2.7 * u), volta = vivo ? passo(t) / passo(2.4) : 0, L = h + 10;
    for (let n = 0; n < (largo ? 40 : 15); n++) {
      const a0 = seed(n * 4 + 1) * w, b0 = seed(n * 4 + 2) * h, r = .45 + .75 * seed(n * 4 + 3), perto = Math.abs(a0 - tx) < (largo ? 44 : 27);
      const b = vivo && perto ? ((b0 - L * volta + 5) % L + L) % L - 5 : b0;
      const a = a0 + (vivo ? (perto ? 2.4 : 1) * treme * forca * Math.sin(6 * t + n) : 0), q = (largo && a0 < 140 ? .22 : .42) + .3 * (perto ? calor : 0);
      g.beginPath(); g.arc(a, b, r, 0, tau); g.strokeStyle = cor(tons.quente, q); g.lineWidth = .35; g.stroke();
      dot(g, a - r * .3, b - r * .3, r * .32, cor(branco, q * 1.3));
    }

    if (cota > 0) {
      // Cada coluna: posição e bolhas [altura relativa, raio], da mais baixa para a mais alta.
      const desenho = largo
        ? [[5, [.34, 5.4], [.9, 4.2]], [150, [.2, 6.4], [.72, 4.6]], [168, [.48, 9], [1, 5]], [188.5, [.17, 8], [.56, 5.6]], [208, [.54, 9.6], [.95, 6.2]], [228, [.2, 7], [.7, 5.8]]]
        : [[7.6, [.17, 7.6], [.64, 5.4]], [56.6, [.4, 5.6], [.86, 7]]];
      // O dedo puxa a coluna vizinha; longe de todas, levanta uma nova do tanque.
      let alvo = -1;
      if (vivo) {
        desenho.forEach((c, n) => { const d = Math.abs(c[0] - tx); if (d < 12 && (alvo < 0 || d < Math.abs(desenho[alvo][0] - tx))) alvo = n; });
        if (alvo < 0) { desenho.push([tx]); alvo = desenho.length - 1; }
      }
      const fio = (piso, vao, r) => ({ y: piso - vao / 2, r, e: r * r / Math.pow(vao / 2 + 3.5, 2), p: limit(r / .9) });
      const alcance = b => b.r / Math.sqrt(b.e);

      const cols = desenho.map((c, n) => {
        const x0 = limit(c[0], 4, w - 4), dist = Math.abs(x0 - tx), meu = n === alvo;
        const peso = vivo ? forca * (.3 + .7 * Math.exp(-Math.pow(dist / (largo ? 40 : 28), 2))) : 0;
        const eixo = v => {
          const a = x0 + 1.5 * Math.sin(v * .11 + n * 2.1);
          if (!vivo) return a;
          if (meu) return a + (tx - x0) * Math.exp(-Math.pow((v - alto) / 16, 2)) * puxao;
          return a + (x0 < tx ? -1 : 1) * 7.5 * forca * Math.exp(-dist / (largo ? 30 : 24)) * Math.exp(-Math.pow((v - ty) / 14, 2)) * empurra;
        };
        const bolhas = c.slice(1).map(([f, r], q) => ({
          y: yL - f * H - sobe * peso * (q ? 5 : 13),
          r: r * massa * (1 + .1 * treme * peso * Math.sin(6.5 * t + n * 1.7 + q)),
          e: limit(1 - .32 * peso * Math.pow(Math.sin(2 * Math.PI * fase), 2), .5, 1)
        }));
        // Pescoços entre bolhas: afinam com a distância e se rompem sozinhos.
        const termos = [];
        let piso = yL;
        for (const b of bolhas) {
          const vao = piso - b.y - alcance(b), r = (3.4 - .24 * vao) * massa;
          if (vao > 0 && r > 0) termos.push(fio(piso, vao, r));
          termos.push({ y: b.y, r: b.r, e: b.e, p: limit(b.r / 1.5) });
          piso = b.y - alcance(b);
        }
        if (meu) {
          const gota = {
            y: yL + 12 - (yL + 12 - alto) * arco,
            r: (largo ? 7.4 : 6.7) * (.7 + .3 * forca) * massa * suave(t / .1) * (1 - suave((t - 2.08) / .28)),
            e: .7 + .3 * suave((t - .7) / .5)
          };
          const vao = yL - gota.y - alcance(gota), r = (largo ? 5.6 : 5) * massa * suave(t / .1) * (1 - suave((t - .45) / .6)) - Math.max(0, vao) * .05;
          if (vao > 0 && r > 0) termos.push(fio(yL, vao, r));
          const monte = 5.2 * massa * suave(t / .2) * (1 - suave((t - .75) / .8));
          termos.push({ y: yL + 1.5, r: monte, e: .5, p: limit(monte / 1.5) }, { y: gota.y, r: gota.r, e: gota.e, p: limit(gota.r / 1.5) });
          bolhas.push(gota);
        }
        // União suave em forma fechada: devolve o raio ao quadrado da coluna em cada altura.
        const campo = v => {
          let f = Math.exp((v - yL) * 9 / K);
          for (const b of termos) f += b.p * Math.exp((b.r * b.r - b.e * (v - b.y) * (v - b.y)) / K);
          return K * Math.log(f);
        };
        const rb = Math.sqrt(Math.max(0, campo(yL))), toca = rb > .9, ergue = toca ? Math.min(3, rb * .42) : 0, trechos = [];
        let atual = null, qa = null, va = 0;
        const ponta = (vp, qp, vn, qn, entra) => {
          const vc = vp + (vn - vp) * qp / (qp - qn);
          for (const f of entra ? [1, .94, .75, .42] : [.42, .75, .94, 1]) { const v = vp + (vc - vp) * f; atual.push([v, Math.sqrt(Math.max(0, qp * (1 - f))), eixo(v)]); }
        };
        for (let v = yL - (toca ? ergue : .75); v >= -9; v -= .75) {
          const q = campo(v);
          if (q > 0) {
            if (!atual) { atual = []; trechos.push(atual); if (qa !== null) ponta(v, q, va, qa, true); }
            atual.push([v, Math.sqrt(q), eixo(v)]);
          } else if (atual) { ponta(va, qa, v, q, false); atual = null; }
          qa = q; va = v;
        }
        const colada = toca && trechos.length > 0 && trechos[0][0][0] > yL - ergue - .01;
        return { eixo, bolhas, ergue: colada ? ergue : 0, presa: colada ? trechos.shift() : null, soltas: trechos };
      });

      const presas = cols.filter(c => c.presa).sort((a, b) => a.presa[0][2] - b.presa[0][2]);
      const marola = vivo ? 1.15 * forca * (Math.exp(-2.5 * t) * suave(t / .15) + .9 * Math.exp(-Math.pow((t - 1.95) / .16, 2))) * fim * limit(cheia * cota / 4) : 0;
      const sup = v => {
        let a = yL + .5 * Math.sin(v * .16 + 1) * limit(cota * 6);
        for (const c of presas) a -= c.ergue * Math.exp(-Math.max(0, Math.abs(v - c.presa[0][2]) - c.presa[0][1]) / 3.4);
        if (marola) { const d = Math.abs(v - tx); a += marola * Math.sin(d * .42 - t * 10) * Math.exp(-d / 15); }
        return a;
      };
      // Contorno único: a superfície sobe por cada coluna presa e desce do outro lado; as soltas são gotas fechadas.
      const contorno = () => {
        g.beginPath();
        let v = -3; g.moveTo(v, sup(v));
        for (const c of presas) {
          const p = c.presa;
          for (; v < p[0][2] - p[0][1]; v += 1.6) g.lineTo(v, sup(v));
          for (const [b, r, a] of p) g.lineTo(a - r, b);
          for (let n = p.length - 1; n >= 0; n--) g.lineTo(p[n][2] + p[n][1], p[n][0]);
          v = p[0][2] + p[0][1] + .8;
        }
        for (; v < w + 3; v += 1.6) g.lineTo(v, sup(v));
        g.lineTo(w + 3, h + 3); g.lineTo(-3, h + 3); g.closePath();
        for (const c of cols) for (const s of c.soltas) {
          const u = s.length - 1;
          g.moveTo(s[u][2] + s[u][1], s[u][0]);
          for (let n = u - 1; n >= 0; n--) g.lineTo(s[n][2] + s[n][1], s[n][0]);
          for (let n = 0; n <= u; n++) g.lineTo(s[n][2] - s[n][1], s[n][0]);
          g.closePath();
        }
      };
      // No centro da célula e no lado do texto a cera brilha menos.
      const folga = a => largo ? .4 + .6 * limit((a - 128) / 16) : .4 + .6 * limit((Math.abs(a - w / 2) / (w / 2) - .2) / .5);

      g.lineJoin = 'round'; g.lineCap = 'round';
      contorno();
      g.strokeStyle = cor(tons.brasa, .1); g.lineWidth = 9; g.stroke();
      g.strokeStyle = cor(tons.brasa, .16); g.lineWidth = 4.4; g.stroke();
      g.fillStyle = grad(g, 0, 0, 0, h, ...tons.cera.map(c => cor(c))); g.fill();
      g.save(); g.clip();
      brilhoDe(foco, h + 5, largo ? 34 : 19, tons.quente, .74);
      // Correntes dentro do tanque.
      for (let n = 0; n < 3; n++) {
        g.beginPath(); g.moveTo(-3, yL + 5 + n * 5.4);
        for (let v = 0; v <= w + 4; v += 4) g.lineTo(v, yL + 5 + n * 5.4 + 1.7 * Math.sin(v * (.13 + n * .03) + n * 2 + 3 * treme * forca * Math.sin(4 * t)));
        g.strokeStyle = cor(n % 2 ? tons.quente : tons.liq[1], n % 2 ? .17 : .13); g.lineWidth = 1.7; g.stroke();
      }
      // Volume: sombra no topo de cada bolha e luz entrando por baixo.
      for (const c of cols) for (const b of c.bolhas) {
        if (b.r < 1.2 || b.y > yL + 3) continue;
        const a = c.eixo(b.y), q = folga(a), r = b.r * 1.3, v = b.y + b.r * .4;
        g.fillStyle = grad(g, a, b.y - b.r * 1.05, a, b.y + b.r * .25, cor(tons.liq[1], .4), cor(tons.liq[1], 0)); g.fillRect(a - r * 1.3, b.y - b.r * 1.5, r * 2.6, b.r * 1.75);
        const f = g.createRadialGradient(a, v, 0, a, v, r);
        f.addColorStop(0, cor(tons.quente, .62 * q)); f.addColorStop(.5, cor(tons.brasa, .42 * q)); f.addColorStop(1, cor(tons.brasa, 0));
        g.fillStyle = f; g.fillRect(a - r, v - r, r * 2, r * 2);
      }
      if (calor > .01) brilhoDe(tx, ty, largo ? 24 : 18, tons.quente, .6 * calor);
      contorno(); g.strokeStyle = cor(tons.quente, .36); g.lineWidth = 1.9; g.stroke();
      g.restore();
      // Reflexos molhados.
      for (const c of cols) for (const b of c.bolhas) {
        if (b.r < 2 || b.y > yL - b.r * .3) continue;
        const a = c.eixo(b.y), q = folga(a), e = Math.min(1.25, 1 / Math.sqrt(b.e));
        g.beginPath(); g.ellipse(a - b.r * .36, b.y - b.r * .44 * e, b.r * .25, b.r * .13, -.65, 0, tau); g.fillStyle = cor(branco, .72 * q); g.fill();
        dot(g, a - b.r * .62, b.y - b.r * .1, b.r * .065, cor(branco, .6 * q));
        if (b.y + b.r * .9 < yL) { g.beginPath(); g.arc(a, b.y, b.r * .8, .12 * Math.PI, .56 * Math.PI); g.strokeStyle = cor(tons.quente, .62 * q); g.lineWidth = b.r * .1; g.stroke(); }
      }
      // Véu escuro no lado do texto do cartão largo.
      if (largo) { g.fillStyle = grad(g, 0, 0, 150, 0, cor(tons.liq[0], .36), cor(tons.liq[0], .34), cor(tons.liq[0], .26), cor(tons.liq[0], 0)); g.fillRect(0, 0, 150, h); }
    }

    // Calor do dedo no líquido, visível mesmo com o tanque vazio.
    if (calor > .01) {
      brilhoDe(tx, ty, largo ? 22 : 16, tons.brasa, .34 * calor);
      const r = 3 + (largo ? 20 : 14) * suave(t / .9);
      g.beginPath(); g.ellipse(tx, ty, r, r * .82, 0, 0, tau); g.strokeStyle = cor(tons.quente, .5 * calor * (1 - suave(t / 1))); g.lineWidth = .9; g.stroke();
    }

    // Vidro curvo: reflexos verticais das bordas.
    g.lineCap = 'round';
    g.beginPath(); g.moveTo(2.7, h * .17); g.quadraticCurveTo(1.4, h * .44, 2.8, h * .7); g.strokeStyle = 'rgba(255,255,255,.28)'; g.lineWidth = 1.15; g.stroke();
    g.beginPath(); g.moveTo(3, h * .77); g.lineTo(3.3, h * .81); g.strokeStyle = 'rgba(255,255,255,.22)'; g.lineWidth = 1; g.stroke();
    g.beginPath(); g.moveTo(w - 2.6, h * .3); g.quadraticCurveTo(w - 1.5, h * .48, w - 2.8, h * .68); g.strokeStyle = 'rgba(255,255,255,.15)'; g.lineWidth = .9; g.stroke();
    if (largo) {
      g.beginPath(); g.moveTo(w - 62, -1); g.lineTo(w - 47, -1); g.lineTo(w - 74, h + 1); g.lineTo(w - 89, h + 1); g.closePath();
      g.fillStyle = 'rgba(255,255,255,.035)'; g.fill();
    }
  }

  // Luz e estrela usadas por vários temas. O halo apaga na própria cor, sem borda cinza.
  const halo = (g, x, y, r, c, a) => {
    if (a <= .004 || r <= 0) return;
    const f = g.createRadialGradient(x, y, 0, x, y, r);
    f.addColorStop(0, cor(c, a)); f.addColorStop(.3, cor(c, a * .5)); f.addColorStop(.62, cor(c, a * .14)); f.addColorStop(1, cor(c, 0));
    g.fillStyle = f; g.fillRect(x - r, y - r, r * 2, r * 2);
  };
  const estrela = (g, x, y, r, dentro, pontas, volta) => {
    g.beginPath();
    for (let n = 0; n < pontas * 2; n++) {
      const a = volta - tau / 4 + n * Math.PI / pontas, q = n % 2 ? dentro : r;
      g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q);
    }
    g.closePath();
  };

  // Pisca-pisca: festão de pinheiro com lâmpadas acesas até k. O toque dispara uma faísca no fio e os quatro circuitos se revezam.
  function pisca(g, w, h, i, k, t, x, y, power) {
    const largo = w > 100, cota = limit(k), branco = [255, 255, 255];
    const paletas = [
      { ceu: [[96, 24, 34], [58, 13, 25], [26, 7, 16]], pinho: [[15, 40, 27], [38, 88, 46], [124, 166, 82]], luz: [[255, 74, 54], [255, 200, 88], [255, 138, 40], [255, 238, 204]], ouro: [255, 208, 112], fita: [[232, 52, 46], [132, 16, 28]] },
      { ceu: [[28, 58, 138], [15, 30, 86], [6, 11, 38]], pinho: [[9, 34, 50], [26, 82, 98], [118, 178, 184]], luz: [[70, 142, 255], [236, 246, 255], [158, 124, 255], [104, 224, 255]], ouro: [228, 239, 255], fita: [[206, 224, 255], [92, 122, 196]] },
      { ceu: [[10, 96, 84], [5, 54, 53], [2, 22, 27]], pinho: [[7, 42, 30], [22, 102, 62], [128, 198, 104]], luz: [[52, 240, 168], [255, 216, 98], [255, 92, 84], [230, 255, 240]], ouro: [255, 222, 124], fita: [[236, 62, 62], [128, 16, 40]] }
    ];
    const tons = paletas[i] || paletas[0];
    const px = Number.isFinite(x) ? limit(x) : .5, py = Number.isFinite(y) ? limit(y) : .5;
    const vivo = power > 0 && t > 0 && t < 2.4, forca = vivo ? Math.min(1.4, power) : 0;
    const tx = px * w, ty = py * h, fim = vivo ? 1 - suave((t - 1.72) / .66) : 0;
    const ritmo = vivo ? Math.min(1, forca) * suave((t - .16) / .3) * (1 - suave((t - 1.62) / .6)) : 0;
    const balanco = (d, fase) => vivo ? forca * Math.exp(-d / 34) * Math.sin(10.5 * t - d * .07 + fase * .5) * Math.exp(-1.7 * t) * suave(t / .05) * fim : 0;

    // Noite de fundo com luzes desfocadas ao longe.
    g.fillStyle = grad(g, 0, 0, w * .12, h, cor(tons.ceu[0]), cor(tons.ceu[1]), cor(tons.ceu[2])); g.fillRect(0, 0, w, h);
    for (let n = 0; n < (largo ? 15 : 7); n++) {
      const u = seed(n * 3 + 11) * w, v = (.16 + .7 * seed(n * 3 + 12)) * h, r = (largo ? 3.5 : 2.6) + 4.6 * seed(n * 3 + 13), c = tons.luz[n % 4];
      const a = (largo && u < 128 ? .055 : .1) * (1 + ritmo * .9 * Math.cos(tau * (1.7 * t - n / 4)));
      dot(g, u, v, r, cor(c, a)); g.beginPath(); g.arc(u, v, r - .3, 0, tau); g.strokeStyle = cor(c, a * .9); g.lineWidth = .5; g.stroke();
    }

    // Lâmpada em gota: soquete, vidro, filamento e o clarão que ela joga no pinho.
    const lampada = (lx, ly, dir, c, b, s) => {
      g.save(); g.translate(lx, ly); g.rotate(dir); g.scale(s, s);
      g.beginPath(); g.moveTo(1.1, -1.35); g.bezierCurveTo(2.5, -2.75, 5.7, -2.35, 7.5, 0); g.bezierCurveTo(5.7, 2.35, 2.5, 2.75, 1.1, 1.35); g.closePath();
      const apagada = mix(mix(c, tons.ceu[2], .7), [70, 74, 84], .16), acesa = limit(b);
      g.fillStyle = grad(g, 1, -2.4, 6, 2.6, cor(mix(apagada, mix(c, branco, .72), acesa)), cor(mix(mix(apagada, [0, 0, 0], .25), c, acesa)), cor(mix(mix(apagada, [0, 0, 0], .45), mix(c, [120, 20, 10], .12), acesa)));
      g.fill(); g.strokeStyle = cor(mix(c, branco, .4), .2 + .4 * acesa); g.lineWidth = .35; g.stroke();
      if (acesa > .02) { g.beginPath(); g.ellipse(3.7, 0, 1.7, .95, 0, 0, tau); g.fillStyle = cor(mix(c, branco, .86), acesa * .95); g.fill(); }
      g.beginPath(); g.ellipse(3.1, -1.25, 1.25, .42, -.12, 0, tau); g.fillStyle = cor(branco, .3 + .5 * acesa); g.fill();
      g.fillStyle = grad(g, -.4, -1.4, .4, 1.5, cor(mix(tons.pinho[1], branco, .35)), cor(tons.pinho[0])); g.fillRect(-1, -1.35, 2.5, 2.7);
      g.restore();
    };
    // Três passadas de agulhas, da sombra para a ponta clara. Cada passada é um único traço.
    const agulhas = (lista, camada) => {
      g.beginPath();
      for (const a of lista) { g.moveTo(a[0], a[1]); g.lineTo(a[2], a[3]); }
      g.strokeStyle = cor(tons.pinho[camada], [1, .96, .82][camada]); g.lineWidth = [1.35, .92, .55][camada]; g.stroke();
    };
    g.lineCap = 'round'; g.lineJoin = 'round';

    // Brilho de cada lâmpada: a quantidade acesa é a cota; o ritmo só modula quem já está aceso.
    const brilho = (n, total, d, alcance) => {
      const b = limit(cota * total - n);
      if (!vivo || !b) return b;
      const frente = alcance * suave(t / .95) * 1.15, faisca = Math.exp(-Math.pow((d - frente) / (alcance * .085), 2)) * (1 - suave((t - .75) / .3)) * suave(t / .04);
      const vez = .5 + .5 * Math.cos(tau * (1.9 * t - (n % 4) / 4));
      return b * (1 - .86 * ritmo * (1 - vez)) + b * .7 * faisca * Math.min(1, forca);
    };
    const po = (ox, oy, total) => {
      // Pó de ouro que se solta do ponto tocado.
      if (!vivo) return;
      g.save(); g.globalCompositeOperation = 'lighter';
      for (let n = 0; n < total; n++) {
        const a = seed(n * 5 + 71), b = seed(n * 5 + 72), v = (16 + 34 * a) * Math.min(1.2, forca), ang = -Math.PI * (.12 + .76 * b);
        const q = (1 - Math.exp(-2.6 * t)) / 2.6, fx = ox + Math.cos(ang) * v * q + 1.6 * Math.sin(5 * t + n), fy = oy + Math.sin(ang) * v * q + 13 * t * t * (.6 + .6 * a);
        const alfa = suave(t / .06) * (1 - suave((t - .7 - .8 * b) / .55)) * (.55 + .45 * Math.sin(17 * t + n * 2.1));
        if (alfa > .02) dot(g, fx, fy, .45 + .55 * seed(n * 5 + 73), cor(tons.ouro, alfa));
      }
      g.restore();
    };

    if (!largo) {
      // O fio acompanha a borda; s mede o comprimento a partir do topo, em sentido horário.
      const m = 6.4, rr = 14.5, X = w - m, Y = h - m, a = w / 2 - m - rr, b = h - 2 * (m + rr), q = rr * tau / 4;
      const partes = [[a, w / 2, m, 0], [q, X - rr, m + rr, -tau / 4], [b, X, m + rr, tau / 4], [q, X - rr, Y - rr, 0], [2 * a, X - rr, Y, tau / 2], [q, m + rr, Y - rr, tau / 4], [b, m, Y - rr, -tau / 4], [q, m + rr, m + rr, tau / 2], [a, m + rr, m, 0]];
      const L = partes.reduce((s, p) => s + p[0], 0);
      const trilho = s => {
        s = ((s % L) + L) % L;
        for (let n = 0; n < 9; n++) {
          const p = partes[n];
          if (s > p[0] && n < 8) { s -= p[0]; continue; }
          if (n % 2) { const v = p[3] + s / rr; return [p[1] + Math.cos(v) * rr, p[2] + Math.sin(v) * rr, v + tau / 4]; }
          return [p[1] + Math.cos(p[3]) * s, p[2] + Math.sin(p[3]) * s, p[3]];
        }
      };
      // Ponto do fio mais perto do dedo.
      let s0 = 0, perto = 1e9;
      for (let n = 0; n < 48; n++) { const p = trilho(n / 48 * L), d = Math.hypot(p[0] - tx, p[1] - ty); if (d < perto) { perto = d; s0 = n / 48 * L; } }
      const anel = s => { const d = Math.abs(s - s0) % L; return Math.min(d, L - d); };

      halo(g, w / 2, h * .56, 33, tons.ceu[0], .55);
      const camadas = [[], [], []];
      for (let n = 0; n < 330; n++) {
        const c = n % 5 < 2 ? 0 : n % 5 < 4 ? 1 : 2, s = (n + seed(n + 900)) / 330 * L, p = trilho(s), lado = n % 2 ? 1 : -1;
        const ang = p[2] + lado * (.38 + .82 * seed(n + 1300)) + .9 * balanco(anel(s), lado), tam = (c === 2 ? 3 : 3.9) + 2.9 * seed(n + 1700), d = (seed(n + 2100) - .5) * 3.2;
        const ax = p[0] - Math.sin(p[2]) * d, ay = p[1] + Math.cos(p[2]) * d;
        camadas[c].push([ax, ay, ax + Math.cos(ang) * tam, ay + Math.sin(ang) * tam]);
      }
      agulhas(camadas[0], 0); agulhas(camadas[1], 1);
      // Fio enrolado no festão.
      g.beginPath();
      for (let n = 0; n <= 96; n++) { const s = n / 96 * L, p = trilho(s), d = 1.5 * Math.sin(s / L * tau * 9); g.lineTo(p[0] - Math.sin(p[2]) * d, p[1] + Math.cos(p[2]) * d); }
      g.strokeStyle = cor(mix(tons.pinho[0], [0, 0, 0], .45), .9); g.lineWidth = .8; g.stroke();
      agulhas(camadas[2], 2);

      const N = 16, luzes = [];
      for (let n = 0; n < N; n++) {
        const s = (n + .5) / N * L, p = trilho(s), lado = n % 2 ? 1 : -1;
        const d = anel(s), ang = p[2] + tau / 4 + lado * .62 + .62 * balanco(d, lado), bx = p[0] + Math.sin(p[2]) * .9, by = p[1] - Math.cos(p[2]) * .9;
        luzes.push([bx, by, ang, tons.luz[n % 4], brilho(n, N, d, L / 2)]);
      }
      g.save(); g.globalCompositeOperation = 'lighter';
      for (const [bx, by, ang, c, b] of luzes) halo(g, bx + Math.cos(ang) * 4, by + Math.sin(ang) * 4, 11.5 + 3 * Math.max(0, b - 1), c, .62 * Math.min(1.5, b));
      g.restore();
      for (const [bx, by, ang, c, b] of luzes) lampada(bx, by, ang, c, b, .88);

      // Laço na base, estrela no topo: o começo da contagem.
      const lx = w / 2, ly = h - 7.2, abre = 1 + .1 * balanco(Math.hypot(lx - tx, ly - ty), 0);
      g.save(); g.translate(lx, ly); g.scale(abre, 1);
      for (const l of [-1, 1]) {
        g.beginPath(); g.moveTo(0, .6); g.lineTo(l * 5.8, 6.2); g.lineTo(l * 3.6, 6.4); g.lineTo(l * 2.3, 7.6); g.closePath(); g.fillStyle = cor(tons.fita[1]); g.fill();
        g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(l * 2.4, -4.6, l * 8.2, -4.6, l * 7.6, .2); g.bezierCurveTo(l * 7.2, 3.6, l * 2.6, 3.4, 0, 0); g.closePath();
        g.fillStyle = grad(g, 0, -4, 0, 3.4, cor(mix(tons.fita[0], branco, .28)), cor(tons.fita[0]), cor(tons.fita[1])); g.fill();
        g.beginPath(); g.moveTo(l * 1.4, -.2); g.bezierCurveTo(l * 3.4, -2, l * 5.4, -1.8, l * 5.8, .2); g.bezierCurveTo(l * 5, 1.6, l * 3, 1.3, l * 1.4, -.2); g.fillStyle = cor(tons.fita[1], .72); g.fill();
      }
      g.beginPath(); g.ellipse(0, .1, 1.75, 2, 0, 0, tau); g.fillStyle = grad(g, 0, -2, 0, 2, cor(mix(tons.fita[0], branco, .42)), cor(tons.fita[1])); g.fill();
      g.restore();
      const pulso = vivo ? .5 * forca * Math.exp(-2 * t) * suave(t / .06) + .3 * ritmo * Math.cos(tau * 1.9 * t) : 0;
      g.save(); g.globalCompositeOperation = 'lighter'; halo(g, w / 2, 6.2, 12, tons.ouro, .55 + .35 * pulso); g.restore();
      estrela(g, w / 2, 6.6, 6, 2.6, 5, .5 * balanco(Math.hypot(w / 2 - tx, 6 - ty), 0));
      g.fillStyle = grad(g, w / 2 - 4, 1, w / 2 + 4, 12, cor(mix(tons.ouro, branco, .75)), cor(tons.ouro), cor(mix(tons.ouro, [150, 80, 20], .5))); g.fill();
      g.strokeStyle = cor(mix(tons.ouro, branco, .6), .8); g.lineWidth = .4; g.stroke();
      const sp = trilho(s0); po(sp[0], sp[1], 20);
      return;
    }

    // Cartão: a sala à noite. O fio desce em arcos do teto e a árvore acende de baixo para cima com a mesma cota.
    const cx = 189, base = 65.5, topo = 11.5, alt = base - topo;
    halo(g, cx, 42, 62, mix(tons.ceu[0], tons.ouro, .2), .62);
    g.fillStyle = grad(g, 0, 63, 0, h, cor(mix(tons.ceu[1], tons.ouro, .16), .0), cor(mix(tons.ceu[1], tons.ouro, .2), .55), cor(tons.ceu[2], .9)); g.fillRect(0, 62, w, h - 62);
    const chao = g.createLinearGradient(0, 0, w, 0); chao.addColorStop(0, cor(tons.ouro, 0)); chao.addColorStop(.55, cor(tons.ouro, .1)); chao.addColorStop(.8, cor(tons.ouro, .5)); chao.addColorStop(1, cor(tons.ouro, .14));
    g.fillStyle = chao; g.fillRect(0, 65.6, w, .55);

    // Sombra, tronco e copa em andares.
    g.save(); g.translate(cx, 67.4); g.scale(1, .17); dot(g, 0, 0, 31, cor([4, 3, 8], .55)); g.restore();
    g.fillStyle = grad(g, cx - 3, 0, cx + 3, 0, '#2a1712', '#7a4a2c', '#24120e'); g.fillRect(cx - 2.6, base - 5, 5.2, 7.4);
    const vento = v => balanco(Math.abs(cx - tx) * .35, v * 3) * v * v * 2.2;
    const meia = v => 25.5 * Math.pow(1 - v, .92) * (.74 + .36 * (1 - (v * 5.2) % 1)) + .7;
    const copa = [[], [], []];
    for (let n = 0; n < 560; n++) {
      const c = n % 5 < 2 ? 0 : n % 5 < 4 ? 1 : 2, v = 1 - Math.sqrt(seed(n + 31)), u = 2 * seed(n + 631) - 1, m = meia(v);
      const ax = cx + u * m * .86 + vento(v), ay = base - v * alt + 2.2 * Math.abs(u), tam = (2.6 + 2.6 * seed(n + 1231)) * (1 - .45 * v), ang = tau / 4 - u * 1.15;
      if (c === 2 && u > .55) continue;
      copa[c].push([ax, ay, ax + Math.cos(ang) * tam, ay + Math.sin(ang) * tam]);
    }
    g.beginPath();
    for (let n = 0; n <= 40; n++) { const v = n / 40; g.lineTo(cx - meia(v) * .8 + vento(v), base - v * alt + 1.5); }
    for (let n = 40; n >= 0; n--) { const v = n / 40; g.lineTo(cx + meia(v) * .8 + vento(v), base - v * alt + 1.5); }
    g.closePath(); g.fillStyle = grad(g, cx - 22, 0, cx + 22, 0, cor(mix(tons.pinho[0], tons.pinho[1], .55)), cor(tons.pinho[0]), cor(mix(tons.pinho[0], [0, 0, 0], .5))); g.fill();
    for (let n = 0; n < 3; n++) agulhas(copa[n], n);

    // Fio da árvore em voltas inclinadas, com as lâmpadas contadas da base para a estrela.
    const arvore = [];
    for (let volta = 0; volta < 5; volta++) {
      const v0 = .07 + volta * .178, qtd = 6 - volta; g.beginPath();
      for (let n = 0; n <= 14; n++) { const u = n / 7 - 1, v = v0 + .05 * u + .035 * (u * u - 1); g.lineTo(cx + u * meia(v) * .84 + vento(v), base - v * alt); }
      g.strokeStyle = cor(tons.ouro, .34); g.lineWidth = .55; g.stroke();
      for (let n = 0; n < qtd; n++) { const u = ((n + .5) / qtd * 2 - 1) * (volta % 2 ? 1 : -1), v = v0 + .05 * u + .035 * (u * u - 1); arvore.push([cx + u * meia(v) * .84 + vento(v), base - v * alt]); }
    }
    const pontos = arvore.map((p, n) => [p[0], p[1], tons.luz[(n * 3) % 4], brilho(n, arvore.length, Math.hypot(p[0] - tx, p[1] - ty), 190)]);
    g.save(); g.globalCompositeOperation = 'lighter';
    for (const [bx, by, c, b] of pontos) halo(g, bx, by, 8.5 + 2 * Math.max(0, b - 1), c, .7 * Math.min(1.5, b));
    g.restore();
    for (const [bx, by, c, b] of pontos) {
      const a = limit(b); dot(g, bx, by, 1.75, cor(mix(mix(c, tons.ceu[2], .68), c, a)));
      if (a > .02) dot(g, bx - .2, by - .25, 1.05, cor(mix(c, branco, .84), a)); else dot(g, bx - .5, by - .6, .4, cor(branco, .4));
    }

    // Presentes encostados no tronco.
    const caixa = (bx, larg, altura, c, fita) => {
      const y0 = 69.4 - altura; g.fillStyle = grad(g, bx, 0, bx + larg, 0, cor(mix(c, branco, .22)), cor(c), cor(mix(c, [0, 0, 0], .42))); g.fillRect(bx, y0, larg, altura);
      g.fillStyle = cor(mix(c, branco, .34)); g.fillRect(bx - .6, y0 - .2, larg + 1.2, 2.1); g.fillStyle = cor(fita); g.fillRect(bx + larg * .42, y0 - .2, larg * .16, altura + .2);
      g.strokeStyle = cor(fita); g.lineWidth = 1; g.beginPath(); g.ellipse(bx + larg * .5 - 1.7, y0 - 1.5, 1.8, 1.05, .45, 0, tau); g.moveTo(bx + larg * .5 + 3.3, y0 - 1.1); g.ellipse(bx + larg * .5 + 1.7, y0 - 1.5, 1.8, 1.05, -.45, 0, tau); g.stroke();
    };
    caixa(155, 13, 8.6, mix(tons.luz[0], tons.ceu[1], .22), tons.ouro); caixa(204, 16, 10.5, mix(tons.luz[2], tons.ceu[1], .3), branco); caixa(197, 9.5, 6.4, mix(tons.ouro, tons.ceu[0], .28), tons.fita[0]);

    const pulso = vivo ? .5 * forca * Math.exp(-2 * t) * suave(t / .06) + .3 * ritmo * Math.cos(tau * 1.9 * t) : 0, ex = cx + vento(1), ey = topo - .4;
    g.save(); g.globalCompositeOperation = 'lighter'; halo(g, ex, ey, 21, tons.ouro, .62 + .3 * pulso); g.restore();
    estrela(g, ex, ey, 7, 3, 5, .35 * vento(1) / 2.2); g.fillStyle = grad(g, ex - 4, ey - 6, ex + 4, ey + 6, cor(mix(tons.ouro, branco, .8)), cor(tons.ouro), cor(mix(tons.ouro, [150, 80, 20], .5))); g.fill();
    g.strokeStyle = cor(mix(tons.ouro, branco, .6), .8); g.lineWidth = .4; g.stroke();

    // Fio do teto: três arcos presos em ganchos, a mesma contagem da esquerda para a direita.
    const ganchos = [[-6, 2], [50, 1.4], [106, 1.4], [163, 1]], fio = u => { const n = Math.min(2, Math.floor(u * 3)), f = u * 3 - n, a = ganchos[n], b = ganchos[n + 1]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f + 25 * f * (1 - f) + 1.2 * balanco(Math.abs(a[0] + 28 - tx), n) * f * (1 - f) * 4]; };
    g.beginPath(); for (let n = 0; n <= 60; n++) { const p = fio(Math.min(.9999, n / 60)); g.lineTo(p[0], p[1]); }
    g.strokeStyle = cor(tons.pinho[0]); g.lineWidth = 1.3; g.stroke(); g.strokeStyle = cor(tons.pinho[2], .5); g.lineWidth = .45; g.stroke();
    const varal = [];
    for (let n = 0; n < 12; n++) { const p = fio((n + .92) / 12.5), d = Math.hypot(p[0] - tx, p[1] - ty); varal.push([p[0], p[1], tau / 4 + .5 * balanco(d, n % 2 ? 1 : -1), tons.luz[n % 4], brilho(n, 12, d, 190)]); }
    g.save(); g.globalCompositeOperation = 'lighter';
    for (const [bx, by, ang, c, b] of varal) halo(g, bx + Math.cos(ang) * 4, by + Math.sin(ang) * 4, 12 + 3 * Math.max(0, b - 1), c, .5 * Math.min(1.5, b));
    g.restore();
    for (const [bx, by, ang, c, b] of varal) lampada(bx, by, ang, c, b, .86);
    po(tx, ty, 30);
  }

  // Enfeite: bola de vidro com brilho até k. O toque empurra o pêndulo, a bola dá uma volta no eixo e o brilho cintila.
  function enfeite(g, w, h, i, k, t, x, y, power) {
    const largo = w > 100, cota = limit(k), branco = [255, 255, 255];
    const paletas = [
      { cheio: [[255, 138, 104], [214, 36, 40], [134, 12, 28], [58, 4, 16]], vidro: [[178, 132, 138], [92, 50, 60], [48, 22, 32], [20, 8, 15]], ouro: [[255, 246, 208], [246, 192, 92], [142, 80, 24]], faisca: [255, 220, 142], sala: [[74, 20, 28], [34, 9, 18], [14, 5, 11]] },
      { cheio: [[142, 192, 255], [36, 92, 222], [13, 40, 134], [5, 14, 60]], vidro: [[142, 160, 194], [54, 70, 108], [24, 34, 62], [8, 13, 30]], ouro: [[255, 255, 255], [196, 214, 240], [84, 104, 146]], faisca: [206, 230, 255], sala: [[22, 42, 98], [10, 20, 56], [4, 8, 26]] },
      { cheio: [[142, 246, 204], [14, 156, 110], [4, 86, 66], [2, 38, 34]], vidro: [[140, 178, 168], [48, 86, 80], [20, 46, 44], [6, 22, 22]], ouro: [[255, 248, 212], [240, 200, 104], [132, 88, 28]], faisca: [255, 236, 160], sala: [[10, 66, 58], [5, 34, 34], [2, 14, 17]] }
    ];
    const tons = paletas[i] || paletas[0];
    const px = Number.isFinite(x) ? limit(x) : .5, py = Number.isFinite(y) ? limit(y) : .5;
    const vivo = power > 0 && t > 0 && t < 2.4, forca = vivo ? Math.min(1.4, power) : 0;
    const tx = px * w, ty = py * h, fim = vivo ? 1 - suave((t - 1.72) / .66) : 0;
    const motor = u => u <= 0 ? 0 : 1 - (1 + 3.1 * u) * Math.exp(-3.1 * u);
    const volta = vivo ? tau * motor(t) / motor(2.4) : 0;
    const pendulo = (sentido, ritmo, atraso) => vivo ? sentido * Math.min(1.12, forca) * Math.sin(ritmo * Math.max(0, t - atraso)) * Math.exp(-1.15 * t) * fim : 0;
    const lado = tx > (largo ? 186 : w / 2) ? -1 : 1, sen = .2;

    // Brilho de quatro pontas.
    const cintila = (cx, cy, r, a) => {
      if (a <= .02) return;
      halo(g, cx, cy, r * 1.1, tons.faisca, a * .7);
      g.beginPath();
      for (let n = 0; n < 8; n++) { const q = n % 2 ? r * .11 : (n % 4 ? r * .72 : r), v = n * tau / 8 - tau / 4; g.lineTo(cx + Math.cos(v) * q, cy + Math.sin(v) * q); }
      g.closePath(); g.fillStyle = cor(branco, a); g.fill();
    };
    const tampa = (R, s) => {
      // Argola, coroa e babado de metal no alto da bola.
      g.beginPath(); g.ellipse(0, -R - 6.6 * s, 2.7 * s, 3.2 * s, 0, 0, tau); g.strokeStyle = cor(tons.ouro[2]); g.lineWidth = 1.5 * s; g.stroke();
      g.beginPath(); g.ellipse(-.15 * s, -R - 6.8 * s, 2.7 * s, 3.2 * s, 0, 0, tau); g.strokeStyle = cor(tons.ouro[1]); g.lineWidth = .85 * s; g.stroke();
      const metal = grad(g, -6.2 * s, 0, 6.2 * s, 0, cor(tons.ouro[2]), cor(tons.ouro[1]), cor(tons.ouro[0]), cor(tons.ouro[1]), cor(mix(tons.ouro[2], tons.ouro[1], .3)), cor(tons.ouro[2]));
      g.beginPath(); g.moveTo(-5.6 * s, -R - 3.4 * s); g.quadraticCurveTo(0, -R - 5.2 * s, 5.6 * s, -R - 3.4 * s); g.lineTo(6.3 * s, -R + 1.4 * s);
      for (let n = 0; n < 5; n++) { const a = 6.3 - n * 2.52; g.quadraticCurveTo((a - 1.26) * s, -R + 3.7 * s, (a - 2.52) * s, -R + 1.4 * s); }
      g.closePath(); g.fillStyle = metal; g.fill();
      g.beginPath(); for (let n = -3; n <= 3; n++) { g.moveTo(n * 1.55 * s, -R - 3.4 * s); g.lineTo(n * 1.75 * s, -R + 1.2 * s); } g.strokeStyle = cor(tons.ouro[2], .55); g.lineWidth = .45 * s; g.stroke();
    };
    const reflexos = (R, forte, gira = -.5) => {
      // Janela da sala refletida no vidro, meia-lua de luz e brilho da borda.
      g.save(); g.rotate(gira); g.beginPath();
      for (const [a, b] of [[-.17, -.8], [.02, -.8], [-.17, -.62], [.02, -.62]]) { g.moveTo(a * R, b * R + .03 * R); g.quadraticCurveTo((a + .08) * R, b * R, (a + .16) * R, b * R + .02 * R); g.lineTo((a + .155) * R, (b + .15) * R); g.quadraticCurveTo((a + .08) * R, (b + .135) * R, (a + .005) * R, (b + .16) * R); g.closePath(); }
      g.fillStyle = grad(g, 0, -.82 * R, 0, -.44 * R, cor(branco, .92 * forte), cor(branco, .34 * forte)); g.fill(); g.restore();
      g.beginPath(); g.arc(0, 0, R * .92, .12, 1.36); g.quadraticCurveTo(Math.cos(.74) * R * .87, Math.sin(.74) * R * .87, Math.cos(.12) * R * .92, Math.sin(.12) * R * .92); g.closePath(); g.fillStyle = cor(mix(tons.cheio[0], branco, .25), .55 * forte); g.fill();
      g.beginPath(); g.arc(0, 0, R - .45, 0, tau); g.strokeStyle = cor(tons.cheio[0], .34); g.lineWidth = .9; g.stroke();
    };
    const corpo = (R, c, calma) => {
      const f = calma ? g.createRadialGradient(-.62 * R, -.5 * R, 0, -.14 * R, -.12 * R, R * 1.17) : g.createRadialGradient(-.32 * R, -.4 * R, 0, -.12 * R, -.14 * R, R * 1.17);
      f.addColorStop(0, cor(calma ? mix(c[0], c[1], .3) : c[0])); f.addColorStop(calma ? .22 : .27, cor(c[1])); f.addColorStop(.66, cor(c[2])); f.addColorStop(.93, cor(c[3])); f.addColorStop(1, cor(mix(c[3], c[1], .3)));
      return f;
    };

    // A bola principal, desenhada em volta do próprio centro.
    const bola = (R, inclina, calma) => {
      g.save(); g.beginPath(); g.arc(0, 0, R, 0, tau); g.clip();
      g.fillStyle = corpo(R, tons.vidro, calma); g.fillRect(-R, -R, 2 * R, 2 * R);
      const z = 2 * cota - 1, rho = Math.sqrt(Math.max(0, 1 - z * z));
      const linha = (u, frente) => (-z + frente * sen * Math.sqrt(Math.max(0, rho * rho - u * u)) + inclina * u * rho) * R;
      const giraPonto = (lat, lon) => { const c = Math.cos(lat), v = lon + volta * lado; return [c * Math.sin(v) * R, (-Math.sin(lat) + c * Math.cos(v) * sen) * R, c * Math.cos(v) + Math.sin(lat) * sen]; };
      if (cota > 0) {
        g.beginPath(); g.moveTo(-R - 1, R + 1);
        for (let n = 0; n <= 32; n++) { const u = n / 16 - 1; g.lineTo(u * R * 1.02, linha(u, 1)); }
        g.lineTo(R + 1, R + 1); g.closePath(); g.fillStyle = corpo(R, tons.cheio, calma); g.fill();
        if (rho > .04) {
          // Superfície do brilho vista um pouco de cima.
          g.beginPath();
          for (let n = 0; n <= 24; n++) { const u = (n / 12 - 1) * rho; g.lineTo(u * R, linha(u, -1)); }
          for (let n = 24; n >= 0; n--) { const u = (n / 12 - 1) * rho; g.lineTo(u * R, linha(u, 1)); }
          g.closePath(); g.fillStyle = grad(g, -rho * R, 0, rho * R, 0, cor(mix(tons.cheio[1], tons.ouro[1], .35), .95), cor(mix(tons.cheio[1], tons.cheio[0], .28), .95), cor(mix(tons.cheio[2], tons.ouro[1], .2), .95)); g.fill();
          g.beginPath(); for (let n = 0; n <= 24; n++) { const u = (n / 12 - 1) * rho; g.lineTo(u * R, linha(u, 1)); }
          g.strokeStyle = cor(tons.faisca, .95); g.lineWidth = 1.25; g.stroke();
          g.beginPath(); for (let n = 0; n <= 24; n++) { const u = (n / 12 - 1) * rho; g.lineTo(u * R, linha(u, -1)); }
          g.strokeStyle = cor(tons.faisca, .42); g.lineWidth = .6; g.stroke();
        }
      }
      // Flocos de brilho espalhados pela esfera, só na parte cheia.
      const total = largo ? 230 : 300;
      for (let n = 0; n < total; n++) {
        const alto = 2 * seed(n * 4 + 301) - 1; if (alto > z - .03) continue;
        const p = giraPonto(Math.asin(alto), tau * seed(n * 4 + 302)); if (p[2] < .1) continue;
        const centro = calma && Math.abs(p[0]) < 24 && p[1] > -17 && p[1] < 14 ? .3 : 1, luz = Math.pow(.5 + .5 * Math.sin(seed(n * 4 + 303) * 40 + volta * 5), 4);
        dot(g, p[0], p[1], (.32 + .62 * Math.pow(seed(n * 4 + 304), 2)) * (.8 + .5 * luz), cor(n % 3 ? tons.faisca : branco, centro * Math.min(1, .3 + p[2]) * (.3 + .7 * luz)));
      }
      // Faixas douradas pintadas no vidro, com ziguezague e contas.
      const paralelo = (lat, onda, largura, a) => {
        g.beginPath(); let solto = true;
        for (let n = 0; n <= 72; n++) {
          const lon = (n / 72 - .5) * tau * .56 - volta * lado, fase = ((lon * 9 / tau) % 1 + 1) % 1, p = giraPonto(lat + onda * (Math.abs(fase * 2 - 1) - .5), lon);
          if (p[2] < .03) { solto = true; continue; }
          if (solto) { g.moveTo(p[0], p[1]); solto = false; } else g.lineTo(p[0], p[1]);
        }
        g.strokeStyle = cor(tons.ouro[1], a); g.lineWidth = largura; g.stroke();
      };
      for (const [lat, abre] of [calma ? [1.1, .08] : [1.02, .1], [-.74, .15]]) {
        paralelo(lat + abre, 0, 1.15, .95); paralelo(lat - abre, 0, 1.15, .95); paralelo(lat, abre * 1.35, .7, .85);
        for (let n = 0; n < 9; n++) { const p = giraPonto(lat, (n + .5) / 9 * tau); if (p[2] > .08) dot(g, p[0], p[1], .95 * R / 32, cor(tons.ouro[0], .35 + .65 * p[2])); }
      }
      g.restore(); reflexos(R, calma ? .72 : 1, calma ? -1.34 : -.5);
    };

    const po = (total, ox, oy) => {
      if (!vivo) return;
      for (let n = 0; n < total; n++) {
        const a = seed(n * 3 + 811), b = seed(n * 3 + 812), v = (8 + 26 * a) * Math.min(1.2, forca), q = (1 - Math.exp(-2.4 * t)) / 2.4, ang = tau * b;
        const alfa = suave(t / .06) * (1 - suave((t - .55 - .9 * a) / .5)) * (.6 + .4 * Math.sin(19 * t + n * 2.7));
        if (alfa > .02) dot(g, ox + Math.cos(ang) * v * q, oy + Math.sin(ang) * v * q + 11 * t * t, .4 + .5 * a, cor(n % 2 ? tons.faisca : branco, alfa));
      }
    };

    if (!largo) {
      const R = Math.min(32.4, (h - 15.2) / 2), cy = h - R - 1.2, balanco = .078 * pendulo(lado, 6.4, 0), escorre = -.17 * pendulo(lado, 6.4, .12);
      g.save(); g.translate(w / 2, 3); g.rotate(balanco); g.translate(0, cy - 3);
      bola(R, escorre, true); tampa(R, 1);
      cintila(2.2, -R - 2.6, 3.4, .75);
      if (vivo) for (let n = 0; n < 7; n++) {
        const v = tau * seed(n + 941), q = R * (.6 + .3 * seed(n + 951)), s = (t - .12 - .2 * n) / .52, a = s > 0 && s < 1 ? Math.sin(Math.PI * s) * Math.min(1, forca) * fim : 0;
        cintila(Math.cos(v) * q, Math.sin(v) * q, 5.6, a);
      }
      g.restore(); po(16, tx, ty);
      return;
    }

    // Cartão: um galho atravessa o alto da sala, com luzes desfocadas ao fundo.
    const f = g.createRadialGradient(186, 34, 4, 170, 34, 130);
    f.addColorStop(0, cor(mix(tons.sala[0], tons.ouro[1], .16))); f.addColorStop(.42, cor(tons.sala[0])); f.addColorStop(.75, cor(tons.sala[1])); f.addColorStop(1, cor(tons.sala[2])); g.fillStyle = f; g.fillRect(0, 0, w, h);
    for (let n = 0; n < 17; n++) {
      const u = seed(n * 3 + 211), bx = 8 + 226 * u, by = 12 + 58 * seed(n * 3 + 212), r = 3 + 5.5 * seed(n * 3 + 213), c = n % 3 ? tons.ouro[1] : tons.cheio[0], a = (bx < 118 ? .07 : .17) * (1 + (vivo ? .7 * forca * Math.sin(3 * t + n) * Math.exp(-1.2 * t) * fim : 0));
      dot(g, bx, by, r, cor(c, a)); g.beginPath(); g.arc(bx, by, r - .3, 0, tau); g.strokeStyle = cor(c, a * 1.1); g.lineWidth = .5; g.stroke();
    }
    const treme = vivo ? forca * Math.sin(9 * t) * Math.exp(-2.1 * t) * suave(t / .06) * fim : 0;
    const galho = u => [240 - 128 * u, 1.5 + 8.5 * u * u + 3 * Math.sin(u * 3.1) + 1.2 * treme * u];
    const verdes = [[9, 34, 25], [24, 82, 48], [96, 152, 78]].map(c => mix(c, tons.sala[1], i === 1 ? .34 : .08)), agulhas = [[], [], []];
    for (let n = 0; n < 430; n++) {
      const u = seed(n + 1500), p = galho(u), s = n % 2 ? 1 : -1, ang = Math.PI + s * (.42 + .75 * seed(n + 2500)) + .12 * treme * s, tam = (7 + 6 * seed(n + 3500)) * (1 - .45 * u);
      agulhas[n % 5 < 2 ? 0 : n % 5 < 4 ? 1 : 2].push([p[0], p[1], p[0] + Math.cos(ang) * tam, p[1] - Math.sin(ang) * tam * .86]);
    }
    g.lineCap = 'round'; g.beginPath(); for (let n = 0; n <= 20; n++) { const p = galho(n / 20); g.lineTo(p[0], p[1]); } g.strokeStyle = '#3b2417'; g.lineWidth = 2; g.stroke();
    agulhas.forEach((lista, n) => { g.beginPath(); for (const a of lista) { g.moveTo(a[0], a[1]); g.lineTo(a[2], a[3]); } g.strokeStyle = cor(verdes[n], [1, .97, .85][n]); g.lineWidth = [1.35, .95, .55][n]; g.stroke(); });

    const pendura = (cx, cy, R, c, fase, s) => {
      const topo = 7; g.save(); g.translate(cx, topo); g.rotate(.13 * pendulo(lado, 7.6 + fase, .05 * fase)); g.beginPath(); g.moveTo(0, -3); g.lineTo(0, cy - topo - R - 8 * s); g.strokeStyle = cor(tons.ouro[1], .75); g.lineWidth = .55; g.stroke();
      g.translate(0, cy - topo); g.beginPath(); g.arc(0, 0, R, 0, tau); g.fillStyle = corpo(R, c); g.fill(); reflexos(R, .85); tampa(R, s); g.restore();
    };
    pendura(141, 31, 9.4, [tons.ouro[0], tons.ouro[1], mix(tons.ouro[1], tons.ouro[2], .6), tons.ouro[2]], 1, .46);
    pendura(224, 39, 8, tons.vidro.map((c, n) => mix(c, tons.cheio[Math.min(3, n)], .55)), 2, .42);
    const R = 26, cy = 45.6;
    g.save(); g.translate(184, 6); g.rotate(.075 * pendulo(lado, 5.6, 0)); g.beginPath(); g.moveTo(0, -3); g.lineTo(0, cy - 6 - R - 7.6); g.strokeStyle = cor(tons.ouro[1], .85); g.lineWidth = .7; g.stroke();
    g.translate(0, cy - 6); halo(g, 0, 2, R * 1.5, tons.cheio[1], .34); bola(R, -.17 * pendulo(lado, 5.6, .14), false); tampa(R, .84); cintila(1.8, -R - 2.2, 3.4, .8);
    if (vivo) for (let n = 0; n < 7; n++) {
      const v = tau * seed(n + 941), q = R * (.55 + .35 * seed(n + 951)), s = (t - .12 - .2 * n) / .52, a = s > 0 && s < 1 ? Math.sin(Math.PI * s) * Math.min(1, forca) * fim : 0;
      cintila(Math.cos(v) * q, Math.sin(v) * q, 6, a);
    }
    g.restore(); po(26, tx, ty);
  }

  // Quasar: disco de matéria aceso em sentido horário até k. O toque solta matéria, que espirala para dentro e acelera o disco.
  function quasar(g, w, h, i, k, t, x, y, power) {
    const largo = w > 100, cota = limit(k), branco = [255, 255, 255];
    const paletas = [
      { quente: [255, 246, 222], vivo: [255, 160, 58], fora: [222, 60, 34], fundo: [92, 18, 46], ceu: [[58, 24, 48], [24, 10, 28], [7, 4, 12]] },
      { quente: [236, 248, 255], vivo: [84, 170, 255], fora: [84, 76, 246], fundo: [40, 24, 122], ceu: [[24, 32, 88], [11, 14, 44], [3, 4, 16]] },
      { quente: [238, 255, 246], vivo: [50, 238, 156], fora: [10, 158, 126], fundo: [6, 68, 82], ceu: [[8, 54, 62], [4, 24, 33], [1, 8, 13]] }
    ];
    const tons = paletas[i] || paletas[0];
    const px = Number.isFinite(x) ? limit(x) : .5, py = Number.isFinite(y) ? limit(y) : .5;
    const vivo = power > 0 && t > 0 && t < 2.4, forca = vivo ? Math.min(1.4, power) : 0;
    const tx = px * w, ty = py * h, fim = vivo ? 1 - suave((t - 1.72) / .66) : 0;
    const motor = u => u <= 0 ? 0 : 1 - (1 + 2.7 * u) * Math.exp(-2.7 * u);
    const giro = vivo ? tau * motor(t) / motor(2.4) : 0;
    // A matéria chega ao horizonte perto de 0,75 s e o anel responde com um clarão.
    const clarao = vivo ? Math.min(1, forca) * suave((t - .5) / .24) * Math.exp(-2.6 * Math.max(0, t - .74)) * fim : 0;
    const calor = u => u < .3 ? mix(tons.quente, tons.vivo, u / .3) : u < .7 ? mix(tons.vivo, tons.fora, (u - .3) / .4) : mix(tons.fora, tons.fundo, (u - .7) / .3);
    const cx = largo ? 181 : w / 2, cy = largo ? 37 : h / 2, rs = largo ? 14.5 : 24.4;

    // Céu profundo, nebulosa e estrelas desviadas pela gravidade.
    if (largo) {
      g.fillStyle = grad(g, 0, 0, w, h * .4, cor(tons.ceu[2]), cor(tons.ceu[2]), cor(tons.ceu[1]), cor(tons.ceu[1])); g.fillRect(0, 0, w, h);
      halo(g, 132, 66, 62, tons.fundo, .5); halo(g, 226, 4, 66, tons.ceu[0], .95); halo(g, 160, 8, 38, tons.fora, .13);
    } else { const f = g.createRadialGradient(cx, cy, rs * .7, cx, cy, w / 2); f.addColorStop(0, cor(tons.ceu[2])); f.addColorStop(.5, cor(tons.ceu[1])); f.addColorStop(1, cor(tons.ceu[0])); g.fillStyle = f; g.fillRect(0, 0, w, h); }
    const onda = vivo ? 26 * motor(t * 1.6) * 3.4 : -1;
    for (let n = 0; n < (largo ? 120 : 60); n++) {
      let sx = seed(n * 4 + 21) * w, sy = seed(n * 4 + 22) * h; const dx = sx - cx, dy = sy - cy, d = Math.hypot(dx, dy) || 1;
      const lente = (largo ? 95 : 60) / d + (vivo ? 2.2 * forca * Math.exp(-Math.pow((d - onda) / 7, 2)) * fim : 0), r = d + lente; if (r < rs + 1) continue;
      sx = cx + dx / d * r; sy = cy + dy / d * r;
      const brilho = (.25 + .65 * seed(n * 4 + 23)) * (largo && sx < 112 && sy > 14 && sy < 62 ? .5 : 1), estica = Math.min(.14, 26 / (r * r)), a = Math.atan2(dy, dx);
      if (estica > .03) { g.beginPath(); g.arc(cx, cy, r, a - estica, a + estica); g.strokeStyle = cor(tons.quente, brilho); g.lineWidth = .55; g.stroke(); }
      else dot(g, sx, sy, .3 + .55 * Math.pow(seed(n * 4 + 24), 3), cor(n % 4 ? tons.quente : tons.vivo, brilho));
    }

    // O setor aceso vai do alto, em sentido horário, até a cota exata.
    const setor = () => { g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, 260, -tau / 4, -tau / 4 + tau * cota); g.closePath(); };
    const camadas = pinta => {
      pinta(.15);
      if (cota <= 0) return;
      g.save(); if (cota < 1) { setor(); g.clip(); } pinta(1); g.restore();
    };
    const luz = 1 + .75 * clarao;
    // Cada risco entra só na camada em que aparece: todo aceso, todo apagado ou cortado pela cota.
    const reforco = (a, inteiro, toca) => a < 1 ? (inteiro ? 0 : 1) : inteiro ? 1.15 : toca ? 1 : 0;

    if (!largo) {
      const R = w / 2, faixa = R - rs;
      camadas(a => {
        const f = g.createRadialGradient(cx, cy, rs - .6, cx, cy, R);
        f.addColorStop(0, cor(tons.quente, 0)); f.addColorStop(.06, cor(tons.quente, .95 * a)); f.addColorStop(.2, cor(tons.vivo, .86 * a)); f.addColorStop(.52, cor(tons.fora, .62 * a)); f.addColorStop(.86, cor(tons.fundo, .5 * a)); f.addColorStop(1, cor(tons.fundo, .2 * a));
        g.fillStyle = f; g.fillRect(0, 0, w, h);
        g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
        for (let n = 0; n < 124; n++) {
          const u = Math.pow(seed(n * 5 + 401), 1.15), a0 = tau * seed(n * 5 + 402) + giro * (u < .4 ? 2 : 1), l = .3 + 1.05 * seed(n * 5 + 403), r0 = rs + 1.2 + (faixa - .6) * u;
          const s0 = ((a0 + tau / 4) % tau + tau) % tau, aceso = tau * cota, soma = reforco(a, cota >= 1 || s0 + l <= aceso, s0 < aceso || s0 + l > tau); if (!soma) continue;
          const meio = a0 + l / 2, doppler = 1 - .34 * Math.cos(meio + .5);
          g.beginPath(); for (let m = 0; m <= 7; m++) { const q = m / 7, r = r0 * (1 - .075 * q) + .9 * (1 - q); g.lineTo(cx + Math.cos(a0 + l * q) * Math.max(rs + .3, r), cy + Math.sin(a0 + l * q) * Math.max(rs + .3, r)); }
          g.strokeStyle = cor(calor(u), soma * a * luz * doppler * (.13 + .44 * seed(n * 5 + 404))); g.lineWidth = .4 + 1.25 * seed(n * 5 + 405); g.stroke();
        }
        g.restore();
      });
    } else {
      // Visto quase de lado: o fundo do disco aparece dobrado por cima e por baixo da sombra.
      const arco = (R, rr, s, sinal) => { const X = s * R, c = Math.sqrt(Math.max(0, rr * rr - X * X)), p = (rr ? .1 : .15) * Math.sqrt(Math.max(0, R * R - X * X)); return [cx + X, cy + sinal * Math.cbrt(c * c * c + p * p * p) + X * .045]; };
      const aceso = (qx, qy) => { const v = Math.atan2(qx - cx, cy - qy); return (v < 0 ? v + tau : v) <= tau * cota; };
      const riscos = (total, base, sinal, r0, abre, a, ganho, passo, desce = 0) => {
        for (let n = 0; n < total; n++) {
          const u = Math.pow(seed(n * 5 + base), 1.25), R = rs + (r0 ? 5 : 3) + 47 * u, rr = r0 + abre * u, fase = ((seed(n * 5 + base + 1) + passo * giro / tau * (u < .4 ? 2 : 1)) % 1 + 1) % 1, l = .12 + .3 * seed(n * 5 + base + 2);
          const s0 = -1.15 + 2.3 * fase, borda = Math.sin(Math.PI * fase), doppler = 1 - .36 * s0;
          if (borda < .015) continue;
          let dentro = 0; const pontos = [];
          for (let m = 0; m <= 8; m++) { const p = arco(R, rr, Math.max(-1, Math.min(1, s0 + l * (m / 4 - 1))), sinal); pontos.push(p); if (cota >= 1 || (cota > 0 && aceso(p[0], p[1] + desce))) dentro++; }
          const soma = reforco(a, dentro === 9, dentro > 0); if (!soma) continue;
          g.beginPath(); for (const p of pontos) g.lineTo(p[0], p[1]);
          g.strokeStyle = cor(calor(u), Math.min(1, soma * a * luz * ganho * borda * doppler * (.2 + .55 * seed(n * 5 + base + 3)) * (1 - .35 * u))); g.lineWidth = .5 + 1.4 * seed(n * 5 + base + 4); g.stroke();
        }
      };
      const faixaPlana = (a, frente) => {
        g.save(); g.translate(cx, cy + (frente ? 2.2 : 0)); g.transform(1, .045, 0, frente ? .15 : .1, 0, 0);
        const f = g.createRadialGradient(0, 0, rs + 1.5, 0, 0, 54); f.addColorStop(0, cor(tons.quente, 0)); f.addColorStop(.05, cor(tons.quente, .9 * a)); f.addColorStop(.2, cor(tons.vivo, .8 * a)); f.addColorStop(.52, cor(tons.fora, .5 * a)); f.addColorStop(1, cor(tons.fundo, 0));
        g.fillStyle = f; g.fillRect(-56, frente ? 0 : -56, 112, 56); g.restore();
      };
      // Jatos dos polos.
      g.save(); g.translate(cx, cy); g.rotate(.17); g.globalCompositeOperation = 'lighter';
      for (const s of [-1, 1]) {
        // Camadas finas somadas deixam a borda do jato macia.
        const forte = (.3 + .7 * cota) * luz, f = grad(g, 0, s * rs, 0, s * 47, cor(tons.quente, .17 * forte), cor(tons.vivo, .075 * forte), cor(tons.fora, 0));
        for (let n = 1; n <= 6; n++) { const q = n / 6, largura = (5.2 + 3 * clarao) * q * q; g.beginPath(); g.moveTo(-1.2 * q, s * rs); g.lineTo(-largura, s * 50); g.lineTo(largura, s * 50); g.lineTo(1.2 * q, s * rs); g.closePath(); g.fillStyle = f; g.fill(); }
      }
      g.restore();
      halo(g, cx, cy, 58, tons.fora, .1 + .32 * cota); halo(g, cx, cy, 33, tons.vivo, .1 + .38 * cota);
      camadas(a => {
        g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; faixaPlana(a * .8, false);
        riscos(120, 601, -1, rs + 1.6, 9, a, .74, 1); riscos(54, 1401, 1, rs + .8, 3.8, a, .66, 1);
        g.restore();
      });
      g.save(); const f = g.createRadialGradient(cx, cy, rs * .84, cx, cy, rs + 1.4); f.addColorStop(0, 'rgb(2,1,4)'); f.addColorStop(.72, 'rgb(2,1,4)'); f.addColorStop(1, 'rgba(2,1,4,0)'); g.fillStyle = f; g.beginPath(); g.arc(cx, cy, rs + 1.4, 0, tau); g.fill(); g.restore();
      camadas(a => {
        g.save(); g.lineCap = 'round'; g.beginPath(); g.arc(cx, cy, rs + .5, 0, tau); g.strokeStyle = cor(tons.quente, .95 * a); g.lineWidth = .9 + .7 * clarao; g.stroke();
        g.globalCompositeOperation = 'lighter'; faixaPlana(a, true);
        g.translate(0, 2.2); riscos(120, 2201, 1, 0, 0, a, .8, -1, 2.2); g.restore();
      });
    }

    // Sombra do buraco negro e anel de fótons na célula.
    if (!largo) {
      const f = g.createRadialGradient(cx, cy, 0, cx, cy, rs + 1.6); f.addColorStop(0, cor(mix(tons.ceu[2], [0, 0, 0], .35))); f.addColorStop(.86, 'rgb(3,2,6)'); f.addColorStop(.955, 'rgba(3,2,6,.96)'); f.addColorStop(1, 'rgba(3,2,6,0)');
      g.fillStyle = f; g.beginPath(); g.arc(cx, cy, rs + 1.6, 0, tau); g.fill();
      camadas(a => {
        g.save(); g.globalCompositeOperation = 'lighter'; g.beginPath(); g.arc(cx, cy, rs + .5, 0, tau); g.strokeStyle = cor(tons.vivo, .5 * a); g.lineWidth = 2.6 + 2 * clarao; g.stroke();
        g.beginPath(); g.arc(cx, cy, rs + .4, 0, tau); g.strokeStyle = cor(tons.quente, a); g.lineWidth = .95 + .5 * clarao; g.stroke(); g.restore();
      });
    }
    // Nó quente na ponta da cota.
    if (cota > 0 && cota < 1) {
      const a = -tau / 4 + tau * cota, q = largo ? 19 : (rs + w / 2) / 2 - .8, pulso = 1 + .45 * clarao, nx = cx + Math.cos(a) * q, ny = cy + Math.sin(a) * q, ra = largo ? 6.5 : 7.5;
      g.save(); g.globalCompositeOperation = 'lighter'; halo(g, nx, ny, ra * pulso, tons.vivo, .95); g.lineCap = 'round';
      g.beginPath(); g.moveTo(cx + Math.cos(a) * (rs + 1), cy + Math.sin(a) * (rs + 1)); g.lineTo(cx + Math.cos(a) * (largo ? 23 : w / 2 - 2), cy + Math.sin(a) * (largo ? 23 : w / 2 - 2)); g.strokeStyle = cor(tons.quente, .95); g.lineWidth = 1.15; g.stroke();
      halo(g, nx, ny, ra * .45, branco, .95); g.restore();
    }

    // Matéria solta pelo toque: espiral que acelera até sumir no horizonte.
    if (vivo) {
      g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
      const saida = Math.max(rs + 3, Math.hypot(tx - cx, ty - cy)), a0 = Math.atan2(ty - cy, tx - cx);
      for (let n = 0; n < 15; n++) {
        const atraso = .035 * n, dura = .72 + .5 * seed(n + 3001), u = (t - atraso) / dura; if (u <= 0 || u >= 1) continue;
        const lugar = v => { const e = v * v * (1.35 - .35 * v), r = (saida + 9 * (seed(n + 3101) - .3)) * (1 - e) + (rs - 1.5) * e, a = a0 + .55 * (seed(n + 3201) - .5) + 5.4 * v * v; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r * (largo ? 1 - .42 * limit((r - rs) / 40) : 1)]; };
        const alfa = Math.min(1, u * 8) * (1 - suave((u - .86) / .14)) * Math.min(1, forca) * fim;
        for (let m = 5; m > 0; m--) { const p = lugar(Math.max(0, u - m * .035)), q = lugar(Math.max(0, u - (m - 1) * .035)); g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); g.strokeStyle = cor(m > 3 ? tons.fora : m > 1 ? tons.vivo : tons.quente, alfa * (1 - m * .17)); g.lineWidth = 1.7 - m * .22; g.stroke(); }
        const p = lugar(u); halo(g, p[0], p[1], 3.2, tons.vivo, alfa * .8); dot(g, p[0], p[1], .75, cor(branco, alfa));
      }
      if (clarao > .01) { const r = rs + 1 + (largo ? 40 : 11) * motor(Math.max(0, t - .7) * 1.3); g.beginPath(); g.arc(cx, cy, r, 0, tau); g.strokeStyle = cor(tons.quente, .55 * clarao * (1 - suave((r - rs) / (largo ? 42 : 12)))); g.lineWidth = 1.1; g.stroke(); }
      g.restore();
    }
  }

  // Foguete: o rastro sobe da plataforma até k, com a nave na ponta exata. O toque acende os motores e o propulsor decola e pousa.
  function foguete(g, w, h, i, k, t, x, y, power) {
    const largo = w > 100, cota = limit(k), branco = [255, 255, 255];
    const paletas = [
      { ceu: [[19, 13, 46], [66, 24, 72], [150, 46, 72], [255, 146, 76]], mar: [[92, 34, 56], [18, 9, 28]], fogo: [[255, 247, 218], [255, 176, 74], [240, 84, 38]], faixa: [232, 74, 40], casco: [[255, 253, 249], [198, 188, 200], [96, 84, 110]] },
      { ceu: [[5, 10, 38], [12, 30, 88], [30, 78, 168], [142, 202, 255]], mar: [[22, 56, 122], [4, 10, 36]], fogo: [[244, 251, 255], [134, 200, 255], [66, 112, 250]], faixa: [48, 106, 240], casco: [[252, 254, 255], [186, 200, 224], [78, 94, 134]] },
      { ceu: [[3, 18, 32], [5, 52, 64], [10, 112, 106], [166, 240, 178]], mar: [[8, 76, 78], [2, 18, 27]], fogo: [[246, 255, 236], [132, 246, 170], [18, 178, 132]], faixa: [8, 160, 118], casco: [[252, 255, 253], [188, 212, 204], [72, 108, 106]] }
    ];
    const tons = paletas[i] || paletas[0];
    const px = Number.isFinite(x) ? limit(x) : .5, py = Number.isFinite(y) ? limit(y) : .5;
    const vivo = power > 0 && t > 0 && t < 2.4, forca = vivo ? Math.min(1.4, power) : 0;
    const tx = px * w, ty = py * h, fim = vivo ? 1 - suave((t - 1.72) / .66) : 0;
    const queima = vivo ? Math.min(1.15, forca) * suave(t / .14) * (.35 + .65 * Math.exp(-.9 * t)) * fim : 0;
    const linhaMar = largo ? 60.5 : 59, base = largo ? [133, 59.5] : [10.6, 58];

    // Céu do fim da tarde, mais claro só perto do horizonte.
    const ceu = g.createLinearGradient(0, 0, 0, linhaMar);
    ceu.addColorStop(0, cor(tons.ceu[0])); ceu.addColorStop(.5, cor(tons.ceu[1])); ceu.addColorStop(.86, cor(mix(tons.ceu[1], tons.ceu[2], .62))); ceu.addColorStop(1, cor(tons.ceu[2]));
    g.fillStyle = ceu; g.fillRect(0, 0, w, linhaMar);
    g.save(); g.beginPath(); g.rect(0, 0, w, linhaMar); g.clip();
    g.save(); g.translate(largo ? 172 : w / 2, linhaMar + 1); g.scale(1, largo ? .34 : .24); halo(g, 0, 0, largo ? 92 : 50, tons.ceu[3], .95); g.restore();
    if (largo) { g.fillStyle = grad(g, 0, 0, 150, 0, cor(tons.ceu[0], .78), cor(tons.ceu[0], .5), cor(tons.ceu[0], 0)); g.fillRect(0, 0, 150, linhaMar); }
    for (let n = 0; n < (largo ? 74 : 26); n++) {
      const sx = seed(n * 3 + 61) * w, sy = Math.pow(seed(n * 3 + 62), 1.5) * linhaMar * .84, d = Math.hypot(sx - tx, sy - ty), pisca = vivo ? forca * Math.exp(-d / 26) * Math.sin(13 * t + n) * Math.exp(-1.4 * t) * fim : 0;
      dot(g, sx, sy, .28 + .5 * Math.pow(seed(n * 3 + 63), 3), cor(tons.fogo[0], (.25 + .65 * seed(n * 3 + 64)) * (1 + pisca)));
    }
    if (largo) {
      // Lua cheia e nuvens baixas riscadas pela luz.
      halo(g, 177, 33, 24, tons.ceu[3], .32); const lua = g.createRadialGradient(173.5, 29.5, 1, 177, 33, 10); lua.addColorStop(0, cor(mix(tons.fogo[0], branco, .4))); lua.addColorStop(.62, cor(mix(tons.fogo[0], tons.ceu[3], .22))); lua.addColorStop(1, cor(mix(tons.ceu[3], tons.ceu[2], .4))); dot(g, 177, 33, 9.4, lua);
      for (const [a, b, r] of [[174, 30, 2], [180.5, 35.5, 2.6], [175, 38, 1.3], [181, 29, 1.1]]) dot(g, a, b, r, cor(mix(tons.ceu[3], tons.ceu[2], .5), .3));
    }
    for (let n = 0; n < (largo ? 9 : 4); n++) {
      const nx = (largo ? 118 + 130 * seed(n + 131) : w * seed(n + 131)), ny = linhaMar - 2.5 - (largo ? 12 : 5) * seed(n + 141), nl = (largo ? 22 : 12) + 16 * seed(n + 151), alto = .9 + 1.3 * seed(n + 161);
      g.beginPath(); g.ellipse(nx, ny, nl, alto, 0, 0, tau); g.fillStyle = cor(mix(tons.ceu[1], tons.ceu[2], .5), .5); g.fill();
      g.beginPath(); g.ellipse(nx, ny + alto * .5, nl * .8, alto * .4, 0, 0, tau); g.fillStyle = cor(tons.ceu[3], .34); g.fill();
    }
    g.restore();

    // Trajetória medida pelo comprimento, para a ponta cair exatamente na cota.
    const c = largo ? [base, [129, 24], [147, 9.6], [204, 9.6]] : [base, [5.4, 15], [14, 7.4], [49.5, 7.4]];
    const curva3 = u => { const v = 1 - u; return [v * v * v * c[0][0] + 3 * v * v * u * c[1][0] + 3 * v * u * u * c[2][0] + u * u * u * c[3][0], v * v * v * c[0][1] + 3 * v * v * u * c[1][1] + 3 * v * u * u * c[2][1] + u * u * u * c[3][1]]; };
    const via = [[...base, 0]];
    for (let n = 1; n <= 64; n++) { const p = curva3(n / 64), a = via[n - 1]; via.push([p[0], p[1], a[2] + Math.hypot(p[0] - a[0], p[1] - a[1])]); }
    const total = via[64][2];
    const em = f => { const s = limit(f) * total; let n = 1; while (n < 64 && via[n][2] < s) n++; const a = via[n - 1], b = via[n], q = (s - a[2]) / (b[2] - a[2]); return [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q, Math.atan2(b[1] - a[1], b[0] - a[0])]; };
    const risca = (de, ate) => { g.beginPath(); const passos = Math.max(2, Math.ceil((ate - de) * 48)); for (let n = 0; n <= passos; n++) { const p = em(de + (ate - de) * n / passos); g.lineTo(p[0], p[1]); } };
    const ponta = em(cota);

    // Mar com o clarão do horizonte e os reflexos das luzes.
    g.fillStyle = grad(g, 0, linhaMar, 0, h, cor(tons.mar[0]), cor(tons.mar[1])); g.fillRect(0, linhaMar, w, h - linhaMar);
    if (largo) { g.fillStyle = grad(g, 0, 0, 150, 0, cor(tons.mar[1], .86), cor(tons.mar[1], .55), cor(tons.mar[1], 0)); g.fillRect(0, linhaMar, 150, h - linhaMar); }
    const reflexo = (rx, larg, c, a) => {
      if (a <= .01) return;
      g.save(); g.beginPath(); g.rect(0, linhaMar, w, h - linhaMar); g.clip(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; g.beginPath();
      for (let n = 0; n < 9; n++) { const ry = linhaMar + .9 + n * 1.55, l = larg * (.35 + .75 * seed(n + rx)) * (1 - n * .055), d = (seed(n * 2 + rx) - .5) * 2.4 + (vivo ? 1.3 * forca * Math.sin(7 * t + n * 1.7) * Math.exp(-1.2 * t) * fim : 0); g.moveTo(rx - l + d, ry); g.lineTo(rx + l + d, ry); }
      g.strokeStyle = cor(c, a); g.lineWidth = .8; g.stroke(); g.restore();
    };
    if (largo) reflexo(177, 6, tons.ceu[3], .3); else reflexo(w * .5, 9, tons.ceu[3], .2);
    g.fillStyle = cor(tons.ceu[3], largo ? .28 : .6); g.fillRect(largo ? 112 : 0, linhaMar - .3, w, .6);

    // Torre de lançamento.
    const escuro = mix(tons.mar[1], [0, 0, 0], .3), torre = largo ? [122.5, 5, 22] : [2.6, 3.4, 36];
    g.fillStyle = cor(escuro); g.beginPath(); g.ellipse(base[0], linhaMar + .6, largo ? 21 : 13, largo ? 2.6 : 1.9, 0, 0, tau); g.fill(); g.fillRect(base[0] - (largo ? 6 : 3.4), linhaMar - 1.6, largo ? 12 : 6.8, 2.4);
    g.beginPath(); g.moveTo(torre[0], linhaMar); g.lineTo(torre[0], torre[2]); g.lineTo(torre[0] + torre[1], torre[2]); g.lineTo(torre[0] + torre[1], linhaMar);
    for (let q = linhaMar, n = 0; q > torre[2]; q -= torre[1] * 1.25, n++) { const alto = Math.max(torre[2], q - torre[1] * 1.25); g.moveTo(torre[0] + (n % 2 ? torre[1] : 0), q); g.lineTo(torre[0] + (n % 2 ? 0 : torre[1]), alto); }
    g.moveTo(torre[0] + torre[1] / 2, torre[2]); g.lineTo(torre[0] + torre[1] / 2, torre[2] - (largo ? 5 : 3)); g.strokeStyle = cor(escuro); g.lineWidth = largo ? .9 : .7; g.stroke();
    const alerta = .75 + (vivo ? .25 * Math.cos(9 * t) * fim : .25); halo(g, torre[0] + torre[1] / 2, torre[2] - (largo ? 5 : 3), 3.4, [255, 74, 60], alerta); dot(g, torre[0] + torre[1] / 2, torre[2] - (largo ? 5 : 3), .75, cor([255, 176, 160], alerta));

    // Fumaça iluminada por baixo.
    const fumaca = (fx, fy, n0, qtd, abre, sobe, a, luz) => {
      if (a <= .01) return;
      for (let n = 0; n < qtd; n++) {
        const s = (seed(n + n0) - .5) * 2, r = (2.3 + 2.8 * seed(n + n0 + 20)) * (.75 + .55 * abre) * (largo ? 1.35 : 1), qx = fx + s * (3 + 8 * abre) * (largo ? 1.4 : 1), qy = fy - r * .45 - sobe * seed(n + n0 + 40);
        const f = g.createRadialGradient(qx - s * r * .3, qy + r * .35, 0, qx, qy, r); f.addColorStop(0, cor(mix(tons.ceu[3], luz, .55), a * .8)); f.addColorStop(.45, cor(mix(tons.ceu[2], tons.ceu[3], .5), a * .46)); f.addColorStop(1, cor(tons.ceu[2], 0)); g.fillStyle = f; g.fillRect(qx - r, qy - r, 2 * r, 2 * r);
      }
    };

    // Rota que falta em pontos e rastro aceso até a cota.
    if (cota < 1) {
      const livre = (largo ? 23 : 15) / total; g.fillStyle = cor(tons.fogo[0], .5);
      for (let f = Math.ceil((cota + livre) * total / 4.4) * 4.4 / total; f <= 1.0001 + livre; f += 4.4 / total) { const p = f <= 1 ? em(f) : [c[3][0] + (f - 1) * total, c[3][1]]; if (p[0] < w - 5) dot(g, p[0], p[1], .55, g.fillStyle); }
    }
    g.lineCap = 'round'; g.lineJoin = 'round';
    if (cota > 0) {
      const s = largo ? 1.35 : 1;
      g.save(); g.globalCompositeOperation = 'lighter';
      risca(0, cota); g.strokeStyle = cor(tons.fogo[2], .085 + .05 * queima); for (let n = 0; n < 8; n++) { g.lineWidth = (11.5 - n * 1.15) * s; g.stroke(); } g.restore();
      risca(0, cota); g.strokeStyle = cor(tons.fogo[1], .95); g.lineWidth = 2.6 * s; g.stroke();
      g.strokeStyle = cor(tons.fogo[0]); g.lineWidth = 1.15 * s; g.stroke();
      // Pulsos de luz sobem pelo rastro; nenhum passa da ponta.
      if (vivo) {
        g.save(); g.globalCompositeOperation = 'lighter';
        for (let n = 0; n < 4; n++) { const u = (t - .05 - n * .3) / .78; if (u <= 0 || u >= 1) continue; const p = em(cota * suave(u)), a = Math.sin(Math.PI * u) * Math.min(1, forca) * fim; halo(g, p[0], p[1], 7.5 * s, tons.fogo[1], a); dot(g, p[0], p[1], 1.5 * s, cor(branco, a)); }
        g.restore();
      }
      reflexo(base[0], largo ? 5.5 : 4, tons.fogo[1], .62 + .3 * queima);
    }
    fumaca(base[0], linhaMar, 171, largo ? 9 : 6, queima * .8, 1.5 + 3 * queima, cota > 0 ? .8 : .28, tons.fogo[1]);

    // Nave: corpo branco, bico, aletas e escotilha. O eixo local aponta para a frente.
    const nave = (L, r, chama) => {
      if (chama > 0) {
        g.save(); g.globalCompositeOperation = 'lighter'; halo(g, -chama * .25, 0, chama * 1.15 + r, tons.fogo[1], .6); g.restore();
        const f = grad(g, .4, 0, -chama, 0, cor(branco), cor(tons.fogo[0]), cor(tons.fogo[1], .92), cor(tons.fogo[2], 0)); g.beginPath(); g.moveTo(.5, -r * .72); g.bezierCurveTo(-chama * .3, -r * 1.12, -chama * .62, -r * .4, -chama, 0); g.bezierCurveTo(-chama * .62, r * .4, -chama * .3, r * 1.12, .5, r * .72); g.closePath(); g.fillStyle = f; g.fill();
      }
      for (const l of [-1, 1]) { g.beginPath(); g.moveTo(L * .36, l * r * .82); g.quadraticCurveTo(L * .16, l * r * 1.15, -L * .06, l * r * 2.1); g.lineTo(L * .03, l * r * .7); g.closePath(); g.fillStyle = cor(l < 0 ? mix(tons.faixa, branco, .16) : mix(tons.faixa, [20, 6, 20], .3)); g.fill(); }
      g.fillStyle = cor(tons.casco[2]); g.fillRect(-.5, -r * .62, 1.2, r * 1.24);
      g.beginPath(); g.moveTo(.3, -r * .84); g.quadraticCurveTo(L * .34, -r * 1.12, L * .62, -r * .94); g.quadraticCurveTo(L * .88, -r * .66, L, 0); g.quadraticCurveTo(L * .88, r * .66, L * .62, r * .94); g.quadraticCurveTo(L * .34, r * 1.12, .3, r * .84); g.closePath();
      g.save(); g.clip(); g.fillStyle = grad(g, 0, -r, 0, r, cor(tons.casco[0]), cor(tons.casco[0]), cor(tons.casco[1]), cor(tons.casco[2])); g.fillRect(-1, -r * 1.2, L + 2, r * 2.4);
      g.fillStyle = grad(g, 0, -r, 0, r, cor(mix(tons.faixa, branco, .28)), cor(tons.faixa), cor(mix(tons.faixa, [20, 6, 20], .45))); g.fillRect(L * .76, -r * 1.2, L * .3, r * 2.4); g.fillRect(L * .1, -r * 1.2, L * .075, r * 2.4); g.restore();
      dot(g, L * .53, -r * .06, r * .48, cor(tons.casco[2])); dot(g, L * .53, -r * .06, r * .34, cor(mix(tons.ceu[1], [120, 220, 255], .45))); dot(g, L * .55, -r * .2, r * .13, cor(branco, .9));
    };
    const treme = queima * .34 * Math.sin(47 * t), n0 = ponta[2] + Math.PI / 2;
    g.save(); g.translate(ponta[0] + Math.cos(n0) * treme, ponta[1] + Math.sin(n0) * treme); g.rotate(cota > 0 ? ponta[2] : -tau / 4 + 0); nave(largo ? 21 : 13.5, largo ? 3.5 : 2.45, cota > 0 ? (largo ? 8 : 5.4) * (1 + queima * (.95 + .16 * Math.sin(38 * t))) : 0); g.restore();

    // Balsa e propulsor. O salto usa seno ao quadrado: sai e toca o convés sem tranco.
    const bx = largo ? 210 : 60.7, by = linhaMar + .2, H = largo ? 26 : 15.5, R = largo ? 2.3 : 1.7, q = vivo ? limit((t - .16) / 1.9) : 0, ganho = Math.min(1, forca);
    const alto = (largo ? 15 : 30) * ganho * Math.pow(Math.sin(Math.PI * q), 2), subida = vivo && q > 0 && q < 1 ? suave(q / .07) * (1 - suave((q - .34) / .16)) + .92 * suave((q - .56) / .1) * (1 - suave((q - .965) / .035)) : 0, pernas = vivo ? 1 - suave(q / .12) + suave((q - .84) / .12) : 1;
    g.fillStyle = cor(escuro); g.beginPath(); g.moveTo(bx - (largo ? 15 : 7.6), by); g.lineTo(bx + (largo ? 15 : 7.6), by); g.lineTo(bx + (largo ? 13 : 6.4), by + (largo ? 3.4 : 2.6)); g.lineTo(bx - (largo ? 13 : 6.4), by + (largo ? 3.4 : 2.6)); g.closePath(); g.fill();
    g.fillStyle = cor(mix(tons.ceu[3], branco, .3), .75); g.fillRect(bx - (largo ? 15 : 7.6), by - .25, largo ? 30 : 15.2, .55);
    if (subida > 0) reflexo(bx, (largo ? 6 : 4.4) * (.6 + .4 * subida), tons.fogo[1], .75 * subida * Math.exp(-alto / 26));
    const poeira = vivo ? suave((t - .12) / .3) * (1 - suave((t - .75) / .55)) + .9 * suave((q - .8) / .14) * fim : 0;
    g.save(); g.translate(bx, by - alto); g.rotate(.13 * ganho * Math.sin(tau * q) * Math.sin(Math.PI * q));
    if (subida > 0) {
      const ch = (largo ? 10 : 7) * subida * (.9 + .14 * Math.sin(44 * t)); g.save(); g.beginPath(); g.rect(-20, -20, 40, alto + 20.4); g.clip(); g.save(); g.globalCompositeOperation = 'lighter'; halo(g, 0, ch * .3, ch * 1.1 + 2, tons.fogo[1], .7 * subida); g.restore();
      g.beginPath(); g.moveTo(-R * .72, -.3); g.bezierCurveTo(-R * 1.25, ch * .35, -R * .4, ch * .7, 0, ch); g.bezierCurveTo(R * .4, ch * .7, R * 1.25, ch * .35, R * .72, -.3); g.closePath(); g.fillStyle = grad(g, 0, 0, 0, ch, cor(branco), cor(tons.fogo[0]), cor(tons.fogo[1], .9), cor(tons.fogo[2], 0)); g.fill(); g.restore();
    }
    g.beginPath(); for (const l of [-1, 1]) { g.moveTo(l * R * .8, -H * .2); g.lineTo(l * (R + (largo ? 4.4 : 2.7) * pernas), -.1 - (1 - pernas) * H * .16); g.lineTo(l * R * .6, -H * .06); } g.strokeStyle = cor(tons.casco[2]); g.lineWidth = largo ? 1 : .75; g.stroke();
    g.fillStyle = grad(g, -R, 0, R, 0, cor(tons.casco[0]), cor(tons.casco[0]), cor(tons.casco[1]), cor(tons.casco[2])); g.fillRect(-R, -H, 2 * R, H - .3);
    g.fillStyle = cor(mix(tons.casco[2], [10, 8, 20], .72)); g.fillRect(-R, -H, 2 * R, H * .16); g.fillRect(-R, -H * .1, 2 * R, H * .1 - .3); g.fillStyle = cor(tons.faixa); g.fillRect(-R, -H * .56, 2 * R, H * .09);
    g.fillStyle = cor(tons.casco[2]); for (const l of [-1, 1]) g.fillRect(l > 0 ? R : -R - (largo ? 2 : 1.3), -H * .86, largo ? 2 : 1.3, largo ? 1.5 : 1.1);
    g.restore();
    fumaca(bx, by, 231, largo ? 10 : 7, vivo ? 1.4 * suave(t / .9) : 0, 2 + 4 * poeira, .78 * poeira * ganho, tons.fogo[0]);

    // Estrela cadente que nasce no ponto tocado.
    if (vivo) {
      const u = t / .62; if (u < 1) { const d = (largo ? 40 : 24) * (1 - Math.pow(1 - u, 2)), a = Math.sin(Math.PI * Math.min(1, u * .9 + .1)) * Math.min(1, forca), mx = tx + d * .82, my = ty + d * .5; if (my < linhaMar) { g.strokeStyle = grad(g, tx + d * .3, ty + d * .18, mx, my, cor(tons.fogo[0], 0), cor(branco, a)); g.lineWidth = .95; g.beginPath(); g.moveTo(tx + d * .3, ty + d * .18); g.lineTo(mx, my); g.stroke(); dot(g, mx, my, .9, cor(branco, a)); } }
    }
  }

  // Donut: o que resta da cota é o que ainda não foi comido. O toque balança a massa e faz o granulado saltar.
  function donut(g, w, h, i, k, t, x, y, power) {
    const largo = w > 100, cota = limit(k), branco = [255, 255, 255];
    const paletas = [
      { calda: [[255, 190, 158], [247, 116, 84], [202, 58, 46]], doces: [[255, 251, 243], [255, 214, 92], [124, 32, 56], [72, 198, 196]], papel: [[255, 252, 247], [255, 233, 219]], bebida: [[150, 86, 46], [88, 42, 22], [250, 226, 194]] },
      { calda: [[176, 208, 255], [84, 134, 250], [42, 74, 210]], doces: [[250, 252, 255], [255, 216, 104], [24, 32, 108], [255, 144, 188]], papel: [[251, 253, 255], [222, 233, 255]], bebida: [[104, 122, 224], [52, 58, 160], [228, 234, 255]] },
      { calda: [[188, 246, 208], [70, 202, 142], [16, 142, 100]], doces: [[251, 255, 251], [255, 220, 100], [8, 82, 70], [255, 138, 122]], papel: [[251, 255, 251], [217, 243, 227]], bebida: [[146, 188, 86], [88, 134, 46], [238, 249, 214]] }
    ];
    const tons = paletas[i] || paletas[0], massa = [[255, 219, 150], [236, 174, 94], [205, 126, 58], [142, 76, 34]], miolo = [255, 238, 190], cacau = [98, 48, 34];
    const px = Number.isFinite(x) ? limit(x) : .5, py = Number.isFinite(y) ? limit(y) : .5;
    const vivo = power > 0 && t > 0 && t < 2.4, forca = vivo ? Math.min(1.4, power) : 0;
    const tx = px * w, ty = py * h, fim = vivo ? 1 - suave((t - 1.72) / .66) : 0;
    const motor = u => u <= 0 ? 0 : 1 - (1 + 2.9 * u) * Math.exp(-2.9 * u);
    const giro = vivo ? tau * motor(t) / motor(2.4) : 0;
    const cx = largo ? 194 : w / 2, cy = h / 2, R = largo ? 32.4 : w / 2 - 2.3, r = largo ? 11.8 : 22.5, rm = (R + r) / 2, faixa = R - r, s = largo ? 1.55 : 1;

    // Papel da caixa, com a toalha xadrez só no cartão e longe do texto.
    if (largo) {
      g.fillStyle = grad(g, 0, 0, w, h * .5, cor(tons.papel[0]), cor(tons.papel[0]), cor(mix(tons.papel[0], tons.papel[1], .8)), cor(tons.papel[1])); g.fillRect(0, 0, w, h);
      const pano = tons.calda[1], fio = grad(g, 96, 0, 176, 0, cor(pano, 0), cor(pano, .13));
      for (let n = 0; n < 12; n++) { const bx = 104 + n * 12; g.fillStyle = cor(pano, .13 * limit((bx - 96) / 80)); g.fillRect(bx, 0, 6, h); }
      g.fillStyle = fio; for (let n = 0; n < 7; n++) g.fillRect(96, 1 + n * 12, w - 96, 6);
    } else { const f = g.createRadialGradient(cx - 5, cy - 6, 6, cx, cy, w / 2); f.addColorStop(0, cor(tons.papel[0])); f.addColorStop(.62, cor(mix(tons.papel[0], tons.papel[1], .35))); f.addColorStop(1, cor(tons.papel[1])); g.fillStyle = f; g.fillRect(0, 0, w, h); }

    // Um granulado: sombra, corpo e um fio de brilho.
    const grao = (gx, gy, a, c, tam, alfa, alto) => {
      if (alfa <= .02 || tam <= .02) return;
      const l = 1.15 * s * tam, dx = Math.cos(a) * l, dy = Math.sin(a) * l; g.lineCap = 'round';
      g.beginPath(); g.moveTo(gx - dx + .35 + alto * .1, gy - dy + .55 + alto * .16); g.lineTo(gx + dx + .35 + alto * .1, gy + dy + .55 + alto * .16); g.strokeStyle = cor(cacau, alfa * .36 / (1 + alto * .12)); g.lineWidth = 1.5 * s * tam; g.stroke();
      const qy = gy - alto; g.beginPath(); g.moveTo(gx - dx, qy - dy); g.lineTo(gx + dx, qy + dy); g.strokeStyle = cor(c, alfa); g.lineWidth = 1.45 * s * tam; g.stroke();
      g.beginPath(); g.moveTo(gx - dx * .7 - .18 * s, qy - dy * .7 - .28 * s); g.lineTo(gx + dx * .5 - .18 * s, qy + dy * .5 - .28 * s); g.strokeStyle = cor(branco, alfa * .6); g.lineWidth = .4 * s * tam; g.stroke();
    };

    if (largo) {
      // Xícara vista de cima, com o desenho no leite e a onda do toque.
      const ux = 141, uy = 24; for (let n = 0; n < 4; n++) dot(g, ux + 1 + n * .5, uy + 1.6 + n * .8, 16.4, cor(cacau, .05));
      dot(g, ux, uy, 16, grad(g, ux - 12, uy - 12, ux + 12, uy + 12, cor(branco), cor(mix(branco, tons.papel[1], .7)), cor(mix(tons.papel[1], tons.calda[1], .16)))); g.beginPath(); g.arc(ux, uy, 14.4, 0, tau); g.strokeStyle = cor(tons.calda[1], .55); g.lineWidth = .8; g.stroke();
      g.lineCap = 'round'; for (const [largura, c] of [[5, cor(cacau, .14)], [3.7, cor(branco)]]) { g.beginPath(); g.moveTo(ux - 7, uy + 7.4); g.lineTo(ux - 10.4, uy + 10.8); g.strokeStyle = c; g.lineWidth = largura; g.stroke(); }
      dot(g, ux + .8, uy + 1.2, 11.8, cor(cacau, .16)); dot(g, ux, uy, 11.3, grad(g, ux - 8, uy - 8, ux + 8, uy + 8, cor(branco), cor(mix(branco, tons.papel[1], .6))));
      const caf = g.createRadialGradient(ux - 2, uy - 2, 1, ux, uy, 9.4); caf.addColorStop(0, cor(tons.bebida[0])); caf.addColorStop(.8, cor(mix(tons.bebida[0], tons.bebida[1], .5))); caf.addColorStop(1, cor(tons.bebida[1])); dot(g, ux, uy, 9.4, caf);
      g.save(); g.translate(ux, uy + .4); g.rotate(-.2); g.fillStyle = cor(tons.bebida[2], .92); g.beginPath(); g.moveTo(0, 5.6); g.bezierCurveTo(-7.4, .6, -5.4, -5.4, -2.4, -5); g.bezierCurveTo(-.9, -4.8, 0, -3.6, 0, -2.6); g.bezierCurveTo(0, -3.6, .9, -4.8, 2.4, -5); g.bezierCurveTo(5.4, -5.4, 7.4, .6, 0, 5.6); g.fill();
      g.fillStyle = cor(mix(tons.bebida[0], tons.bebida[1], .3), .85); g.beginPath(); g.moveTo(0, 3.4); g.bezierCurveTo(-4.6, .2, -3.4, -3.2, -1.8, -3); g.bezierCurveTo(-.8, -2.8, 0, -2, 0, -1.2); g.bezierCurveTo(0, -2, .8, -2.8, 1.8, -3); g.bezierCurveTo(3.4, -3.2, 4.6, .2, 0, 3.4); g.fill();
      g.fillStyle = cor(tons.bebida[2], .95); g.beginPath(); g.moveTo(0, 1.7); g.bezierCurveTo(-2.2, 0, -1.6, -1.6, -.8, -1.5); g.quadraticCurveTo(0, -1.3, 0, -.4); g.quadraticCurveTo(0, -1.3, .8, -1.5); g.bezierCurveTo(1.6, -1.6, 2.2, 0, 0, 1.7); g.fill(); g.restore();
      if (vivo) { g.save(); g.beginPath(); g.arc(ux, uy, 9.4, 0, tau); g.clip(); for (let n = 0; n < 3; n++) { const u = (t - .12 - n * .26) / .9; if (u > 0 && u < 1) { g.beginPath(); g.arc(ux, uy, 10 * u, 0, tau); g.strokeStyle = cor(branco, .6 * Math.sin(Math.PI * u) * Math.min(1, forca) * fim); g.lineWidth = .9; g.stroke(); } } g.restore(); }
      // Bolinhas feitas com o miolo da rosca.
      [[133.5, 57.5, 6.8], [148.5, 60, 5.8]].forEach(([bx, by, br], n) => {
        const u = vivo ? limit((t - .08 - n * .09) / .5) : 0, pulo = vivo ? 5 * Math.min(1, forca) * 4 * u * (1 - u) : 0; for (let m = 0; m < 3; m++) dot(g, bx + .8 + m * .4, by + 1.3 + m * .5, br, cor(cacau, .07 / (1 + pulo * .1)));
        const qy = by - pulo, f = g.createRadialGradient(bx - br * .4, qy - br * .45, br * .1, bx, qy, br); f.addColorStop(0, cor(massa[0])); f.addColorStop(.6, cor(massa[1])); f.addColorStop(1, cor(massa[2])); dot(g, bx, qy, br, f);
        g.save(); g.beginPath(); g.arc(bx, qy, br, 0, tau); g.clip(); g.beginPath(); for (let m = 0; m <= 40; m++) { const a = tau * m / 40, q = br * (.76 + .07 * Math.sin(5 * a + n * 2) + .05 * Math.sin(8 * a)); g.lineTo(bx - br * .1 + Math.cos(a) * q, qy - br * .14 + Math.sin(a) * q); } g.closePath();
        const c = g.createRadialGradient(bx - br * .4, qy - br * .5, 0, bx, qy, br); c.addColorStop(0, cor(tons.calda[0])); c.addColorStop(.6, cor(tons.calda[1])); c.addColorStop(1, cor(mix(tons.calda[1], tons.calda[2], .6))); g.fillStyle = c; g.fill(); g.restore();
        for (let m = 0; m < 6; m++) { const a = tau * m / 6 + n, q = br * (m % 2 ? .52 : .24); grao(bx - br * .1 + Math.cos(a) * q, qy - br * .14 + Math.sin(a) * q, tau * seed(m + n * 9 + 71), tons.doces[(m + n) % 4], .62, 1, 0); }
      });
    }

    // Dentadas: a média de cada ponta cai exatamente no ângulo da cota.
    const ini = -tau / 4, ang = tau * cota, inteiro = cota >= 1, funda = Math.min(largo ? 2.4 : 1.5, .3 * ang * rm, .3 * (tau - ang) * rm), dente = q => (.64 - Math.abs(Math.sin(3 * Math.PI * q))) * funda;
    const liga = (p, a) => g.lineTo(Math.cos(a) * p, Math.sin(a) * p);
    const ponta = (fora, dentro, recuo, q, lado) => { const a = lado ? ini + ang : ini, f = fora(a), p = f + (dentro(a) - f) * q; return [p, a + (lado ? 1 : -1) * (dente(q) - recuo) / p]; };
    const contorno = (fora, dentro, recuo) => {
      g.beginPath();
      if (inteiro) { for (let n = 0; n < 120; n++) { const a = tau * n / 120; liga(fora(a), a); } g.closePath(); g.moveTo(dentro(0), 0); for (let n = 119; n > 0; n--) { const a = tau * n / 120; liga(dentro(a), a); } g.closePath(); return; }
      const rec = Math.min(recuo, .28 * ang * r), passos = Math.max(3, Math.ceil(120 * cota)), de = ponta(fora, dentro, rec, 0, 0)[1], ate = ponta(fora, dentro, rec, 0, 1)[1], volta = ponta(fora, dentro, rec, 1, 1)[1], sai = ponta(fora, dentro, rec, 1, 0)[1];
      for (let n = 0; n <= passos; n++) { const a = de + (ate - de) * n / passos; liga(fora(a), a); }
      for (let n = 1; n < 15; n++) { const p = ponta(fora, dentro, rec, n / 15, 1); liga(p[0], p[1]); }
      for (let n = 0; n <= passos; n++) { const a = volta + (sai - volta) * n / passos; liga(dentro(a), a); }
      for (let n = 14; n > 0; n--) { const p = ponta(fora, dentro, rec, n / 15, 0); liga(p[0], p[1]); }
      g.closePath();
    };
    const anelFora = () => R, anelDentro = () => r;
    const caldaFora = a => R - 2.2 * s + s * (.72 * Math.sin(5 * a + .6) + .46 * Math.sin(9 * a + 2.1) + .24 * Math.sin(14 * a + 4)), caldaDentro = a => r + 1.75 * s + s * (.5 * Math.sin(6 * a + 1.2) + .32 * Math.sin(10 * a + 3.3));

    // Marca de gordura e migalhas no lugar do que já foi.
    g.save(); g.translate(cx, cy);
    if (!inteiro) {
      g.beginPath(); g.arc(0, 0, rm, ini + ang, ini + tau); g.strokeStyle = cor(massa[2], .11); g.lineWidth = faixa - 1; g.stroke(); g.strokeStyle = cor(massa[2], .07); g.lineWidth = faixa * .6; g.stroke();
      for (let n = 0; n < (largo ? 44 : 34); n++) {
        const f = (n + .5) / (largo ? 44 : 34), folga = Math.min(f - cota, 1 - f) * tau * rm - 2.6 * s; if (folga <= 0) continue;
        const a = ini + tau * f, q = r + faixa * (.12 + .76 * seed(n * 4 + 811)), d = Math.hypot(cx + Math.cos(a) * q - tx, cy + Math.sin(a) * q - ty), u = vivo ? limit((t - .03 - d / 190) / .46) : 0, pulo = 3.4 * s * forca * 4 * u * (1 - u) * seed(n * 4 + 812), tam = (.42 + .95 * Math.pow(seed(n * 4 + 813), 2)) * s * limit(folga / 1.5), mx = Math.cos(a) * q, my = Math.sin(a) * q;
        dot(g, mx + .3, my + .5, tam, cor(cacau, .2)); g.beginPath(); for (let m = 0; m < 6; m++) { const b = tau * m / 6 + n, e = tam * (.75 + .5 * seed(n * 7 + m)); g.lineTo(mx + Math.cos(b) * e, my - pulo + Math.sin(b) * e); } g.closePath(); g.fillStyle = cor(n % 5 === 0 ? tons.calda[1] : mix(massa[1], massa[2], seed(n * 4 + 814))); g.fill();
      }
    }
    if (cota > 0) {
      // Gelatina: amassa num eixo, estica no outro e volta ao tamanho exato.
      const mola = vivo ? .052 * forca * Math.sin(17 * t) * Math.exp(-2.5 * t) * fim : 0; g.scale(1 + mola, 1 - mola * .92);
      for (let n = 0; n < 5; n++) { g.save(); g.translate((.35 + n * .42) * s, (.6 + n * .62) * s); contorno(anelFora, anelDentro, 0); g.fillStyle = cor(cacau, .065); g.fill(); g.restore(); }
      contorno(anelFora, anelDentro, 0); g.save(); g.clip();
      const crosta = g.createRadialGradient(0, 0, r, 0, 0, R); crosta.addColorStop(0, cor(massa[3])); crosta.addColorStop(.09, cor(massa[2])); crosta.addColorStop(.3, cor(massa[1])); crosta.addColorStop(.6, cor(massa[0])); crosta.addColorStop(.86, cor(massa[1])); crosta.addColorStop(.95, cor(massa[2])); crosta.addColorStop(1, cor(massa[3])); g.fillStyle = crosta; g.fillRect(-R - 1, -R - 1, 2 * R + 2, 2 * R + 2);
      g.fillStyle = grad(g, -R * .75, -R * .75, R * .75, R * .75, cor(branco, .3), cor(branco, 0), cor(cacau, 0), cor(cacau, .34)); g.fillRect(-R - 1, -R - 1, 2 * R + 2, 2 * R + 2);
      // Miolo claro nas duas pontas mordidas.
      if (!inteiro) for (const lado of [0, 1]) {
        g.beginPath(); for (let n = 1; n < 15; n++) { const p = ponta(anelFora, anelDentro, 0, .07 + .86 * n / 15, lado); liga(p[0], p[1]); } g.lineCap = 'butt'; g.strokeStyle = cor(mix(massa[1], miolo, .45)); g.lineWidth = 5.6 * s; g.stroke(); g.strokeStyle = cor(miolo); g.lineWidth = 4.3 * s; g.stroke();
        for (let n = 0; n < 9; n++) { const p = ponta(anelFora, anelDentro, (.5 + 1.2 * seed(n + lado * 20 + 902)) * s, .14 + .72 * (n + .5) / 9, lado); dot(g, Math.cos(p[1]) * p[0], Math.sin(p[1]) * p[0], (.2 + .26 * seed(n + lado * 20 + 903)) * s, cor(massa[2], .6)); }
      }
      g.restore();
      // Calda: sombra na massa, corpo com volume e reflexo que dá uma volta.
      const recuo = 2.15 * s; g.save(); contorno(anelFora, anelDentro, 0); g.clip(); g.translate(.3 * s, .62 * s); contorno(caldaFora, caldaDentro, recuo); g.fillStyle = cor(massa[3], .55); g.fill(); g.restore();
      contorno(caldaFora, caldaDentro, recuo); g.save(); g.clip();
      const f = g.createRadialGradient(0, 0, r + 1, 0, 0, R - 1); f.addColorStop(0, cor(mix(tons.calda[1], tons.calda[2], .85))); f.addColorStop(.2, cor(tons.calda[1])); f.addColorStop(.5, cor(mix(tons.calda[1], tons.calda[0], .5))); f.addColorStop(.8, cor(tons.calda[1])); f.addColorStop(1, cor(mix(tons.calda[1], tons.calda[2], .85))); g.fillStyle = f; g.fillRect(-R, -R, 2 * R, 2 * R);
      g.fillStyle = grad(g, -R * .72, -R * .72, R * .72, R * .72, cor(tons.calda[0], .5), cor(tons.calda[0], 0), cor(tons.calda[2], 0), cor(tons.calda[2], .5)); g.fillRect(-R, -R, 2 * R, 2 * R);
      g.lineCap = 'round';
      for (const [a, q, meio, forte] of [[-2.36, rm + faixa * .235, .52, 1], [-1.62, rm + faixa * .25, .05, .9], [.8, rm - faixa * .25, largo ? .5 : .34, .72], [1.36, rm - faixa * .25, .03, .6]]) for (let n = 0; n < 4; n++) { g.beginPath(); g.arc(0, 0, q, a + giro - meio * (1 - n * .17), a + giro + meio * (1 - n * .17)); g.strokeStyle = cor(branco, forte * [.13, .2, .32, .5][n]); g.lineWidth = [2.7, 2, 1.35, .75][n] * s; g.stroke(); }
      g.restore();
      // Granulado: cada um salta quando a onda do toque chega e pousa no próprio lugar.
      const total = largo ? 70 : 45, altos = [];
      for (let n = 0; n < total; n++) {
        const fr = (n + .5) / total, folga = inteiro ? 9 : Math.min(cota - fr, fr) * tau * rm - 3.9 * s, some = limit(folga / 1.3); if (some <= 0) continue;
        const linha = largo ? n * .6180339 % 1 : [0, .5, 1][n * 2 % 3], q = r + faixa * (.23 + .54 * linha) + (seed(n * 6 + 501) - .5) * .8 * s, a = ini + tau * fr + (seed(n * 6 + 502) - .5) * .04, gx = Math.cos(a) * q, gy = Math.sin(a) * q, d = Math.hypot(cx + gx - tx, cy + gy - ty);
        const u = vivo ? limit((t - .05 - d / (largo ? 170 : 125)) / .62) : 0, e = vivo ? limit((t - .67 - d / (largo ? 170 : 125)) / .34) : 0, alto = s * forca * (8.2 * (.55 + .6 * seed(n * 6 + 503)) * 4 * u * (1 - u) + 1.7 * 4 * e * (1 - e)), voltas = Math.PI * (1 + Math.floor(3 * seed(n * 6 + 504))) * suave(u), puxa = .16 * alto;
        const item = [gx + Math.cos(a) * puxa, gy + Math.sin(a) * puxa, tau * seed(n * 6 + 505) + voltas, tons.doces[(n * 3 + Math.floor(seed(n * 6 + 506) * 2)) % 4], some * (1 + alto * .018), 1, alto];
        if (alto > .05) altos.push(item); else grao(...item);
      }
      altos.forEach(item => grao(...item));
    }
    g.restore();

    // Confete de açúcar que sai do ponto tocado.
    if (vivo) for (let n = 0; n < (largo ? 18 : 13); n++) {
      const u = t / (.75 + .5 * seed(n * 5 + 701)); if (u >= 1) continue;
      const a = tau * (n + seed(n * 5 + 702)) / (largo ? 18 : 13), v = (largo ? 46 : 30) * (.5 + .7 * seed(n * 5 + 703)), gx = tx + Math.cos(a) * v * u, gy = ty + Math.sin(a) * v * u - 15 * u + 34 * u * u;
      // No miolo o confete fica quase transparente, para não disputar com o número.
      const calmo = largo ? 1 : .16 + .84 * suave((Math.hypot(gx - cx, gy - cy) - 17) / 6);
      grao(gx, gy, a + 9 * u, tons.doces[n % 4 === 0 ? 1 : n % 4 === 1 ? 3 : 2], .8, calmo * Math.min(1, u * 9) * (1 - suave((u - .55) / .45)) * Math.min(1, forca) * fim, 0);
    }
  }

  // Holograma: globo projetado em pontos de luz. O anel de leitura fica na altura exata de k e tudo abaixo dele está aceso. O toque gira o planeta e lança rotas entre cidades.
  const TERRA = '04 09 0g 523b1 91774 x z04 d1u e2x f2y11 h2w141 i4b2f2135 j4c3e75 k6a412c75 l6a511e47 k89611g18 k995e1436 k8a6c11111128 k6c7a212c k58ce1b i1dd423221b f3de331321b e2fe19c c3fb1ca a7c43fa 98a24g116 8892131e115 888k5 696i5 212512711d112 17414g 18123d 4123552 439 315 4'.split(' ').flatMap((linha, r) => {
    // Cada letra é uma corrida de mar ou de terra, em base 36, de sul a norte.
    const corridas = [...linha].map(c => parseInt(c, 36)), total = corridas.reduce((a, b) => a + b, 0), la = (-90 + 5 * (r + .5)) * Math.PI / 180, fora = [];
    let q = 0;
    corridas.forEach((n, s) => { if (s % 2) for (let m = 0; m < n; m++) fora.push([Math.sin(la), Math.cos(la), (-180 + 360 / total * (q + m + .5)) * Math.PI / 180]); q += n; });
    return fora;
  });
  const CIDADES = [[-23.5, -46.6], [40.7, -74], [51.5, 0], [6.5, 3.4], [25, 55], [1.3, 103.8], [35.7, 139.7], [-33.9, 151.2], [37.8, -122.4], [-34, 18.4], [19, 72.8]].map(([a, o]) => { const q = Math.PI / 180; return [Math.cos(a * q) * Math.sin(o * q), Math.sin(a * q), Math.cos(a * q) * Math.cos(o * q)]; });
  const ROTAS = [[0, 2], [0, 1], [1, 2], [2, 4], [4, 5], [5, 6], [5, 7], [6, 8], [8, 1], [3, 0], [9, 10], [10, 6]];
  function holograma(g, w, h, i, k, t, x, y, power) {
    const largo = w > 100, cota = limit(k), branco = [255, 255, 255], grau = Math.PI / 180;
    const paletas = [
      { luz: [255, 236, 206], vivo: [255, 158, 72], fora: [236, 82, 40], fundo: [58, 22, 26], breu: [15, 8, 14], extra: [255, 92, 132], centro: -62 },
      { luz: [222, 246, 255], vivo: [78, 190, 255], fora: [44, 104, 248], fundo: [14, 34, 84], breu: [4, 8, 24], extra: [150, 120, 255], centro: 12 },
      { luz: [226, 255, 238], vivo: [64, 240, 172], fora: [10, 170, 138], fundo: [6, 58, 60], breu: [2, 14, 18], extra: [150, 255, 96], centro: 118 }
    ];
    const tons = paletas[i] || paletas[0];
    const px = Number.isFinite(x) ? limit(x) : .5, py = Number.isFinite(y) ? limit(y) : .5;
    const vivo = power > 0 && t > 0 && t < 2.4, forca = vivo ? Math.min(1.3, power) : 0, fim = vivo ? 1 - suave((t - 1.75) / .62) : 0;
    const cx = largo ? 178 : w / 2, cy = largo ? 33 : h / 2 - 1.5, R = largo ? 27 : 29.5;
    const volta = vivo ? tau * suave(Math.pow(limit(t / 2.25), .72)) * (px < .5 ? 1 : -1) : 0;
    const inclina = 17 * grau, si = Math.sin(inclina), ci = Math.cos(inclina), lon0 = tons.centro * grau - volta;
    // Falha de sinal nos primeiros instantes: faixas saem do lugar e voltam.
    const falha = vivo ? Math.min(1, forca) * suave(t / .04) * (1 - suave((t - .1) / .36)) : 0, passo = Math.floor(t / .045);
    const desvio = qy => { if (falha < .01) return 0; const s = seed(Math.floor(qy / 4.5) * 7 + passo * 31 + 5); return s > .58 ? (s - .79) * 34 * falha : 0; };
    const ponto = (sen, cosseno, lon) => { const l = lon - lon0, c = cosseno * Math.cos(l); return [cx + R * cosseno * Math.sin(l), cy - R * (ci * sen - si * c), si * sen + ci * c]; };

    // Painel escuro com malha de leitura.
    const fundo = g.createRadialGradient(cx, cy, 2, cx, cy, largo ? 120 : 52);
    fundo.addColorStop(0, cor(mix(tons.fundo, tons.breu, .35))); fundo.addColorStop(.55, cor(mix(tons.fundo, tons.breu, .5))); fundo.addColorStop(1, cor(tons.breu));
    g.fillStyle = fundo; g.fillRect(0, 0, w, h);

    if (largo) {
      // Chão com ondas do projetor e régua de leitura ao lado do globo.
      for (const [q, a] of [[25, .3], [37, .17], [52, .09]]) { g.beginPath(); g.ellipse(cx, 68, q, q * .2, 0, 0, tau); g.strokeStyle = cor(tons.vivo, a); g.lineWidth = .6; g.stroke(); }
      const rx = cx - R - 13.5, alto = cy - R * ci, baixo = cy + R * ci;
      for (let n = 0; n <= 20; n++) { const yy = baixo + (alto - baixo) * n / 20, a = cota > 0 && n / 20 <= cota + 1e-6; g.fillStyle = cor(a ? tons.vivo : tons.luz, a ? .95 : .2); g.fillRect(rx - (n % 5 ? 2.6 : 5), yy - .35, n % 5 ? 2.6 : 5, .7); }
      if (cota > 0) { const yy = baixo + (alto - baixo) * cota; g.fillStyle = cor(tons.luz); g.beginPath(); g.moveTo(rx + 2, yy); g.lineTo(rx + 5.6, yy - 2.1); g.lineTo(rx + 5.6, yy + 2.1); g.closePath(); g.fill(); g.setLineDash([1.4, 1.6]); g.beginPath(); g.moveTo(rx + 7, yy); g.lineTo(cx - R * Math.sqrt(Math.max(0, 1 - Math.pow(2 * cota - 1, 2))) - 1.5, yy); g.strokeStyle = cor(tons.vivo, .6); g.lineWidth = .6; g.stroke(); g.setLineDash([]); }
      for (let n = 0; n < 7; n++) { const yy = 14 + n * 5.4, l = 5 + 11 * seed(n + 41) * (1 + (vivo ? .5 * forca * Math.sin(9 * t + n * 1.9) * Math.exp(-1.3 * t) * fim : 0)); g.fillStyle = cor(tons.vivo, .16); g.fillRect(212, yy, 16, 1.5); g.fillStyle = cor(n % 3 ? tons.vivo : tons.extra, .8); g.fillRect(212, yy, Math.min(16, l), 1.5); }
    }

    // Projetor: base, lente e cone de luz.
    const by = largo ? 68 : h - 4.5, bx = cx, br = largo ? 17 : 15;
    g.save(); g.globalCompositeOperation = 'lighter';
    const cone = grad(g, 0, by, 0, cy, cor(tons.vivo, .34), cor(tons.vivo, .1), cor(tons.vivo, 0));
    g.beginPath(); g.moveTo(bx - 5, by); g.lineTo(bx - R * .98, cy); g.lineTo(bx + R * .98, cy); g.lineTo(bx + 5, by); g.closePath(); g.fillStyle = cone; g.fill();
    g.restore();
    g.beginPath(); g.ellipse(bx, by, br, br * .2, 0, 0, tau); g.fillStyle = cor(mix(tons.breu, tons.fundo, .6)); g.fill(); g.strokeStyle = cor(tons.vivo, .75); g.lineWidth = .8; g.stroke();
    g.save(); g.globalCompositeOperation = 'lighter'; g.translate(bx, by); g.scale(1, .3); halo(g, 0, 0, br * 1.25, tons.vivo, .9); g.restore(); g.beginPath(); g.ellipse(bx, by - .2, br * .42, br * .075, 0, 0, tau); g.fillStyle = cor(tons.luz, .92); g.fill();

    // Corpo aceso: calota da esfera abaixo do anel. A área acesa é a própria cota.
    const zk = 2 * cota - 1, rk = Math.sqrt(Math.max(0, 1 - zk * zk)), ya = cy - R * ci * zk;
    g.beginPath(); g.arc(cx, cy, R, 0, tau); g.fillStyle = cor(tons.vivo, .05); g.fill();
    if (cota > 0) {
      const limbo = Math.acos(Math.max(-1, Math.min(1, -zk / Math.max(1e-6, rk) * si / ci)));
      g.save(); g.beginPath();
      for (let n = 0; n <= 40; n++) { const s = n < 20 ? -1 : 1; const a = s * (limbo + (Math.PI - limbo) * (1 - Math.abs(n / 20 - 1))); g.lineTo(cx + R * rk * Math.sin(a), ya + R * rk * si * Math.cos(a)); }
      const a1 = Math.atan2(ya + R * rk * si * Math.cos(limbo) - cy, R * rk * Math.sin(limbo)), a0 = Math.PI - a1;
      g.arc(cx, cy, R, a1, a0 < a1 ? a0 + tau : a0); g.closePath();
      const corpo = g.createRadialGradient(cx, cy, R * .3, cx, cy, R); corpo.addColorStop(0, cor(tons.vivo, .1)); corpo.addColorStop(.7, cor(tons.vivo, .2)); corpo.addColorStop(1, cor(tons.vivo, .5));
      g.fillStyle = corpo; g.fill(); g.restore();
    }

    // Meridianos e paralelos, com o lado de trás mais fraco.
    const varre = vivo ? -1.25 + 2.7 * suave((t - .08) / 1.15) : -9;
    const aceso = sen => cota >= 1 ? 1 : cota <= 0 ? 0 : limit((zk - sen) / .09 + .5);
    g.lineCap = 'round'; g.lineWidth = .5;
    const traco = (pts, forte) => {
      for (const lado of [-1, 1]) for (const luz of [0, 1]) {
        g.beginPath(); let aberto = false;
        for (const p of pts) { const ok = (p[2] >= 0 ? 1 : -1) === lado && (p[3] <= zk ? 1 : 0) === luz; if (ok) { const d = desvio(p[1]); aberto ? g.lineTo(p[0] + d, p[1]) : g.moveTo(p[0] + d, p[1]); } aberto = ok; }
        g.strokeStyle = cor(luz ? tons.vivo : tons.luz, forte * (lado > 0 ? (luz ? .62 : .17) : (luz ? .2 : .06))); g.stroke();
      }
    };
    for (let n = 0; n < 6; n++) { const l = n * 30 * grau, pts = []; for (let m = 0; m <= 72; m++) { const a = m / 72 * tau; const p = ponto(Math.sin(a), Math.cos(a), l); p.push(Math.sin(a)); pts.push(p); } traco(pts, 1); }
    for (const la of [-60, -30, 0, 30, 60]) { const pts = [], s = Math.sin(la * grau), c = Math.cos(la * grau); for (let m = 0; m <= 72; m++) { const p = ponto(s, c, m / 72 * tau); p.push(s); pts.push(p); } traco(pts, 1); }

    // Continentes em pontos.
    const ld = largo ? .62 : .72;
    for (const lado of [-1, 1]) for (const [s, c, l] of TERRA) {
      const p = ponto(s, c, l); if ((p[2] >= 0 ? 1 : -1) !== lado) continue;
      const a = aceso(s), brilho = vivo ? 1.2 * forca * Math.exp(-Math.pow((s - varre) / .16, 2)) * fim : 0, z = Math.abs(p[2]), r = ld * (.6 + .4 * z);
      const alfa = lado < 0 ? .06 + .2 * a : (.17 + .16 * z) * (1 - a) + (.72 + .28 * z) * a + brilho * .5; if (alfa < .02) continue;
      g.fillStyle = cor(mix(a > 0 ? mix(tons.luz, tons.vivo, .28) : tons.luz, branco, limit(brilho)), alfa); g.fillRect(p[0] + desvio(p[1]) - r, p[1] - r, 2 * r, 2 * r);
    }

    // Cidades e rotas: um pulso percorre cada arco acima da superfície.
    const cl = Math.cos(lon0), sl = Math.sin(lon0);
    const vetor = v => { const a = v[0] * cl - v[2] * sl, c = v[0] * sl + v[2] * cl; return [cx + R * a, cy - R * (ci * v[1] - si * c), si * v[1] + ci * c]; };
    g.save(); g.globalCompositeOperation = 'lighter';
    for (const v of CIDADES) { const p = vetor(v); if (p[2] < .05) continue; const a = (.25 + .75 * aceso(v[1])) * Math.min(1, p[2] * 3); halo(g, p[0], p[1], 3.1, tons.extra, .8 * a); dot(g, p[0], p[1], .62, cor(branco, a)); }
    if (vivo) ROTAS.forEach(([a, b], n) => {
      const u = (t - .2 - n * .085) / 1.02; if (u <= 0 || u >= 1) return;
      const A = CIDADES[a], B = CIDADES[b], ang = Math.acos(Math.max(-1, Math.min(1, A[0] * B[0] + A[1] * B[1] + A[2] * B[2]))), sa = Math.sin(ang) || 1;
      const lugar = f => { const p = Math.sin((1 - f) * ang) / sa, q = Math.sin(f * ang) / sa, alto = 1 + .2 * ang * Math.sin(Math.PI * f) * .8; return vetor([(A[0] * p + B[0] * q) * alto, (A[1] * p + B[1] * q) * alto, (A[2] * p + B[2] * q) * alto]); };
      const cabeca = suave(limit(u * 1.45)), cauda = suave(limit((u - .32) * 1.47)), alfa = Math.min(1, forca) * fim; let antes = null;
      for (let m = 0; m <= 16; m++) { const f = cauda + (cabeca - cauda) * m / 16, p = lugar(f); if (antes && p[2] > -.05) { g.beginPath(); g.moveTo(antes[0], antes[1]); g.lineTo(p[0], p[1]); g.strokeStyle = cor(mix(tons.extra, branco, m / 24), alfa * (.12 + .88 * m / 16)); g.lineWidth = .55 + .6 * m / 16; g.stroke(); } antes = p; }
      if (cabeca < 1 && antes[2] > -.05) { halo(g, antes[0], antes[1], 4, tons.extra, alfa); dot(g, antes[0], antes[1], .8, cor(branco, alfa)); }
    });
    g.restore();

    // Borda da esfera, mais forte na parte acesa.
    g.beginPath(); g.arc(cx, cy, R, 0, tau); g.setLineDash([2.2, 1.9]); g.strokeStyle = cor(tons.luz, .5); g.lineWidth = .75; g.stroke(); g.setLineDash([]);
    if (cota > 0) {
      g.save(); if (cota < 1) { g.beginPath(); g.rect(0, ya, w, h); g.clip(); }
      g.globalCompositeOperation = 'lighter';
      for (const [l, a] of [[5, .12], [2.6, .24], [1, .95]]) { g.beginPath(); g.arc(cx, cy, R, 0, tau); g.strokeStyle = cor(l === 1 ? tons.luz : tons.vivo, a); g.lineWidth = l; g.stroke(); }
      g.restore();
    }
    // Anel de leitura na altura da cota.
    const anel = (sen, a, l) => {
      const c = Math.sqrt(Math.max(0, 1 - sen * sen)), yy = cy - R * ci * sen;
      g.save(); g.globalCompositeOperation = 'lighter'; g.beginPath(); g.ellipse(cx, yy, R * c * 1.03 + .4, R * c * si + .25, 0, 0, tau);
      for (const [e, q] of [[4.2, .16], [2.2, .3], [.95, 1]]) { g.strokeStyle = cor(e < 1 ? tons.luz : tons.vivo, a * q); g.lineWidth = e * l; g.stroke(); }
      g.restore();
    };
    if (cota > 0 && cota < 1) anel(zk, 1, 1);
    if (vivo && varre > -1 && varre < 1) anel(varre, .6 * Math.min(1, forca) * fim, .8);

    if (!largo) {
      // Área calma atrás do logo, do prazo e da porcentagem.
      g.save(); g.translate(cx, cy + .5); g.scale(1, .86); const calma = g.createRadialGradient(0, 0, 4, 0, 0, 27); calma.addColorStop(0, cor(tons.breu, .66)); calma.addColorStop(.62, cor(tons.breu, .5)); calma.addColorStop(1, cor(tons.breu, 0)); g.fillStyle = calma; g.beginPath(); g.arc(0, 0, 27, 0, tau); g.fill(); g.restore();
    }
    // Mira do painel.
    const canto = (a, b, sx, sy) => { g.beginPath(); g.moveTo(a, b + sy * 6); g.lineTo(a, b); g.lineTo(a + sx * 6, b); g.stroke(); };
    g.strokeStyle = cor(tons.vivo, .8); g.lineWidth = .8;
    if (!largo) {
      g.beginPath(); g.moveTo(13.4, .5); g.lineTo(w - .5, .5); g.lineTo(w - .5, h - 13.4); g.lineTo(w - 13.4, h - .5); g.lineTo(.5, h - .5); g.lineTo(.5, 13.4); g.closePath(); g.strokeStyle = cor(tons.vivo, .55); g.lineWidth = 1; g.stroke();
      g.strokeStyle = cor(tons.luz, .9); g.lineWidth = 1; canto(w - 3.4, 3.4, -1, 1); canto(3.4, h - 3.4, 1, -1);
    }

    // Varredura fina de tela.
    g.fillStyle = 'rgba(0,0,0,.13)'; for (let q = 0; q < h; q += 2.5) g.fillRect(0, q, w, .9);
  }

  // Chip: 32 contatos em volta do processador acendem em sentido horário até k. O toque dispara dados pelas trilhas e abre o miolo em camadas.
  function chip(g, w, h, i, k, t, x, y, power) {
    const largo = w > 100, cota = limit(k), branco = [255, 255, 255];
    const paletas = [
      { luz: [255, 240, 214], vivo: [255, 142, 58], fora: [232, 66, 34], placa: [[44, 18, 20], [20, 8, 12]], trilha: [150, 74, 52], tampa: [[74, 60, 62], [38, 30, 34], [17, 13, 17]], metal: [226, 176, 122], extra: [255, 74, 120] },
      { luz: [226, 246, 255], vivo: [70, 178, 255], fora: [48, 88, 246], placa: [[13, 27, 62], [5, 11, 30]], trilha: [58, 98, 176], tampa: [[58, 68, 94], [28, 35, 54], [12, 16, 28]], metal: [178, 196, 226], extra: [146, 112, 255] },
      { luz: [230, 255, 238], vivo: [58, 236, 158], fora: [8, 164, 126], placa: [[8, 46, 42], [3, 19, 22]], trilha: [38, 124, 104], tampa: [[54, 78, 76], [26, 42, 42], [10, 20, 22]], metal: [186, 214, 188], extra: [176, 255, 84] }
    ];
    const tons = paletas[i] || paletas[0];
    const px = Number.isFinite(x) ? limit(x) : .5, py = Number.isFinite(y) ? limit(y) : .5;
    const vivo = power > 0 && t > 0 && t < 2.4, forca = vivo ? Math.min(1.3, power) : 0, fim = vivo ? 1 - suave((t - 1.72) / .64) : 0;
    const S = 25.6, PINOS = 32, POR = 8, passo = (2 * S - 10) / (POR - 1);
    // Lugar de cada contato no plano da placa. A contagem começa no alto e segue o relógio.
    const inicio = largo ? 0 : 4;
    const pino = n => { const m = (n + inicio) % PINOS, lado = Math.floor(m / POR), q = -S + 5 + (m % POR) * passo; return lado === 0 ? [q, -S, 0, -1] : lado === 1 ? [S, q, 1, 0] : lado === 2 ? [-q, S, 0, 1] : [-S, -q, -1, 0]; };
    const carga = n => limit(cota * PINOS - n);
    const pulso = vivo ? Math.min(1, forca) * suave((t - .28) / .2) * Math.exp(-1.7 * Math.max(0, t - .5)) * fim : 0;
    // Onda que corre pelos contatos acesos, do alto até a cota.
    const onda = n => { if (!vivo) return 0; let v = 0; for (let m = 0; m < 3; m++) { const f = (t - .02 - m * .44) / .62 * (PINOS + 4) - 2; v += Math.exp(-Math.pow((n - f) / 2.5, 2)); } return Math.min(1, v) * Math.min(1, forca) * fim; };

    g.fillStyle = grad(g, 0, 0, w, h, cor(tons.placa[0]), cor(mix(tons.placa[0], tons.placa[1], .6)), cor(tons.placa[1])); g.fillRect(0, 0, w, h);
    const ox = largo ? 172 : w / 2, oy = largo ? 33 : h / 2, e = largo ? .66 : 1;
    // No cartão, a mesma placa aparece em perspectiva isométrica.
    const plano = (dz = 0) => largo ? g.transform(e, e * .5, -e, e * .5, ox, oy - dz) : g.translate(ox, oy);

    g.save(); plano(); g.lineCap = 'round'; g.lineJoin = 'round';
    // Trilhas: cada contato sai reto, dobra a 45 graus e segue até a borda.
    const caminhos = [];
    for (let n = 0; n < PINOS; n++) {
      const [a, b, dx, dy] = pino(n), c = dx ? b : a, abre = Math.sign(c) * (Math.abs(c) > 14 ? 1 : Math.abs(c) > 7 ? .6 : .25) * (largo ? 9 : 3.2);
      const r1 = 5.5 + (largo ? 2.2 * (4 - Math.floor(Math.abs(c) / 6.2)) : 0), r2 = r1 + Math.abs(abre), esquerda = dx < 0 || dy > 0, r3 = largo ? r2 + (esquerda ? 12 + 15 * seed(n + 11) : 26 + 40 * seed(n + 11)) : r2 + 12;
      const em = (r, l) => dx ? [a + dx * r, b + l] : [a + l, b + dy * r];
      let r = r3;
      // A ponta da trilha recua quando chegaria ao rótulo do cartão.
      if (largo) while (r > r2 + 1) { const p = em(r, abre), X = ox + (p[0] - p[1]) * e, Y = oy + (p[0] + p[1]) * e * .5; if (X > 118 || Y < 38) break; r -= 1; }
      caminhos.push([em(3, 0), em(r1, 0), em(r2, abre), em(r, abre)]);
    }
    const linha = c => { g.beginPath(); c.forEach((p, m) => m ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); };
    g.lineWidth = 1.5; g.strokeStyle = cor(tons.trilha, .5); for (const c of caminhos) { linha(c); g.stroke(); }
    if (largo) for (const c of caminhos) { const p = c[3]; dot(g, p[0], p[1], 1.9, cor(tons.trilha, .75)); dot(g, p[0], p[1], .9, cor(tons.placa[1])); }
    g.save(); g.globalCompositeOperation = 'lighter';
    caminhos.forEach((c, n) => { const a = carga(n); if (!a) return; linha(c); g.strokeStyle = cor(tons.vivo, .16 * a); g.lineWidth = 3.4; g.stroke(); g.strokeStyle = cor(tons.vivo, (.62 + .3 * onda(n)) * a); g.lineWidth = 1.15; g.stroke(); });
    g.restore();
    // Dados chegando pelas trilhas acesas.
    if (vivo) {
      g.save(); g.globalCompositeOperation = 'lighter';
      caminhos.forEach((c, n) => {
        if (carga(n) < .5) return;
        for (let m = 0; m < 2; m++) {
          const u = (t - .01 - .3 * seed(n * 3 + m + 71) - m * .62) / .56; if (u <= 0 || u >= 1) continue;
          const trechos = [], v = [...c].reverse(); let total = 0; for (let q = 1; q < v.length; q++) { const d = Math.hypot(v[q][0] - v[q - 1][0], v[q][1] - v[q - 1][1]); trechos.push(d); total += d; }
          const em = f => { let s = limit(f) * total, q = 0; while (q < trechos.length - 1 && s > trechos[q]) { s -= trechos[q]; q++; } const r = trechos[q] ? s / trechos[q] : 0; return [v[q][0] + (v[q + 1][0] - v[q][0]) * r, v[q][1] + (v[q + 1][1] - v[q][1]) * r]; };
          const f = u * u * (2 - u), alfa = Math.min(1, forca) * Math.min(1, 8 * u) * fim, p = em(f), q = em(Math.max(0, f - .22));
          g.beginPath(); g.moveTo(q[0], q[1]); g.lineTo(p[0], p[1]); g.strokeStyle = cor(tons.luz, .75 * alfa); g.lineWidth = 1.3; g.stroke(); halo(g, p[0], p[1], largo ? 5 : 3.4, tons.vivo, alfa); dot(g, p[0], p[1], 1.05, cor(branco, alfa));
        }
      });
      g.restore();
    }
    // Luz do processador sobre a placa.
    g.save(); g.globalCompositeOperation = 'lighter'; halo(g, 0, 0, S * 1.9, tons.fora, .16 + .34 * cota + .3 * pulso); g.restore();

    // Contatos metálicos.
    for (let n = 0; n < PINOS; n++) {
      const [a, b, dx, dy] = pino(n), c = carga(n), o = onda(n), l = 4.4, larg = 3.1;
      g.fillStyle = cor(mix(tons.metal, tons.placa[1], .52)); g.fillRect(dx ? (dx > 0 ? a - .6 : a - l + .6) : a - larg / 2, dy ? (dy > 0 ? b - .6 : b - l + .6) : b - larg / 2, dx ? l : larg, dy ? l : larg);
      if (c > 0) {
        const cx = a + dx * (l / 2 - .6), cy = b + dy * (l / 2 - .6);
        g.save(); g.globalCompositeOperation = 'lighter'; halo(g, cx, cy, 4.6 + 2.4 * o, tons.vivo, (.6 + .4 * o) * c); g.restore();
        const lc = larg * c; g.fillStyle = cor(mix(mix(tons.vivo, tons.luz, .5), branco, .7 * o)); g.fillRect(dx ? (dx > 0 ? a - .6 : a - l + .6) : a - larg / 2, dy ? (dy > 0 ? b - .6 : b - l + .6) : b - larg / 2, dx ? l : lc, dy ? l : lc);
      }
    }
    g.restore();

    // Mosaico do miolo, como a foto de um processador real.
    const miolo = (lado, a, ganho) => {
      const m = 6, q = 2 * lado / m;
      for (let u = 0; u < m; u++) for (let v = 0; v < m; v++) {
        const s = seed(u * 13 + v * 29 + 7), d = Math.hypot(u - 2.5, v - 2.5), vib = vivo ? forca * Math.exp(-Math.pow(d - 5.4 * (t - .45) * 1.6, 2) / 1.2) * fim : 0, c = s > .8 ? tons.extra : s > .45 ? tons.vivo : tons.fora;
        g.fillStyle = cor(mix(c, branco, limit(.55 * vib)), a * (.32 + .5 * seed(u * 7 + v * 5 + 3) + .5 * vib) * ganho); const x0 = -lado + u * q, y0 = -lado + v * q; g.fillRect(x0 + .35, y0 + .35, q - .7, q - .7);
        g.fillStyle = cor(tons.placa[1], a * .4); if (s < .5) for (let z = 1; z < 3; z++) g.fillRect(x0 + .35, y0 + q * z / 3 - .2, q - .7, .4); else g.fillRect(x0 + q / 2 - .2, y0 + .35, .4, q - .7);
      }
    };
    const caixa = (lado, r) => { g.beginPath(); g.roundRect(-lado, -lado, 2 * lado, 2 * lado, r); };
    // Filete contínuo em volta da tampa: a mesma cota, sem degraus.
    const filete = (lado, r) => {
      const total = 8 * lado, vai = cota * total, pts = []; const cantos = largo ? [[-lado, -lado], [lado, -lado], [lado, lado], [-lado, lado], [-lado, -lado]] : [[0, -lado], [lado, -lado], [lado, lado], [-lado, lado], [-lado, -lado], [0, -lado]];
      caixa(lado, r); g.strokeStyle = cor(tons.luz, .13); g.lineWidth = .8; g.stroke(); if (!cota) return;
      let resta = vai; pts.push(cantos[0]); for (let m = 1; m < cantos.length && resta > 0; m++) { const a = cantos[m - 1], b = cantos[m], d = Math.hypot(b[0] - a[0], b[1] - a[1]), q = Math.min(1, resta / d); pts.push([a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q]); resta -= d; }
      g.save(); g.lineJoin = 'round'; g.globalCompositeOperation = 'lighter'; for (const [l, a] of [[4, .16], [2, .34], [1, 1]]) { g.beginPath(); pts.forEach((p, m) => m ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.strokeStyle = cor(l === 1 ? mix(tons.vivo, tons.luz, .55) : tons.vivo, a * (1 + .4 * pulso)); g.lineWidth = l; g.stroke(); } g.restore();
    };

    if (!largo) {
      g.save(); g.translate(ox, oy);
      g.save(); g.shadowColor = 'rgba(0,0,0,.55)'; g.shadowBlur = 5; g.shadowOffsetY = 2; caixa(S, 4.5); g.fillStyle = cor(tons.tampa[1]); g.fill(); g.restore();
      caixa(S, 4.5); g.fillStyle = grad(g, -S, -S, S, S, cor(tons.tampa[0]), cor(tons.tampa[1]), cor(tons.tampa[2])); g.fill();
      filete(S - 1.6, 3.4);
      caixa(S - 3.6, 2.6); g.fillStyle = grad(g, -S, -S, S * .7, S, cor(mix(tons.tampa[1], tons.tampa[0], .35)), cor(tons.tampa[2])); g.fill(); g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = .6; g.stroke();
      g.save(); caixa(S - 4, 2.4); g.clip(); miolo(S - 5, .1 + .34 * pulso, 1);
      const brilho = grad(g, -S, -S, S * .5, S * .3, 'rgba(255,255,255,.13)', 'rgba(255,255,255,.03)', 'rgba(255,255,255,0)'); g.fillStyle = brilho; g.beginPath(); g.moveTo(-S, -S); g.lineTo(S * .55, -S); g.lineTo(-S * .2, S); g.lineTo(-S, S); g.closePath(); g.fill(); g.restore();
      dot(g, -S + 7.2, S - 7.2, 1.1, cor(tons.metal, .7));
      g.restore();
    } else {
      // Camadas empilhadas: base, miolo e tampa. O toque separa as três e depois fecha.
      const abre = vivo ? Math.min(1, forca) * suave((t - .1) / .5) * (1 - suave((t - 1.45) / .72)) : 0;
      const laje = (lado, dz, esp, cima, r) => {
        const X = q => q[0] * e - q[1] * e, Y = q => (q[0] + q[1]) * e * .5, l = [-lado, lado], b = [lado, lado], d = [lado, -lado];
        g.beginPath(); g.moveTo(ox + X(l), oy + Y(l) - dz); g.lineTo(ox + X(b), oy + Y(b) - dz); g.lineTo(ox + X(b), oy + Y(b) - dz + esp); g.lineTo(ox + X(l), oy + Y(l) - dz + esp); g.closePath(); g.fillStyle = cor(mix(cima, [0, 0, 0], .42)); g.fill();
        g.beginPath(); g.moveTo(ox + X(d), oy + Y(d) - dz); g.lineTo(ox + X(b), oy + Y(b) - dz); g.lineTo(ox + X(b), oy + Y(b) - dz + esp); g.lineTo(ox + X(d), oy + Y(d) - dz + esp); g.closePath(); g.fillStyle = cor(mix(cima, [0, 0, 0], .62)); g.fill();
        g.save(); plano(dz); caixa(lado, r); g.fillStyle = grad(g, -lado, -lado, lado, lado, cor(mix(cima, branco, .16)), cor(cima), cor(mix(cima, [0, 0, 0], .35))); g.fill();
      };
      laje(S, 3, 3, tons.tampa[1], 1.5); filete(S - 1.8, 1); g.restore();
      laje(S * .66, 5 + 3.6 * abre, 2, mix(tons.tampa[2], tons.fora, .3), .8); g.save(); g.globalCompositeOperation = 'lighter'; miolo(S * .6, .8, .45 + .4 * cota + .4 * pulso); g.restore(); g.restore();
      if (abre > .01) { g.save(); g.globalCompositeOperation = 'lighter'; halo(g, ox, oy - 5 - 3 * abre, 26, tons.vivo, .5 * abre); g.restore(); }
      g.save(); g.globalAlpha = 1; laje(S * .8, 8.5 + 9.6 * abre, 2.2, tons.tampa[0], 1.6);
      caixa(S * .8 - 1.2, 1.2); g.strokeStyle = cor(tons.luz, .28); g.lineWidth = .7; g.stroke(); caixa(S * .42, 1); g.fillStyle = cor(tons.placa[1], .75); g.fill(); g.strokeStyle = cor(tons.vivo, .4 + .6 * cota); g.lineWidth = .9; g.stroke();
      g.save(); g.globalCompositeOperation = 'lighter'; caixa(S * .42, 1); g.clip(); miolo(S * .4, .75, .25 + .6 * cota + .3 * pulso); g.restore(); g.restore(); g.restore();
    }
  }

  // Escudo: campo de força em placas hexagonais, aceso de baixo para cima até k. O toque é um impacto, e a onda percorre as placas.
  function escudo(g, w, h, i, k, t, x, y, power) {
    const largo = w > 100, cota = limit(k), branco = [255, 255, 255], raiz = Math.sqrt(3);
    const paletas = [
      { luz: [255, 238, 208], vivo: [255, 146, 52], extra: [255, 62, 108], fundo: [[70, 24, 40], [28, 10, 24], [12, 5, 13]], casco: [214, 170, 150], solo: [[74, 34, 48], [24, 10, 22]] },
      { luz: [222, 244, 255], vivo: [56, 164, 255], extra: [122, 92, 255], fundo: [[22, 42, 104], [9, 17, 48], [4, 7, 22]], casco: [160, 186, 224], solo: [[34, 50, 98], [8, 13, 34]] },
      { luz: [226, 255, 236], vivo: [40, 232, 142], extra: [20, 206, 214], fundo: [[6, 66, 66], [3, 28, 34], [1, 11, 16]], casco: [156, 206, 190], solo: [[12, 66, 64], [2, 18, 23]] }
    ];
    const tons = paletas[i] || paletas[0];
    const px = Number.isFinite(x) ? limit(x) : .5, py = Number.isFinite(y) ? limit(y) : .5;
    const vivo = power > 0 && t > 0 && t < 2.4, forca = vivo ? Math.min(1.3, power) : 0, fim = vivo ? 1 - suave((t - 1.75) / .62) : 0;
    const hexa = (cx, cy, r, vira = 0) => { g.beginPath(); for (let n = 0; n < 6; n++) { const a = vira + n * tau / 6; g.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); } g.closePath(); };
    const tom = u => mix(tons.vivo, tons.extra, limit(u));

    if (!largo) {
      const cx = w / 2, cy = h / 2, R = 38.3, d = 7.95, s = d / raiz, N = 4;
      // Impacto preso ao interior do hexágono.
      let ix = px * w - cx, iy = py * h - cy; const longe = Math.max(Math.abs(iy) / 29, (Math.abs(ix) * raiz / 2 + Math.abs(iy) / 2) / 29); if (longe > 1) { ix /= longe; iy /= longe; }
      const batidas = vivo ? [[ix, iy, 0, 1], [-ix * .6 + 9, -iy * .5 - 12, .5, .62], [ix * .3 - 15, iy * .4 + 13, .92, .45]] : [];
      const onda = (qx, qy) => { let v = 0; for (const [bx, by, ini, peso] of batidas) { const u = t - ini; if (u <= 0) continue; const r = 78 * u * (1 - .16 * u), q = Math.hypot(qx - bx, qy - by); v += peso * Math.exp(-Math.pow((q - r) / 6.2, 2)) * Math.exp(-1.15 * u) + peso * .8 * Math.exp(-q * q / 60) * Math.exp(-7 * u); } return v * forca * fim; };
      hexa(cx, cy, R); const fundo = g.createRadialGradient(cx, cy, 6, cx, cy, R); fundo.addColorStop(0, cor(tons.fundo[2])); fundo.addColorStop(.55, cor(tons.fundo[1])); fundo.addColorStop(1, cor(tons.fundo[0])); g.fillStyle = fundo; g.fill();
      g.save(); hexa(cx, cy, R - 1); g.clip();
      const alto = -N * d * raiz / 2 - s, baixo = -alto, nivel = baixo + (alto - baixo) * cota;
      if (cota > 0) { g.save(); g.globalCompositeOperation = 'lighter'; const f = g.createLinearGradient(0, cy + baixo, 0, cy + nivel); f.addColorStop(0, cor(tons.extra, .3)); f.addColorStop(1, cor(tons.vivo, .12)); g.fillStyle = f; g.fillRect(0, cy + nivel, w, h); g.restore(); }
      for (let r = -N; r <= N; r++) for (let q = -N; q <= N; q++) {
        if (Math.abs(q + r) > N) continue;
        const hx = d * (q + r / 2), hy = d * raiz / 2 * r, longe = Math.hypot(hx, hy) / (N * d), v = onda(hx, hy), aceso = cota >= 1 ? 1 : cota <= 0 ? 0 : limit((hy + s - nivel) / (2 * s));
        const calma = 1 - .7 * Math.exp(-Math.pow(hx / 19, 4) - Math.pow(hy / 15, 4)), borda = .3 + .7 * Math.pow(longe, 1.6), fuga = 1 + .11 * Math.min(1, v), qx = cx + hx * (1 + .035 * v), qy = cy + hy * (1 + .035 * v), c = tom(.5 + .5 * hy / baixo);
        hexa(qx, qy, (s - .5) * fuga, tau / 12);
        if (aceso > 0) { g.fillStyle = cor(mix(c, branco, limit(.62 * v)), limit((.24 + .62 * borda) * calma + .5 * v) * aceso); g.fill(); }
        g.strokeStyle = cor(mix(aceso > .5 ? mix(c, tons.luz, .45) : tons.casco, branco, limit(v)), limit((aceso > .5 ? .3 + .55 * borda : .17) * calma + .55 * v)); g.lineWidth = .55; g.stroke();
      }
      // Reflexo de vidro curvo.
      const vidro = g.createLinearGradient(cx - 20, 0, cx + 6, h * .62); vidro.addColorStop(0, 'rgba(255,255,255,.17)'); vidro.addColorStop(.55, 'rgba(255,255,255,.04)'); vidro.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = vidro; g.beginPath(); g.ellipse(cx - 6, cy - 34, 46, 27, -.12, 0, tau); g.fill();
      // Descanso do texto.
      g.save(); g.translate(cx, cy + .5); g.scale(1, .74); const calma = g.createRadialGradient(0, 0, 6, 0, 0, 30); calma.addColorStop(0, cor(tons.fundo[2], .7)); calma.addColorStop(.6, cor(tons.fundo[2], .5)); calma.addColorStop(1, cor(tons.fundo[2], 0)); g.fillStyle = calma; g.beginPath(); g.arc(0, 0, 30, 0, tau); g.fill(); g.restore();
      // Faíscas no ponto tocado.
      if (vivo) {
        g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
        for (const [bx, by, ini, peso] of batidas) {
          const u = (t - ini) / .42; if (u <= 0 || u >= 1) continue; const a = (1 - u) * peso * Math.min(1, forca);
          halo(g, cx + bx, cy + by, 6 + 13 * u, tons.luz, a * .9);
          for (let n = 0; n < 9; n++) { const ang = tau * (n / 9 + .06 * seed(n + 61 + ini * 100)), r0 = 3 + 17 * u * (.6 + .6 * seed(n + 91)), r1 = r0 + 4 * (1 - u); g.beginPath(); g.moveTo(cx + bx + Math.cos(ang) * r0, cy + by + Math.sin(ang) * r0); g.lineTo(cx + bx + Math.cos(ang) * r1, cy + by + Math.sin(ang) * r1); g.strokeStyle = cor(tons.luz, a); g.lineWidth = .9; g.stroke(); }
        }
        g.restore();
      }
      g.restore();
      // Aro do emissor: metal por fora, linha de energia por dentro até a cota.
      g.lineJoin = 'round'; hexa(cx, cy, R - .9); g.strokeStyle = cor(mix(tons.casco, tons.fundo[1], .48)); g.lineWidth = 1.9; g.stroke();
      hexa(cx, cy, R - 2.6); g.strokeStyle = cor(tons.casco, .22); g.lineWidth = .9; g.stroke();
      if (cota > 0) {
        g.save(); if (cota < 1) { g.beginPath(); g.rect(0, cy + (R - 2.6) * raiz / 2 * (1 - 2 * cota), w, h); g.clip(); } g.globalCompositeOperation = 'lighter'; const f = grad(g, 0, h, 0, 0, cor(tom(1)), cor(tom(.35)), cor(tom(0)));
        for (const [l, a] of [[5, .16], [2.6, .34]]) { hexa(cx, cy, R - 2.6); g.strokeStyle = f; g.globalAlpha = a; g.lineWidth = l; g.stroke(); }
        g.globalAlpha = 1; hexa(cx, cy, R - 2.6); g.strokeStyle = cor(tons.luz, .96); g.lineWidth = 1.05; g.stroke(); g.restore();
      }
      for (let n = 0; n < 6; n++) { const a = n * tau / 6, ex = cx + Math.cos(a) * (R - 2.6), ey = cy + Math.sin(a) * (R - 2.6), l = cota >= 1 || (cota > 0 && Math.sin(a) > 1.001 * (1 - 2 * cota) * raiz / 2) ? 1 : .25; g.save(); g.globalCompositeOperation = 'lighter'; halo(g, ex, ey, 5, tons.vivo, .7 * l); g.restore(); dot(g, ex, ey, 1.35, cor(mix(tons.fundo[1], tons.luz, l))); }
      return;
    }

    // Cartão: base em outro planeta, sob uma cúpula de placas. A área acesa da cúpula é a própria cota.
    const cx = 174, cy = 56.5, R = 45, el = 16 * Math.PI / 180, se = Math.sin(el), ce = Math.cos(el), chao = 50;
    const tela = (X, Y, Z, q = 1) => [cx + R * q * X, cy - R * q * (Y * ce - Z * se), Y * se + Z * ce];
    g.fillStyle = grad(g, 0, 0, 0, chao, cor(tons.fundo[2]), cor(tons.fundo[1]), cor(mix(tons.fundo[0], tons.fundo[1], .25))); g.fillRect(0, 0, w, h);
    for (let n = 0; n < 78; n++) { const sx = seed(n * 3 + 811) * w, sy = seed(n * 3 + 812) * chao; dot(g, sx, sy, .25 + .5 * Math.pow(seed(n * 3 + 813), 3), cor(tons.luz, .2 + .6 * seed(n * 3 + 814))); }
    // Planeta com anel.
    const plx = 116, ply = 20, plr = 9.5, plan = g.createRadialGradient(plx - 4, ply - 4, 1, plx, ply, plr); plan.addColorStop(0, cor(mix(tons.luz, tons.vivo, .35))); plan.addColorStop(.55, cor(mix(tons.vivo, tons.extra, .45))); plan.addColorStop(1, cor(mix(tons.extra, tons.fundo[2], .72)));
    const argola = (a0, a1) => { for (const [q, a, l] of [[1.55, .75, 1.3], [1.86, .4, .8]]) { g.beginPath(); g.ellipse(plx, ply, plr * q, plr * q * .27, -.32, a0, a1); g.strokeStyle = cor(mix(tons.luz, tons.vivo, .3), a); g.lineWidth = l; g.stroke(); } };
    halo(g, plx, ply, 21, tons.extra, .3); argola(Math.PI, tau); dot(g, plx, ply, plr, plan); argola(0, Math.PI);
    // Solo com crateras.
    g.fillStyle = grad(g, 0, chao, 0, h, cor(tons.solo[0]), cor(tons.solo[1])); g.beginPath(); g.moveTo(0, h); g.lineTo(0, chao + 4); g.bezierCurveTo(60, chao + 1, 120, chao - 2, 180, chao - 1); g.bezierCurveTo(205, chao, 220, chao + 1, w, chao + 3); g.lineTo(w, h); g.closePath(); g.fill();
    g.strokeStyle = cor(mix(tons.solo[0], tons.luz, .35), .7); g.lineWidth = .6; g.beginPath(); g.moveTo(0, chao + 4); g.bezierCurveTo(60, chao + 1, 120, chao - 2, 180, chao - 1); g.bezierCurveTo(205, chao, 220, chao + 1, w, chao + 3); g.stroke();
    for (const [a, b, r] of [[112, 63, 7], [96, 69, 4], [225, 60, 4.5], [106, 55, 2.6], [140, 71, 3]]) { g.beginPath(); g.ellipse(a, b, r, r * .3, 0, 0, tau); g.fillStyle = cor(tons.solo[1], .8); g.fill(); g.beginPath(); g.ellipse(a, b + r * .06, r, r * .3, 0, .15, Math.PI - .15); g.strokeStyle = cor(mix(tons.solo[0], tons.luz, .4), .6); g.lineWidth = .5; g.stroke(); }

    // Impactos: um na direção do toque e dois ecos.
    const alvo = (X, Y) => { const q = Math.hypot(X, Y); if (q > .93) { X *= .93 / q; Y *= .93 / q; } const Z = Math.sqrt(Math.max(0, 1 - X * X - Y * Y)); return [X, Y, Z]; };
    const golpes = vivo ? [[alvo((px * w - cx) / R, Math.max(.24, (cy - py * h) / R)), .2, 1], [alvo(-.5, .72), .66, .75], [alvo(.52, .52), 1.05, .6]] : [];
    const abalo = (X, Y, Z) => { let v = 0; for (const [p, ini, peso] of golpes) { const u = t - ini; if (u <= 0) continue; const ang = Math.acos(Math.max(-1, Math.min(1, X * p[0] + Y * p[1] + Z * p[2]))); v += peso * (Math.exp(-Math.pow((ang - 2.5 * u) / .2, 2)) * Math.exp(-1.3 * u) + .9 * Math.exp(-ang * ang / .05) * Math.exp(-6 * u)); } return v * forca * fim; };
    // Placas: malha hexagonal levada à cúpula por projeção de área igual.
    const d = .262, s = d / raiz, N = 6, placas = [], raio = Math.SQRT2, esfera = (u, v) => { let q = Math.hypot(u, v); const z = Math.min(raio, q); if (q < 1e-9) return [0, 1, 0]; const th = 2 * Math.asin(z / 2), m = Math.sin(th) / q; return [u * m, Math.cos(th), v * m]; };
    for (let r = -N; r <= N; r++) for (let q = -N; q <= N; q++) {
      const u = d * (q + r / 2), v = d * raiz / 2 * r; if (Math.hypot(u, v) > raio - s * .35) continue;
      const c = esfera(u, v), V = []; let mn = 9, mx = -9; for (let n = 0; n < 6; n++) { const a = tau / 12 + n * tau / 6, p = esfera(u + Math.cos(a) * s * .94, v + Math.sin(a) * s * .94); V.push(p); mn = Math.min(mn, p[1]); mx = Math.max(mx, p[1]); }
      placas.push([c, V, cota >= 1 ? 1 : cota <= 0 ? 0 : limit((cota - Math.max(0, mn)) / Math.max(.02, mx - Math.max(0, mn))), c[1] * se + c[2] * ce]);
    }
    const desenha = frente => {
      for (const [c, V, aceso, nz] of placas) {
        if ((nz >= 0) !== frente) continue;
        const v = abalo(...c), rim = Math.pow(1 - Math.abs(nz), 1.7), q = 1 - .045 * Math.min(1.2, v), tomada = tom(1 - c[1]);
        g.beginPath(); for (const p of V) { const e = tela(p[0], p[1], p[2], q); g.lineTo(e[0], e[1]); } g.closePath();
        if (aceso > 0) { g.fillStyle = cor(mix(tomada, branco, limit(.6 * v)), limit((frente ? .34 + .5 * rim : .2 + .2 * rim) + .5 * v) * aceso); g.fill(); }
        g.strokeStyle = cor(mix(aceso > .5 ? mix(tomada, tons.luz, .5) : tons.casco, branco, limit(v)), limit((aceso > .5 ? (frente ? .72 + .28 * rim : .3) : (frente ? .2 : .08)) + .5 * v)); g.lineWidth = frente ? .6 : .45; g.stroke();
      }
    };
    g.save(); g.globalCompositeOperation = 'lighter'; g.save(); g.translate(cx, cy + 1); g.scale(1, .3); halo(g, 0, 0, 62, tons.vivo, .2 + .4 * cota); g.restore(); g.restore();
    desenha(false);
    // Base: torre, módulos e luzes.
    const solo = cy + 3.5, casco = (a, b, l, al, r) => { g.beginPath(); g.roundRect(a, b - al, l, al, r); g.fillStyle = grad(g, a, 0, a + l, 0, cor(mix(tons.casco, branco, .35)), cor(tons.casco), cor(mix(tons.casco, tons.fundo[2], .62))); g.fill(); };
    const abobada = (a, b, r) => { g.beginPath(); g.arc(a, b, r, Math.PI, tau); g.closePath(); g.fillStyle = grad(g, a - r, 0, a + r, 0, cor(mix(tons.casco, branco, .4)), cor(tons.casco), cor(mix(tons.casco, tons.fundo[2], .66))); g.fill(); g.fillStyle = cor(tons.luz, .95); for (const q of [-.5, 0, .5]) g.fillRect(a + q * r - .5, b - r * .38, 1, 1.3); };
    g.beginPath(); g.ellipse(cx, solo + 1, 35, 7.6, 0, 0, tau); g.fillStyle = cor(mix(tons.solo[1], tons.fundo[2], .3), .85); g.fill();
    casco(cx - 27, solo + 1, 11, 5, 1.4); casco(cx + 17, solo + 1.4, 11, 6.5, 1.4); abobada(cx - 12, solo + 2, 6.8); abobada(cx + 12.4, solo + 2.6, 5.4);
    casco(cx - 3.2, solo + 1.6, 6.4, 24, 1.8); g.beginPath(); g.ellipse(cx, solo - 20, 7, 2.1, 0, 0, tau); g.fillStyle = grad(g, cx - 7, 0, cx + 7, 0, cor(mix(tons.casco, branco, .5)), cor(mix(tons.casco, tons.fundo[2], .5))); g.fill(); g.fillStyle = cor(tons.luz); g.fillRect(cx - 5, solo - 20.5, 10, .9);
    for (let n = 0; n < 6; n++) { g.fillStyle = cor(tons.luz, .9); g.fillRect(cx - 1.7, solo - 15 + n * 2.6, 1.3, 1.1); g.fillRect(cx + .5, solo - 15 + n * 2.6, 1.3, 1.1); }
    for (let n = 0; n < 3; n++) { g.fillStyle = cor(tons.luz, .85); g.fillRect(cx - 25.4 + n * 3, solo - 2, 1.5, 1.2); g.fillRect(cx + 18.8 + n * 3, solo - 2.6, 1.5, 1.2); }
    g.beginPath(); g.moveTo(cx, solo - 22); g.lineTo(cx, solo - 28); g.strokeStyle = cor(tons.casco); g.lineWidth = .7; g.stroke(); g.save(); g.globalCompositeOperation = 'lighter'; halo(g, cx, solo - 28.4, 5, tons.vivo, .9); g.restore(); dot(g, cx, solo - 28.4, .9, cor(branco));
    desenha(true);
    // Anel de emissores na base da cúpula.
    g.save(); g.globalCompositeOperation = 'lighter'; for (const [l, a] of [[4.5, .15], [2.2, .3], [.9, .95]]) { g.beginPath(); g.ellipse(cx, cy, R + .4, (R + .4) * se, 0, 0, tau); g.strokeStyle = cor(l < 1 ? tons.luz : tons.vivo, a * (cota > 0 ? 1 : .25)); g.lineWidth = l; g.stroke(); } g.restore();
    // Meteoros e clarões.
    if (vivo) {
      g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
      golpes.forEach(([p, ini, peso], n) => {
        const e = tela(...p), dir = [[.9, -.62], [-.86, -.7], [.72, -.9]][n], voo = (t - ini + .26) / .26, a = Math.min(1, forca) * peso;
        if (voo > 0 && voo < 1) { const l = 58 * (1 - voo), q = [e[0] + dir[0] * l, e[1] + dir[1] * l], r = [q[0] + dir[0] * 17, q[1] + dir[1] * 17]; g.strokeStyle = grad(g, q[0], q[1], r[0], r[1], cor(branco, a), cor(tons.vivo, .7 * a), cor(tons.extra, 0)); g.lineWidth = 1.7; g.beginPath(); g.moveTo(q[0], q[1]); g.lineTo(r[0], r[1]); g.stroke(); halo(g, q[0], q[1], 6, tons.luz, a); dot(g, q[0], q[1], 1.3, cor(branco, a)); }
        const u = (t - ini) / .5; if (u > 0 && u < 1) { const f = (1 - u) * a; halo(g, e[0], e[1], 7 + 17 * u, tons.luz, f); for (let m = 0; m < 10; m++) { const ang = tau * (m / 10 + .08 * seed(m + n * 17 + 5)), r0 = 3 + 16 * u * (.5 + .7 * seed(m + n * 11 + 3)); g.beginPath(); g.moveTo(e[0] + Math.cos(ang) * r0, e[1] + Math.sin(ang) * r0); g.lineTo(e[0] + Math.cos(ang) * (r0 + 4 * (1 - u)), e[1] + Math.sin(ang) * (r0 + 4 * (1 - u))); g.strokeStyle = cor(tons.luz, f); g.lineWidth = .9; g.stroke(); } }
      });
      g.restore();
    }
  }

  // Neon: avenida de uma cidade do futuro. A energia sobe pelos prédios até k, e o toque solta o trânsito de carros voadores.
  function neon(g, w, h, i, k, t, x, y, power) {
    const largo = w > 100, cota = limit(k), branco = [255, 255, 255];
    const paletas = [
      { luz: [255, 236, 204], vivo: [255, 136, 44], extra: [255, 44, 120], ceu: [[16, 5, 20], [58, 13, 44], [176, 50, 62]], predio: [[58, 21, 42], [20, 7, 20]], fora: [118, 62, 78] },
      { luz: [220, 246, 255], vivo: [46, 190, 255], extra: [156, 72, 255], ceu: [[5, 5, 26], [22, 18, 80], [70, 74, 206]], predio: [[24, 28, 76], [7, 8, 30]], fora: [74, 86, 150] },
      { luz: [228, 255, 226], vivo: [38, 240, 150], extra: [176, 255, 56], ceu: [[2, 11, 16], [4, 42, 46], [14, 128, 106]], predio: [[8, 48, 48], [2, 15, 19]], fora: [46, 112, 100] }
    ];
    const tons = paletas[i] || paletas[0];
    const px = Number.isFinite(x) ? limit(x) : .5, py = Number.isFinite(y) ? limit(y) : .5;
    const vivo = power > 0 && t > 0 && t < 2.4, forca = vivo ? Math.min(1.3, power) : 0, fim = vivo ? 1 - suave((t - 1.8) / .56) : 0;
    // Letreiro com mau contato: falha por um instante e volta.
    const falha = n => { if (!vivo) return 1; const u = (t - .06 - .7 * seed(n + 7)) / .5; return u <= 0 || u >= 1 ? 1 : 1 - Math.min(1, forca) * .85 * (.5 + .5 * Math.sin(u * 34 + n * 2)) * (1 - u); };
    const tubo = (pts, c, a = 1, l = 1) => { g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; g.lineJoin = 'round'; for (const [q, b] of [[4.6, .15], [2.3, .34], [.9, 1]]) { g.beginPath(); pts.forEach((p, n) => n ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.strokeStyle = cor(q < 1 ? mix(c, branco, .55) : c, limit(a * b)); g.lineWidth = q * l; g.stroke(); } g.restore(); };
    const poligono = pts => { g.beginPath(); pts.forEach((p, n) => n ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); };

    if (!largo) {
      const vx = w / 2, vy = 40, f = w / 2 + 1, chao = -.96, ny = h * (1 - cota), P = (X, Y, Z) => [vx + f * X / Z, vy - f * Y / Z];
      g.fillStyle = grad(g, 0, 0, 0, vy + 8, cor(tons.ceu[0]), cor(tons.ceu[1]), cor(tons.ceu[2])); g.fillRect(0, 0, w, h);
      for (let n = 0; n < 16; n++) dot(g, 14 + 42 * seed(n * 3 + 5), 2 + 20 * seed(n * 3 + 6), .3 + .35 * seed(n * 3 + 7), cor(tons.luz, .3 + .5 * seed(n * 3 + 8)));
      // Cada prédio: começo, fim, altura e lado. O desenho vai do fundo para a frente.
      const predios = [[4.4, 8, .95, -1], [4, 8, .8, 1], [2.75, 4, .62, -1], [2.55, 3.7, 1.2, 1], [1.92, 2.6, 1.16, -1], [1.86, 2.42, .6, 1], [1.4, 1.82, .7, -1], [1.32, 1.76, 1.6, 1], [.96, 1.3, 1.7, -1], [.96, 1.22, .66, 1]];
      const via = [P(-1, chao, 8), P(1, chao, 8), P(1, chao, .9), P(-1, chao, .9)];
      const cidade = aceso => {
        poligono(via); g.fillStyle = grad(g, 0, vy, 0, h, cor(aceso ? mix(tons.ceu[1], tons.vivo, .3) : tons.ceu[1]), cor(tons.predio[1])); g.fill();
        if (aceso) { g.save(); poligono(via); g.clip(); g.globalCompositeOperation = 'lighter'; for (const [a, c, b] of [[-.62, tons.extra, .8], [-.42, tons.extra, .5], [.42, tons.luz, .55], [.62, tons.vivo, .9], [-.95, tons.vivo, .5], [.95, tons.extra, .5]]) { const p = P(a, chao, 7), q = P(a, chao, .85); g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); g.strokeStyle = grad(g, p[0], p[1], q[0], q[1], cor(c, .15), cor(c, b)); g.lineWidth = 1.1; g.stroke(); } g.restore(); }
        predios.forEach(([z0, z1, topo, lado], n) => {
          const longe = limit((z0 - 1) / 3.4), base = mix(tons.predio[0], tons.ceu[2], .5 * longe), a = P(lado, topo, z0), b = P(lado, topo, z1), c = P(lado, chao, z1), d = P(lado, chao, z0), e = P(lado * 2.4, topo, z0), m = P(lado * 2.4, chao, z0);
          poligono([a, e, m, d]); g.fillStyle = grad(g, 0, a[1], 0, d[1], cor(mix(base, tons.predio[1], .35)), cor(tons.predio[1])); g.fill();
          poligono([a, b, c, d]); g.fillStyle = grad(g, a[0], 0, b[0], 0, cor(base), cor(mix(base, tons.predio[1], .7))); g.fill();
          if (z0 < 4) {
            const listas = [[], [], []], dy = z0 < 1.3 ? .148 : z0 < 1.8 ? .165 : .22, nc = z0 < 1.3 ? 3 : 2, dz = (z1 - z0) / nc;
            for (let Y = topo - .1, r = 0; Y > chao + .08; Y -= dy, r++) {
              for (let q = 0; q < nc; q++) { const s = seed(n * 97 + r * 13 + q * 5 + 3); if (s < .16) continue; const u = z0 + dz * (q + .22), v = z0 + dz * (q + .78); listas[s > .84 ? 2 : s > .5 ? 1 : 0].push([P(lado, Y, u), P(lado, Y, v), P(lado, Y - dy * .54, v), P(lado, Y - dy * .54, u)]); }
              for (let q = 0; q < 3; q++) { const s = seed(n * 71 + r * 17 + q * 7 + 1); if (s < .2) continue; const X = lado * (1.07 + q * .17), p = P(X, Y, z0), o = P(X + lado * .1, Y - dy * .5, z0); if (p[0] < -3 || p[0] > w + 3) break; listas[s > .84 ? 2 : s > .5 ? 1 : 0].push([p, [o[0], p[1]], o, [p[0], o[1]]]); }
            }
            listas.forEach((l, q) => { g.beginPath(); for (const p of l) { g.moveTo(p[0][0], p[0][1]); g.lineTo(p[1][0], p[1][1]); g.lineTo(p[2][0], p[2][1]); g.lineTo(p[3][0], p[3][1]); g.closePath(); } g.fillStyle = aceso ? cor([mix(tons.vivo, tons.luz, .3), tons.luz, tons.extra][q], .95 - .35 * longe) : cor(tons.fora, .42 - .2 * longe); g.fill(); });
          }
          // Quina de neon: o tubo que marca a altura da energia.
          const c0 = n % 4 < 2 ? tons.vivo : tons.extra;
          if (aceso) tubo([d, a, b], c0, (1 - .5 * longe) * falha(n), z0 < 1.8 ? 1 : .6); else { g.beginPath(); g.moveTo(d[0], d[1]); g.lineTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.strokeStyle = cor(tons.fora, .55); g.lineWidth = .7; g.stroke(); }
        });
        // Letreiros sobre a avenida.
        for (const [X, Y, Z, l, al, c, n] of [[-1, -.02, 1.36, .15, .56, tons.extra, 3], [1, .84, 1.3, -.16, .52, tons.vivo, 5]]) {
          const a = P(X, Y, Z), b = P(X + l, Y - al, Z), x0 = Math.min(a[0], b[0]), lg = Math.abs(b[0] - a[0]), at = b[1] - a[1], s = falha(n + 20);
          g.fillStyle = cor(tons.predio[1], .92); g.fillRect(x0, a[1], lg, at);
          if (aceso) { g.save(); g.globalCompositeOperation = 'lighter'; halo(g, x0 + lg / 2, a[1] + at / 2, at * .8, c, .6 * s); g.restore(); g.fillStyle = cor(c, .3 + .5 * s); g.fillRect(x0, a[1], lg, at); }
          g.fillStyle = aceso ? cor(branco, .25 + .75 * s) : cor(tons.fora, .7); for (let q = 0; q < 4; q++) { const yy = a[1] + 1 + q * (at - 1.2) / 4; g.fillRect(x0 + .9, yy, lg - 1.8, .8); g.fillRect(q % 2 ? x0 + .9 : x0 + lg - 1.7, yy, .8, (at - 1.2) / 4 - .6); }
          g.strokeStyle = aceso ? cor(mix(c, branco, .4)) : cor(tons.fora, .7); g.lineWidth = .7; g.strokeRect(x0, a[1], lg, at);
        }
      };
      cidade(false);
      if (cota > 0) {
        g.save(); g.beginPath(); g.rect(0, ny, w, h - ny); g.clip(); cidade(true);
        g.globalCompositeOperation = 'lighter'; g.save(); g.translate(vx, vy + 4); g.scale(1, .8); halo(g, 0, 0, 34, tons.extra, .26); g.restore();
        // Onda que sobe pelas janelas acesas.
        if (vivo) for (let m = 0; m < 3; m++) { const u = (t - .12 - m * .5) / .62; if (u <= 0 || u >= 1) continue; const yy = h - (h - ny) * u, a = Math.sin(Math.PI * u) * Math.min(1, forca) * fim * .62; g.fillStyle = grad(g, 0, yy - 9, 0, yy + 9, cor(tons.vivo, 0), cor(tons.luz, a), cor(tons.vivo, 0)); g.fillRect(0, yy - 9, w, 18); }
        g.restore();
        if (cota < 1) { g.save(); g.globalCompositeOperation = 'lighter'; for (const [l, a] of [[4, .16], [2, .32], [.8, .95]]) { const f = g.createLinearGradient(0, 0, w, 0), c = l < 1 ? tons.luz : tons.vivo; f.addColorStop(0, cor(c, a)); f.addColorStop(.22, cor(c, a * .8)); f.addColorStop(.5, cor(c, a * .16)); f.addColorStop(.78, cor(c, a * .8)); f.addColorStop(1, cor(c, a)); g.fillStyle = f; g.fillRect(0, ny - l / 2, w, l); } g.restore(); }
      }
      // Descanso do texto: a avenida fica em penumbra no centro.
      g.save(); g.translate(vx, h / 2); g.scale(1, .9); const calma = g.createRadialGradient(0, 0, 8, 0, 0, 30); calma.addColorStop(0, cor(tons.ceu[0], .84)); calma.addColorStop(.66, cor(tons.ceu[0], .66)); calma.addColorStop(1, cor(tons.ceu[0], 0)); g.fillStyle = calma; g.beginPath(); g.arc(0, 0, 30, 0, tau); g.fill(); g.restore();
      // Carros voadores: faróis chegando, lanternas indo embora.
      if (vivo) {
        g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
        for (let n = 0; n < 11; n++) {
          const u = (t - .03 - n * .15) / (.6 + .22 * seed(n + 31)); if (u <= 0 || u >= 1) continue;
          const vem = n % 2 === 0, X = (vem ? .56 : -.56) + .42 * (seed(n + 11) - .5), Y = n < 2 ? (.5 - py) * 1.1 : (n % 4 < 2 ? .3 + .5 * seed(n + 17) : -.78 + .4 * seed(n + 17)), z = q => vem ? 8 * Math.pow(.9 / 8, q) : .9 * Math.pow(8 / .9, q), c = vem ? tons.luz : tons.extra;
          const a = P(X, Y, z(u)), b = P(X, Y, z(Math.max(0, u - .17))), alfa = Math.min(1, forca) * Math.min(1, 6 * u, 6 * (1 - u)), r = 1.75 / Math.pow(z(u), .7);
          g.strokeStyle = grad(g, a[0], a[1], b[0], b[1], cor(c, alfa), cor(c, 0)); g.lineWidth = 1.7 * r; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); halo(g, a[0], a[1], 5 * r, c, alfa); dot(g, a[0] - 1.1 * r, a[1], .55 * r, cor(branco, alfa)); dot(g, a[0] + 1.1 * r, a[1], .55 * r, cor(branco, alfa));
        }
        g.restore();
      }
      return;
    }

    // Cartão: a cidade inteira à beira da água.
    const chao = 60, topo = 5, ny = chao - (chao - topo) * cota;
    g.fillStyle = grad(g, 0, 0, 0, chao, cor(tons.ceu[0]), cor(tons.ceu[1]), cor(mix(tons.ceu[1], tons.ceu[2], .85))); g.fillRect(0, 0, w, h);
    for (let n = 0; n < 60; n++) dot(g, w * seed(n * 3 + 401), 34 * seed(n * 3 + 402), .25 + .45 * seed(n * 3 + 403), cor(tons.luz, .15 + .6 * seed(n * 3 + 404)));
    // Astro grande atrás da cidade, em faixas de luz.
    const lx = 160, ly = 29, lr = 23; g.save(); halo(g, lx, ly, 46, tons.extra, .42); g.beginPath(); g.arc(lx, ly, lr, 0, tau); g.clip(); g.fillStyle = grad(g, 0, ly - lr, 0, ly + lr, cor(mix(tons.luz, tons.vivo, .25), .82), cor(tons.vivo, .7), cor(tons.extra, .62)); g.fillRect(lx - lr, ly - lr, lr * 2, lr * .86); for (let n = 0, yy = ly - lr * .14; yy < ly + lr; n++) { const l = Math.max(.7, 4.6 - n * .55); yy += .7 + n * .16; g.fillRect(lx - lr, yy, lr * 2, l); yy += l; } g.restore();
    // Silhuetas distantes.
    for (const [semente, c, alto, passo] of [[1, .62, 15, 7], [2, .34, 11, 9]]) { g.beginPath(); g.moveTo(0, chao); for (let a = 0, n = 0; a < w; n++) { const l = passo * (.6 + .8 * seed(n * 7 + semente * 100)), al = alto * (.35 + .75 * seed(n * 7 + semente * 100 + 1)) * (a < 92 ? .62 : 1.25); g.lineTo(a, chao - al); g.lineTo(a + l, chao - al); a += l; } g.lineTo(w, chao); g.closePath(); g.fillStyle = cor(mix(tons.predio[1], tons.ceu[2], c * .55)); g.fill(); }
    // Tráfego distante: duas rotas no céu.
    for (let n = 0; n < 34; n++) { const a = 97 + n * 4.2; dot(g, a, 15 + 3.4 * Math.sin(n * .17), .4, cor(n % 3 ? tons.luz : tons.extra, .62)); dot(g, a + 1.6, 33 - 4 * Math.sin(n * .13 + .6), .35, cor(n % 2 ? tons.extra : tons.luz, .5)); }
    // Torres: posição, largura, altura, feitio (0 plana, 1 inclinada, 2 em degraus, 3 cilíndrica, 4 agulha) e fachada (0 janelas, 1 faixas, 2 filetes, 3 trama).
    const torres = [[118, 6.6, 16, 0, 0], [125.8, 8.2, 27, 2, 1], [135, 13, 43, 1, 0], [149.5, 10, 26, 0, 3], [161, 15, 50, 2, 0], [177.5, 12, 38, 3, 1], [191.5, 17, 55, 4, 2], [210.5, 10, 32, 0, 0], [222, 14, 46, 1, 3]];
    const contorno = ([a, l, al, tipo]) => { const s = chao - al; return tipo === 1 ? [[a, chao], [a, s + 7], [a + l, s], [a + l, chao]] : tipo === 2 ? [[a, chao], [a, s + 13], [a + l * .18, s + 13], [a + l * .18, s + 5], [a + l * .36, s + 5], [a + l * .36, s], [a + l * .64, s], [a + l * .64, s + 5], [a + l * .82, s + 5], [a + l * .82, s + 13], [a + l, s + 13], [a + l, chao]] : tipo === 4 ? [[a, chao], [a + l * .14, s + 17], [a + l * .34, s + 6], [a + l * .5, s], [a + l * .66, s + 6], [a + l * .86, s + 17], [a + l, chao]] : [[a, chao], [a, s + (tipo === 3 ? 2 : 0)], [a + (tipo === 3 ? 2 : 0), s], [a + l - (tipo === 3 ? 2 : 0), s], [a + l, s + (tipo === 3 ? 2 : 0)], [a + l, chao]]; };
    const cidade = aceso => {
      torres.forEach((torre, n) => {
        const [a, l, al, tipo, face] = torre, s = chao - al, pts = contorno(torre), c = n % 2 ? tons.extra : tons.vivo, q = aceso ? falha(n) : 1;
        poligono(pts); g.fillStyle = tipo === 3 ? grad(g, a, 0, a + l, 0, cor(tons.predio[1]), cor(mix(tons.predio[0], tons.ceu[2], .34)), cor(tons.predio[1])) : grad(g, a, 0, a + l, 0, cor(mix(tons.predio[0], tons.ceu[2], .22)), cor(tons.predio[1])); g.fill();
        g.save(); poligono(pts); g.clip(); const listas = [[], [], []], escolhe = v => v > .86 ? 2 : v > .5 ? 1 : 0;
        if (face === 0) { const nc = Math.floor((l - 2) / 2.3), dx = (l - 2) / nc; for (let yy = s + 2.4, r = 0; yy < chao - 1.4; yy += 2.55, r++) for (let m = 0; m < nc; m++) { const v = seed(n * 131 + r * 11 + m * 3 + 9); if (v > .22) listas[escolhe((v - .22) / .78)].push([a + 1.3 + m * dx, yy, dx - .65, 1.25]); } }
        else if (face === 1) for (let yy = s + 3, r = 0; yy < chao - 1.4; yy += 2.9, r++) { const v = seed(n * 131 + r * 11 + 9), z = 1 + (l - 5) * .55 * seed(n * 31 + r * 7); listas[r % 5 === 2 ? 2 : v > .55 ? 1 : 0].push([a + 1, yy, l - 2 - (v > .5 ? z : 0), 1.15]); }
        else if (face === 2) { const nc = Math.round(l / 2.5), dx = l / nc; for (let m = 0; m < nc; m++) { if (tipo === 4 && Math.abs((m + .5) * dx - l / 2) < 1.8) continue; for (let yy = s + 3 + 3 * seed(m + n * 9), r = 0; yy < chao - 1; r++) { const z = 4 + 8 * seed(n * 53 + m * 17 + r); listas[(m + r) % 4 === 3 ? 2 : (m + r) % 2].push([a + (m + .5) * dx - .45, yy, .9, z]); yy += z + 1.4; } } }
        listas.forEach((d, m) => { g.beginPath(); for (const p of d) g.rect(p[0], p[1], p[2], p[3]); g.fillStyle = aceso ? cor([mix(tons.vivo, tons.luz, .3), tons.luz, tons.extra][m], .94) : cor(tons.fora, .36); g.fill(); });
        if (face === 3) { g.beginPath(); for (let yy = s - l; yy < chao + l; yy += 6.4) { g.moveTo(a, yy); g.lineTo(a + l, yy + l * 1.1); g.moveTo(a + l, yy); g.lineTo(a, yy + l * 1.1); } g.strokeStyle = aceso ? cor(mix(c, tons.luz, .35), .85) : cor(tons.fora, .42); g.lineWidth = .7; g.stroke(); }
        g.restore();
        if (aceso) tubo(pts, c, .8 * q, .6); else { poligono(pts); g.strokeStyle = cor(tons.fora, .55); g.lineWidth = .55; g.stroke(); }
        // A torre mais alta traz o tubo de leitura no eixo e anéis de energia.
        if (tipo === 4) {
          const m = a + l / 2; if (aceso) tubo([[m, chao], [m, topo]], tons.vivo, 1, 1.35); else { g.beginPath(); g.moveTo(m, chao); g.lineTo(m, topo); g.strokeStyle = cor(tons.fora, .8); g.lineWidth = 1; g.stroke(); }
          for (const [d, r] of [[17, 12], [29, 10], [40, 7.4]]) { const gira = vivo ? Math.sin(3 * t + d) * 1.2 * forca * fim : 0, e = []; for (let v = 0; v <= 14; v++) { const u = -.35 + v * (Math.PI + .7) / 14; e.push([m + Math.cos(u) * r, chao - d + Math.sin(u) * (r * .2 + gira * .4)]); } if (aceso) tubo(e, tons.extra, .95, .7); else { g.beginPath(); e.forEach((p, v) => v ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.strokeStyle = cor(tons.fora, .7); g.lineWidth = .6; g.stroke(); } }
        } else if (n % 4 === 1) { const xx = a + l - 1.2, yy = s + 15, d = falha(n + 40); g.fillStyle = aceso ? cor(tons.extra, .35 + .6 * d) : cor(tons.fora, .5); g.fillRect(xx, yy, 3.2, 10.5); g.fillStyle = aceso ? cor(branco, .3 + .7 * d) : cor(tons.predio[1]); for (let m = 0; m < 3; m++) g.fillRect(xx + .7, yy + 1.4 + m * 3, 1.8, 1.4); }
      });
      // Passarelas entre as torres.
      for (const [a, l, d] of [[147, 15, 21], [175, 19, 27], [207, 16, 25]]) { g.fillStyle = cor(tons.predio[1]); g.fillRect(a, chao - d - 1.4, l, 2.8); g.fillStyle = aceso ? cor(tons.luz, .95) : cor(tons.fora, .5); for (let m = .8; m < l - .8; m += 1.9) g.fillRect(a + m, chao - d - .55, 1.1, 1.1); if (aceso) { tubo([[a, chao - d - 1.5], [a + l, chao - d - 1.5]], tons.vivo, .7, .5); tubo([[a, chao - d + 1.5], [a + l, chao - d + 1.5]], tons.extra, .7, .5); } }
    };
    cidade(false);
    if (cota > 0) {
      g.save(); g.beginPath(); g.rect(0, ny, w, chao - ny); g.clip(); cidade(true); g.globalCompositeOperation = 'lighter';
      g.fillStyle = grad(g, 92, 0, w, 0, cor(tons.extra, 0), cor(tons.extra, .12), cor(tons.vivo, .1)); g.fillRect(92, ny, w, chao - ny); g.beginPath(); for (const torre of torres) contorno(torre).forEach((p, n) => n ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.clip();
      if (vivo) for (let m = 0; m < 3; m++) { const u = (t - .12 - m * .5) / .62; if (u <= 0 || u >= 1) continue; const yy = chao - (chao - ny) * u, a = Math.sin(Math.PI * u) * Math.min(1, forca) * fim * .55; g.fillStyle = grad(g, 0, yy - 7, 0, yy + 7, cor(tons.vivo, 0), cor(tons.luz, a), cor(tons.vivo, 0)); g.fillRect(113, yy - 7, w, 14); }
      g.restore();
      if (cota < 1) { g.save(); g.globalCompositeOperation = 'lighter'; for (const [l, a] of [[3.4, .14], [.6, .8]]) { g.fillStyle = grad(g, 96, 0, w, 0, cor(tons.vivo, 0), cor(l < 1 ? tons.luz : tons.vivo, a), cor(l < 1 ? tons.luz : tons.vivo, a)); g.fillRect(96, ny - l / 2, w, l); } g.restore(); }
    }
    // Água: reflexo das torres acesas, quebrado por ondulações.
    g.fillStyle = grad(g, 0, chao, 0, h, cor(mix(tons.predio[1], tons.ceu[1], .7)), cor(tons.ceu[0])); g.fillRect(0, chao, w, h - chao);
    g.save(); g.beginPath(); g.rect(0, chao, w, h - chao); g.clip(); g.globalCompositeOperation = 'lighter';
    torres.forEach(([a, l, al], n) => { const aceso = Math.min(al, (chao - topo) * cota) / al, c = n % 2 ? tons.extra : tons.vivo, d = al * .27 * aceso; if (d > .1) { g.fillStyle = grad(g, 0, chao, 0, chao + d, cor(c, .5), cor(c, 0)); g.fillRect(a, chao, l, d); } });
    g.restore();
    g.lineWidth = .55; for (let n = 0; n < 5; n++) { const yy = chao + 1.8 + n * 2.6, mexe = vivo ? forca * 1.1 * Math.exp(-1.2 * t) * fim : 0; g.beginPath(); for (let a = 0; a <= w; a += 6) { const v = yy + .5 * Math.sin(a * .21 + n * 2.3) + mexe * Math.sin(a * .13 - 9 * t + n); a ? g.lineTo(a, v) : g.moveTo(a, v); } g.strokeStyle = cor(tons.ceu[0], .62); g.stroke(); }
    const beira = cota > 0 ? tons.luz : tons.fora; g.fillStyle = grad(g, 108, 0, 128, 0, cor(beira, 0), cor(beira, .7)); g.fillRect(108, chao - .3, w, .6);
    // Trânsito aéreo e canhões de luz.
    if (vivo) {
      g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
      const feixe = Math.min(1, forca) * suave(t / .3) * fim * .42; [[139, 18, -.3], [231, 15, .25], [121, 44, .1]].forEach(([a, b, dir], n) => { const ang = -Math.PI / 2 + dir + .5 * Math.sin(2.3 * t + n * 1.8), c = Math.cos(ang), s = Math.sin(ang), f = grad(g, a, b, a + c * 46, b + s * 46, cor(tons.luz, feixe), cor(tons.vivo, 0)); g.beginPath(); g.moveTo(a - s * .5, b + c * .5); g.lineTo(a + c * 46 - s * 6, b + s * 46 + c * 6); g.lineTo(a + c * 46 + s * 6, b + s * 46 - c * 6); g.lineTo(a + s * .5, b - c * .5); g.closePath(); g.fillStyle = f; g.fill(); });
      for (let n = 0; n < 12; n++) {
        const u = (t - .03 - n * .125) / (.78 + .3 * seed(n + 51)); if (u <= 0 || u >= 1) continue; const vai = n % 2 ? 1 : -1, s = u * u * (3 - 2 * u), a = vai > 0 ? 96 + 150 * s : 246 - 150 * s, yy = 9 + 44 * seed(n + 61) + 3 * Math.sin(u * 4 + n), c = n % 3 ? tons.luz : tons.extra, r = .7 + .5 * seed(n + 71), alfa = Math.min(1, forca) * Math.min(1, 5 * u, 5 * (1 - u));
        g.strokeStyle = grad(g, a, 0, a - vai * 30, 0, cor(c, .9 * alfa), cor(c, 0)); g.lineWidth = 1.3 * r; g.beginPath(); g.moveTo(a, yy); g.lineTo(a - vai * 30, yy); g.stroke(); halo(g, a, yy, 5.5 * r, c, alfa); dot(g, a, yy, .95 * r, cor(branco, alfa));
      }
      g.restore();
    }
  }

  // Prisma: luz colorida atrás de vidro canelado. A cor sobe até k, e cada ripa desvia a imagem como uma lente. O toque corre de ripa em ripa.
  function prisma(g, w, h, i, k, t, x, y, power) {
    const largo = w > 100, cota = limit(k), branco = [255, 255, 255];
    const paletas = [
      { claro: [[255, 251, 247], [255, 233, 222]], cores: [[255, 206, 128], [255, 150, 74], [255, 96, 84], [248, 84, 148]], sombra: [168, 62, 52], franja: [[255, 56, 132], [255, 214, 64]] },
      { claro: [[248, 251, 255], [224, 235, 255]], cores: [[134, 222, 255], [84, 170, 255], [104, 128, 255], [164, 116, 255]], sombra: [48, 66, 168], franja: [[176, 76, 255], [64, 238, 255]] },
      { claro: [[247, 255, 251], [219, 247, 234]], cores: [[204, 248, 138], [104, 232, 158], [40, 210, 168], [48, 190, 214]], sombra: [12, 112, 98], franja: [[30, 190, 255], [214, 255, 72]] }
    ];
    const tons = paletas[i] || paletas[0];
    const px = Number.isFinite(x) ? limit(x) : .5;
    const vivo = power > 0 && t > 0 && t < 2.4, forca = vivo ? Math.min(1.3, power) : 0, fim = vivo ? 1 - suave((t - 1.75) / .62) : 0;
    const n = largo ? 26 : 10, l = w / n, vel = largo ? 210 : 82, larga = largo ? 24 : 11;
    // Onda que sai do ponto tocado e passa pelas ripas, com um eco mais fraco.
    const onda = a => { if (!vivo) return 0; const d = Math.abs(a - px * w); let v = 0; for (const [ini, peso] of [[.02, 1], [.62, .6], [1.1, .32]]) { const u = t - ini; if (u > 0) v += peso * Math.exp(-Math.pow((d - vel * u) / larga, 2)); } return v * forca * fim; };
    const cx = largo ? 172 : w / 2, cy = h / 2, R = largo ? 31 : 0, base = largo ? cy + R : h, alto = largo ? 2 * R : h, ny = base - alto * cota, folga = Math.min(ny - (base - alto), base - ny);
    const fundo = grad(g, 0, 0, w * .3, h, cor(tons.claro[0]), cor(mix(tons.claro[0], tons.claro[1], .55)), cor(tons.claro[1]));
    const cores = g.createLinearGradient(0, base - alto, 0, base); tons.cores.forEach((c, m) => cores.addColorStop(m / 3, cor(c)));
    g.fillStyle = fundo; g.fillRect(0, 0, w, h);

    for (let m = 0; m < n; m++) {
      const x0 = m * l, xc = x0 + l / 2, v = onda(xc), lente = (largo ? 1.75 : 2.05) + 1.5 * Math.min(1.2, v), espelha = largo ? 1 : -1, inclina = Math.min((largo ? .3 : .42) + .3 * Math.min(1.2, v), folga / (lente * l / 2 + .01));
      g.save(); g.beginPath(); g.rect(x0, 0, l + .35, h); g.clip();
      // Lente da ripa: comprime o que está atrás dela.
      g.transform(espelha / lente, inclina, 0, 1, xc * (1 - espelha / lente), -inclina * xc);
      if (largo) {
        const luz = g.createRadialGradient(cx, cy + 6, 8, cx, cy + 6, 78); luz.addColorStop(0, cor(tons.cores[1], .55)); luz.addColorStop(.5, cor(tons.cores[2], .2)); luz.addColorStop(1, cor(tons.cores[3], 0)); g.fillStyle = luz; g.fillRect(xc - 20, -20, 40, h + 40);
        if (Math.abs(xc - cx) < R + l * 2.4) {
          g.beginPath(); g.arc(cx, cy, R, 0, tau); g.fillStyle = grad(g, cx - R, cy - R, cx + R, cy + R, 'rgba(255,255,255,.95)', cor(mix(tons.claro[1], tons.cores[1], .16), .92)); g.fill();
          if (cota > 0) { g.save(); g.clip(); g.fillStyle = cores; g.fillRect(cx - R - 2, ny, 2 * R + 4, base - ny + 2); const b = g.createRadialGradient(cx - 13, cy + 9, 1, cx - 13, cy + 9, 30); b.addColorStop(0, cor(tons.cores[0], .85)); b.addColorStop(1, cor(tons.cores[0], 0)); g.globalCompositeOperation = 'source-atop'; g.save(); g.beginPath(); g.rect(cx - R - 2, ny, 2 * R + 4, base - ny + 2); g.clip(); g.fillStyle = b; g.fillRect(cx - R, cy - R, 2 * R, 2 * R); g.restore(); g.globalCompositeOperation = 'source-over'; if (cota < 1) for (const [d, c, a, e] of [[-1, tons.franja[0], .85, .9], [1, tons.franja[1], .85, .9], [0, branco, 1, 1]]) { g.fillStyle = cor(c, a); g.fillRect(cx - R - 2, ny + d - e / 2, 2 * R + 4, e); } g.restore(); }
          g.beginPath(); g.arc(cx, cy, R, 0, tau); g.strokeStyle = cor(tons.sombra, .3); g.lineWidth = .7; g.stroke();
        }
      } else if (cota > 0) {
        g.fillStyle = cores; g.fillRect(xc - 20, ny, 40, h - ny + 24);
        g.save(); g.beginPath(); g.rect(xc - 24, ny, 48, h - ny + 24); g.clip();
        for (const [a, b, r, c, q] of [[w * .22, h * .74, 27, tons.cores[0], .9], [w * .86, h * .5, 26, tons.cores[3], .75], [w * .62, h * .96, 22, tons.cores[1], .8]]) { const f = g.createRadialGradient(a, b, 1, a, b, r); f.addColorStop(0, cor(c, q)); f.addColorStop(1, cor(c, 0)); g.fillStyle = f; g.fillRect(xc - 24, b - r, 48, 2 * r); }
        g.restore();
        if (cota < 1) for (const [d, c, a, e] of [[-1.05, tons.franja[0], .8, .95], [1.05, tons.franja[1], .8, .95], [0, branco, 1, 1.05]]) { g.fillStyle = cor(c, a); g.fillRect(xc - 24, ny + d - e / 2, 48, e); }
      }
      g.restore();
      // Volume da ripa: sombra na junção, brilho no lombo.
      const s = g.createLinearGradient(x0, 0, x0 + l, 0), z = limit(.42 + .3 * v), b = Math.min(1, .34 + .5 * v); s.addColorStop(0, cor(tons.sombra, .2)); s.addColorStop(.16, cor(tons.sombra, .05)); s.addColorStop(Math.max(.17, z - .14), 'rgba(255,255,255,.04)'); s.addColorStop(z, 'rgba(255,255,255,' + b + ')'); s.addColorStop(Math.min(.9, z + .2), 'rgba(255,255,255,.05)'); s.addColorStop(.93, 'rgba(255,255,255,.42)'); s.addColorStop(1, cor(tons.sombra, .13));
      g.fillStyle = s; g.fillRect(x0, 0, l + .05, h);
    }
    // Descanso do texto: o vidro fica leitoso no centro da peça e à esquerda do cartão.
    if (largo) { g.fillStyle = grad(g, 0, 0, 130, 0, cor(tons.claro[0], .82), cor(tons.claro[0], .74), cor(tons.claro[0], 0)); g.fillRect(0, 0, 130, h); }
    else { g.save(); g.translate(w / 2, h / 2 + 1); g.scale(1, .86); const f = g.createRadialGradient(0, 0, 6, 0, 0, 31); f.addColorStop(0, cor(tons.claro[0], .6)); f.addColorStop(.6, cor(tons.claro[0], .42)); f.addColorStop(1, cor(tons.claro[0], 0)); g.fillStyle = f; g.beginPath(); g.arc(0, 0, 31, 0, tau); g.fill(); g.restore(); }
    // Luz de cima e chanfro da placa.
    g.fillStyle = grad(g, 0, 0, 0, h, 'rgba(255,255,255,.42)', 'rgba(255,255,255,0)', 'rgba(255,255,255,0)', cor(tons.sombra, .1)); g.fillRect(0, 0, w, h);
  }

  // Apoio dos temas vivos. O que não muda é pintado uma vez, e os materiais lisos são calculados ponto a ponto em baixa resolução.
  const SENO = Float32Array.from({ length: 4096 }, (_, n) => Math.sin(n * tau / 4096));
  const sn = a => SENO[(a * 651.8986469) & 4095];
  // Tela auxiliar no mesmo modo da principal: nas miniaturas do menu, nada passa pela placa de vídeo.
  const modo = g => ({ willReadFrequently: !!g.getContextAttributes().willReadFrequently });
  function camada(mem, nome, g, w, h, pinta) {
    if (!mem[nome]) {
      const e = g.getTransform().a || 1, q = new OffscreenCanvas(Math.ceil(w * e), Math.ceil(h * e)), p = q.getContext('2d', modo(g));
      p.scale(e, e); pinta(p); mem[nome] = q;
    }
    return mem[nome];
  }
  function malha(mem, nome, n, m) {
    if (!mem[nome]) {
      const q = new OffscreenCanvas(n, m), p = q.getContext('2d', { willReadFrequently: true });
      mem[nome] = { q, p, d: p.createImageData(n, m), n, m };
    }
    return mem[nome];
  }
  // Ruído suave de L por C pontos, que emenda nas colunas.
  function ruido(L, C, linhas, colunas, s) {
    const r = new Float32Array(L * C), f = v => v * v * (3 - 2 * v), z = (a, b) => seed(s + a * 53.7 + (b % colunas) * 7.31);
    for (let a = 0; a < L; a++) for (let b = 0; b < C; b++) {
      const y = a * linhas / L, x = b * colunas / C, Y = y | 0, X = x | 0, u = f(x - X), v = f(y - Y);
      r[a * C + b] = (z(Y, X) * (1 - u) + z(Y, X + 1) * u) * (1 - v) + (z(Y + 1, X) * (1 - u) + z(Y + 1, X + 1) * u) * v;
    }
    return r;
  }

  // Nanquim. Um círculo de pincel em papel branco. Os fios da tinta ondulam sozinhos e o arco é a cota.
  function nanquim(g, w, h, i, k, t, x, y, power, vida = 0, mem = {}) {
    const largo = w > 100, cota = limit(k), T = vida + 2 + i * 9.1;
    const cx = largo ? w - 42 : w / 2, cy = h / 2, R = largo ? 26.5 : Math.min(w, h) / 2 - 6.6, S = largo ? 26 : 30, P = 54;
    const vivo = power > 0 && t > 0 && t < 2.4, forca = vivo ? Math.min(1.3, power) : 0;
    if (largo) {
      // Papel com montanhas em aguada e uma névoa que atravessa o vale.
      g.drawImage(camada(mem, 'papel', g, w, h, p => {
        p.fillStyle = grad(p, 0, 0, w, h, '#ffffff', '#fdfcf9', '#f5f3ec'); p.fillRect(0, 0, w, h);
        [[.62, 17, 30, .1, 4.1], [.8, 15, 42, .17, 8.6], [1, 12, 55, .27, 2.7]].forEach(([, alto, base, tom, s], m) => {
          p.beginPath(); p.moveTo(0, h + 2);
          for (let a = 0; a <= w; a++) {
            const u = a / 234, e = suave((u - .12 - .05 * m) / .5);
            p.lineTo(a, base + 10 - e * alto * (.75 + .6 * sn(u * 9.5 + s) + .32 * sn(u * 21 + s * 2.3) + .13 * sn(u * 47 + s * 4.1)));
          }
          p.lineTo(w, h + 2); p.closePath();
          const f = p.createLinearGradient(0, base - alto, 0, base + 24); f.addColorStop(0, `rgba(24,26,34,${tom * 1.5})`); f.addColorStop(.4, `rgba(24,26,34,${tom * .8})`); f.addColorStop(1, 'rgba(24,26,34,0)'); p.fillStyle = f; p.fill();
        });
      }), 0, 0, w, h);
      for (let n = 0; n < 3; n++) {
        const X = ((T * (2.6 + n * 1.5) + n * 110) % (w + 160)) - 80, Y = 45 + n * 9; g.save(); g.translate(X, Y); g.scale(1, .16); const f = g.createRadialGradient(0, 0, 0, 0, 0, 74); f.addColorStop(0, 'rgba(255,255,255,.9)'); f.addColorStop(.5, 'rgba(255,255,255,.5)'); f.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = f; g.fillRect(-74, -74, 148, 148); g.restore();
      }
    }
    if (cota <= 0) return;
    const ini = -Math.PI / 2 + .02, total = cota * tau * .985, passo = suave(t / 1.15);
    const jx = x * w, jy = y * h, sopro = forca * (1 - suave((t - .9) / 1.4)) * suave(t / .12);
    const raio = (e, a) => R + 1.15 * sn(2 * a + T * .95 + e * 1.2) + .9 * sn(3 * a - T * .78 + e * 2.1) + .55 * sn(5 * a + T * .62 - e * 2.6);
    const traco = (de, ate, alfa, solto) => {
      for (let s = 0; s < S; s++) {
        const e = s / (S - 1) * 2 - 1, z = seed(s * 1.37 + 4 + i), z2 = seed(s * 2.91 + 8 + i), a0 = Math.max(de, .012 * z), a1 = Math.min(ate, 1 - .17 * z * z * (cota < .1 ? .4 : 1));
        if (a1 <= a0) continue;
        const passos = Math.max(3, Math.ceil(P * (a1 - a0) * Math.max(.2, cota)));
        g.beginPath();
        for (let n = 0; n <= passos; n++) {
          const p = a0 + (a1 - a0) * n / passos, a = ini + total * p, corpo = Math.min(1, .42 + p * total * 2.6) * (1 - .4 * p) * (1 + .2 * sn(p * total * 1.9 - T * 1.5));
          let r = raio(e, a) + e * 4.4 * corpo + solto * (z - .5) * 9;
          let X = cx + r * Math.cos(a), Y = cy + r * Math.sin(a);
          if (sopro) { const dx = X - jx, dy = Y - jy, d = Math.hypot(dx, dy) + .01, f = sopro * 6.5 * Math.exp(-d * d / 220) * (.6 + .8 * z2); X += dx / d * f; Y += dy / d * f; }
          n ? g.lineTo(X, Y) : g.moveTo(X, Y);
        }
        const miolo = 1 - Math.abs(e);
        g.lineWidth = .45 + 1.5 * miolo * z2 + .5 * miolo; g.strokeStyle = `rgba(${14 + 26 * (1 - miolo)},${14 + 26 * (1 - miolo)},${19 + 28 * (1 - miolo)},${alfa * (.28 + .62 * miolo * (.5 + .5 * z))})`; g.stroke();
      }
    };
    g.lineCap = 'round'; g.lineJoin = 'round';
    if (vivo && t < 1.6) {
      const velho = 1 - suave(t / 1.25);
      if (velho > .01) traco(passo, 1, velho, suave(t / 1.2));
      traco(0, passo, 1, 0);
      // Respingos que saem da ponta do pincel.
      for (let n = 0; n < 9; n++) {
        const p = .08 + n * .1, q = (t - 1.15 * p) / .75;
        if (q <= 0 || q >= 1 || p > passo) continue;
        const a = ini + total * p, r = R + 5 + 7 * q * (.5 + seed(n + 2)), s = (1 - q) * (.6 + 1.1 * seed(n * 7));
        dot(g, cx + r * Math.cos(a + .1 * q), cy + r * Math.sin(a + .1 * q), s, '#121217');
      }
    } else traco(0, 1, 1, 0);
    // Selo vermelho na ponta do traço.
    const a = ini + total * (vivo && t < 1.6 ? passo : 1) + .02, r = R + .6 * sn(T * .7), X = cx + r * Math.cos(a), Y = cy + r * Math.sin(a), q = 2.7 + .25 * sn(T * 1.3);
    dot(g, X, Y, q + .9, '#fffdf8'); dot(g, X, Y, q, '#d3301f');
  }

  // Voo. Janela de avião sobre um mar de nuvens que passa sem parar. A persiana desce com o que já foi gasto.
  const CEUS = new Map();
  function nuvens(i, faixa, esc, m) {
    const nome = [i, faixa, esc, m.willReadFrequently].join();
    if (CEUS.has(nome)) return CEUS.get(nome);
    // Cada faixa é um banco de nuvens pintado em camadas macias, que emenda nas pontas. A passagem não tem fim.
    const [larg, alto, raio, longe] = [[170, 20, 4.6, .5], [226, 36, 9, .2], [282, 54, 14, 0]][faixa], torres = [7, 5, 5][faixa];
    const [luz, meio, sombra, ar] = [
      [[255, 253, 247], [255, 231, 213], [231, 160, 160], [255, 228, 208]],
      [[255, 255, 255], [226, 240, 255], [124, 170, 232], [228, 241, 255]],
      [[255, 255, 254], [216, 247, 240], [92, 188, 194], [222, 248, 241]]
    ][i];
    const W = Math.round(larg * esc), H = Math.round(alto * esc), q = new OffscreenCanvas(W, H), p = q.getContext('2d', m);
    p.scale(W / larg, H / alto);
    const macio = (x, y, r, c, a) => {
      for (const X of [x - larg, x, x + larg]) {
        if (X + r < 0 || X - r > larg) continue;
        const f = p.createRadialGradient(X, y, 0, X, y, r), m = mix(c, ar, longe); f.addColorStop(0, cor(m, a)); f.addColorStop(.58, cor(m, a)); f.addColorStop(.8, cor(m, a * .66)); f.addColorStop(1, cor(m, 0));
        p.fillStyle = f; p.fillRect(X - r, y - r, 2 * r, 2 * r);
      }
    };
    // Três passadas por plano: sombra inteira, meio-tom deslocado e a luz só no alto de cada tufo.
    const pinta = tufos => {
      for (const [x, y, r] of tufos) macio(x, y, r, mix(sombra, meio, .3), 1);
      for (const [x, y, r] of tufos) macio(x - r * .1, y - r * .16, r * .9, meio, .95);
      for (const [x, y, r] of tufos) macio(x - r * .2, y - r * .3, r * .62, luz, .92);
    };
    for (let f = 0; f < 3; f++) {
      const tufos = [];
      for (let c = 0; c < torres; c++) {
        const x0 = (c + .5 * (f % 2) + .2 + .5 * seed(c * 2.7 + f * 6.1 + i * 3 + faixa)) * larg / torres, s = (.62 + .38 * seed(c * 3.9 + f * 2.3 + i + faixa * 4)) * [1, .84, .72][f], base = alto * [.62, .8, 1][f];
        for (let n = 0; n < 11; n++) {
          const u = (n + .5) / 11 * 2 - 1, z = seed(n * 1.7 + c * 5.3 + f * 7.9 + faixa), alt = Math.sqrt(1 - u * u * .92);
          tufos.push([x0 + u * raio * 2.5 * s, base - alt * raio * 1.5 * s * (.75 + .35 * z), raio * s * (.38 + .34 * alt + .16 * z)]);
        }
        tufos.push([x0, base - raio * .3 * s, raio * 1.15 * s], [x0 - raio * 1.2 * s, base, raio * s], [x0 + raio * 1.2 * s, base, raio * s]);
      }
      tufos.sort((a, b) => a[1] - b[1]);
      pinta(tufos);
      // Bruma entre os planos.
      p.fillStyle = grad(p, 0, alto * [.5, .72, .9][f], 0, alto, cor(ar, 0), cor(ar, [.8, .7, .5][f])); p.fillRect(0, alto * [.5, .72, .9][f], larg, alto);
    }
    p.fillStyle = grad(p, 0, alto * .8, 0, alto, cor(ar, 0), cor(ar)); p.fillRect(0, alto * .8, larg, alto);
    CEUS.set(nome, q); return q;
  }
  function voo(g, w, h, i, k, t, x, y, power, vida = 0, mem = {}) {
    const largo = w > 100, cota = limit(k), T = vida + 6 + i * 11, esc = g.getTransform().a || 1;
    const vivo = power > 0 && t > 0 && t < 2.4, forca = vivo ? Math.min(1.3, power) * suave(t / .1) * (1 - suave((t - 1) / 1.4)) : 0;
    const m = largo ? 0 : 4, jw = w - 2 * m, jh = h - 2 * m, raio = largo ? 0 : 25;
    const [c0, c1, c2, sol, ar, cauda, sombraAsa] = [
      [[148, 178, 226], [255, 212, 186], [255, 236, 206], [.62, .34], [255, 228, 208], [232, 112, 66], [190, 96, 90]],
      [[92, 168, 244], [178, 220, 255], [232, 246, 255], [.36, .28], [228, 241, 255], [40, 98, 232], [60, 104, 176]],
      [[82, 190, 204], [176, 236, 226], [236, 253, 244], [.55, .3], [222, 248, 241], [10, 158, 140], [30, 122, 130]]
    ][i];
    g.save(); g.beginPath(); g.roundRect(m, m, jw, jh, raio); g.clip();
    const giro = forca * (largo ? .1 : .42) * Math.sin(t * 2.9) * Math.exp(-t * .55) * (x < .5 ? 1 : -1), treme = forca * 1.5 * Math.sin(t * 25) * Math.exp(-t * 1.6), balanco = .7 * sn(T * .8), corre = forca * 26 * Math.pow(Math.sin(Math.PI * Math.min(1, t / 2.4)), 2);
    g.save(); g.translate(w / 2, h * .55); g.rotate(giro + .008 * sn(T * .37)); g.translate(-w / 2, -h * .55 + balanco + treme);
    g.fillStyle = grad(g, 0, -8, 0, h * .66, cor(c0), cor(c1), cor(c2)); g.fillRect(-30, -30, w + 60, h + 60);
    const sx = w * sol[0], sy = h * sol[1], f = g.createRadialGradient(sx, sy, 0, sx, sy, largo ? 60 : 34); f.addColorStop(0, 'rgba(255,255,248,.98)'); f.addColorStop(.13, 'rgba(255,253,238,.85)'); f.addColorStop(.4, `rgba(255,248,226,${.3 + .05 * sn(T * .9)})`); f.addColorStop(1, 'rgba(255,248,226,0)'); g.fillStyle = f; g.fillRect(-30, -30, w + 60, h + 60);
    const faixa = (n, topo, vel) => {
      const q = nuvens(i, n, esc, modo(g)), W = q.width / esc, H = q.height / esc, d = ((T * vel + corre * (.2 + .4 * n) + n * 41 + i * 23) % W + W) % W;
      for (let a = -d - 30; a < w + 30; a += W) g.drawImage(q, a, topo, W + .02, H);
      g.fillStyle = cor(ar); g.fillRect(-30, topo + H - .6, w + 60, h);
    };
    faixa(0, h * (largo ? .3 : .37), 1.5);
    faixa(1, h * (largo ? .38 : .44), 3.6);
    faixa(2, h * (largo ? .5 : .56), 7.2);
    if (largo) {
      // Asa, que sobe e desce de leve com o ar.
      g.save(); g.translate(236, 66 + .8 * sn(T * .8) + forca * 2 * Math.sin(t * 9)); g.rotate(.012 * sn(T * .8 + .6));
      const asa = new Path2D('M6 -15 L-74 -27 Q-79 -28.5 -82 -33.5 L-86.5 -41 Q-87.5 -43 -85 -42.8 L-82.5 -42.4 Q-80.5 -42 -79.4 -40 L-75.4 -33 Q-74 -31 -71 -30.6 L6 -21 Z');
      g.save(); g.shadowColor = cor(sombraAsa, .5); g.shadowBlur = 5 * esc; g.shadowOffsetY = 3 * esc; g.fillStyle = '#fff'; g.fill(asa); g.restore();
      g.fillStyle = grad(g, -40, -34, -36, -14, '#ffffff', '#eef2f8', '#aab8cd'); g.fill(asa);
      g.save(); g.clip(asa); g.fillStyle = cor(cauda); g.beginPath(); g.moveTo(-90, -46); g.lineTo(-74, -46); g.lineTo(-74.5, -31); g.lineTo(-84, -34); g.closePath(); g.fill();
      g.strokeStyle = '#8494ad80'; g.lineWidth = .5; g.beginPath(); g.moveTo(-68, -28); g.lineTo(6, -17.4); g.moveTo(-44, -27.4); g.lineTo(-45, -23); g.moveTo(-20, -24.4); g.lineTo(-21.5, -19); g.stroke();
      g.fillStyle = '#ffffffb0'; g.beginPath(); g.moveTo(-72, -30.4); g.lineTo(6, -20.8); g.lineTo(6, -19.6); g.lineTo(-71, -29.4); g.closePath(); g.fill(); g.restore(); g.restore();
    }
    g.restore();
    // Persiana.
    const desce = jh * (1 - cota) + (cota < 1 && cota > 0 ? forca * 2.4 * Math.sin(t * 13) * Math.exp(-t * 1.2) : 0);
    if (cota < 1) {
      g.save(); g.shadowColor = '#0f234a66'; g.shadowBlur = 5 * esc; g.shadowOffsetY = 1.6 * esc;
      g.fillStyle = grad(g, 0, m + desce - 26, 0, m + desce, '#ffffff', '#f3f5f9', '#e4e8f0'); g.fillRect(m - 3, m - 12, jw + 6, desce + 12); g.restore();
      g.fillStyle = '#ffffff'; g.fillRect(m, m + desce - 3.4, jw, 1);
      g.fillStyle = '#b9c2d2'; g.fillRect(m, m + desce - .7, jw, .7);
      g.fillStyle = '#a9b4c6'; g.beginPath(); g.roundRect(w / 2 - 7, m + desce - 2.7, 14, 1.4, .7); g.fill();
    }
    // Vidro e moldura da cabine.
    g.fillStyle = grad(g, 0, 0, w, h, 'rgba(255,255,255,.3)', 'rgba(255,255,255,0)', 'rgba(255,255,255,0)', 'rgba(255,255,255,.14)'); g.fillRect(0, 0, w, h);
    g.restore();
    if (!largo) {
      g.beginPath(); g.roundRect(m, m, jw, jh, raio); g.lineWidth = 1.5; g.strokeStyle = '#7f8da63d'; g.stroke();
      g.beginPath(); g.roundRect(m - 1.7, m - 1.7, jw + 3.4, jh + 3.4, raio + 1.7); g.lineWidth = 2.6; g.strokeStyle = grad(g, 0, 0, w * .4, h, '#dfe4ec', '#ffffff', '#ffffff'); g.stroke();
      g.beginPath(); g.roundRect(.5, .5, w - 1, h - 1, raio + 3); g.lineWidth = .7; g.strokeStyle = '#8f9cb255'; g.stroke();
    }
  }

  // Pérola. Uma branca, uma negra e uma prateada: vidro com madrepérola que circula sozinha. A altura dela é a cota.
  function perola(g, w, h, i, k, t, x, y, power, vida = 0, mem = {}) {
    const largo = w > 100, cota = limit(k), T = vida + 3 + i * 7.7, N = 50;
    // Fio de luz, nácar claro, dobra, tom de fundo, vidro vazio, contorno, fundo do cartão e halo.
    const [c0, c1, c2, c3, vazio, tinta, base, halo] = [
      [[255, 255, 254], [240, 234, 229], [201, 189, 183], [247, 231, 225], [255, 254, 253], [98, 80, 73], [253, 252, 250], [236, 224, 216]],
      [[166, 172, 188], [98, 103, 118], [42, 45, 56], [112, 110, 134], [27, 29, 36], [8, 9, 14], [250, 250, 252], [176, 181, 196]],
      [[255, 255, 255], [214, 219, 223], [156, 164, 172], [218, 228, 227], [252, 253, 254], [52, 60, 68], [250, 251, 252], [202, 211, 217]]
    ][i], furta = [12, 12, 11][i];
    const vivo = power > 0 && t > 0 && t < 2.4, forca = vivo ? Math.min(1.3, power) * suave(t / .1) * (1 - suave((t - 1.5) / .9)) : 0;
    const cx = largo ? w - 43 : w / 2, cy = h / 2, R = largo ? 31 : Math.min(w, h) / 2 - 3.4;
    const px = largo ? (x * w - cx) / R : x * 2 - 1, py = y * 2 - 1;
    if (!mem.geo) {
      const G = mem.geo = { u: new Float32Array(N * N), v: new Float32Array(N * N), luz: new Float32Array(N * N), aro: new Float32Array(N * N) };
      for (let b = 0, n = 0; b < N; b++) for (let a = 0; a < N; a++, n++) {
        const u = (a + .5) / N * 2 - 1, v = (b + .5) / N * 2 - 1, r = u * u + v * v, z = Math.sqrt(Math.max(0, 1 - r)), q = 1 + .42 * (1 - z);
        G.u[n] = u * q; G.v[n] = v * q; G.luz[n] = r > 1.2 ? -1 : .97 + .1 * (-.42 * u - .66 * v + .5 * z); G.aro[n] = Math.pow(1 - z, 2.6);
      }
    }
    const G = mem.geo, M = malha(mem, 'fluido', N, N), D = M.d.data, linha = new Float32Array(N), nivel = 1 - 2 * cota;
    const gira = forca * 2.6 * Math.sin(Math.min(1, t / 1.9) * Math.PI), borda = Math.min(1, 6 * Math.min(cota, 1 - cota));
    for (let a = 0; a < N; a++) {
      const u = (a + .5) / N * 2 - 1;
      linha[a] = nivel + borda * (.03 * sn(u * 3 + T * 1.15) + .018 * sn(u * 5.7 - T * 1.6) + forca * (.2 * u * Math.sin(t * 7.4) * (px < 0 ? 1 : -1) + .05 * Math.sin(u * 7 - t * 13)));
    }
    for (let b = 0, n = 0; b < N; b++) {
      const v = (b + .5) / N * 2 - 1;
      for (let a = 0; a < N; a++, n++) {
        const luz = G.luz[n], o = n * 4;
        if (luz < 0) { D[o + 3] = 0; continue; }
        const cheio = cota <= 0 ? 0 : cota >= 1 ? 1 : limit((v - linha[a]) * N * .5 + .5), aro = G.aro[n];
        let r = vazio[0] - aro * 26, e = vazio[1] - aro * 24, f = vazio[2] - aro * 18;
        if (cheio) {
          let U = G.u[n], V = G.v[n];
          if (gira) { const dx = U - px, dy = V - py, z = gira * Math.exp(-(dx * dx + dy * dy) * 1.9), s = Math.sin(z), c = Math.cos(z); U = px + dx * c - dy * s; V = py + dx * s + dy * c; }
          const p = U * 1.35 + .95 * sn(V * 1.7 + T * .43) + .42 * sn(U * 1.9 - V * 2.4 + T * .33), q = V * 1.45 + .95 * sn(U * 1.6 - T * .37) + .42 * sn(p * 2.1 + T * .29);
          const m = .5 + .5 * sn(p * 1.75 + q * .85), z = .5 + .5 * sn(q * 2.05 - p * .8 + T * .21);
          let fio = 1 - Math.abs(sn(p * 1.9 - q * 1.55 + T * .17)); fio = fio * fio * (.45 + .55 * z);
          const s = z * z * .85, d = fio * .92;
          let A = c1[0] + (c2[0] - c1[0]) * m, B = c1[1] + (c2[1] - c1[1]) * m, C = c1[2] + (c2[2] - c1[2]) * m;
          A += (c3[0] - A) * s; B += (c3[1] - B) * s; C += (c3[2] - C) * s;
          A += (c0[0] - A) * d; B += (c0[1] - B) * d; C += (c0[2] - C) * d;
          // Furta-cor de madrepérola, bem de leve.
          const w = p * 2.3 + q * 1.3 + T * .11; A += furta * sn(w); B += furta * sn(w + 2.09); C += furta * sn(w + 4.19);
          A += (tinta[0] - A) * aro * .2; B += (tinta[1] - B) * aro * .2; C += (tinta[2] - C) * aro * .2;
          r += (A - r) * cheio; e += (B - e) * cheio; f += (C - f) * cheio;
        }
        D[o] = r * luz; D[o + 1] = e * luz; D[o + 2] = f * luz; D[o + 3] = 255;
      }
    }
    M.p.putImageData(M.d, 0, 0);
    if (largo) {
      g.fillStyle = grad(g, 0, 0, w, h, cor(base), cor(base), cor(mix(base, halo, .3))); g.fillRect(0, 0, w, h);
      const f = g.createRadialGradient(cx, cy + 8, R * .8, cx, cy + 8, R * 3.4); const z = .5 + .08 * sn(T * 1.05); f.addColorStop(0, cor(halo, z)); f.addColorStop(.35, cor(halo, z * .62)); f.addColorStop(.65, cor(halo, z * .2)); f.addColorStop(1, cor(halo, 0)); g.fillStyle = f; g.fillRect(0, 0, w, h);
    }
    // Halo que respira.
    const sopro = .5 + .5 * sn(T * 1.05), H = R + 1.2 + 2.1 * sopro;
    let f = g.createRadialGradient(cx, cy, R - 2, cx, cy, H + .01); f.addColorStop(0, cor(halo, .75)); f.addColorStop(1, cor(halo, 0)); dot(g, cx, cy, H, f);
    g.save(); g.beginPath(); g.arc(cx, cy, R, 0, tau); g.clip();
    g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(M.q, cx - R, cy - R, 2 * R, 2 * R);
    // Superfície do fluido, vista um pouco de cima.
    if (cota > .015 && cota < .985) {
      const Y = cy + nivel * R, c = Math.sqrt(Math.max(0, 1 - nivel * nivel)) * R, a = forca * .2 * Math.sin(t * 7.4) * (px < 0 ? 1 : -1);
      g.save(); g.translate(cx, Y); g.rotate(a); g.beginPath(); g.ellipse(0, 0, c * .985, c * .135, 0, 0, tau);
      const z = i === 1 ? .22 : 1; g.fillStyle = grad(g, -c, 0, c, 0, cor(mix(c1, c0, z), .95), cor(mix(c1, c0, z * .55), .85), cor(mix(c3, c0, z * .4), .95)); g.fill(); g.lineWidth = .9; g.strokeStyle = 'rgba(255,255,255,.95)'; g.stroke(); g.restore();
    }
    // Luz que atravessa o vidro e se junta embaixo.
    const lx = cx + R * (.3 + .1 * sn(T * .5)), ly = cy + R * .62; f = g.createRadialGradient(lx, ly, 0, lx, ly, R * .62); f.addColorStop(0, `rgba(255,255,255,${.5 + .16 * sn(T * .8)})`); f.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = f; g.fillRect(cx - R, cy - R, 2 * R, 2 * R);
    f = g.createRadialGradient(cx, cy - R * .1, R * .72, cx, cy, R); f.addColorStop(0, cor(tinta, 0)); f.addColorStop(.8, cor(tinta, .07)); f.addColorStop(1, cor(tinta, .3)); g.fillStyle = f; g.fillRect(cx - R, cy - R, 2 * R, 2 * R);
    g.restore();
    // Reflexos do vidro.
    g.save(); g.translate(cx, cy); g.rotate(-.62); f = grad(g, 0, -R * .95, 0, -R * .5, `rgba(255,255,255,${i === 1 ? .5 : .96})`, `rgba(255,255,255,${i === 1 ? .03 : .1})`); g.beginPath(); g.ellipse(0, -R * .74, R * .43, R * .17, 0, 0, tau); g.fillStyle = f; g.fill(); g.restore();
    g.beginPath(); g.arc(cx, cy, R - 1.3, .28, 1.75); g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 1.3; g.lineCap = 'round'; g.stroke();
    g.beginPath(); g.arc(cx, cy, R - .3, 0, tau); g.strokeStyle = cor(tinta, .34); g.lineWidth = .6; g.stroke();
  }

  // Mármore. Pedra branca sobre pedra negra, com um fio de ouro na divisa. Os veios correm como líquido.
  function marmore(g, w, h, i, k, t, x, y, power, vida = 0, mem = {}) {
    const largo = w > 100, cota = limit(k), T = vida * .8 + 5 + i * 8.3, L = largo ? 150 : 66, C = largo ? 48 : 70;
    const vivo = power > 0 && t > 0 && t < 2.4, forca = vivo ? Math.min(1.3, power) * suave(t / .1) * (1 - suave((t - 1.2) / 1.2)) : 0;
    if (!mem.r1) { mem.r1 = ruido(64, 64, 5, 5, 11 + i); mem.r2 = ruido(64, 64, 11, 11, 47 + i); }
    const A = mem.r1, B = mem.r2, M = malha(mem, 'pedra', L, C), D = M.d.data, e = largo ? 1 / 74 : 1 / 70, prop = w * e, px = x * prop, py = y * h * e;
    if (mem.larga !== w) {
      // Perto dos números a pedra fica mais lisa. O mapa é fixo, então basta calcular uma vez.
      mem.larga = w; mem.liso = new Float32Array(L * C); mem.cai = Float32Array.from({ length: 257 }, (_, n) => Math.exp(-n / 32));
      for (let n = 0; n < L * C; n++) {
        const u = (n % L + .5) / L * prop - .5, v = (Math.floor(n / L) + .5) / C * h * e;
        mem.liso[n] = largo ? 1 - .92 * Math.exp(-u * u * 1.9 - (v - .5) * (v - .5) * 3.2) : 1 - .76 * Math.exp(-u * u * 3.6 - (v - .47) * (v - .47) * 4.8);
      }
    }
    const liso = mem.liso, cai = mem.cai;
    const am = (r, a, b) => { const X = a & 63, Y = b & 63, fx = a - Math.floor(a), fy = b - Math.floor(b), X1 = (X + 1) & 63, Y1 = (Y + 1) & 63, p = r[Y * 64 + X], q = r[Y1 * 64 + X]; return p + (r[Y * 64 + X1] - p) * fx + ((q + (r[Y1 * 64 + X1] - q) * fx) - (p + (r[Y * 64 + X1] - p) * fx)) * fy; };
    const f1 = mem.f1 ||= new Float32Array(L), d1 = mem.d1 ||= new Float32Array(L);
    const folga = Math.min(1, 5 * Math.min(cota, 1 - cota)), volta = prop + 2.6, luzX = (T * .34) % volta - 1;
    for (let b = 0, n = 0; b < C; b++) {
      const v = (b + .5) / C * h * e;
      let fa = 0, da = 0;
      for (let a = 0; a < L; a++, n += 4) {
        let u = (a + .5) / L * prop, V = v;
        if (forca) { const dx = u - px, dy = v - py, z = forca * 2.2 * Math.sin(Math.min(1, t / 2) * Math.PI) * Math.exp(-(dx * dx + dy * dy) * 7), s = Math.sin(z), c = Math.cos(z); u = px + dx * c - dy * s; V = py + dx * s + dy * c; }
        // Coordenadas na diagonal da pedra: os veios correm compridos e se ramificam.
        const ao = u * .8 + V * .6, tr = V * .8 - u * .6;
        const qx = am(A, 200 + u * 15 + T * .8, 200 + V * 15) - .5, qy = am(A, 231 + u * 15, 217 + V * 15 - T * .7) - .5, qz = am(B, 220 + u * 24 - T * .5, 209 + V * 24) - .5;
        const f = am(A, 206 + ao * 7 + qx * 11 + T * .35, 203 + tr * 21 + qy * 13 + qz * 3.4) - .5, d = am(B, 240 + ao * 9 + qy * 9, 211 + tr * 30 + qx * 15 + qz * 3 + T * .3) - .5;
        const calma = liso[n >> 2], nuvem = qx + qy;
        // A largura do veio acompanha a inclinação do ruído. Sem isso, o traço fino sai pontilhado.
        const forte = limit(.35 + 2.2 * (qx - qy + .12)), sf = a && b ? Math.abs(f - fa) + Math.abs(f - f1[a]) : 0, sd = a && b ? Math.abs(d - da) + Math.abs(d - d1[a]) : 0;
        f1[a] = fa = f; d1[a] = da = d;
        const kf = 15 - 6 * forte, ef = Math.max(1, sf * kf * 1.3), ed = Math.max(1, sd * 19.5), v0 = limit(1 - Math.abs(f) * kf / ef), f0 = limit(1 - Math.abs(d) * 15 / ed), rv = Math.sqrt(v0), rf = Math.sqrt(f0);
        const veio = v0 * (rv + (1 - rv) * Math.min(1, ef - 1)) * forte / Math.sqrt(ef), fino = f0 * (rf + (1 - rf) * Math.min(1, ed - 1)) * limit(.5 + 2 * qz) * .7 / ed;
        // Brilho do polimento, que atravessa a pedra.
        const q0 = (u + v * .5 - luzX) * 3.4, q2 = q0 * q0, sol = q2 < 8 ? cai[q2 * 32 | 0] : 0;
        const pos = largo ? u / prop : 1 - v / (h * e), onda = folga * (.035 * sn((largo ? v * 5 : u * 4.4) + T * 1.1) + .05 * qx);
        const dist = cota <= 0 ? 1 : cota >= 1 ? -1 : pos - cota + onda, larga = (largo ? .009 : .024) * (.3 + .7 * calma), preto = limit(dist / (larga * .7) + .5), ouro = cota <= 0 || cota >= 1 ? 0 : limit(1.5 - Math.abs(dist) / larga);
        const m = limit(veio + fino) * calma;
        const cinza = limit(.2 - nuvem) * .66 * calma * calma + limit(1 - Math.abs(f) * 4.5) * .55 * forte * calma;
        let R0 = 250 + 5 * sol - 26 * cinza - 118 * m, G0 = 249 + 6 * sol - 24 * cinza - 114 * m, B0 = 247 + 8 * sol - 19 * cinza - 102 * m;
        const dou = limit(fino * 2.2 - veio) * limit(.5 + 3 * qx) * calma * calma * calma;
        R0 += (212 - R0) * dou; G0 += (164 - G0) * dou; B0 += (84 - B0) * dou;
        const P = 11 + 9 * limit(.5 + nuvem) + 13 * sol + 200 * limit(m * (.65 + .5 * m));
        R0 += (P - R0) * preto; G0 += (P - G0) * preto; B0 += (P + 3 - B0) * preto;
        if (ouro) { const z = .5 + .5 * sn((largo ? v * 9 : u * 7) - T * 2.6), r = 176 + 79 * z, s = 122 + 108 * z, q = 46 + 122 * z * z; R0 += (r - R0) * ouro; G0 += (s - G0) * ouro; B0 += (q - B0) * ouro; }
        D[n] = R0; D[n + 1] = G0; D[n + 2] = B0; D[n + 3] = 255;
      }
    }
    M.p.putImageData(M.d, 0, 0);
    g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(M.q, 0, 0, w, h);
  }

  // Seda e Cromo são um material só na pílula inteira: cada célula lê o próprio lugar e a cor das vizinhas, e as emendas somem. Na miniatura do menu entram as três cores, sem medidor.
  const FAMILIA = { claude: 0, codex: 1, antigravity: 2 };
  function vizinhanca(g, i, largo) {
    const c = !largo && g.canvas.parentElement, de = n => n?.classList?.contains('li-unit') ? FAMILIA[n.dataset.p] ?? 1 : i;
    return c?.classList?.contains('li-unit') ? [c.offsetLeft / 72, c.offsetTop / 72, de(c.previousElementSibling), de(c.nextElementSibling), !!c.nextElementSibling && c.nextElementSibling.offsetTop === c.offsetTop || !!c.previousElementSibling && c.previousElementSibling.offsetTop === c.offsetTop] : [0, 1, 0, 2, false, true];
  }
  // A onda do clique morre antes de chegar na célula vizinha.
  const margem = c => suave(Math.min(c, 1 - c) / .3);
  // Medidor fino embaixo do número. A ponta acende e respira.
  function medidor(g, w, h, cota, trilho, cheio, brilho, T) {
    const l = 40, a = (w - l) / 2, b = h - 14.5, e = 3.4, f = cota > 0 ? Math.max(e, l * cota) : 0;
    g.beginPath(); g.roundRect(a, b, l, e, e / 2); g.fillStyle = trilho; g.fill();
    if (!f) return;
    g.beginPath(); g.roundRect(a, b, f, e, e / 2); g.fillStyle = cheio; g.fill();
    const s = ((T * .22) % 1.6) * l; g.save(); g.clip(); g.fillStyle = grad(g, a + s - 12, 0, a + s + 2, 0, cor(brilho, 0), cor(brilho, .6), cor(brilho, 0)); g.fillRect(a + s - 12, b, 14, e); g.restore();
  }

  // Seda. Um só tecido de cetim atravessa a pílula inteira e ondula sem parar. A cor passa de uma célula para a outra e enfraquece com o gasto.
  // Por ferramenta: luz da crista, cor viva, cor funda e cor de apoio.
  const TINTAS = [
    [255, 238, 224, 255, 178, 138, 240, 112, 118, 255, 146, 182],
    [234, 240, 255, 152, 186, 255, 100, 112, 238, 192, 158, 255],
    [226, 253, 246, 124, 228, 208, 30, 166, 180, 124, 204, 252]
  ];
  const FIO = Float32Array.from({ length: 1025 }, (_, n) => Math.exp(-n / 102.4));
  function seda(g, w, h, i, k, t, x, y, power, vida = 0, mem = {}) {
    const largo = w > 100, cota = limit(k), T = vida * .62 + 4, L = largo ? 170 : 84, C = Math.round(L * h / w), e = w / L / 72, alto = h / 72, comp = w / 72, [ox, oy, antes, depois, deitada, mini] = vizinhanca(g, i, largo);
    const eu = TINTAS[i], ant = TINTAS[antes], dep = TINTAS[depois], tom = mem.tom ||= new Float32Array(12);
    const vivo = power > 0 && t > 0 && t < 2.4, forca = vivo ? Math.min(1.3, power) * suave(t / .12) * (1 - suave((t - 1.1) / 1.3)) : 0;
    const M = malha(mem, 'pano', L, C), D = M.d.data, px = x * comp, py = y * alto, P = mem.dobraA ||= new Float32Array(L + 1), Q = mem.dobraB ||= new Float32Array(L + 1), F = 1.15 / 72 / e, proprio = .3 + .7 * Math.pow(cota, .7);
    const dA = (X, Y) => 1.02 * X + .8 * Y + .4 * sn(Y * 1.9 - X * 1.2 + T * .55) + .17 * sn(X * 3.3 + Y * 1.3 - T * .74) - T * .085;
    const dB = (X, Y) => .7 * X - 1.25 * Y + .32 * sn(X * 2.3 + Y * 1.1 + T * .62) + .19 * sn(Y * 3.1 - X * 1.7 - T * .5) + T * .1;
    let misto = true;
    for (let b = -1, n = 0; b < C; b++) {
      const v = (b + .5) * e; let pe = 0, qe = 0;
      for (let a = -1; a < L; a++) {
        const u = (a + .5) * e; let X = u + ox, Y = v + oy, onda = 0;
        if (forca) { const dx = u - px, dy = v - py, r = Math.sqrt(dx * dx + dy * dy) + .001, z = r - t * .95; onda = forca * .13 * Math.exp(-z * z * 26) * (largo ? 1 : margem(deitada ? u / comp : v / alto)); X += dx / r * onda; Y += dy / r * onda; }
        // Duas camadas de pano. Cada dobra nasce clara na crista e escurece até entrar debaixo da próxima.
        const p = dA(X, Y), q = dB(X, Y), o = a + 1, wp = Math.max(.02, (Math.abs(p - pe) + Math.abs(p - P[o])) * F), wq = Math.max(.02, (Math.abs(q - qe) + Math.abs(q - Q[o])) * F);
        pe = P[o] = p; qe = Q[o] = q; if (a < 0 || b < 0) continue;
        const fp = p - Math.floor(p), fq = q - Math.floor(q), ep = Math.min(1, fp / wp), eq = Math.min(1, fq / wq);
        const s = limit(.64 * ep * (1 - fp) + .4 * eq * (1 - fq)), crista = FIO[fp * 1024 | 0] * ep + .55 * FIO[fq * 1024 | 0] * eq, brilho = .5 + .5 * sn(p * 3.1 + q * 2 + T * .3), lado = limit(.5 + .6 * sn(X * 1.5 - Y * 1.2 + T * .4)), f = 1 - s;
        let R = 255 - 30 * f * f - 6 * f, G = 255 - 31 * f * f - 7 * f, B = 255 - 17 * f * f - 2 * f, tinta;
        let ma = 0, md = 0;
        if (largo) { const z = cota <= 0 ? 0 : cota >= 1 ? 1 : limit(.5 + 5 * (cota * comp - u + .05 * (s - .5) + .05 * sn(Y * 5 + T * 1.4))); tinta = z * z * (3 - 2 * z); }
        else {
          // Perto da emenda a cor caminha até o meio do caminho entre as duas vizinhas.
          const c = deitada ? u / comp : v / alto, torto = .16 * (s - .5) + .07 * sn((deitada ? Y : X) * 4 + T * .5), za = limit(1 - c / .42), zd = limit(1 - (1 - c) / .42);
          ma = antes === i ? 0 : .5 * za * za * (3 - 2 * za); md = depois === i ? 0 : .5 * zd * zd * (3 - 2 * zd); const j = Math.max(antes === i ? 0 : za, depois === i ? 0 : zd);
          tinta = proprio + (.8 - proprio) * j * j; if (ma) ma = limit(ma + torto * za * (1 - za)); if (md) md = limit(md + torto * zd * (1 - zd));
        }
        if (tinta) {
          if (ma || md) { misto = true; const z = 1 - ma - md; for (let c = 0; c < 12; c++) tom[c] = eu[c] * z + ant[c] * ma + dep[c] * md; } else if (misto) { misto = false; tom.set(eu); }
          const z = f * f * .72, l = s * s * .9;
          let A = tom[3] + (tom[9] - tom[3]) * lado, E = tom[4] + (tom[10] - tom[4]) * lado, N = tom[5] + (tom[11] - tom[5]) * lado;
          A += (tom[6] - A) * z; E += (tom[7] - E) * z; N += (tom[8] - N) * z; A += (tom[0] - A) * l; E += (tom[1] - E) * l; N += (tom[2] - N) * l;
          R += (A - R) * tinta; G += (E - G) * tinta; B += (N - B) * tinta;
        }
        const c = limit(crista * .6 * (.5 + .5 * brilho) + onda * 2.6); R += (255 - R) * c; G += (255 - G) * c; B += (255 - B) * c;
        D[n] = R; D[n + 1] = G; D[n + 2] = B; D[n + 3] = 255; n += 4;
      }
    }
    M.p.putImageData(M.d, 0, 0);
    g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(M.q, 0, 0, w, h);
    if (!largo && !mini) medidor(g, w, h, cota, 'rgba(28,21,51,.16)', '#1c1533', [150, 132, 214], T);
  }

  // Cromo. Metal líquido em vidro preto. O reflexo vem de uma faixa de luz pronta, lida um pouco fora de lugar em cada cor: é daí que sai o furta-cor.
  const REFLEXO = (() => {
    const pontos = [[0, .5], [.1, .14], [.2, .04], [.29, .3], [.36, .94], [.42, 1], [.49, .42], [.55, .06], [.61, .03], [.68, .34], [.74, .98], [.8, 1], [.87, .44], [.94, .16], [1, .3]], r = new Float32Array(1024);
    for (let n = 0, m = 0; n < 1024; n++) { const s = n / 1023; while (s > pontos[m + 1][0]) m++; const [a, p] = pontos[m], [b, q] = pontos[m + 1], z = (s - a) / (b - a); r[n] = p + (q - p) * z * z * (3 - 2 * z); }
    return r;
  })();
  const METAIS = [[1.03, .985, .955], [.94, .98, 1.05], [.94, 1.02, 1]];
  function cromo(g, w, h, i, k, t, x, y, power, vida = 0, mem = {}) {
    const largo = w > 100, cota = limit(k), T = vida * .6 + 3, L = largo ? 176 : 96, C = Math.round(L * h / w), e = w / L / 72, alto = h / 72, comp = w / 72, [ox, oy, antes, depois, deitada, mini] = vizinhanca(g, i, largo);
    const eu = METAIS[i], ant = METAIS[antes], dep = METAIS[depois], cx = comp / 2, cy = alto / 2, proprio = .42 + .58 * Math.pow(cota, .7);
    const vivo = power > 0 && t > 0 && t < 2.4, forca = vivo ? Math.min(1.3, power) * suave(t / .12) * (1 - suave((t - 1.1) / 1.3)) : 0;
    const M = malha(mem, 'metal', L, C), D = M.d.data, px = x * comp, py = y * alto;
    // A inclinação do líquido sai da derivada exata das ondas, e não da diferença entre pontos: assim o reflexo fica liso, sem grão.
    for (let b = 0, n = 0; b < C; b++) {
      const v = (b + .5) * e, Y = v + oy;
      for (let a = 0; a < L; a++, n += 4) {
        const u = (a + .5) * e, X = u + ox;
        const a1 = Y * 1.9 + T * .5, a2 = X * 2.7 - Y * 2.1 + T * .71, b1 = X * 1.7 - T * .43, p = X * 1.25 + .6 * sn(a1) + .2 * sn(a2), c2 = .54 * sn(a2 + 1.5708), px1 = 1.25 + c2, py1 = 1.14 * sn(a1 + 1.5708) - c2 * .7778;
        const b2 = Y * 2.5 + p * 1.3 - T * .6, q = Y * 1.15 + .6 * sn(b1) + .2 * sn(b2), d2 = .2 * sn(b2 + 1.5708), qx1 = 1.02 * sn(b1 + 1.5708) + d2 * 1.3 * px1, qy1 = 1.15 + d2 * (2.5 + 1.3 * py1);
        const c1 = sn(p * 2.1 + q * 1.1 + T * .3 + 1.5708), c3 = .55 * sn(q * 2.6 - p * 1.2 - T * .36 + 1.5708);
        let gx = c1 * (2.1 * px1 + 1.1 * qx1) + c3 * (2.6 * qx1 - 1.2 * px1), gy = c1 * (2.1 * py1 + 1.1 * qy1) + c3 * (2.6 * qy1 - 1.2 * py1);
        if (forca) { const dx = u - px, dy = v - py, r = Math.sqrt(dx * dx + dy * dy) + .001, z = r - t * .9, f = forca * 6 * Math.exp(-z * z * 15) * Math.cos(z * 9) * (largo ? 1 : margem(deitada ? u / comp : v / alto)); gx += dx / r * f; gy += dy / r * f; }
        const r = gy * .17 + gx * .09, o = limit(.5 + .72 * r / (1 + Math.abs(r))) * 983 + 20, fuga = 9;
        const U = largo ? (u - .66) / 1.25 : (u - cx) / .4, V = largo ? (v - cy) / .56 : (v - cy) / .37, calma = 1 - .8 * Math.exp(-(U * U + V * V) * .95);
        let ma = 0, md = 0, luz;
        if (largo) { const z = cota <= 0 ? 0 : cota >= 1 ? 1 : limit(.5 + 7 * (cota * comp - u + .03 * sn(v * 6 + T * 1.7))); luz = .13 + .87 * z * z * (3 - 2 * z); }
        else { const c = deitada ? u / comp : v / alto, za = antes === i ? 0 : limit(1 - c / .42), zd = depois === i ? 0 : limit(1 - (1 - c) / .42), j = Math.max(za, zd); ma = .5 * za * za * (3 - 2 * za); md = .5 * zd * zd * (3 - 2 * zd); luz = proprio + (.7 - proprio) * j * j; }
        luz *= calma * 240;
        const A = REFLEXO[o - fuga | 0] * (eu[0] + (ant[0] - eu[0]) * ma + (dep[0] - eu[0]) * md), E = REFLEXO[o | 0] * (eu[1] + (ant[1] - eu[1]) * ma + (dep[1] - eu[1]) * md), F = REFLEXO[o + fuga | 0] * (eu[2] + (ant[2] - eu[2]) * ma + (dep[2] - eu[2]) * md);
        D[n] = 12 + A * luz; D[n + 1] = 12 + E * luz; D[n + 2] = 16 + F * luz; D[n + 3] = 255;
      }
    }
    M.p.putImageData(M.d, 0, 0);
    g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(M.q, 0, 0, w, h);
    if (!largo && !mini) medidor(g, w, h, cota, 'rgba(255,255,255,.26)', '#ffffff', [138, 150, 178], T);
  }

  // Cenas. Órbita, Tempestade, Névoa, Calibre e Dragão pintam um quadro só na pílula inteira, e cada célula mostra a parte dela.
  function cena(g, w, h, largo) {
    const c = !largo && g.canvas.parentElement, un = n => n?.classList?.contains('li-unit');
    if (!un(c)) return [0, 0, w, h, false, !largo];
    let a = c, b = c; while (un(a.previousElementSibling)) a = a.previousElementSibling; while (un(b.nextElementSibling)) b = b.nextElementSibling;
    return [c.offsetLeft - a.offsetLeft, c.offsetTop - a.offsetTop, b.offsetLeft + b.offsetWidth - a.offsetLeft, b.offsetTop + b.offsetHeight - a.offsetTop, a !== b && a.offsetTop === b.offsetTop, false];
  }
  // O que já foi gasto perde a luz. No cartão, da ponta da cota em diante. Na pílula, no miolo da célula, sem marcar a emenda.
  function veu(g, w, h, cota, c, a, largo, deitada) {
    if (cota >= 1) return;
    if (largo) { const X = cota * w; g.fillStyle = grad(g, X - 8, 0, X + 8, 0, cor(c, 0), cor(c, a * .5), cor(c, a)); g.fillRect(X - 8, 0, w - X + 8, h); return; }
    const f = a * .62 * (1 - Math.pow(cota, .7)); g.fillStyle = grad(g, 0, 0, deitada ? w : 0, deitada ? 0 : h, cor(c, 0), cor(c, f), cor(c, f), cor(c, 0)); g.fillRect(0, 0, w, h);
  }
  // Fundo calmo atrás do número, para ler de relance.
  function calmaria(g, w, h, c, a, largo) {
    g.save(); g.translate(largo ? 56 : w / 2, h * (largo ? .52 : .46)); g.scale(largo ? 78 : 40, largo ? 40 : 34);
    const f = g.createRadialGradient(0, 0, 0, 0, 0, 1); f.addColorStop(0, cor(c, a)); f.addColorStop(.5, cor(c, a * .72)); f.addColorStop(1, cor(c, 0)); g.fillStyle = f; g.fillRect(-1, -1, 2, 2); g.restore();
  }
  const QUEDA = Float32Array.from({ length: 1025 }, (_, n) => n < 1024 ? Math.exp(-n / 128) : 0), cai = v => QUEDA[v >= 8 ? 1024 : v * 128 | 0];
  // Textura de tufos, que emenda nos quatro lados. Guarda a altura e o lado que pega luz.
  let TUFOS;
  function tufos() {
    if (TUFOS) return TUFOS;
    const N = 128, H = new Float32Array(N * N); let soma = 0;
    for (let o = 0, q = 4, f = 1; o < 5; o++, q *= 2, f *= .52) {
      const G = Float32Array.from({ length: q * q }, (_, n) => seed(n * 1.37 + o * 91.7 + 3.1)), s = q / N; soma += f;
      for (let b = 0, n = 0; b < N; b++) {
        const Y = b * s | 0, v = suave(b * s - Y), l = Y * q, m = (Y + 1) % q * q;
        for (let a = 0; a < N; a++, n++) { const X = a * s | 0, u = suave(a * s - X), Z = (X + 1) % q, r = (G[l + X] * (1 - u) + G[l + Z] * u) * (1 - v) + (G[m + X] * (1 - u) + G[m + Z] * u) * v; H[n] += f * Math.min(1, Math.abs(2 * r - 1) * 1.6); }
      }
    }
    TUFOS = new Float32Array(N * N * 2);
    for (let b = 0, n = 0; b < N; b++) for (let a = 0; a < N; a++, n++) { TUFOS[n * 2] = H[n] / soma; TUFOS[n * 2 + 1] = (H[n] - H[((b - 3) & 127) * N + ((a + 2) & 127)]) / soma; }
    return TUFOS;
  }

  // Órbita. A borda do planeta vista do espaço. O sol nasce atrás dela, e as cidades passam lá embaixo.
  let LUZES;
  function luzes() {
    if (LUZES) return LUZES;
    LUZES = new Float32Array(128 * 128);
    for (let c = 0; c < 15; c++) {
      const X = seed(c * 3.7 + 1) * 128, Y = seed(c * 5.9 + 2) * 128, r = 3 + 8 * seed(c * 2.3);
      for (let n = 0; n < 46; n++) { const a = seed(n * 1.9 + c * 7.7) * tau, d = r * Math.pow(seed(n * 2.7 + c * 4.1), 1.4), x = X + d * Math.cos(a) * 1.3 & 127, y = Y + d * Math.sin(a) & 127; LUZES[y * 128 + x] = Math.max(LUZES[y * 128 + x], (1 - d / r * .6) * (.35 + .65 * seed(n * 3.3 + c))); }
      // Estradas que ligam uma cidade à seguinte.
      const Z = seed(c * 3.7 + 4.7) * 128 - X, V = seed(c * 5.9 + 7.9) * 128 - Y;
      for (let n = 0; n < 60; n++) { const u = n / 60, x = X + Z * u + 3 * Math.sin(u * 7 + c) & 127, y = Y + V * u + 3 * Math.cos(u * 5 + c) & 127; if (seed(n * 5.1 + c * 3) > .55) LUZES[y * 128 + x] = Math.max(LUZES[y * 128 + x], .26); }
    }
    const B = new Float32Array(LUZES.length); for (let n = 0; n < B.length; n++) { const v = LUZES[n]; if (!v) continue; const y = n >> 7, x = n & 127; for (let b = -2; b <= 2; b++) for (let a = -2; a <= 2; a++) B[((y + b) & 127) << 7 | (x + a) & 127] += v * Math.exp(-(a * a + b * b) * .9) * (a || b ? .5 : 1); }
    LUZES = B.map(v => Math.min(1.15, v)); return LUZES;
  }
  const ARES = [[[255, 132, 70], [255, 206, 160]], [[62, 124, 255], [170, 214, 255]], [[36, 190, 190], [176, 250, 236]]];
  function orbita(g, w, h, i, k, t, x, y, power, vida = 0, mem = {}) {
    const largo = w > 100, cota = limit(k), T = vida + 5, [ox, oy, W, H, deitada, mini] = cena(g, w, h, largo), plano = largo || deitada;
    const vivo = power > 0 && t > 0 && t < 2.4, forca = vivo ? Math.min(1.3, power) * suave(t / .1) * (1 - suave((t - .5) / 1.8)) : 0;
    const R = plano ? 520 : mini ? 88 : 150, cx = plano ? W * .5 : W * .22, cy = (plano ? H * .7 : mini ? H * .5 : H > h * 1.5 ? h * Math.max(1, Math.floor(H / h / 2 + .2)) - 1 : H * .84) + R;
    const L = Math.round(w * (largo ? .9 : 1.12)), C = Math.round(L * h / w), e = w / L, M = malha(mem, 'orbe', L, C), D = M.d.data, nu = tufos(), ci = luzes(), chave = [ox, oy, W, H].join();
    // A geometria não muda: distância até a borda e o ponto do chão que cada pixel enxerga.
    if (mem.lugar !== chave) {
      mem.lugar = chave; const q = mem.geo = new Float32Array(L * C * 3);
      for (let b = 0, n = 0; b < C; b++) for (let a = 0; a < L; a++, n += 3) { const X = (a + .5) * e + ox - cx, Y = (b + .5) * e + oy - cy, r = Math.sqrt(X * X + Y * Y); q[n] = r - R; const fundo = Math.max(0, R - r), f = 34 / (34 + fundo); q[n + 1] = X * (.62 + .9 * f) + 640; q[n + 2] = 1280 - (.6 * fundo + 58 * Math.log(1 + fundo / 34)) * (plano ? 1.3 : 1); }
    }
    const ar = ARES[largo ? i : 1], [f0, f1, f2] = ar[0], [l0, l1, l2] = ar[1], xs = largo ? 8 + (w - 16) * cota : W * (.68 + .2 * sn(T * .21)), as = Math.asin((xs - cx) / (R + 1)), Sx = cx + (R + 1) * Math.sin(as) - ox, Sy = cy - (R + 1) * Math.cos(as) - oy + .8 * sn(T * .21), I = (.86 + .14 * sn(T * .33)) * (largo && !cota ? .25 : 1) + forca * .3, geo = mem.geo, anda = T * 6.5;
    for (let b = 0, n = 0, m = 0; b < C; b++) {
      const Y = (b + .5) * e - Sy, fio = cai(Math.abs(Y) / 1.1) * .55 * I;
      for (let a = 0; a < L; a++, n += 4, m += 3) {
        const X = (a + .5) * e - Sx, q = X * X + Y * Y, perto = 1 / (1 + q / 1500), d = geo[m]; let A, E, F;
        if (d > 0) {
          const s = cai(d / 1.5) * (.34 + 1.1 * perto * I), v = cai(d / (5 + 9 * perto)) * (.16 + .95 * perto * I), o = perto * perto * perto * v;
          A = 4 + f0 * v + l0 * s + 150 * o; E = 6 + f1 * v + l1 * s + 70 * o; F = 13 + f2 * v + l2 * s;
        } else {
          const D2 = -d, s = cai(D2 / 3) * (.3 + 1 * perto * I), U = geo[m + 1], V = geo[m + 2] - anda, U2 = U * .8 + 31, V2 = V * .8, x0 = Math.floor(U2), y0 = Math.floor(V2), fu = U2 - x0, fv = V2 - y0, z0 = (y0 & 127) << 7, z1 = (y0 + 1 & 127) << 7, x1 = x0 + 1 & 127, x2 = x0 & 127;
          const c = (nu[(z0 | x2) * 2] * (1 - fu) + nu[(z0 | x1) * 2] * fu) * (1 - fv) + (nu[(z1 | x2) * 2] * (1 - fu) + nu[(z1 | x1) * 2] * fu) * fv, nuv = Math.max(0, c - .3) * 1.9, dia = .13 + .95 * perto * perto * I * cai(D2 / 46), noite = Math.max(0, 1 - dia * 1.6) * (1 - .75 * Math.min(1, nuv)) * Math.min(1, D2 / 7), cid = ((ci[z0 | x2] * (1 - fu) + ci[z0 | x1] * fu) * (1 - fv) + (ci[z1 | x2] * (1 - fu) + ci[z1 | x1] * fu) * fv) * noite;
          A = 5 + 12 * dia + nuv * dia * 200 + 255 * cid + f0 * s * .8 + l0 * s * .3; E = 8 + 30 * dia + nuv * dia * 212 + 186 * cid + f1 * s * .8 + l1 * s * .3; F = 17 + 66 * dia + nuv * dia * 235 + 96 * cid + f2 * s * .8 + l2 * s * .3;
        }
        const S = I * (1.15 * cai(q / 16) + .42 / (1 + q / 42)) + fio / (1 + Math.abs(X) / 13);
        D[n] = A + 255 * S; D[n + 1] = E + 238 * S; D[n + 2] = F + 212 * S; D[n + 3] = 255;
      }
    }
    M.p.putImageData(M.d, 0, 0); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'low'; g.drawImage(M.q, 0, 0, w, h);
    const estrelas = (p, viva) => {
      for (let n = 0, q = Math.round(W * H / 190); n < q; n++) {
        if ((n % 4 === 0) !== viva) continue;
        const X = seed(n * 2.31 + 4) * W, Y = seed(n * 3.77 + 9) * H, d = Math.hypot(X - cx, Y - cy) - R; if (d < 5 || X < ox - 1 || X > ox + w || Y < oy - 1 || Y > oy + h) continue;
        const m = seed(n * 7.3), a = (viva ? .55 + .45 * sn(T * (1 + 2.4 * m) + n) : .2 + .6 * m) * Math.min(1, d / 26); dot(p, X - ox, Y - oy, (viva ? .55 : .35) + .55 * m * m, `rgba(235,242,255,${a.toFixed(3)})`);
      }
    };
    g.drawImage(camada(mem, 'fixas' + chave, g, w, h, p => estrelas(p, false)), 0, 0, w, h); estrelas(g, true);
    // De tempos em tempos, e em todo clique, uma estrela cadente risca o céu.
    const riscos = [], PE = 5.2, ne = Math.floor(T / PE), ue = (T - ne * PE) / 1.1; if (ue < 1 && !mini) riscos.push([ue, W * (.05 + .5 * seed(ne * 3.3)) - ox, H * (plano ? .1 : .05) + (cy - R) * .4 * seed(ne * 5.7) - oy, .85]); if (vivo && t < .9) riscos.push([t / .9, x * w - 12, y * h - 22, Math.min(1, power)]);
    for (const [u, x0, y0, f] of riscos) { const X = x0 + u * 74, Y = y0 + u * 30, a = f * Math.sin(Math.PI * u); g.strokeStyle = grad(g, X - 26, Y - 10.5, X, Y, 'rgba(255,255,255,0)', `rgba(255,255,255,${a.toFixed(3)})`); g.lineWidth = 1.3; g.lineCap = 'round'; g.beginPath(); g.moveTo(X - 26, Y - 10.5); g.lineTo(X, Y); g.stroke(); }
    calmaria(g, w, h, [4, 6, 13], .5, largo); veu(g, w, h, largo && cota ? Math.min(1, cota + .055) : cota, [4, 6, 13], .72, largo, deitada);
    if (!largo && !mini) medidor(g, w, h, cota, 'rgba(255,255,255,.26)', '#ffffff', [120, 160, 230], T);
  }

  // Tempestade. A torre de nuvens ao entardecer, a chuva embaixo dela e o raio que cai no mar.
  const raso = (W, H) => W > H * 1.4, BANCOS = new Map(), RELEVOS = new Map();
  // Largura, altura, raio do tufo, torres, luz, meio-tom e sombra de cada banco, do mais longe ao mais perto.
  const MASSAS = [
    [190, 72, 11, 4, [255, 214, 178], [226, 128, 122], [104, 66, 112]],
    [230, 92, 15, 4, [255, 188, 160], [176, 98, 126], [66, 48, 96]],
    [260, 96, 17, 4, [232, 150, 158], [104, 76, 132], [40, 36, 76]],
    [290, 92, 18, 5, [150, 124, 182], [58, 52, 100], [18, 19, 42]]
  ];
  function banco(n, m) {
    const nome = n + ':' + m.willReadFrequently; if (BANCOS.has(nome)) return BANCOS.get(nome);
    if (!RELEVOS.has(n)) RELEVOS.set(n, relevo(n));
    const { W, H, cor, brasa } = RELEVOS.get(n), tela = d => { const q = new OffscreenCanvas(W, H); q.getContext('2d', m).putImageData(d, 0, 0); return q; }, o = { larg: MASSAS[n][0], alto: MASSAS[n][1], e: W / MASSAS[n][0], cor: tela(cor), brasa: tela(brasa) };
    BANCOS.set(nome, o); return o;
  }
  function relevo(n) {
    const e = 1.4, [larg, alto, raio, torres, luz, meio, sombra] = MASSAS[n], W = Math.round(larg * e), H = Math.round(alto * e), chao = alto - 16, bolas = [];
    // Couve-flor: cada bola grande carrega bolas médias, e cada média carrega as pequenas.
    const cresce = (x, y, r, z, nivel, s) => {
      bolas.push([x, y, r, z]); if (nivel > 1) return;
      const q = nivel ? 6 : 9; for (let c = 0; c < q; c++) { const a = -Math.PI * (c + .15 + .7 * seed(s + c * 1.7)) / q, p = r * (.62 + .3 * seed(s + c * 2.9)); cresce(x + p * Math.cos(a) * 1.1, y + p * Math.sin(a) * .95, r * (.4 + .2 * seed(s + c * 4.3)), z + r * .55 * seed(s + c * 5.9), nivel + 1, s * 1.7 + c * 13.1); }
    };
    for (let c = 0; c < torres; c++) {
      const x = (c + .3 + .4 * seed(n * 7.1 + c * 3.3)) * larg / torres, a = .55 + .45 * seed(n * 3.7 + c * 5.1);
      cresce(x, chao - raio * .5, raio * 1.12, 0, 0, n * 31 + c * 7.7); cresce(x - raio * 1.15, chao, raio * .85, 2, 0, n * 17 + c * 9.1); cresce(x + raio * 1.2, chao, raio * .9, 1, 0, n * 23 + c * 4.9);
      cresce(x + raio * .3 * (seed(c + n) - .5), chao - raio * (.7 + 1.15 * a), raio * .82 * a + 2, 3, 0, n * 11 + c * 6.3);
    }
    let Z = new Float32Array(W * H).fill(-14), A = new Float32Array(W * H); const N = new Float32Array(W * H * 3), nu = tufos();
    for (const [x, y, r, z] of bolas) for (const X of [x - larg, x, x + larg]) {
      if (X + r < 0 || X - r > larg) continue;
      const a0 = Math.max(0, Math.floor((X - r) * e)), a1 = Math.min(W, Math.ceil((X + r) * e)), b0 = Math.max(0, Math.floor((y - r) * e)), b1 = Math.min(H, Math.ceil((y + r) * e));
      for (let b = b0; b < b1; b++) for (let a = a0; a < a1; a++) {
        const dx = (a + .5) / e - X, dy = (b + .5) / e - y, q = r * r - dx * dx - dy * dy; if (q <= 0) continue;
        const p = b * W + a, s = Math.sqrt(q), v = z + s; A[p] = Math.max(A[p], Math.min(1, (r - Math.sqrt(dx * dx + dy * dy)) * .8));
        if (v > Z[p]) Z[p] = v;
      }
    }
    // O vapor não tem quina: o relevo recebe um grão fino, é amaciado, e só então ganha luz.
    for (let b = 0, k = 0; b < H; b++) for (let a = 0; a < W; a++, k++) if (A[k]) Z[k] += 7 * nu[(((b / e * 2.1 | 0) & 127) << 7 | (a / W * 128 * Math.round(larg / 64) | 0) & 127) * 2];
    const macia = (F, r) => { for (const [d, n1, n2] of [[1, W, H], [W, H, W]]) { const S = new Float32Array(F.length); for (let l = 0; l < n2; l++) { const o = d === 1 ? l * W : l, em = c => F[o + (d === 1 ? (c + n1) % n1 : Math.max(0, Math.min(n1 - 1, c))) * d]; let v = 0; for (let c = -r; c <= r; c++) v += em(c); for (let c = 0; c < n1; c++) { S[o + c * d] = v / (2 * r + 1); v += em(c + r + 1) - em(c - r); } } F = S; } return F; };
    const fino = Math.max(1, Math.round(.9 * e)); Z = macia(macia(Z, fino), fino); A = macia(A, Math.max(1, Math.round(.5 * e))); const G = macia(macia(Z, Math.round(4 * e)), Math.round(4 * e));
    for (let b = 0, k = 0; b < H; b++) for (let a = 0; a < W; a++, k++) {
      const l = b * W, dx = (F, m) => (F[l + (a + 1) % W] - F[l + (a + W - 1) % W]) * e * m, dy = (F, m) => (F[Math.min(H - 1, b + 1) * W + a] - F[Math.max(0, b - 1) * W + a]) * e * m, nx = -dx(Z, .3) - dx(G, .55), ny = -dy(Z, .3) - dy(G, .55), q = 1 / Math.sqrt(1 + nx * nx + ny * ny);
      N[k * 3] = nx * q; N[k * 3 + 1] = ny * q; N[k * 3 + 2] = q;
    }
    const tela = pinta => { const d = new ImageData(W, H); for (let b = 0, k = 0; b < H; b++) for (let a = 0; a < W; a++, k++) pinta(d.data, k * 4, k, b / e); return d; };
    const fim = v => 1 - suave((v - chao) / (alto - chao));
    return {
      W, H,
      cor: tela((d, q, k, v) => {
        const cheio = v > chao ? 1 : A[k], l = limit(-.5 * N[k * 3] - .68 * N[k * 3 + 1] + .42 * N[k * 3 + 2]) * (v > chao ? 1 - (v - chao) / 5 : 1), topo = limit(1.15 - v / chao * .95), c = mix(mix(sombra, meio, suave(l * 1.5)), luz, limit(l * l * l * 1.5 * (.25 + topo)));
        d[q] = c[0]; d[q + 1] = c[1]; d[q + 2] = c[2]; d[q + 3] = 255 * cheio * fim(v);
      }),
      // A mesma nuvem acesa por dentro, para o clarão do raio.
      brasa: tela((d, q, k, v) => { const cheio = v > chao ? 1 : A[k], l = v > chao ? .5 : .3 + .7 * Math.pow(N[k * 3 + 2], 1.5); d[q] = 196 + 59 * l; d[q + 1] = 186 + 66 * l; d[q + 2] = 255; d[q + 3] = 255 * cheio * fim(v) * l; })
    };
  }
  function tempestade(g, w, h, i, k, t, x, y, power, vida = 0, mem = {}) {
    const largo = w > 100, cota = limit(k), T = vida + 7, [ox, oy, W, H, deitada, mini] = cena(g, w, h, largo), deita = raso(W, H), esc = g.getTransform().a || 1, m = modo(g);
    const vivo = power > 0 && t > 0 && t < 2.4, mar = H * (deita ? .9 : .945), teto = H * (deita ? .6 : .64);
    // Cada raio tem hora, lugar e força próprios, sempre os mesmos para o mesmo instante. Acende duas vezes e se apaga devagar.
    const pisca = v => v < 0 || v > 1.9 ? 0 : Math.min(1, v / .05) * (.75 * Math.exp(-v * 9) + (v > .2 ? .85 * Math.min(1, (v - .2) / .06) * Math.exp(-(v - .2) * 3.2) : 0));
    const raios = [], P = 5.6; for (let n = Math.floor(T / P) - 1; n <= Math.floor(T / P); n++) { const v = T - n * P - 2.4 * seed(n * 3.1), f = pisca(v) * (.7 + .3 * seed(n * 5.3)); if (f > .004) raios.push([largo ? 8 + (w - 16) * cota : W * (.22 + .56 * seed(n * 7.9 + 2)), f, n, v]); }
    if (vivo) { const f = pisca(t) * Math.min(1.2, power); if (f > .004) raios.push([x * w + ox, f, 77 + Math.round(x * 9), t]); }
    if (mini) raios.push([W * .6, .8, 5, .1]);
    const clarao = raios.reduce((s, r) => s + r[1], 0);
    g.save(); g.beginPath(); g.rect(0, 0, w, h); g.clip(); g.translate(-ox, -oy);
    const [q0, q1] = largo ? [[[255, 150, 104], [122, 62, 110]], [[150, 158, 255], [70, 62, 140]], [[120, 226, 214], [40, 92, 124]]][i] : [[255, 152, 112], [118, 62, 112]];
    g.fillStyle = grad(g, 0, 0, 0, mar, '#20204a', cor(mix([32, 32, 74], q1, .55)), cor(q1), cor(mix(q1, q0, .3)), cor(q0)); g.fillRect(ox, oy, w, h);
    const escala = deita ? .8 : mini ? .62 : 1, bases = deita ? [.42, .5, .58, .66] : mini ? [.4, .52, .62, .7] : [.3, .44, .57, .68];
    g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'low';
    for (let n = 0; n < 4; n++) {
      const b = banco(n, m), L = b.larg * escala, A = b.alto * escala, Y = bases[n] * H + 16 * escala - A + .8 * sn(T * .3 + n); if (Y > oy + h || Y + A < oy) continue;
      const X = -((T * (1.7 + n * 2.1) + n * 47) % L), z = b.e / escala, y0 = Math.max(Y, oy - 1), y1 = Math.min(Y + A, oy + h + 1),
        // Só o pedaço que aparece nesta célula vai para a tela.
        poe = (p, q, dx, dy) => { for (let c = X; c < ox + w; c += L) { const x0 = Math.max(c, ox - 1), x1 = Math.min(c + L, ox + w + 1); if (x1 > x0) p.drawImage(q, (x0 - c) * z, (y0 - Y) * z, (x1 - x0) * z, (y1 - y0) * z, x0 - dx, y0 - dy, x1 - x0, y1 - y0); } };
      poe(g, b.cor, 0, 0);
      if (clarao > .01) {
        const q = mem.luz ||= new OffscreenCanvas(Math.ceil(w * esc), Math.ceil(h * esc)), p = mem.luzp ||= q.getContext('2d', m);
        p.setTransform(1, 0, 0, 1, 0, 0); p.globalCompositeOperation = 'copy'; p.fillStyle = 'rgba(0,0,0,0)'; p.fillRect(0, 0, 1, 1); p.scale(esc, esc);
        for (const [rx, f, s] of raios) { const fy = H * (deita ? .4 : .34 + .26 * seed(s * 1.9)) - oy, r = deita ? 64 : 74, z = p.createRadialGradient(rx - ox, fy, 0, rx - ox, fy, r); p.globalCompositeOperation = 'lighter'; z.addColorStop(0, `rgba(255,255,255,${limit(f * (1.25 - n * .1)).toFixed(3)})`); z.addColorStop(.4, `rgba(255,255,255,${limit(f * .7).toFixed(3)})`); z.addColorStop(1, 'rgba(255,255,255,0)'); p.fillStyle = z; p.fillRect(0, 0, w, h); }
        // O clarão entra só onde há nuvem: o banco aceso recorta a mancha de luz.
        const q2 = mem.nuv ||= new OffscreenCanvas(q.width, q.height), p2 = mem.nuvp ||= q2.getContext('2d', m);
        p2.setTransform(1, 0, 0, 1, 0, 0); p2.globalCompositeOperation = 'source-over'; p2.clearRect(0, 0, q.width, q.height); p2.scale(esc, esc); poe(p2, b.brasa, ox, oy); p2.globalCompositeOperation = 'destination-in'; p2.setTransform(1, 0, 0, 1, 0, 0); p2.drawImage(q, 0, 0);
        g.drawImage(q2, ox, oy, w, h);
      }
    }
    // Chuva: cortina macia e riscos finos, da base da nuvem até o mar.
    if (oy + h > teto) {
      g.fillStyle = grad(g, 0, teto - 6, 0, mar, 'rgba(22,22,50,0)', 'rgba(22,22,50,.72)', 'rgba(34,28,62,.42)', 'rgba(60,36,70,.12)'); g.fillRect(ox, teto - 6, w, mar - teto + 6);
      const D = mar - teto + 4; g.beginPath(); for (let n = 0, q = Math.round(W * .62); n < q; n++) { const v = (seed(n * 3.7) + T * (1.5 + .7 * seed(n * 5.1))) % 1, X = seed(n * 2.3) * (W + 14) - v * 7, Y = teto - 4 + v * D; g.moveTo(X, Y); g.lineTo(X - .9, Math.min(mar, Y + 7)); }
      g.strokeStyle = `rgba(206,210,255,${(.24 + .3 * limit(clarao)).toFixed(3)})`; g.lineWidth = .55; g.stroke();
      g.fillStyle = grad(g, 0, mar, 0, H, cor(mix(q0, [30, 22, 52], .55)), '#141330', '#0b0b1d'); g.fillRect(ox, mar, w, H - mar + 1);
    }
    g.lineJoin = 'round'; g.lineCap = 'round';
    for (const [rx, f, n, v] of raios) {
      const a = Math.min(1, f * 1.9 - .22); if (a <= 0 || v > .8) continue;
      const D = mar - teto + 12, tr = new Path2D(), passos = deita ? 8 : 12, solta = []; let px = rx + (seed(n * 1.3) - .5) * (deita ? 14 : 22), py = teto - 12; tr.moveTo(px, py);
      for (let c = 1; c <= passos; c++) { const u = c / passos; px += (seed(n * 2.7 + c * 1.9) - .5) * (deita ? 8 : 10) + (rx - px) * u * .5; py += D / passos; tr.lineTo(px, py); if (c === 3 || c === 6) solta.push([px, py, seed(n + c) > .5 ? 1 : -1]); }
      for (const [X, Y, l] of solta) { let gx = X, gy = Y; tr.moveTo(gx, gy); for (let c = 0; c < 4; c++) { gx += l * (2 + 4 * seed(n * 3.3 + c + Y)); gy += 2.5 + 2.5 * seed(n + c); tr.lineTo(gx, gy); } }
      halo(g, px, mar, deita ? 26 : 34, [206, 190, 255], a * .8);
      for (const [c, l, f] of [['150,130,255', 5.5, .26], ['206,196,255', 2.4, .6], ['255,255,255', 1, 1]]) { g.strokeStyle = `rgba(${c},${(a * f).toFixed(3)})`; g.lineWidth = l; g.stroke(tr); }
      g.fillStyle = `rgba(226,214,255,${(a * .5).toFixed(3)})`; for (let c = 0; c < 4; c++) g.fillRect(px - 5 + c, mar + 1.5 + c * 2.4, 10 - c * 2, .9);
    }
    g.restore();
    calmaria(g, w, h, [18, 16, 40], .56, largo); veu(g, w, h, cota, [12, 12, 28], .74, largo, deitada);
    if (!largo && !mini) medidor(g, w, h, cota, 'rgba(255,255,255,.3)', '#ffffff', [190, 160, 235], T);
  }

  // As pétalas são carimbos prontos, mais leves que refazer a forma a cada quadro.
  const PETALAS = {};
  function petalas(g) {
    const jeito = modo(g), chave = String(jeito.willReadFrequently);
    return PETALAS[chave] ||= ['rgba(222,84,62,.82)', 'rgba(240,142,120,.85)'].map(cor => {
      const c = document.createElement('canvas'); c.width = 16; c.height = 24; const p = c.getContext('2d', jeito);
      p.scale(4, 4); p.translate(2, 3); p.fillStyle = cor; p.beginPath(); p.moveTo(0, -2.1); p.quadraticCurveTo(2, -.5, 0, 2.1); p.quadraticCurveTo(-2, -.5, 0, -2.1); p.fill(); return c;
    });
  }
  // Névoa. Pintura de montanhas em nanquim, com o sol vermelho, a bruma que passa e um bando de pássaros.
  const SERRAS = new Map(), GIRO = 280;
  function serra(n, alto) {
    const nome = n + ':' + alto; if (SERRAS.has(nome)) return SERRAS.get(nome);
    const pico = v => { v -= Math.floor(v); return 1 - Math.abs(2 * v - 1); }, p = new Path2D(); p.moveTo(-2, 400);
    for (let X = -2; X <= GIRO + 300; X += .8) {
      const u = X / GIRO, v = .56 * Math.pow(pico(u * (3 + n % 2) + seed(n * 3.1)), 1.7) + .27 * Math.pow(pico(u * 7 + seed(n * 5.7) + .06 * Math.sin(u * tau * 4)), 1.35) + .12 * pico(u * 17 + seed(n * 2.3)) + .05 * pico(u * 43 + seed(n * 9.1));
      p.lineTo(X, -v * alto);
    }
    p.lineTo(GIRO + 300, 400); p.closePath(); SERRAS.set(nome, p); return p;
  }
  function nevoa(g, w, h, i, k, t, x, y, power, vida = 0, mem = {}) {
    const largo = w > 100, cota = limit(k), T = vida + 9, [ox, oy, W, H, deitada, mini] = cena(g, w, h, largo), deita = raso(W, H), alta = !deita && !mini;
    const vivo = power > 0 && t > 0 && t < 2.4, forca = vivo ? Math.min(1.3, power) * suave(t / .15) * (1 - suave((t - .7) / 1.6)) : 0, papel = [248, 247, 244];
    g.save(); g.beginPath(); g.rect(0, 0, w, h); g.clip(); g.translate(-ox, -oy);
    g.fillStyle = grad(g, 0, 0, 0, H, '#f1f0ed', '#faf9f6', '#f4f3f0'); g.fillRect(ox, oy, w, h);
    const sol = alta && H > h * 1.5, sx = W * (deita ? .8 : .7), sy = (sol ? h * .97 : H * .36) + 2 * sn(T * .12) - forca * 3, sr = alta ? 14.5 : 13;
    halo(g, sx, sy, sr * 3.1, [226, 74, 48], .2 + .1 * forca); dot(g, sx, sy, sr, '#da4630');
    const N = alta ? 6 : 4, bruma = (Y, r, a, v, s) => { const L = W + r * 2.6, X = ((s * L + T * v) % L + L) % L - r * 1.3; g.save(); g.translate(X, Y); g.scale(1, .24); const f = g.createRadialGradient(0, 0, 0, 0, 0, r); f.addColorStop(0, cor(papel, a)); f.addColorStop(.55, cor(papel, a * .7)); f.addColorStop(1, cor(papel, 0)); g.fillStyle = f; g.fillRect(-r, -r, 2 * r, 2 * r); g.restore(); };
    for (let n = 0; n < N; n++) {
      const u = n / (N - 1), alto = (alta ? 38 : 30) * (.82 + .4 * seed(n * 4.3 + 1)), base = sol ? h * 1.42 + (H * 1.1 - h * 1.42) * u : H * (.66 + .5 * u), cimo = base - alto, tinta = [mix([176, 180, 188], [30, 33, 42], Math.pow(u, .75))][0], anda = (T * (1.2 + 3.6 * u) + seed(n * 7.7) * GIRO + forca * 5 * (1 + u)) % GIRO;
      if (cimo > oy + h || base + 34 < oy) continue;
      g.fillStyle = grad(g, 0, cimo, 0, base + (alta ? 12 : 18), cor(tinta), cor(mix(tinta, papel, .34)), cor(mix(tinta, papel, .82)), cor(papel));
      g.save(); g.translate(-anda, base); g.translate(0, 0); const s = g.fillStyle; g.fillStyle = grad(g, 0, -alto, 0, alta ? 12 : 18, cor(tinta), cor(mix(tinta, papel, .34)), cor(mix(tinta, papel, .82)), cor(papel)); g.fill(serra(n, alto)); g.restore();
      bruma(base - 3, 40 + 26 * seed(n * 3.9), .85, 2.2 + 2.6 * u, seed(n * 6.1)); bruma(base - 12, 30 + 14 * seed(n * 2.9), .55, -1.6 - 1.4 * u, seed(n * 8.3));
    }
    // Pétalas vermelhas descem devagar. No clique, uma rajada solta outras a partir do ponto tocado.
    const petala = (X, Y, volta, abre, n, a = 1) => { g.save(); g.translate(X, Y); g.rotate(volta); g.scale(1, .35 + .6 * Math.abs(abre)); g.globalAlpha = a; g.drawImage(petalas(g)[n % 3 ? 0 : 1], -2, -3, 4, 6); g.restore(); };
    for (let n = 0, q = deita ? 7 : alta ? 8 : 3; n < q; n++) { const v = (seed(n * 4.9) + T * (.028 + .02 * seed(n * 2.1))) % 1; petala(((seed(n * 7.7) + v * .5) % 1.1) * W + 5 * sn(T * .7 + n * 2), v * (H + 12) - 6, T * (.5 + .5 * seed(n)) + n, sn(T * .9 + n * 1.3), n); }
    if (vivo) for (let n = 0; n < 11; n++) { const u = 1 - Math.exp(-t * 2.2), l = x < .5 ? 1 : -1, r = 14 + 40 * seed(n * 3.9), a = -1.5 + 2.6 * seed(n * 5.3); petala(x * w + ox + l * r * Math.cos(a) * u + 2 * Math.sin(t * 4 + n), y * h + oy + r * Math.sin(a) * u + 9 * t * t * (.5 + seed(n)), t * (3 + 3 * seed(n)) + n, Math.sin(t * 5 + n * 1.3), n, Math.min(1, power) * suave(t / .12) * (1 - suave((t - .9) / 1.3))); }
    // O bando cruza a pintura, some e volta.
    const vp = 19, vv = ((T + 4) % vp) / vp, bx = -26 + (W + 60) * vv * 1.25, by = H * (alta ? .1 : .16) + 5 * Math.sin(vv * 5);
    g.strokeStyle = 'rgba(38,40,46,.8)'; g.lineWidth = .85; g.lineCap = 'round'; g.lineJoin = 'round';
    for (let n = 0; n < 6; n++) { const X = bx - Math.ceil(n / 2) * 5.4, Y = by + (n % 2 ? 1 : -1) * Math.ceil(n / 2) * 3.1 + 1.4 * sn(T * 1.3 + n), a = 1.5 * Math.sin(T * 6.5 + n * 1.7) - .7; g.beginPath(); g.moveTo(X - 2.7, Y + a); g.quadraticCurveTo(X - 1, Y - .4, X, Y + .5); g.quadraticCurveTo(X + 1, Y - .4, X + 2.7, Y + a); g.stroke(); }
    g.restore();
    calmaria(g, w, h, papel, .7, largo); veu(g, w, h, cota, papel, .9, largo, deitada);
    if (!largo && !mini) medidor(g, w, h, cota, 'rgba(28,30,36,.16)', '#1d1f25', [218, 70, 48], T);
  }

  // Calibre. O coração de um relógio em porcelana branca. As rodas engrenam de verdade, dente com dente, e o balanço respira.
  const PECAS = new Map(), PASSO = 1.62, METAL = { p: ['#ffffff', '#eceff4'], c: ['#f3c6a4', '#d18a5e'], a: ['#b4c8f0', '#6c8bd0'], v: ['#a9dfd2', '#4fae9c'], o: ['#f1ddab', '#cfa95c'] };
  function peca(N, metal, esc, m) {
    const nome = [N, metal, esc, m.willReadFrequently].join(); if (PECAS.has(nome)) return PECAS.get(nome);
    const r = N * PASSO / 2, B = Math.ceil(r + 6), forma = new Path2D(), dente = tau / N;
    for (let n = 0; n < N; n++) { const a = n * dente; for (const [f, q] of [[-.3, -1.15], [-.17, 1.02], [.17, 1.02], [.3, -1.15]]) forma.lineTo((r + q) * Math.cos(a + f * dente), (r + q) * Math.sin(a + f * dente)); }
    forma.closePath();
    // Janelas entre os raios da roda.
    const aro = r - 4.6, cubo = Math.max(3.4, r * .24), nr = r > 24 ? 6 : r > 15 ? 5 : r > 11 ? 4 : 0;
    for (let n = 0; n < nr; n++) { const a = n * tau / nr, f = tau / nr / 2 - .1 - 1.1 / aro, q = tau / nr / 2 - 1.5 / cubo * .62; if (q <= .05) continue; forma.moveTo(aro * Math.cos(a - f), aro * Math.sin(a - f)); forma.arc(0, 0, aro, a - f, a + f); forma.arc(0, 0, cubo + 1.4, a + q, a - q, true); forma.closePath(); }
    const tela = f => { const q = new OffscreenCanvas(Math.ceil(2 * B * esc), Math.ceil(2 * B * esc)), p = q.getContext('2d', m); p.scale(esc, esc); p.translate(B, B); f(p); return q; };
    const lisa = c => tela(p => { p.fillStyle = c; p.fill(forma, 'evenodd'); });
    const pinta = (p, c, d) => { const f = p.createRadialGradient(0, 0, 0, 0, 0, r + 1); f.addColorStop(0, c); f.addColorStop(.7, c); f.addColorStop(.86, d); f.addColorStop(1, c); p.fillStyle = f; p.fill(forma, 'evenodd'); };
    const vulto = (p, b, a) => { p.save(); p.globalAlpha = a; p.shadowColor = '#2a3350'; p.shadowBlur = b * esc; p.shadowOffsetX = 4000; p.translate(-4000 / esc, 0); p.fillStyle = '#000'; p.fill(forma, 'evenodd'); p.restore(); };
    const [claro, escuro] = METAL[metal], o = {
      r, B, fio: lisa(metal === 'p' ? '#a9b1c0' : '#5b4a48'), sombra: tela(p => vulto(p, 5, 1)),
      corpo: tela(p => { p.strokeStyle = '#ffffff'; p.lineWidth = .9; p.lineJoin = 'round'; p.stroke(forma); pinta(p, claro, escuro); }),
      longe: tela(p => { vulto(p, 3.5, .5); pinta(p, claro, escuro); })
    };
    PECAS.set(nome, o); return o;
  }
  // Cada roda sai da anterior: dentes, direção do encontro (em graus) e metal.
  const TREM = [[44, 0, 'p'], [18, 38, 'c'], [30, 102, 'p'], [12, 152, 'o'], [40, 84, 'p'], [16, 36, 'a'], [36, 104, 'p']];
  function calibre(g, w, h, i, k, t, x, y, power, vida = 0, mem = {}) {
    const largo = w > 100, cota = limit(k), [ox, oy, W, H, deitada, mini] = cena(g, w, h, largo), deita = raso(W, H), esc = Math.min(1.4, g.getTransform().a || 1), m = modo(g);
    const q = mem.mesa ||= new OffscreenCanvas(Math.ceil(w * esc), Math.ceil(h * esc)), p = mem.mesap ||= q.getContext('2d', m);
    const vivo = power > 0 && t > 0 && t < 2.4, forca = vivo ? Math.min(1.3, power) * Math.sin(Math.PI * suave(t / 2.4)) * 1.5 * (x < .5 ? 1 : -1) : 0, T = vida + 3;
    p.setTransform(q.width / w, 0, 0, q.height / h, 0, 0); p.fillStyle = '#eef0f5'; p.fillRect(0, 0, w, h); p.translate(-ox, -oy);
    const roda = (X, Y, N, metal, a, longe) => {
      const d = peca(N, metal, esc, m), q = d.B; if (X + q < ox || X - q > ox + w || Y + q < oy || Y - q > oy + h) return;
      for (const [f, dx, dy, al] of longe ? [[d.longe, 0, 0, .5]] : [[d.sombra, 1.6, 2.8, .34], [d.fio, .55, .75, .8], [d.corpo, 0, 0, 1]]) { p.save(); p.globalAlpha = al; p.translate(X + dx, Y + dy); p.rotate(a); p.drawImage(f, -q, -q, 2 * q, 2 * q); p.restore(); }
    };
    // Um segundo trem, fundo e lento, só para dar profundidade.
    for (let n = 0; n < 5; n++) { const v = (n + .35) / 5 * (deita ? W : Math.max(H, 150)), l = (n % 2 ? .22 : .86) * (deita ? H : W); roda(deita ? v : l, deita ? l : v, n % 2 ? 34 : 26, 'p', (n % 2 ? 1 : -1) * T * .05 + n, true); }
    p.fillStyle = 'rgba(238,240,245,.62)'; p.fillRect(ox, oy, w, h);
    const eixos = [];
    let X = 11, Y = 31, ang = .16 * T + forca, ant = null;
    for (let n = 0; n < TREM.length; n++) {
      const [N, gr, metal] = TREM[n];
      if (ant) {
        const a = gr * Math.PI / 180, d = (ant[2] + N) * PASSO / 2, p = (a - ant[3]) * ant[2] / tau, q = .5 - (p - Math.floor(p));
        X = ant[0] + d * Math.cos(a); Y = ant[1] + d * Math.sin(a); ang = a + Math.PI - q * tau / N;
      }
      const cm = largo && metal !== 'p' ? 'cav'[i] : metal;
      // Deitada, a cena é a mesma, espelhada na diagonal.
      if (deita) roda(Y, X, N, cm, Math.PI / 2 - ang); else roda(X, Y, N, cm, ang);
      eixos.push(deita ? [Y, X, metal] : [X, Y, metal]);
      ant = [X, Y, N, ang];
    }
    g.save(); g.beginPath(); g.rect(0, 0, w, h); g.clip(); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'low'; g.drawImage(q, 0, 0, w, h); g.translate(-ox, -oy);
    for (const [ex, ey, metal] of eixos) { if (ex < ox - 4 || ex > ox + w + 4 || ey < oy - 4 || ey > oy + h + 4) continue; dot(g, ex + .5, ey + .8, 2.7, 'rgba(60,70,100,.35)'); dot(g, ex, ey, 2.6, metal === 'p' ? '#d9b36a' : '#f6f7fa'); dot(g, ex, ey, 1.45, metal === 'p' ? '#c8213f' : '#8d97ab'); dot(g, ex - .5, ey - .55, .5, 'rgba(255,255,255,.9)'); }
    // Balanço e mola: vai e volta uma vez por segundo.
    const bx = deita ? W * .56 : W * .8, by = deita ? H * .74 : mini ? H * .72 : H > h * 2.5 ? h * 1.98 : H * .86, br = 15, ba = 1.25 * Math.sin(T * 3.6) + forca;
    if (!(bx + 20 < ox || bx - 20 > ox + w || by + 20 < oy || by - 20 > oy + h)) {
      g.save(); g.translate(bx, by); g.lineCap = 'round';
      for (const [dx, dy, c, l] of [[1.2, 2.2, 'rgba(42,51,80,.2)', 2.6], [.4, .5, '#a07a35', 2.1], [0, 0, '#ecd08c', 1.7]]) { g.save(); g.translate(dx, dy); g.rotate(ba); g.strokeStyle = c; g.lineWidth = l; g.beginPath(); g.arc(0, 0, br, 0, tau); g.moveTo(-br, 0); g.lineTo(br, 0); g.stroke(); g.restore(); }
      g.strokeStyle = '#4b66b4'; g.lineWidth = .6; g.beginPath(); for (let n = 0; n <= 90; n++) { const u = n / 90, a = u * tau * 3.4 + ba * (1 - u), r = 2.2 + u * (8.4 + .9 * Math.sin(T * 3.6)); g.lineTo(r * Math.cos(a), r * Math.sin(a)); } g.stroke();
      dot(g, 0, 0, 2.3, '#f6f7fa'); dot(g, 0, 0, 1.4, '#c8213f'); g.restore();
    }
    g.restore();
    calmaria(g, w, h, [244, 246, 250], .9, largo); veu(g, w, h, cota, [240, 242, 247], .86, largo, deitada);
    if (!largo && !mini) medidor(g, w, h, cota, 'rgba(30,36,54,.15)', '#1e2436', [150, 164, 205], T);
  }

  // Dragão. Escamas de obsidiana que se erguem em onda. O fogo sobe por baixo delas.
  const BRASA = (() => { const p = [[0, 0, 0, 0], [.22, 96, 10, 2], [.5, 226, 60, 8], [.75, 255, 138, 34], [1, 255, 194, 100]], r = new Float32Array(1025 * 3); for (let n = 0, m = 0; n < 1025; n++) { const s = n / 1024; while (m < 3 && s > p[m + 1][0]) m++; const a = p[m], b = p[m + 1], u = Math.min(1, (s - a[0]) / (b[0] - a[0])); for (let c = 0; c < 3; c++) r[n * 3 + c] = a[c + 1] + (b[c + 1] - a[c + 1]) * u; } return r; })();
  const BRILHO = Float32Array.from({ length: 1025 }, (_, n) => { const u = n / 1024; return .16 * u + .34 * Math.pow(u, 7) + .9 * Math.pow(u, 34); });
  function dragao(g, w, h, i, k, t, x, y, power, vida = 0, mem = {}) {
    const largo = w > 100, cota = limit(k), T = vida + 4, [ox, oy, W, H, deitada, mini] = cena(g, w, h, largo), lar = 15.4, passo = 8.2, comp = 20;
    const vivo = power > 0 && t > 0 && t < 2.4, forca = vivo ? Math.min(1.3, power) * suave(t / .1) * (1 - suave((t - 1) / 1.4)) : 0;
    const L = Math.round(w * (largo ? 1.8 : 2)), C = Math.round(L * h / w), e = w / L, M = malha(mem, 'pele', L, C), D = M.d.data, chave = [ox, oy].join();
    // Mapa fixo: que escama cada pixel mostra, para onde ela aponta ali e a distância até a fresta de cima.
    if (mem.lugar !== chave) {
      mem.lugar = chave; const q = mem.mapa = new Float32Array(L * C * 5), ids = new Map(), lista = mem.escamas = [], borda = u => { const a = Math.abs(u); return a >= 1 ? -1 : .44 + .56 * Math.pow(1 - Math.pow(a, 1.55), .8); };
      for (let b = 0, n = 0; b < C; b++) for (let a = 0; a < L; a++, n += 5) {
        const X = (a + .5) * e + ox, Y = (b + .5) * e + oy; let fresta = -1e3, j = Math.floor((Y - comp) / passo) - 1, achou = null;
        for (; !achou; j++) {
          const f = (j & 1) * .5, c = Math.round(X / lar - f), cx = (c + f) * lar, u = (X - cx) / (lar / 2 + .4), Yb = j * passo + comp * borda(u);
          if (Y < Yb && Y >= j * passo - .01) achou = [j, c, cx, u, Yb]; else if (borda(u) > 0 && Yb <= Y) fresta = Math.max(fresta, Yb);
          if (j * passo > Y + 1) break;
        }
        const [J, c, cx, u, Yb] = achou || [j, 0, X, 0, Y + 2], nome = J * 999 + c, cy = J * passo + comp * .6; let id = ids.get(nome); if (id === undefined) { id = lista.length / 4; ids.set(nome, id); lista.push(cx, cy, seed(nome * .37 + 5), 0); }
        const v = (Y - J * passo) / comp, quilha = Math.exp(-u * u * 90);
        q[n] = id; q[n + 1] = .62 * u + (u > 0 ? .34 : -.34) * (1 - Math.exp(-Math.abs(u) * 9)) * (.5 + .5 * v); q[n + 2] = (v - .62) * 1.05 + .5 * u * u; q[n + 3] = Math.max(0, Y - fresta); q[n + 4] = Math.min(1, Math.exp(-(Yb - Y) / .62) * .85 + quilha * .16);
      }
      mem.tons = new Float32Array(lista.length / 4 * 5);
    }
    const E = mem.escamas, Z = mem.tons, q = mem.mapa, eixo = deitada || largo, compr = eixo ? W : H, frente = compr * 1.25 - ((T * 34) % (compr * 1.9)), folego = .5 + .5 * Math.sin(T * .9);
    for (let n = 0, m = 0; n < E.length; n += 4, m += 5) {
      const cx = E[n], cy = E[n + 1], r = E[n + 2], s = eixo ? cx : cy, o = eixo ? cy : cx, ds = s - frente; let sobe = Math.exp(-ds * ds / 900), onda = sn(s * .058 - T * 1.15 + .7 * sn(o * .07 + T * .41) + r * .5);
      if (forca) { const z = Math.hypot(cx - ox - x * w, cy - oy - y * h) - t * 62, borda = largo ? 1 : suave(Math.min(cx - ox + (deitada ? 0 : 40), ox + w - cx + (deitada ? 0 : 40), cy - oy + (deitada ? 40 : 0), oy + h - cy + (deitada ? 40 : 0)) / 20), f = forca * borda * Math.exp(-z * z / 160); sobe += f * .8; onda += f; }
      const quente = largo ? limit((cota * w - cx) / 9 + .5) : 1;
      Z[m] = -.42 + .5 * onda + (r - .5) * .16; Z[m + 1] = -.5 + .34 * sn(s * .041 + T * .72 + 1.3) - .3 * sobe; Z[m + 2] = (.24 + .16 * folego * (.6 + r) + .85 * sobe) * quente; Z[m + 3] = (.84 + .3 * r) * (.42 + .58 * quente); Z[m + 4] = 1.1 + 1.5 * sobe;
    }
    for (let n = 0, m = 0, b = L * C; b > 0; b--, n += 4, m += 5) {
      const z = q[m] * 5, nx = q[m + 1], ny = q[m + 2], f = q[m + 3], lx = Z[z], ly = Z[z + 1], dx = nx - lx, dy = ny - ly, u = 1 - (dx * dx + dy * dy) * .82, br = u > 0 ? BRILHO[u * 1024 | 0] : 0, som = f < 5 ? .22 + .78 * f / 5 : 1, S = (br * som + q[m + 4] * .3) * Z[z + 3];
      let fg = Z[z + 2] * cai(f / Z[z + 4]); fg = (fg > 1 ? 1 : fg) * 1024 | 0; fg *= 3;
      D[n] = 11 + 214 * S + BRASA[fg]; D[n + 1] = 11 + 218 * S + BRASA[fg + 1]; D[n + 2] = 14 + 232 * S + BRASA[fg + 2]; D[n + 3] = 255;
    }
    M.p.putImageData(M.d, 0, 0); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'low'; g.drawImage(M.q, 0, 0, w, h);
    calmaria(g, w, h, [9, 9, 12], .6, largo); veu(g, w, h, cota, [9, 9, 12], largo ? .4 : .66, largo, deitada);
    if (!largo && !mini) medidor(g, w, h, cota, 'rgba(255,255,255,.24)', '#ffffff', [255, 150, 70], T);
  }

// cinco mostradores. O relógio, a pausa e o gesto vêm de Material.
const cincoMostradores = (() => {
  'use strict';
  const {cos, sin, PI, min, max, abs, floor} = Math, TAU = 2 * PI;
  const sat = v => min(1,max(0,v));
  const rnd = n => { const a = sin(n*59.813+4.71)*47787.2; return a-floor(a) };
  const alpha = (rgb,a) => 'rgba('+rgb+','+sat(a)+')';
  const ativa = (t,p) => !p||t<0||t>=2.4 ? 0 : p*(1-Math.exp(-18*t))*Math.exp(-1.28*t)*sat(4*(2.4-t));
  const tons = (f,a) => { a.forEach((v,i)=>f.addColorStop(i/(a.length-1),v));return f };
  const lin = (g,x,y,X,Y,...a) => tons(g.createLinearGradient(x,y,X,Y),a);
  const rad = (g,x,y,r,...a) => tons(g.createRadialGradient(x,y,0,x,y,r),a);
  function rect(g,x,y,w,h,c,r=0) {
    g.fillStyle=c;
    if(!r)g.fillRect(x,y,w,h);
    else {g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
  }
  function oval(g,x,y,a,b,c,angle=0) {
    g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,angle,0,TAU);g.fill()
  }
  function arco(g,x,y,r,desde,ate,c,w) {
    if(ate<=desde)return;
    g.beginPath();g.arc(x,y,r,desde,ate);g.lineWidth=w;g.strokeStyle=c;g.stroke()
  }
  function linea(g,x,y,X,Y,c,w) {
    g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.lineWidth=w;g.strokeStyle=c;g.stroke()
  }
  function halo(g,x,y,a,b,rgb,f) {
    g.save();g.translate(x,y);g.scale(a,b);
    rect(g,-1,-1,2,2,rad(g,0,0,1,alpha(rgb,f),alpha(rgb,f*.34),alpha(rgb,0)));g.restore()
  }
  function ponta(g,x,y,r,c,a) {
    halo(g,x,y,2*r,2*r,c,a*.64);
    const l=alpha(c,0),m=alpha('255,255,255',a);
    rect(g,x-r,y-.3,r*2,.6,lin(g,x-r,y,x+r,y,l,m,l));
    rect(g,x-.3,y-r,.6,r*2,lin(g,x,y-r,x,y+r,l,m,l));
    oval(g,x,y,.84,.84,m)
  }
  // Coordenadas da cena panorâmica. As mesmas funções atendem uma só conta, a barra deitada e o cartão.
  function cena(g,w,h) {
    const el = g.canvas.parentElement, unit = e=>e?.classList.contains('li-unit');
    if(w>100||!unit(el))return [0,0,w,h,false];
    let a=el,b=el;
    while(unit(a.previousElementSibling))a=a.previousElementSibling;
    while(unit(b.nextElementSibling))b=b.nextElementSibling;
    return [el.offsetLeft-a.offsetLeft,el.offsetTop-a.offsetTop,b.offsetLeft-a.offsetLeft+b.offsetWidth,
      b.offsetTop-a.offsetTop+b.offsetHeight,b.offsetLeft>a.offsetLeft];
  }

  // ECLIPSE. A coroa ocupa exatamente a fração livre. A estrela viaja apenas no metal externo.
  const espectros=[['255,117,46','255,218,161'],['53,141,255','152,222,255'],['14,198,165','154,255,227']];
  function eclipse(g,w,h,i,k,t,x,y,p,V=0) {
    const d=w>100, X=d?w-47:w/2,Y=h/2,R=min(d?62:w,h)*.414;
    const [c,b]=espectros[i],f=ativa(t,p),s=V*.46+i*2.1,a=-PI/2,z=a+sat(k)*TAU;
    rect(g,0,0,w,h,'#08090d');
    for(let j=0;j<(d?50:18);j++) {
      const u=rnd(631+j+i)*w,v=rnd(536+j)*h;
      oval(g,u,v,.32,.32,alpha(b,.48+.32*sin(s+j*5)))
    }
    g.save();g.translate(X,Y);
    oval(g,0,0,R+5.7,R+5.7,lin(g,-R,-R,R,R,'#414552','#171b21','#08090c','#272a33','#595c64'));
    oval(g,0,0,R+4.6,R+4.6,lin(g,-R,-R,R,R,'#06070b','#21232a','#10131b','#09090b'));
    arco(g,0,0,R+5.4,0,TAU,'#9ba3ae65',.43);
    for(let j=0;j<60;j++) {
      const l=a+j*TAU/60,m=R+2.8;
      linea(g,m*cos(l),m*sin(l),(m+(j%5?.65:1.6))*cos(l),(m+(j%5?.65:1.6))*sin(l),
        j%5?'#b7c2cf55':'#e1e8eea1',j%5?.4:.72)
    }
    arco(g,0,0,R,0,TAU,'#515866',1.6);
    if(k>0){
      // A luz corre dentro do saldo sem mover o ponto de leitura.
      for(let j=0;j<4;j++)arco(g,0,0,R,a,z,alpha(c,.085+j*.082),10-j*2.5+f*1.8);
      const sweep=lin(g,-R,0,R,0,alpha(b,.84),alpha(b,.98),alpha(c,1),alpha(b,.91));
      arco(g,0,0,R,a,z,sweep,2.15);arco(g,0,0,R-.15,a,z,'#ffffffad',.75);
      const q=a+(z-a)*(.49+.45*sin(s*1.8)+f*.04*(x-.5));
      halo(g,R*cos(q),R*sin(q),10,10,c,.9);
      for(let j=0;j<7;j++){
        const l=(V*.09+1.13*rnd(j+17))%1,u=a+(z-a)*l,r=R+3.3+sin(4*s+j);
        oval(g,r*cos(u),r*sin(u),.46,.46,alpha(b,.6*sin(PI*l)))
      }
      const ex=cos(z)*R,ey=sin(z)*R;
      halo(g,ex,ey,11+f*8,11+f*8,c,.87);
      oval(g,ex,ey,min(1.6,R*k*PI),min(1.6,R*k*PI),'#fffef4');
      ponta(g,ex,ey,5.3+1.2*cos(s*3)+f*3,b,min(.98,k*31))
    }
    const m=R-1.45;
    oval(g,0,0,m,m,rad(g,-9,-19,50,'#232834','#11131b','#07080d','#181920'));
    arco(g,0,0,m-.15,0,TAU,'#000a',1);
    g.beginPath();g.arc(0,0,m,0,TAU);g.clip();
    const l=s+.8*f*(x-.5);halo(g,m*cos(l),m*sin(l),17,17,c,.24+f*.3);
    halo(g,m*cos(l),m*sin(l),6,6,b,.19);
    if(f)halo(g,(x-.5)*w,(y-.5)*h,19,19,b,.2*f);
    g.restore();
    if(d) {
      const q=V*1.4+i;
      halo(g,X-35,Y+15,55,32,c,.23);
      for(let j=0;j<3;j++){
        const u=q+j*2.09;oval(g,X+R*.61*cos(u),Y+R*.61*sin(u),.84,.84,alpha(b,.75))
      }
      oval(g,X,Y,11,11,lin(g,X-9,Y-9,X+9,Y+9,alpha(b,.92),'#191d2b','#080910'));
      oval(g,X+2*cos(q),Y+2*sin(q),10.3,10.3,'#060810');
    }
  }

  // HANAMI. Galhos a tinta, cinco pétalas por flor e folhas soltas que giram ao cair.
  function flor(g,X,Y,r,ang,c) {
    g.save();g.translate(X,Y);g.rotate(ang);
    for(let j=0;j<5;j++){
      oval(g,0,-r*.56,r*.36,r*.57,c);
      linea(g,0,0,.07*r,-.66*r,'#af274759',.25);
      g.rotate(TAU/5)
    }
    oval(g,0,0,r*.22,r*.22,'#8e2639');
    if(r>2.2)for(let j=0;j<5;j++)oval(g,.31*r*cos(TAU*j/5),.31*r*sin(TAU*j/5),.19,.19,'#fff2bf');
    g.restore()
  }
  const galhos=new Map();
  function rama(g,X,Y,lado,esc,brisa,num) {
    // Gira o ramo inteiro com o vento, sem redesenhar cada flor a cada quadro.
    const leitura=!!g.getContextAttributes().willReadFrequently, chave=num+':'+leitura;
    if(!galhos.has(chave)) {
      const base=new OffscreenCanvas(48*4,56*4), r=base.getContext('2d',{willReadFrequently:leitura});
      r.scale(4,4);r.translate(6,51);pintarGalho(r,num);galhos.set(chave,base)
    }
    g.save();g.translate(X,Y);g.scale(lado*esc,esc);g.rotate(brisa);
    g.drawImage(galhos.get(chave),-6,-51,48,56);g.restore()
  }
  function pintarGalho(g,num) {
    const ramos=[[0,0,7,-12,9,-19,20,-29,2.8],[7,-13,4,-25,11,-30,9,-41,1.55],
      [13,-22,24,-23,26,-32,34,-33,1.08],[17,-26,17,-36,23,-35,26,-44,.9],
      [5,-24,0,-34,8,-36,4,-43,.7],[10,-15,15,-16,20,-17,25,-22,.65],
      [2,-6,13,-9,16,-7,18,-14,1],[8,-13,10,-22,22,-32,20,-39,.7]];
    for(const [u,v,a,b,c,d,e,f,m] of ramos){
      g.beginPath();g.moveTo(u,v);g.bezierCurveTo(a,b,c,d,e,f);
      g.bezierCurveTo(c+.1*m,d-.2*m,a+.84*m,b+.4*m,u+m,v);
      g.fillStyle='#3b2a29';g.fill()
    }
    const tintes=['#f6a59e','#ffc7bb','#f38586','#d64259','#f5a5aa','#ec7581','#ffdbcb','#bf2947'];
    for(const [j,k] of [[7,-38],[20,-36],[30,-33],[18,-25],[12,-14],[3,-9]]){
      for(let n=0;n<6;n++) {
        const u=j*5+n+num*7,r=n===5?3.45:1.1+1.7*rnd(u*4);
        flor(g,j+10*rnd(u)-4.6,k+9*rnd(u+251)-4,r,rnd(u*11),tintes[floor(8*rnd(u+9))])
      }
    }
  }
  function petalo(g,X,Y,a,r,c) {
    g.save();g.translate(X,Y);g.rotate(a);g.scale(r,r);
    g.beginPath();g.moveTo(-1.35,0);g.bezierCurveTo(-.38,-1,1.1,-.78,1.19,-.32);g.lineTo(.92,0);
    g.bezierCurveTo(1.82,.51,.12,1,-1.35,0);g.fillStyle=c;g.fill();g.restore()
  }
  function hanami(g,w,h,i,k,t,x,y,p,V=0) {
    const [ox,oy,W,H,wide]=cena(g,w,h),d=w>100,m=d||wide,hi=H>1.7*h,
      f=ativa(t,p),T=V*.7,side=W;
    g.save();
    g.translate(-ox,-oy);
    const L=m?h:H;
    rect(g,0,0,side,L,lin(g,0,0,side,L,'#fcf3e3','#fffdf5','#fbf2e5','#ffe5da'));
    // Linhas em baixo relevo no papel.
    for(let j=0;j<18;j++)arco(g,side+15,L*.72,26+j*2.5,0,TAU,'#b9997129',.39);
    const cx=wide?w*.86:side*(d?.74:.802),cy=hi?h+1:h*(wide?.42:.33),R=d?18:wide?10.5:11.4;
    oval(g,cx,cy,R,R,lin(g,cx,cy-R,cx,cy+R,'#d12c31','#ee5544','#ff9770'));
    for(let j=0;j<5;j++){
      const z=j*3;rect(g,cx-16+sin(T*.4+j)*4,cy+z-1,10+6*rnd(j),.56,'#fff7e1ac')
    }
    const breeze=.038*sin(T*1.34)+.016*sin(T*2.3);
    rama(g,side+(d?1:6),d?L+3:hi?45:44,-1,d?1.45:.83,breeze,4);
    if(wide){
      rama(g,side+1,h*.79,-1,1.02,breeze,5);
      rama(g,w*2.06,h+19,-1,.94,-breeze,9);
      rama(g,w*1.91,-9,1,-.73,breeze,4);
    }
    if(hi) {
      rama(g,side+6,h*2.2,-1,.92,breeze,5);
      rama(g,-10,L+9,1,.59,-breeze,8);
      rama(g,side+4,L+9,-1,.82,breeze,9)
    }
    for(let j=0;j<4;j++){
      const dx=sin(T*.32+j)*5+j*9;
      g.beginPath();g.moveTo(0,L);
      for(let a=0;a<=side+2;a+=2)g.lineTo(a,L-3-j*3+(1.5+j)*sin(a*.062+dx*.15)+2*cos(a*.013+dx));
      g.lineTo(side,L+1);g.fillStyle=['#fee9d7b0','#dda38445','#b3725740','#935f532a'][3-j];g.fill()
    }
    for(let j=0;j<(hi?30:d?18:9);j++){
      const u=rnd(j*9+19),q=V*(.048+.032*u)+rnd(j)*12,b=q-floor(q);
      const X=side*rnd(34+j)+8*sin(j+q*8)+sin(j+q*12)*3,Y=b*(L+12)-6;
      petalo(g,X,Y,T+j+sin(q*9),(.72+1.04*u)*(.79+.29*cos(j+q*20)),j%2?'#e0465ab0':'#fb9994c0')
    }
    g.restore();
    if(f)for(let j=0;j<10;j++) {
      const a=j*2.4,R=t*(18+rnd(j)*23);
      petalo(g,w*x+R*cos(a)+4*sin(t*5),h*y+R*sin(a)+9*t,t*5+j,1.9,alpha('227,54,78',f))
    }
    const reach=d?94:34;
    halo(g,reach,h*.45,d?100:33,33,'255,252,244',.96);
    halo(g,d?75:41,h*.45,d?76:20,25,'255,252,244',.81);
    halo(g,d?29:13,h*.38,20,22,'255,253,247',.68);
    // O comprimento da pincelada indica quanto resta.
    const pos=d?12:10,Z=h-(d?7:13),len=d?86:39;
    rect(g,pos,Z,len,2.45,'#5c403329',1.2);
    if(k>0){
      const n=sat(k)*len;
      rect(g,pos,Z,n,2.45,lin(g,pos,0,pos+len,0,'#9b1b2a','#c62332','#ff684c'),min(n/2,.9));
      rect(g,pos,Z+3,n*.87,.44,'#89132790');
      rect(g,pos+n-1.45,Z-1.06,3.1,4.6,'#aa102c',.48)
    }
  }

  // PULSO. Vidro fumê, alumínio escovado e uma escala de 20 divisões, cada uma valendo 5%.
  function pulso(g,w,h,i,k,t,x,y,p,V=0) {
    const d=w>100,f=ativa(t,p),v=V*2.35+i*1.9,l=d?12:10,r=d?112:w-10,
      y0=d?h-9:h-16,z=d?4:7,n=20,step=(r-l)/n,T=V*.7;
    rect(g,0,0,w,h,lin(g,0,0,w,0,'#292b2e','#17181b','#0c0d0f','#242529'));
    for(let j=0;j<40;j++)rect(g,0,j*2,w,.4,alpha('236,242,255',rnd(j)*.085));
    for(const u of [2,w-3]) {
      rect(g,u,0,.6,h,'#000a');rect(g,u+.75,0,.55,h,'#ffffff23')
    }
    rect(g,4.2,2.5,w-8.4,h-5,lin(g,0,0,0,h,'#08090b','#232428','#414142'),9);
    rect(g,4.8,3.3,w-9.6,h-6.6,lin(g,0,0,w,h,'#2a2a28','#151414','#0d0e10','#171616'),8.3);
    g.save();g.beginPath();g.roundRect(5,3.5,w-10,h-7,8);g.clip();
    for(let j=0;j<32;j++)rect(g,6,5+2.1*j,w-12,.35,'#0003');
    const X=(.5+.5*sin(T*2))*w;
    rect(g,0,0,w,h,lin(g,X-23,0,X+23,15,'#ffffff00','#ffffff09','#ffffff00'));
    halo(g,w*.44,h*.46,w*.65,31,'255,82,6',.085+f*.23);
    // Onda no osciloscópio do cartão.
    if(d) {
      const mid=w-60;
      for(let j=0;j<10;j++)linea(g,w-102+j*9,12,w-102+j*9,h-12,'#ffa05233',.45);
      for(let j=0;j<6;j++)linea(g,w-102,13+9*j,w-17,13+9*j,'#ffa05233',.45);
      for(let j=0;j<3;j++){
        g.beginPath();
        for(let m=-44;m<44;m++){
          const offset=m/44,env=1-offset*offset;
          g.lineTo(mid+m,h/2+env*(12+f*7)*sin(v+j*.52+offset*7)*cos(offset*2.5+v*.5))
        }
        g.strokeStyle=alpha('255,129,47',.94-j*.31);g.lineWidth=1.1;g.stroke()
      }
    }
    // Luz e varredura correm por baixo de um limite imóvel.
    rect(g,l-.75,y0-1,r-l+1.5,z+2,'#070708',1.5);
    const len=sat(k)*(r-l);
    if(len>0)halo(g,l+len/2,y0+z/2,len*.82,8,'255,82,0',.34);
    for(let j=0;j<n;j++){
      const a=l+j*step,lg=step*.72,b=sat((n*k-j)),hot=.5+.5*cos(v-j*.48);
      rect(g,a,y0,lg,z,'#483127',.36);
      if(b>0) {
        rect(g,a,y0,lg*b,z,lin(g,a,y0,a,y0+z,'#ffdd95','#ff8c31','#ff590a'),.32);
        rect(g,a,y0,lg*b,z,alpha('255,234,151',.58*hot),.35)
      }
      if(j%5===0&&!d)rect(g,a,y0-2.68,lg,.76,'#866958')
    }
    if(f)halo(g,w*x,h*y,25,21,'255,103,0',f*.28);
    g.restore()
  }

  // GOTA. Menisco, dois planos de água, bolhas de ar e reflexos de uma janela curva.
  const agua=[
    ['#98deff','#57b6ff','#1a64dc','73,142,248'],
    ['#bcf9ff','#64dff3','#12a8d4','6,180,214'],
    ['#acffeb','#63e3c1','#0fa99a','14,194,163']];
  function gota(g,w,h,i,k,t,x,y,p,V=0) {
    const d=w>100,X=d?w-50:w/2,Y=h/2,R=min(w,h)*.462;
    const [claro,agua1,agua2,rgb]=agua[i],f=ativa(t,p),A=V*1.38+.9*i,T=V*.82+i;
    if(d){
      rect(g,0,0,w,h,lin(g,0,0,w,h,'#f6faff','#e6f0fa','#a3bed7'));
      halo(g,X,Y,80,53,rgb,.65);
    }else rect(g,0,0,w,h,lin(g,0,0,w,0,'#9ba8bd','#e3eaf4','#f7fafe','#dde3ed','#8799af'));
    g.save();g.translate(X,Y);
    oval(g,0,1.8,R+1.65,R+1.65,lin(g,-14,-R,8,R,'#f5faff','#c6d9ef','#4d688d','#9eafc9'));
    oval(g,0,0,R+1.1,R+1.1,lin(g,-18,-R,10,R,'#ffffff','#e3f0ff','#c1c9de','#ffffff'));
    g.beginPath();g.arc(0,0,R,0,TAU);g.clip();
    oval(g,0,0,R,R,rad(g,-6,-10,R*1.4,'#fbfeff','#eef8ff','#d7e6f4','#a2bad3'));
    halo(g,23,-6,18,26,rgb,.21);
    const q=sat(k),B=R-2*R*q,force=min(1,q*15,(1-q)*15);
    const superficie=(u,j)=>B+force*(1.35*sin(u*.108+A+j*2)+.6*sin(u*.19-1.3*A)-1.3*j
      +f*(4.9*sin(u*.13-t*7)+2.7*sin(u*.16+7*t+(x-.5)*4))-2*Math.pow(u/R,6));
    if(q>0) {
      for(const j of [1,0]){
        g.beginPath();g.moveTo(-R,R+1);
        for(let u=-R-1;u<=R+2;u++)g.lineTo(u,superficie(u,j));
        g.lineTo(R+1,R+1);g.closePath();
        g.fillStyle=j?alpha(rgb,.38):lin(g,0,B-2,0,R+2,claro,agua1,agua2);g.fill();
        g.lineWidth=j?.6:1;g.strokeStyle=j?'#ffffff77':'#ffffffed';g.stroke();
      }
      halo(g,-5,B+6,30,12,'255,255,255',.35);
      for(let j=0;j<6;j++) {
        g.beginPath();
        for(let n=-R;n<R+2;n+=2) {
          const z=B+(R-B)*(.42+j*.117)+1.55*sin(n*.18+T+j)+1.23*cos(.3*n-A+j);
          g.lineTo(n,max(z,superficie(n,0)+.7))
        }
        g.lineWidth=j%2?.52:.86;g.strokeStyle=alpha('226,255,255',min(.3,q*.48));g.stroke()
      }
      // Bolhas ficam dentro da água e nas laterais do número.
      for(let j=0;j<17;j++) {
        const r=.44+1.38*rnd(j*3),cycle=V*(.053+.071*rnd(5*j))+rnd(j+14);
        const u=(rnd(j+712)-.5)*R*1.88+sin(A+j*4)*2.4+f*(x-.5)*7;
        const b=R+2-(cycle-floor(cycle))*(2*R+5);
        if(b-r<superficie(u,0)+1 || abs(u)<16&&abs(b)<17)continue;
        oval(g,u,b,r,r,'#f1feff50');arco(g,u,b,r,3.6,5.8,'#fff',.45);
        arco(g,u,b,r,.85,2.64,alpha(rgb,.74),.35)
      }
      for(let j=0;j<6;j++){
        const a=T+j*1.8;halo(g,22*sin(a),max(B+4,R*.87+3*cos(a)),9,3,'255,255,240',q>.05?.3:0)
      }
    }
    const lens=g.createRadialGradient(0,0,0,0,0,R);
    [[0,'#ffffff40'],[.51,'#ffffff41'],[.76,'#ffffff00'],[.88,'#748caf29'],[.96,'#466c9a70'],[1,'#f4ffffbc']].forEach(([u,c])=>lens.addColorStop(u,c));
    oval(g,0,0,R,R,lens);
    g.lineCap='round';
    arco(g,0,0,R-2,3.42+.05*sin(T),5.03+.05*sin(T),'#ffffffd2',1.65);
    arco(g,0,0,R-4,3.98,4.58,'#ffffff9a',.8);
    arco(g,0,0,R-1.6,.16,1.36,'#ffffffc9',1.36);
    arco(g,0,0,R-4,1.4,1.92,'#ffffff8c',.9);
    oval(g,19,-18,1.55,4.2,'#ffffffce',-.53);
    const u=-2.31+.42*sin(.77*T);
    ponta(g,(R-3)*cos(u),(R-3)*sin(u),4.4+f*4,'255,255,255',.8);
    if(f)arco(g,(x-.5)*2*R,(y-.5)*2*R,7+t*20,0,TAU,alpha('255,255,255',f*.55),.86);
    g.restore()
  }

  // FAROL. A costa é contínua na vertical. No cartão, o facho atravessa todo o mar.
  function farol(g,w,h,i,k,t,x,y,p,V=0) {
    const [ox,oy,W,H,horiz]=cena(g,w,h),d=w>100,f=ativa(t,p),S=V*.54;
    const L=W,B=H,multi=B>1.5*h;
    const U=multi?(B>2.5*h?2:1)*h+2:h*.74, X=horiz?L-w*.18:L*(d?.81:.83), Y=U-(multi?19:15);
    g.save();g.translate(-ox,-oy);
    const sky=g.createLinearGradient(0,0,0,U);
    [[0,'#05112e'],[.31,'#0e3066'],[.57,'#35579a'],[.79,'#925b92'],[.937,'#ff8964'],[1,'#ffd595']].forEach(([u,c])=>sky.addColorStop(u,c));
    rect(g,0,0,L,U+1,sky);
    halo(g,L*.69,U-2,L*.59,U*.32,'255,131,73',.77);
    // Estrelas, bancos de nuvem e uma lua recortada.
    for(let j=0;j<(multi||d?52:23);j++){
      const u=rnd(8+j)*L,v=rnd(j+100)*U*.74;
      const a=.62+.36*sin(S*2+j*22);
      if(j%15===0)ponta(g,u,v,2,'216,246,255',a);
      else oval(g,u,v,.23+.28*rnd(j+14),.36,alpha('240,248,255',a))
    }
    const moonX=horiz?w*.817:d?L*.57:L*.79,moonY=multi?h*.928:h*(horiz?.24:.21);
    if(!multi||B>h*2.5){
      halo(g,moonX,moonY,21,21,'173,225,255',.39);
      g.save();g.translate(moonX,moonY);g.rotate(.38+.04*sin(S));
      g.beginPath();g.arc(0,0,5.5,.12,PI*1.48);g.bezierCurveTo(-2.2,-1.1,2.25,2.3,5.46,.66);
      g.fillStyle='#ffefcc';g.fill();g.restore()
    }
    for(let j=0;j<17;j++){
      const u=rnd(39+j)*L+8*sin(S*.4+j),v=U*(.58+.4*rnd(j+71));
      const r=5+19*rnd(j+9);
      oval(g,u,v,r,.38+.75*rnd(j),'#ffbb963e',-.055);
      oval(g,u+2,v-.9,r*.6,.44,'#ffe4bc66',-.055)
    }
    const s=horiz?w*(1.795+.035*sin(.48*S)):L*.61+L*.074*sin(.34*S);
    oval(g,s,U-1,5.2,5.2,'#fff3b5');
    halo(g,s,U-1,22,17,'255,210,122',.85);
    for(let j=0;j<3;j++){
      g.beginPath();g.moveTo(0,U+1);
      for(let n=0;n<=L+2;n+=2){
        const u=n/L,v=(1-u)**3+.31*abs(cos(u*5-j))+.12*rnd(n+j);
        g.lineTo(n,U-(11+7*j)*v+2.5*j+sin(n*.36+j)*1.32+sin(j+.32*S)*.65)
      }
      g.lineTo(L,U+1);g.fillStyle=['#63507f94','#31345fab','#182748f0'][j];g.fill()
    }
    rect(g,0,U,L,B-U,lin(g,0,U,0,B,'#4465a1','#17316d','#081b40','#030e24'));
    for(let j=0;j<105;j++){
      const a=rnd(j+5),v=U+(B-U)*a*a,u=L*rnd(j+300)+3*sin(j+S*1.6);
      const col=abs(u-s)<4+11*a?alpha('255,191,126',.8*(1-a)):alpha('148,215,255',.06+.34*rnd(j+2));
      rect(g,u,v,(1.3+8*rnd(j+181))*(1+.31*cos(2.4*S+j)),.32+.76*a,col)
    }
    // Torre, varanda, lanterna e refletor.
    g.save();g.translate(X,Y);const sc=multi?1:.78;g.scale(sc,sc);
    g.beginPath();g.moveTo(-6,19);g.lineTo(-3,3);g.lineTo(3,3);g.lineTo(5,19);
    g.fillStyle=lin(g,-5,0,5,0,'#ffd898','#fffadd','#edb18f','#483854','#171936');g.fill();
    rect(g,-3.53,8,7.26,3.5,'#ad3026');
    rect(g,0,13,1.5,3,'#18203d');rect(g,-3,-2.5,6,5,'#ffdf81');
    for(const u of [-3,-1,2.4])rect(g,u,-2.6,.63,5.3,'#190e29');
    rect(g,-4.6,2.26,9.2,1.54,'#181735');rect(g,-4.6,.6,9.2,.5,'#27162e');
    g.beginPath();g.moveTo(-4.5,-2.5);g.lineTo(0,-6.56);g.lineTo(4.5,-2.5);g.fillStyle='#241831';g.fill();
    linea(g,0,-5,0,-8,'#181635',.69);oval(g,0,-8,.71,.71,'#f34f3c');
    g.restore();
    const a=cos(.96*S),r=(d||horiz?119:68)*a;
    g.save();g.translate(X,Y);g.rotate(-.1+.07*sin(S));
    if(abs(r)>1){
      g.beginPath();g.moveTo(0,0);g.lineTo(-r,-.18*r);g.lineTo(-r,.1*r);
      g.fillStyle=lin(g,0,0,-r,0,'#fffbcfe6','#ffe9a64d','#ffe7a600');g.fill()
    }
    g.restore();ponta(g,X,Y,6.7+2*sin(S),'255,226,143',1);
    for(let j=0;j<2;j++){
      g.beginPath();g.moveTo(L,B);g.lineTo(L,U-9+j*6);
      for(let n=0;n<=26;n++)g.lineTo(L-n*(1+j*.38),U-11+j*5+n*.77+rnd(n+7*j)*3);
      g.lineTo(L-15,B+1);g.fillStyle=j?'#070f28':'#192343';g.fill()
    }
    if(multi) {
      // Espuma e reflexos no terço inferior. As cristas seguem correntes diferentes.
      for(let j=0;j<13;j++) {
        const v=U+17+j*(B-U-17)/13;
        g.beginPath();
        for(let u=0;u<=L+3;u+=2)g.lineTo(u,v+1.45*sin(u*.13+S*2+j)+.79*cos(u*.32-S*1.8+j));
        g.strokeStyle=lin(g,0,0,L,0,'#66cbff00','#3a8fdb66','#73caffab','#195aba4a');g.lineWidth=.74;g.stroke()
      }
      for(let j=0;j<36;j++) {
        const q=rnd(8+j),v=U+(B-U)*q,u=L*.77+q*7+cos(j+S)*5;
        rect(g,u,v,1+4*rnd(j+12),.54,alpha('255,210,151',.45+.34*cos(j+4*S)))
      }
    }
    if(multi)for(let j=0;j<4;j++) {
      const q=V*.7+j*2.5,u=L*.65+j*4.2+6.1*sin(S*.64),v=h*1.19-j*2+1.24*cos(q);
      const m=.96*sin(S*4+j)-.47;
      linea(g,u-2,v+m,u,v,'#120e26c9',.6);linea(g,u,v,u+2,v+m-.26,'#120e26c9',.6)
    }
    g.restore();
    // O céu e o reflexo permanecem livres na direita, fora dos algarismos.
    const dark=d?116:52;
    if(horiz){
      const f=g.createLinearGradient(0,0,w,0);
      [[0,0],[.11,.58],[.33,.74],[.59,.64],[.8,.07],[1,0]].forEach(([v,a])=>f.addColorStop(v,alpha('5,17,49',a)));
      rect(g,0,0,w,h,f)
    } else rect(g,0,0,w,h,lin(g,0,0,dark+7,0,'#06132cf2','#051334c4','#04163597','#04153200'));
    halo(g,d?41:26,h*.43,d?75:29,31,'2,12,33',horiz?.83:.68);
    if(f) {
      const u=w*x,v=h*y;
      halo(g,u,v,25,27,'255,186,102',.3*f);
      for(let j=0;j<9;j++)ponta(g,u+sin(j*4)*14*t,v-20*t*rnd(j),2,'255,215,151',f*.86)
    }
    const u=d?12:10,v=h-(d?7:13),len=d?84:36;
    rect(g,u,v,len,2.5,'#ffffff63',1.25);
    const n=len*sat(k);
    if(n>0){
      rect(g,u,v,n,2.5,lin(g,u,0,u+n,0,'#ffac62','#ffecb2'),min(1.25,n/2));
      ponta(g,u+n,v+1.25,3.3+.55*cos(S*2),'255,187,110',.98)
    }
  }
  return {eclipse,hanami,pulso,gota,farol};
})();

// seis cenas. O relógio, a pausa e o gesto vêm de Material.
const colecaoPop = (() => {
  'use strict';
  const {cos, sin, PI, min, max, abs, floor} = Math, TAU = 2 * PI;
  const sat = v => min(1,max(0,v));
  const rnd = n => { const a = sin(n*59.813+4.71)*47787.2; return a-floor(a) };
  const alpha = (rgb,a) => 'rgba('+rgb+','+sat(a)+')';
  const ativa = (t,p) => !p||t<0||t>=2.4 ? 0 : p*(1-Math.exp(-18*t))*Math.exp(-1.28*t)*sat(4*(2.4-t));
  const tons = (f,a) => { a.forEach((v,i)=>f.addColorStop(i/(a.length-1),v));return f };
  const lin = (g,x,y,X,Y,...a) => tons(g.createLinearGradient(x,y,X,Y),a);
  const rad = (g,x,y,r,...a) => tons(g.createRadialGradient(x,y,0,x,y,r),a);
  function rect(g,x,y,w,h,c,r=0) {
    g.fillStyle=c;
    if(!r)g.fillRect(x,y,w,h);
    else {g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
  }
  function oval(g,x,y,a,b,c,angle=0) {
    g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,angle,0,TAU);g.fill()
  }
  function arco(g,x,y,r,desde,ate,c,w) {
    if(ate<=desde)return;
    g.beginPath();g.arc(x,y,r,desde,ate);g.lineWidth=w;g.strokeStyle=c;g.stroke()
  }
  function linea(g,x,y,X,Y,c,w) {
    g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.lineWidth=w;g.strokeStyle=c;g.stroke()
  }
  function halo(g,x,y,a,b,rgb,f) {
    g.save();g.translate(x,y);g.scale(a,b);
    rect(g,-1,-1,2,2,rad(g,0,0,1,alpha(rgb,f),alpha(rgb,f*.34),alpha(rgb,0)));g.restore()
  }
  function ponta(g,x,y,r,c,a) {
    halo(g,x,y,2*r,2*r,c,a*.64);
    const l=alpha(c,0),m=alpha('255,255,255',a);
    rect(g,x-r,y-.3,r*2,.6,lin(g,x-r,y,x+r,y,l,m,l));
    rect(g,x-.3,y-r,.6,r*2,lin(g,x,y-r,x,y+r,l,m,l));
    oval(g,x,y,.84,.84,m)
  }
  // Coordenadas da cena panorâmica. As mesmas funções atendem uma só conta, a barra deitada e o cartão.
  function cena(g,w,h) {
    const el = g.canvas.parentElement, unit = e=>e?.classList.contains('li-unit');
    if(w>100||!unit(el))return [0,0,w,h,false];
    let a=el,b=el;
    while(unit(a.previousElementSibling))a=a.previousElementSibling;
    while(unit(b.nextElementSibling))b=b.nextElementSibling;
    return [el.offsetLeft-a.offsetLeft,el.offsetTop-a.offsetTop,b.offsetLeft-a.offsetLeft+b.offsetWidth,
      b.offsetTop-a.offsetTop+b.offsetHeight,b.offsetLeft>a.offsetLeft];
  }


  function poly(g,xy,c,b,l=.6){
    g.beginPath();g.moveTo(xy[0],xy[1]);
    for(let j=2;j<xy.length;j+=2)g.lineTo(xy[j],xy[j+1]);
    g.closePath();
    if(c){g.fillStyle=c;g.fill()}
    if(b){g.lineWidth=l;g.strokeStyle=b;g.stroke()}
  }
  function zig(g,xy,c,l=1) {
    g.beginPath();g.moveTo(xy[0],xy[1]);
    for(let j=2;j<xy.length;j+=2)g.lineTo(xy[j],xy[j+1]);
    g.strokeStyle=c;g.lineWidth=l;g.stroke()
  }
  function star(g,x,y,r,c,rot=0,n=5) {
    let pts=[];
    for(let j=0;j<2*n;j++) {
      const a=rot+.5*PI+PI*j/n,b=(j%2?1:.42)*r;pts.push(x+cos(a)*b,y+sin(a)*b)
    }
    poly(g,pts,c);
  }
  function curva(g,arr,c,l) {
    g.beginPath();g.moveTo(arr[0],arr[1]);g.bezierCurveTo(...arr.slice(2));
    g.lineWidth=l;g.strokeStyle=c;g.stroke()
  }
  const frac=n=>n-floor(n);
  function fundo(g,w,h,mem,chave,callback){
    const d=g.getTransform().a, W=Math.ceil(w*d),H=Math.ceil(h*d);
    const key=chave+'|'+W+'|'+H;
    if(!mem.bg||mem.key!==key){
      const layer=document.createElement('canvas');layer.width=W;layer.height=H;
      const ctx=layer.getContext('2d',{willReadFrequently:true});ctx.scale(d,d);
      callback(ctx);mem.bg=layer;mem.key=key
    }
    g.drawImage(mem.bg,0,0,w,h)
  }
  function borda(g,w,h,wide,ox,W,rgb,esp=9){
    if(wide&&ox+w<W-.4){
      const s=g.createLinearGradient(w-esp,0,w,0);
      for(const [p,q] of [[0,0],[.28,.07],[.6,.35],[.85,.82],[1,1]])s.addColorStop(p,alpha(rgb,q));
      rect(g,w-esp,0,esp,h,s)
    }
  }
  function medidas(g,w,h,i) {
    const [ox,oy,W,H,wide]=cena(g,w,h),d=w>100;
    const solo=!wide&&H<=h,alto=H>1.5*h;
    const obj=d||solo?2:Math.round((wide?ox/w:oy/h))%3;
    const sx=d?w-54:w-13,sy=d?34:34;
    return {ox,oy,W,H,wide,d,solo,alto,obj,sx,sy,key:[ox,oy,W,H,wide,i].join('/')}
  }
  function tinta(g,w,h,d,k,V,modo){
    const u=d?13:10, y=d?h-9:61,l=d?86:37,b=l*sat(k);
    if(modo===0){
      poly(g,[u-1,y-.7,u+l+3,y-1.2,u+l,y+.8,u,y+1.9],'#30151442');
      if(b>0){
        poly(g,[u,y-1.15,u+b,y-1.95,u+b-.1,y+1.7,u,y+1.55],'#d32f08');
        linea(g,u,y+2.4,u+b,y+1.95,'#a9290d',.36);
        if(b>4)poly(g,[u+b-2.8,y-3.2,u+b,y-2.9,u+b-.3,y+3.3,u+b-2.5,y+3.7],'#1e1210')
      }
    }else if(modo===1){
      rect(g,u-.7,y-2,l+1.4,4.6,'#040e2be0',2.1);rect(g,u,y-1.35,l,3,'#89c9ff70',1.5);
      if(b>0){rect(g,u,y-1.35,b,3,lin(g,u,y,u+b,y,'#ff8e00','#ffea33','#fffcc7'),min(1,b/2));ponta(g,u+b,y+.15,4.6,'255,219,43',1)}
    }else if(modo===2){
      rect(g,u-1,y-2.3,l+2,4.6,'#153653',2.3);
      rect(g,u,y-1.55,l,3.1,'#f7fbf4',1.55);
      if(b>0)rect(g,u,y-1.55,b,3.1,'#ed4325',min(1.55,b/2));
      for(let i=1;i<=4;i++)linea(g,u+l*i/5-1,y+1.4,u+l*i/5+.9,y-1.4,'#141e373a',.62);
      if(b>1){oval(g,u+b,y,2.9,2.9,'#2b1f19');oval(g,u+b,y,2.2,2.2,'#ffb101');oval(g,u+b-.55,y-.45,1.27,.75,'#fff3a5',-.4)}
    }else if(modo===3){
      for(let j=0;j<12;j++){
        const xx=u+j*l/12,yy=y+2.7,dx=l/12-.67,hh=3+.18*j;
        const v=sat(12*k-j);
        poly(g,[xx,yy,xx+dx,yy,xx+dx+1.65,yy-hh,xx+1.65,yy-hh],'#f7fcff4f');
        if(v)poly(g,[xx,yy,xx+dx*v,yy,xx+dx*v+1.65,yy-hh,xx+1.65,yy-hh],j<8?'#baff19':j<10?'#ffaf25':'#ff2751');
      }
    }else{
      rect(g,u,y-1,l,2,'#deeaff58',1);
      if(b>0){
        const rgb=modo===4?'41,196,255':modo===5?'255,57,58':'139,255,145';
        halo(g,u+b/2,y,b*.85,7,rgb,.66);
        rect(g,u,y-1.85,b,3.7,alpha(rgb,.85),min(1.8,b/2));rect(g,u,y-.75,b,1.5,'white',min(.75,b/2));
        ponta(g,u+b,y,3.1,'199,243,255',.8)
      }
    }
  }
  function torre(g,X,Y,z,c) {
    g.save();g.translate(X,Y);g.scale(z,z);
    linea(g,0,0,0,-40,c,.75);
    for(let j=0;j<3;j++){
      const u=-3-9*j,l=17-j*3.4;
      rect(g,-l*.52,u-7,l*1.04,11,c);
      poly(g,[-l,u-9,-l*.65,u-9,-5,u-12,0,u-16,6,u-12,l*.64,u-8.6,l,u-9,l*.77,u-6,-l*.81,u-6],c);
      for(let m=-1;m<2;m++)rect(g,-.75+m*3,u-5.5,1.55,2.4,'#ffba53');
    }
    g.restore()
  }
  function shuriken(g,X,Y,r,A){
    g.save();g.translate(X,Y);g.rotate(A);g.scale(r/16,r/16);
    for(let i=0;i<4;i++){
      g.rotate(PI/2);
      const b=i%2?'#cfd6e3':'#8c98aa';
      poly(g,[-4,-2,-2,-12,4,-17,3,-8,8,-3,5,4,-2,3],'#151722','#0b0c0e',.78);
      poly(g,[-4,-2,-1.9,-12,4,-17,1,-11],b);
      poly(g,[4,-17,3.3,-8,8,-3,1,-6],'#404651');
      linea(g,-1.9,-12,4,-17,'#f9fdff',.92)
    }
    oval(g,0,0,4.4,4.4,'#0d0d15');arco(g,0,0,3.38,0,TAU,'#8f9395',1);
    oval(g,0,0,2.36,2.36,'#f05416');arco(g,0,0,2.35,.2,3.1,'#ffb135',.59);
    g.restore()
  }
  function espiral(g,x,y,r,A,f) {
    halo(g,x,y,r*1.8,r*1.8,'94,217,255',.94);
    oval(g,x,y,r,r,rad(g,x,y,r,'#f9ffff','#b2fffc','#3bcbff','#0086e6','#1150bc'));
    for(let n=0;n<8;n++){
      g.beginPath();g.ellipse(x,y,r*.98,r*(.23+.33*sin(n*4)**2),A*.77+n*1.27,A+2*n,A+2*n+PI*1.53);
      g.strokeStyle=n%2?'#fcffffed':'#93f8ff';g.lineWidth=.6+f*.56;g.stroke()
    }
    arco(g,x,y,r*1.17,A,A+3.5,'#4abdff',.84);arco(g,x,y,r*1.28,A+3,A+5,'#ffffff',.61);
    ponta(g,x-2,y-2,r*.76,'216,255,255',.88)
  }
  function shinobi(g,w,h,i,k,t,x,y,p,V=0,mem={}){
    const {ox,oy,W,H,d,solo,wide,obj,sx,sy,key}=medidas(g,w,h,i);
    const f=ativa(t,p),A=.8*V;
    const tx=d?w-49:w-14;
    fundo(g,w,h,mem,key,ctx=>{
      rect(ctx,0,0,w,h,lin(ctx,0,0,0,h,'#ffe3a4','#fff4d7','#ffc341'));
      const xs=d?tx+3:w-10,ys=27;
      if(obj===2||solo||d){
        oval(ctx,xs,ys,d?30:19,d?30:19,lin(ctx,0,10,0,43,'#ff7c00','#fa3603','#c82108'));
        for(let n=0;n<6;n++)rect(ctx,xs-21,ys+4+n*2.7,29+rnd(n+41)*15,.48,'#ffc03983');
        torre(ctx,xs-6,h+2,d?1.24:.75,'#ad3918')
      }
      ctx.save();ctx.translate(-ox,-oy);
      for(let n=0;n<(wide?32:56);n++){
        const u=rnd(75+n)*W,v=rnd(51+n)*H;
        linea(ctx,u,v,u+6+16*rnd(n),v-7*rnd(n+65),'#b2520928',.2+.32*rnd(n+23))
      }
      ctx.restore();
      if(obj===0){
        torre(ctx,w-14,67,.97,'#9f411a');
        torre(ctx,w-26,71,.63,'#ce6625');
        linea(ctx,0,52,w,61,'#74231b73',.58)
      }
      for(let n=0;n<2;n++){
        const c=n?'#21161d':'#e4570d';
        for(let j=0;j<16;j++){
          const a=rnd(44*j+5)*w,px=a+13*rnd(3*j+7),
            py=h-6-3*sin(a*.06+ox)-rnd(j+3)*6+7*n;
          poly(ctx,[a-1,h+2,a,py+2,px,py-2,w*.09+px,h+2],c)
        }
      }
      rect(ctx,0,0,w,h,lin(ctx,0,0,d?150:54,0,'#ffecbafa','#fff4dced','#fff0ceba','#ffd27600'));
      for(let j=0;j<28;j++){
        const u=rnd(j)*w,v=rnd(j+193)*h;
        oval(ctx,u,v,.42,.38,'#8a380831')
      }
      for(let j=0;j<5;j++){
        const l=j?28+j*7:w+5,top=j===0?h-2:h-4+rnd(j)*5;
        linea(ctx,w-l,top+1.5,w+1,top-4.4,'#160f18',j===0?2.5:.5)
      }
      if(obj===2||d||solo){
        // Tinta em espiral, por baixo da estrela de metal.
        for(let n=0;n<4;n++)arco(ctx,xs,ys,d?30+n:17+n*.94,n*.8+.55,n*.8+2,'#8321119c',n===0?2:.63)
      }
    });
    const m=tx+1*sin(A*1.1+i),v=(obj===2?29:30)+2.3*sin(A*1.4+i);
    if(obj===1)espiral(g,m-1,v,10.1+f*1.7,2.1*V+4*t*f,f);
    if(obj===2||d||solo){
      shuriken(g,m-1,v,d?22:13.1,1.06*V+8*f*t);
      if(d)espiral(g,m-49,47,13.5,V*2.1+3*f*t,f)
    }
    if(obj===0){
      // Pórtico laranja e sombras dos telhados.
      for(const a of [-6,6]){linea(g,m+a,35,m+1.23*a,58,'#3a1816',3.1);linea(g,m+a-.4,35,m+1.23*a-.4,58,'#ed460a',1.87)}
      curva(g,[m-13,31,m-7,34,m+8,34,m+14,31],'#251821',2.7);
      linea(g,m-10,35,m+10,35,'#ed460a',2.32);linea(g,m-10,39,m+11,39,'#361320',1.53);
      rect(g,m-1.53,33,3.17,6,'#3d1510')
    }
    for(let j=0;j<6;j++){
      const z=frac(rnd(j+i*3)+.092*V),a=A*(1.3+rnd(j+11))+j+f*2.8;
      const u=frac(.18*V+j*.19+oy*.011+f*.25)*w,b=(.15+.75*z)*h+4*sin(j+A);
      if((u>7&&u<48&&b>12&&b<53)||u>=w-4)continue;
      g.save();g.translate(u,b);g.rotate(a);
      oval(g,0,0,2.6,1.12,j%2?'#e34905':'#a62006');
      linea(g,-3,0,2,.15,'#692112',.4);g.restore()
    }
    if(f) {
      g.save();g.globalAlpha=sat(f*1.36);
      espiral(g,12+.65*w*x,12+.62*h*y,6+6*f,A+8*t,f);g.restore()
    }
    borda(g,w,h,wide,ox,W,'255,239,192',6);
    tinta(g,w,h,d,k,V,0)
  }

  function orbe(g,x,y,r,n,f,V) {
    halo(g,x,y,r*1.55,r*1.55,'255,125,5',.6+.17*cos(V*2+n));
    oval(g,x,y,r,r,rad(g,x-r*.15,y-r*.14,r*1.13,'#fff566','#ffcc14','#ff9710','#f83c00','#a61c01'));
    arco(g,x,y,r,0,TAU,'#ffbd28',r*.065);
    arco(g,x,y,r*.89,.36,2.45,'#ffdd349c',r*.079);
    const a=cos(V*.57+n)*.18;
    const ns=n>5?n-1:n;
    function ponto(x,y,z){star(g,x,y,z,'#c62108',PI+a)}
    if(n===1||n>5)ponto(x,y,r*(n===1?.37:.165));
    if(n>1)for(let j=0;j<ns;j++){
      const b=a+TAU*j/ns+(ns===4?.78:-PI/2);
      ponto(x+cos(b)*r*.47,y+sin(b)*r*.47,r*(n<=4?.233:.166))
    }
    oval(g,x-r*.4,y-r*.63,r*.335,r*.121,'#fffedaeb',-.49);
    oval(g,x-r*.73,y-r*.32,r*.081,r*.073,'#fff');
    oval(g,x+r*.43,y+r*.61,r*.19,r*.055,'#fff9c7aa',-.6);
    if(r>9)ponta(g,x+r*.68,y-r*.66,r*(.33+.1*cos(V+n)),'255,252,165',.99)
  }
  function rayo(g,u,v,l,amp,f,V,c){
    const z=[];
    for(let j=0;j<=10;j++){
      const h=sin(j*2.54+V*4)+.46*cos(V*9+j*2);
      z.push(u+j*l/10,v+h*amp*sin(j*PI/10))
    }
    zig(g,z,alpha(c,.39),3+f);
    zig(g,z,alpha(c,.9),1.6+.4*f);
    zig(g,z,'#ffffff',.56)
  }
  function esferas(g,w,h,i,k,t,x,y,p,V=0,mem={}){
    const {ox,oy,W,H,d,solo,wide,obj,sx,sy,key}=medidas(g,w,h,i);
    const f=ativa(t,p),v=.84*V;
    fundo(g,w,h,mem,key,ctx=>{
      rect(ctx,0,0,w,h,lin(ctx,0,0,w*.24,h,'#080e4b','#0c3897','#138cd9','#031347'));
      const tx=d?w-41:w-12;
      for(let j=0;j<58;j++){
        const a=j*1.31,L=30+46*rnd(j*3),l2=3+rnd(j+16)*22;
        const s=sin(a),c=cos(a);
        poly(ctx,[tx+l2*c,33+l2*s,tx+L*c,33+L*s,tx+L*c-s*(.36+3*rnd(j+13)),33+L*s+c*1.3],
          j%3?'#0a2cd974':'#6affff60')
      }
      halo(ctx,tx,31,26,48,'56,251,255',.8);
      for(let n=0;n<42;n++){
        const a=rnd(n+123)*w,b=rnd(n+441)*h;
        oval(ctx,a,b,.64,.44,n%4?'#69fcff80':'white')
      }
      rect(ctx,0,0,w,h,lin(ctx,0,0,d?153:54,0,'#071248dd','#081853f5','#092385da','#1157db00'))
    });
    const tx=d?w-49:w-14,ty=32+2.15*sin(v*1.72+i*.85);
    borda(g,w,h,wide,ox,W,'8,23,79',12);
    // As duas correntes mantêm a mesma fase nas emendas.
    for(let n=0;n<2;n++){
      let path=[];
      for(let q=0;q<=w+2;q+=2){
        const s=q+ox;
        path.push(q,(n?68:5)+(2.35+n)*sin(.1*s+v*2.4+n)+1.7*sin(s*.184-v*1.2))
      }
      zig(g,path,'#008affbd',4.7+1.6*f);zig(g,path,'#37e8ffc5',1.9);zig(g,path,'#ecffffeb',.63);
    }
    rayo(g,tx-7,ty+5,d?51:20,12+f*5,f,V,'28,184,255');
    rayo(g,tx+10,ty-7,-18,14+f*6,f,V*.88,'28,194,255');
    if(d){
      for(let j=0;j<6;j++){
        const a=j*TAU/6+.63+.22*sin(v);
        orbe(g,tx-4+cos(a)*36,36+sin(a)*26,6+(j%3),[1,2,3,5,6,7][j],f,V)
      }
    }else if(!solo){
      const otros=[[1],[3,5],[7]][obj];
      for(let j=0;j<otros.length;j++){
        const a=V*(1.1+j*.075)+i*2+j*2.3,top=obj===2||j===1;
        orbe(g,tx+(top?2:-2)+2.1*cos(a),top?11+2*sin(a):56+2*sin(a),5.75+.3*cos(a),otros[j],f,V)
      }
    }
    const n=d||solo?4:[2,4,6][obj];
    orbe(g,tx+.31+.78*cos(v*1.3+i),ty,(d?19:obj===1?11.84:10.96)+f*1.34,n,f,V);
    for(let j=0;j<10;j++){
      const t0=frac(rnd(j+9)+.32*V+.18*i),a=v*2+j*3;
      const u=w*(.62+.36*rnd(291+j))+.8*cos(a),b=h*(1-t0);
      linea(g,u,b,u+1,b+3.2*sin(PI*t0),alpha(j%2?'255,223,47':'255,246,182',.94*sin(t0*PI)),.94)
    }
    if(f) {
      const n=d?w*.76:w*.84;
      halo(g,n,ty,24*f,34*f,'255,213,44',.53*f);
      g.save();g.globalAlpha=sat(1.16*f);
      rayo(g,n,ty,8+x*14-n,7+4*f,f,t*2,'255,174,5');
      arco(g,n,ty,13+15*t,0,TAU,'#fffddb',1.4*f);g.restore()
    }
    tinta(g,w,h,d,k,V,1)
  }
  function vela(g,X,Y,z,A) {
    g.save();g.translate(X,Y);g.rotate(.04*sin(A));g.scale(z,z);
    const b='#482a24';
    linea(g,-15,-6,19,-11,b,1.3);
    poly(g,[-15,-9,-3,-5,16,-9,12,-1,7,2,-9,1,-14,-3],'#763115','#302433',1.05);
    zig(g,[-14,-6,-5,-3,14,-6],'#fdad27',1.54);
    for(let j=-2;j<=2;j++)oval(g,4*j,-2.45-.3*j,.72,.72,'#ffdb81');
    for(let n=0;n<2;n++){
      const x=n?-9:3,y=n?-27:-37,s=n?.71:1;
      linea(g,x,y,x,-5,b,.98);
      linea(g,x,y,x+13*s,-9,b,.52);
      g.save();g.translate(x,y);g.scale(s,s);
      for(let j=0;j<2;j++){
        const Y=7+j*10,r=j?9:7;
        linea(g,-r-1,Y,r+1,Y,b,1.5);
        poly(g,[-r,Y,r,Y,r-1,Y+3,r+1,Y+9,-r+1,Y+9,-r-1,Y+4],'#fffce0',b,.64);
        poly(g,[-r+1,Y+8,r-1,Y+5,r+1,Y+9,-r+1,Y+9],'#f3bf62')
      }
      if(!n){
        poly(g,[0,0,7,-1,11,1+sin(A),7,3+sin(A),0,4],'#ec2c19','#471f21',.5);
        oval(g,0,11,3.3,3.3,'#cd2c10');star(g,0,11,2.6,'#ffc628',PI)
      }
      g.restore()
    }
    g.restore()
  }
  function chapeu(g,X,Y,z,A){
    g.save();g.translate(X,Y);g.rotate(-.24+.1*sin(A));g.scale(z,z);
    oval(g,0,0,15,4,'#f6aa20');g.lineWidth=.96;g.strokeStyle='#5c2817';g.stroke();
    oval(g,0,-1.1,13.6,2.2,'#ffde64');
    for(let j=-6;j<=6;j++)linea(g,2*j,-1,2.1*j,1.22,'#a2472099',.5);
    g.beginPath();g.arc(0,-2,9,PI,TAU);g.closePath();g.fillStyle=lin(g,0,-12,0,0,'#fff090','#ffc124','#e78c0c');g.fill();g.lineWidth=1;g.stroke();
    for(let j=0;j<11;j++){const u=11*rnd(j+13)-5;linea(g,u,-6-rnd(j)*2,u+1,-7-rnd(j)*2,'#bf681b',.46)}
    oval(g,0,-3.5,9.45,2.5,'#e82312');rect(g,-9,-4.67,18,2.7,'#df1c09');
    curva(g,[-9,-3.55,-7,-1.82,5,-2.37,9,-4],'#ff7654',.76);
    g.restore()
  }
  function corsario(g,w,h,i,k,t,x,y,p,V=0,mem={}){
    const {ox,oy,W,H,d,wide,solo,obj,key}=medidas(g,w,h,i),f=ativa(t,p),v=V*1.46;
    fundo(g,w,h,mem,key,ctx=>{
      rect(ctx,0,0,w,h,lin(ctx,0,0,0,h,'#38cdf7','#a5f2ff','#fff0ae','#31c9d2'));
      if(obj===2)oval(ctx,w-13,15,10,10,'#ffe88e');
      for(let j=0;j<8;j++){
        const u=rnd(j+11)*w,a=4+28*rnd(j+90);
        oval(ctx,u,a,9,3,'#fffcde');oval(ctx,u+3,a-2,5.7,4,'#fffcde');
        oval(ctx,u+7,a+1,7,1.8,'#ffffff')
      }
      if(obj===0)for(let n=0;n<4;n++){
        const u=w-3-6*n;
        oval(ctx,u,49,9,7+7*rnd(479+n),'#247b74');oval(ctx,u-2,48,7,4+6*rnd(n+2),'#79b934')
      }
      rect(ctx,0,0,w,h,lin(ctx,0,0,d?160:57,0,'#ffefc0f9','#fff8dafb','#fff2bfb0','#fff4b500'));
      for(let j=0;j<2;j++){
        const x=w-2-j*12,y=9+6*j;
        zig(ctx,[x-4,y-1,x-2,y-1,x,y+1,x+2,y-2,x+4,y-2],'#20505f',.75)
      }
    });
    function onda(j){
      const cy=h-(j?14:22);
      const pt=u=>cy+(j?3.3:1.95)*sin((ox+u)*.11+v+j)+(1.3+.6*f)*sin((ox+u)*.22-v*1.2);
      const pts=[];
      for(let u=-3;u<=w+3;u+=1.5)pts.push(u,pt(u));
      poly(g,[...pts,w+4,h+1,-3,h+1],j?lin(g,0,h-19,0,h,'#0db3c8','#0077bd','#0c326f'):'#3bd9d6');
      zig(g,pts,'#f4ffff',j?2:1.2);
      for(let n=0;n<11;n++){
        const u=frac(.78+rnd(n+j*9)+V*.05)*w;
        linea(g,u,pt(u)+3,u+3,pt(u+3)+3.5,j?'#00deff':'#b1fff8',.7)
      }
    }
    borda(g,w,h,wide,ox,W,'255,242,195',10);
    onda(0);
    const X=d?w-52:w-12,Y=h-18+1.75*sin(2.2*V+i);
    if(obj===2||d||solo)vela(g,X-.4+f*1.1,Y,d?1.19:.747,v*1.7);
    if(obj===0||d)chapeu(g,d?X-41:X-2,32+2.3*sin(v)-5*f,d?.99:.81,v+f*5);
    if(obj===1){
      const u=X-.8,vv=32;
      oval(g,u,vv,11.64,11.64,'#643016');oval(g,u,vv,10.7,10.7,'#f3af2e');oval(g,u,vv,8.83,8.83,'#fff3ca');
      star(g,u,vv,8.7,'#1f5476',PI/8,8);g.save();g.translate(u,vv);g.rotate(.34+.18*sin(v)+1.2*f);
      poly(g,[0,-9,2.95,0,0,10,-2.95,0],'#263243');poly(g,[0,-9.5,2.95,0,-2.95,0],'#ff331c','#561c0a',.4);
      oval(g,0,0,1.47,1.47,'#ffcf33');g.restore()
    }
    onda(1);
    for(let j=0;j<6;j++){
      let a=frac(V*.68+j*.26),b=Y+5-(6+15*f)*sin(PI*a)+j*.5;
      oval(g,X-11+4*j-3*a,b,.8,1.7,'#ebffff',.36*j)
    }
    if(f&&obj!==0){g.save();g.globalAlpha=sat(f*1.62);chapeu(g,8+x*32+t*5,40-17*sin(t*2),.68,2+6*t);g.restore()}
    tinta(g,w,h,d,k,V,2)
  }

  function carro(g,x,y,r,V,f) {
    g.save();g.translate(x,y);g.scale(r,r);
    const esc='#090a24';
    halo(g,1,2,25,4,'0,202,255',.9);oval(g,0,.65,17,1.9,esc);
    for(const j of [-9,9]){
      oval(g,j,-1,2.3,3.25,esc);ovalo(j)
    }
    function ovalo(j){oval(g,j,-.2,1.77,1.1,'#292643')}
    poly(g,[-13,-3,-12,-9,-9,-10,-6,-15,-4,-15.8,7,-15.5,10,-12,12,-10,14,-7,13,-1,-12,-1],
      lin(g,0,-16,0,-2,'#ffffb6','#cffc1e','#9ec609','#fcff25','#527204'),esc,.8);
    poly(g,[-8,-10,-5,-14,6.5,-14,10,-10],'#091028');
    poly(g,[-6,-11,-4.5,-13,5,-13],'#4f7cef');
    poly(g,[0,-14,3,-14,5,-10,2.6,-10],'#dce6ff57');
    rect(g,-12.7,-8,25.9,4,'#0c0b1b',1.05);
    rect(g,-12.2,-3.5,24.4,1.1,'#ceff17',.4);
    for(const j of [-1,1]){
      linea(g,7*j,-9,8*j,-13,esc,1.24);
      rect(g,j*13-1.8,-10.7,3.4,1.46,'#ddeb00',.63);
      halo(g,9*j,-6.4,10,5,'255,3,18',.9);
      for(let k=0;k<2;k++){
        const a=j*(10.25-3.46*k);oval(g,a,-6.19,1.49,1.5,'#ff0026');
        arco(g,a,-6.19,1.02,0,TAU,'#ffdeb5',.58)
      }
      oval(g,j*7.9,-1,1.45,.84,'#171427');arco(g,j*7.9,-1,1.07,0,TAU,'#e4ecff',.34);
      if(f>.04){
        const q=7*f*(.94+.22*cos(V*29));
        poly(g,[j*8-1,-.9,j*8+1,-.9,j*8+1.6,1,j*9,q,j*8-1.6,1],'#00d3ff');
        halo(g,8*j,.3,4.7,5,'58,210,255',.83);oval(g,8*j,.25,.95,1.7,'#fff')
      }
    }
    rect(g,-2.65,-6.9,5.3,2.2,'#ffffcc',.32);
    rect(g,-14,-14,28,1.4,'#181531',.22);linea(g,-14,-14,14,-14,'#d9fbff',.6);
    linea(g,-14,-15,-14,-12,esc,1);linea(g,14,-15,14,-12,esc,1);
    g.restore()
  }
  function nitro(g,w,h,i,k,t,x,y,p,V=0,mem={}){
    const {ox,oy,W,H,d,wide,solo,obj,key}=medidas(g,w,h,i);
    const f=ativa(t,p),v=V*.71,X=d?w-50:w-14;
    fundo(g,w,h,mem,key,ctx=>{
      rect(ctx,0,0,w,h,lin(ctx,0,0,0,h,'#0a0936','#622499','#f44394','#281343','#121227'));
      const ypos=h*.54;
      oval(ctx,X,ypos-17,15,15,lin(ctx,X,4,X,38,'#ff793e','#fb3876'));
      for(let j=1;j<6;j++)rect(ctx,X-15,ypos-20+3*j,30,.53+.18*j,'#682388');
      for(let j=0;j<19;j++){
        const u=w*j/18-2,a=4+27*rnd(j+32*i);
        rect(ctx,u,ypos-a,w/17+1,a,rnd(j)>.46?'#261251':'#120f36');
        for(let n=0;n<floor(a/2.7);n++)if(rnd(j*13+n)>.46)
          rect(ctx,u+.6,ypos-a+n*2.7+1,1.3,.92,n%4===1?'#fc3f96':'#1de4ff');
        if(j%4===0)linea(ctx,u+2,ypos-a-4,u+2,ypos-a,'#fc5185',.45)
      }
      rect(ctx,0,ypos,w,h-ypos,lin(ctx,0,ypos,0,h,'#190a29','#351558','#080a28'));
      for(let j=-7;j<=7;j++)linea(ctx,X,ypos,X+12*j,h,'#732e7046',.47);
      for(const a of [-1,1]){
        linea(ctx,X+3*a,ypos,X+25*a,h,'#3488ff',.74);
        linea(ctx,X+a,ypos,X+17*a,h,'#f820b3',.57)
      }
      if(obj===0){
        ctx.save();ctx.translate(w-23,8);ctx.transform(1,-.3,0,1,0,0);
        for(let j=0;j<5;j++)for(let k=0;k<5;k++)
            rect(ctx,5*j,4.6*k,5.03,4.65,(j+k)%2?'#101128':'#f4faff');
        ctx.restore()
      }
      rect(ctx,0,0,w,h,lin(ctx,0,0,d?155:58,0,'#09081cf7','#0c0b23fa','#121132de','#0b0b2600'))
    });
    borda(g,w,h,wide,ox,W,'10,9,30',8);
    for(let j=0;j<11;j++){
      const a=frac(V*(.59+.07*rnd(j))+rnd(j+13)+f*.3),s=a*a;
      const b=41+34*s,l=(j%2?-1:1)*(2+rnd(j+44)*37),u=X+l*s;
      linea(g,u,b,u+l*a*(.26+f*.11),b+7*a,alpha(j%2?'255,20,147':'83,210,255',.4+s*.56),.52+1.1*s)
    }
    for(let j=0;j<5;j++){
      const a=frac(j*.268+V*.62+i*.17),u=w*a,b=3+j*9.5;
      linea(g,u,b,u-4-5*f,b+.29,alpha('189,217,255',.12+.46*sin(PI*a)),.56)
    }
    if(obj===1&&!d){
      const a=PI*.69,b=1.62*PI,X=w-13,Y=29;
      oval(g,X,Y,10.8,10.8,'#0d0d1e');
      for(let j=0;j<18;j++)arco(g,X,Y,10.6,a+j*b/18,a+(j+.71)*b/18,j<13?'#bddcfc':'#ff203c',2.21);
      const t=a+(.1+.73*k+.08*sin(V*3.86)+.1*f)*b;
      linea(g,X,Y,X+8.55*cos(t),Y+8.55*sin(t),'#ff2e4a',1.65);
      oval(g,X,Y,1.63,1.63,'#defe38')
    }
    if(obj===2||d||solo){
      const tx=(d?w-56:w-13.1)+.52*cos(v)+1.5*f*(x-.5);
      const ty=(d?58:56)+.55*cos(v*6.39)-1.1*f;
      for(let j=0;j<2;j++)linea(g,tx+7-j*14,ty-6,tx+16-j*32,ty+16,alpha('255,16,80',.43+.1*sin(V*5)),2.6);
      carro(g,tx,ty,d?2.22:.89,V,f)
    }
    if(f>0){
      for(let j=0;j<8;j++){
        const b=9+rnd(132+j)*55,a=frac(.27*j+2*t)*w;
        linea(g,a,b,a-24*f,b+1,alpha('202,255,41',f*.78),.8)
      }
    }
    tinta(g,w,h,d,k,V,3)
  }
  function nave(g,X,Y,r,A,f) {
    g.save();g.translate(X,Y);g.rotate(A);g.scale(r,r);
    // Asa em delta, dois motores e cabine de vidro.
    for(const n of [-1,1]){
      halo(g,-15,n*4,13+f*11,3,'64,188,255',1);
      poly(g,[-8,n*4-1.28,-21-f*14,n*4,-8,n*4+1.28],'#ddffff');
      poly(g,[13,0,-8,n*13,-5,n*5,-12,n*4,-8,0],lin(g,-11,0,9,n*9,'#38496c','#dce9fd','#fff7d9'),'#1a2343',.5);
      poly(g,[2,n*5,-9,n*10.7,-8,n*8,6,n*3],'#bd3a22');
      rect(g,-10,n*4-1.7,10,3.4,lin(g,0,n*4-1.7,0,n*4+1.7,'white','#425171'),1);
      oval(g,-9.45,n*4,1.2,1.96,'#55deff');oval(g,-9.65,n*4,.58,1.22,'white')
    }
    poly(g,[17,0,-5,-3,-9,0,-5,3],'#d8e1ed','#13264a',.36);poly(g,[17,0,-9,0,-6,3],'#8d9ab2');
    oval(g,3,-.6,4.32,1.51,'#12385a');oval(g,4,-1,2.35,.67,'#6fe6ff');
    g.restore()
  }
  function salto(g,w,h,i,k,t,x,y,p,V=0,mem={}){
    const {ox,oy,W,H,d,wide,solo,obj,key}=medidas(g,w,h,i);
    const X=d?w-54:w-14, f=ativa(t,p);
    fundo(g,w,h,mem,key,ctx=>{
      rect(ctx,0,0,w,h,lin(ctx,0,0,w,h,'#030a1a','#101332','#282047'));
      halo(ctx,w*.8,h*.25,51,60,'84,33,205',.68);
      for(let j=0;j<170;j++){
        const u=rnd(j+5)*w,v=rnd(j+135)*h;
        oval(ctx,u,v,j%17?.36:.64,j%17?.36:.64,alpha('190,226,255',.3+.67*rnd(151+j)))
      }
      if(obj===0||d){
        const cx=d?w-68:w-8,cy=26,r=d?30:18;
        halo(ctx,cx,cy,r*1.47,r*1.47,'130,176,255',.77);
        const grad=ctx.createRadialGradient(cx+9,cy+9,1,cx+9,cy+9,r*1.73);
        tons(grad,['#101032','#262263','#49469f','#9dc9ff','#ffeed1']);
        oval(ctx,cx,cy,r,r,grad);
        arco(ctx,cx,cy,r,PI*.89,PI*1.85,'#b4e9ff',1.18);
        ctx.save();ctx.translate(cx,cy);ctx.rotate(-.4);
        for(let j=0;j<9;j++){
          ctx.beginPath();ctx.ellipse(0,0,r*1.24+j*.71,r*.22+j*.21,0,-.27,PI+.28);
          ctx.lineWidth=j===0?1.3:.56;ctx.strokeStyle=['#f6d3a7','#ac78ce','#fff2cf','#ffb4887d'][j%4];ctx.stroke()
        }
        ctx.restore()
      }
      if(obj===1||d){
        const u=d?w-112:w-10;
        halo(ctx,u,35,23,28,'248,98,27',.9);
        oval(ctx,u,35,7.5,7.5,'#ffecab');oval(ctx,u-8,25,3.5,3.5,'#ffc074');
        for(let j=0;j<3;j++){
          const b=46+j*6;
          const s=[w-39,b+7];
          for(let x=w-39;x<w+4;x+=1.5)s.push(x,b+sin(x/6+j*2)*4+rnd(x+j)*3);
          poly(ctx,[...s,w,h,w-39,h],['#db6053','#853965','#240f32'][j])
        }
      }
      rect(ctx,0,0,w,h,lin(ctx,0,0,d?151:53,0,'#000712a8','#030821a8','#03081881','#00040a00'))
    });
    borda(g,w,h,wide,ox,W,'4,8,24',15);
    g.save();
    const cx=d?w-46:w-12,cy=28;
    for(let j=0;j<28;j++){
      const a=j*2.399+.04*cos(V*.2),m=frac(V*(.125+.08*rnd(j+5))+rnd(j)+.32*f),l=4+63*m*m;
      const u=cx+cos(a)*l,v=cy+sin(a)*l;
      const b=.55+(1.15+f*21)*m;
      linea(g,u,v,u+cos(a)*b,v+sin(a)*b,alpha('194,236,255',(.25+.65*sin(PI*m))*(u<48&&v<53?.42:1)),.54+.5*m)
    }
    g.restore();
    if(obj===2||d||solo){
      const m=V*.84;
      nave(g,X+cos(m*.8)*1.28-.66,35+sin(m)*4,d?1.77:.857,-1.17+.22*cos(m+.12)-f*.23,f);
      if(d)nave(g,X-25,51+3*sin(m),.66,-.6,f)
    }
    if(f){
      g.save();g.globalAlpha=sat(f);const u=frac(1.1*t)*w;
      for(let j=0;j<2;j++)linea(g,u-11,55+j*2,u+3,41+j*2,j?'#aeff62':'#ff7242',1.1);
      g.restore()
    }
    tinta(g,w,h,d,k,V,4+(i%3))
  }

  function carta(g,X,Y,r,a) {
    g.save();g.translate(X,Y);g.rotate(a);g.scale(r,r);
    rect(g,-10,-6.6,20,13.2,lin(g,0,-7,0,7,'#d19245','#ffefbb','#f6c776'),.9);
    zig(g,[-10,6,0,-1,10,6],'#ae672d',.53);
    poly(g,[-10,-6,0,2.5,10,-6],'#fff4bc','#ae672d',.52);
    oval(g,0,1,2.84,2.84,'#891723');oval(g,0,.55,2.41,2.37,'#d52820');
    arco(g,0,.55,1.91,0,TAU,'#6a1b0e',.5);star(g,0,.55,1.44,'#ff9965',PI);
    g.restore()
  }
  function lumina(g,w,h,i,k,t,x,y,p,V=0,mem={}){
    const {ox,oy,W,H,d,solo,wide,obj,key}=medidas(g,w,h,i);
    const X=d?w-49:w-14,v=.91*V,f=ativa(t,p);
    fundo(g,w,h,mem,key,ctx=>{
      rect(ctx,0,0,w,h,lin(ctx,0,0,0,h,'#100924','#283266','#854064','#260f1c'));
      if(obj===2||d){
        const u=X+.66;
        halo(ctx,u,19,29,25,'144,217,255',.86);oval(ctx,u,19,11.6,11.6,'#fff2c5');
        for(let j=0;j<11;j++)oval(ctx,u+(rnd(j+6)-.5)*14,11+15*rnd(7*j),.9,.7,'#e4c9885c');
        for(let j=0;j<8;j++){
          const a=u+[-9,12,-6,9,-4,3,-1,7][j],b=[39,37,31,26,36,21,40,37][j],r=[5,6,3,3,4,4.1,3,3][j];
          rect(ctx,a-r,b,r*2,58-b,lin(ctx,a-r,b,a+r,b,'#080c22','#48324b','#19162d'));
          poly(ctx,[a-r-1,b+1,a,b-r*2.83,a+r+1,b+1],'#13122a');
          linea(ctx,a,b-3*r-2,a,b,'#211831',.54);
          linea(ctx,a-r,b,a-r,b+16,'#ffbc667a',.64);
          for(let y=b+2;y<55;y+=4.5)for(let q=-1;q<=1;q+=2){
            const x=a+q*r*.5;
            if(rnd(j*43+q*8+y)>.37)rect(ctx,x-.47,y,1,2.13,'#ffcd66',.45)
          }
        }
        if(d)for(let j=0;j<6;j++){
          const l=u-58+j*6;rect(ctx,l,43+j,9,15,'#1e1b2c');poly(ctx,[l-2,44+j,l+4,32+j,l+10,44+j],'#130c21')
        }
      }else{
        for(let j=0;j<4;j++){
          const a=5+j*21;rect(ctx,a,0,2,57,'#79526477');
          curva(ctx,[a,32,a,18,a+1,14,a+12,8],'#af7e5669',1.2)
        }
      }
      for(let j=0;j<25;j++){
        const u=rnd(232+j)*w,b=48+6*rnd(j+89);
        poly(ctx,[u-8,h,u-2,b+3,u,b-3,u+6,h],j%3?'#110d25':'#301d39')
      }
      rect(ctx,0,0,w,h,lin(ctx,0,0,d?143:53,0,'#1a0a21f7','#1d0c22e8','#2c1734bb','#140a1f00'));
      if(obj===1){
        // Vidro da janela e arco de pedra.
        arco(ctx,X,25,12,PI,TAU,'#cd985084',1.21);
        for(const a of [X-12,X+12])linea(ctx,a,25,a,57,'#cd985084',1.25)
      }
      for(let j=0;j<31;j++)oval(ctx,w*rnd(j+2),h*rnd(j+11),.42,.42,'#fffecd97')
    });
    borda(g,w,h,wide,ox,W,'28,13,35',14);
    if(obj===0||d)carta(g,d?X-54:X,31+2.2*sin(v*1.9)-5*f,d?1.24:.91,.1*cos(v)-.27+f*.59);
    if(obj===1||d)for(let j=0;j<3;j++){
      const u=d?X-93+j*10:X+7*(j-1),b=[30,20,35][j]+1.72*sin(1.33*v+j*1.7)-2*f;
      const a=.5+.24*sin(7.4*v+j)+.18*cos(3.8*v+j);
      halo(g,u,b,7+2*a,13+3*a,'255,151,11',.97);
      oval(g,u,b,1.53,2.5+a,'#ff9a12',.13*sin(5*v+j));
      oval(g,u,b+.47,.85,1.93,'#fffedd');
      rect(g,u-1.21,b+3,2.42,8+j*1.74,lin(g,u-1.21,0,u+1.21,0,'#ab6333','#fffbb1','#e8a557'),.45)
    }
    if(obj===1||d){
      const u=d?w-94:X,vv=37+1.65*cos(v*2.7)-f*4;
      g.save();g.translate(u,vv);g.rotate(-.21+.14*cos(v*1.35));
      for(const lado of [1,-1]){
        g.save();g.scale(lado,1);
        for(let j=0;j<4;j++){
          const l=12-j*1.3,b=-10+2*j+2.36*sin(v*9);
          curva(g,[2,0,8,-6,l-3,b+5,l,b],'#ffdf9f',1.62-j*.22);
          curva(g,[2,0,8,-6,l-3,b+5,l,b],'#fffef6',.61)
        }
        g.restore()
      }
      halo(g,0,0,9,9,'255,166,32',.82);
      oval(g,0,0,4.52,4.52,rad(g,-1.7,-1.7,6.9,'#fffdea','#ffd34b','#be6912','#77390c'));
      arco(g,0,0,4.36,0,TAU,'#ffeb9c',.64);
      curva(g,[-4.38,.41,-2,1,2,4,4,-1.4],'#aa5400',.73);
      ponta(g,-1.8,-2.2,2.86,'255,245,143',.98);
      g.restore()
    }
    for(let j=0;j<15;j++){
      const a=rnd(j+13)*w,b=(1-frac(rnd(j+3)+V*.082))*h;
      const s=.56+.38*sin(V*2.33+j*9);
      if(a>46||b<9||b>52)star(g,a+2*sin(v+j),b,.96*s+.6,'#ffdb76',v*.7,4)
    }
    // Um único fio de magia acompanha a varinha até a ponta do saldo.
    const u=d?14:10,a=h-(d?9:15),b=sat(k)*(d?84:37);
    linea(g,u,a,u+(d?84:37),a,'#f8c57757',1.41);
    if(b>0){
      linea(g,u,a,u+b,a,'#cc7d19',2.18);linea(g,u,a-.42,u+b,a-.42,'#fff1ad',.78);
      ponta(g,u+b,a,3.1+.54*cos(v*3),'255,193,54',1)
    }
    const pts=[];
    for(let j=0;j<=40;j++){
      const a=w*j/40;
      pts.push(a,h-7+2*cos(v+.11*(ox+a))+1.13*cos(v*2+.16*(ox+a)))
    }
    zig(g,pts,'#d48c286b',1.67);zig(g,pts,'#eaba60',.48);
    const q=floor(40*frac(.181*V+.27*i));
    ponta(g,pts[q*2],pts[q*2+1],3,'255,205,85',1);
    if(f){
      const u=x*w,v=y*h;
      g.save();g.globalAlpha=sat(1.3*f);
      linea(g,u+20,v+25,u,v,'#30100c',2.64);linea(g,u+18,v+22,u,v,'#dfa758',.8);
      ponta(g,u,v,8,'255,212,93',1);g.restore();
      for(let j=0;j<18;j++){
        const l=j*.52+3*t,r=4+2*j*t;
        ponta(g,u+cos(l)*r,v+sin(l)*r,1.27+rnd(j)*2.44,'255,203,73',f*.87)
      }
    }
  }
  return {shinobi,esferas,corsario,nitro,salto,lumina};
})();

// Cinco paisagens de jogos. O relógio, a pausa e o gesto vêm de Material.
const colecaoJogos = (() => {
  'use strict';
  const {cos, sin, PI, min, max, abs, floor} = Math, TAU = 2 * PI;
  const sat = v => min(1,max(0,v));
  const rnd = n => { const a = sin(n*59.813+4.71)*47787.2; return a-floor(a) };
  const alpha = (rgb,a) => 'rgba('+rgb+','+sat(a)+')';
  const ativa = (t,p) => !p||t<0||t>=2.4 ? 0 : p*(1-Math.exp(-18*t))*Math.exp(-1.28*t)*sat(4*(2.4-t));
  const tons = (f,a) => { a.forEach((v,i)=>f.addColorStop(i/(a.length-1),v));return f };
  const lin = (g,x,y,X,Y,...a) => tons(g.createLinearGradient(x,y,X,Y),a);
  const rad = (g,x,y,r,...a) => tons(g.createRadialGradient(x,y,0,x,y,r),a);
  function rect(g,x,y,w,h,c,r=0) {
    g.fillStyle=c;
    if(!r)g.fillRect(x,y,w,h);
    else {g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
  }
  function oval(g,x,y,a,b,c,angle=0) {
    g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,angle,0,TAU);g.fill()
  }
  function arco(g,x,y,r,desde,ate,c,w) {
    if(ate<=desde)return;
    g.beginPath();g.arc(x,y,r,desde,ate);g.lineWidth=w;g.strokeStyle=c;g.stroke()
  }
  function linea(g,x,y,X,Y,c,w) {
    g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.lineWidth=w;g.strokeStyle=c;g.stroke()
  }
  function halo(g,x,y,a,b,rgb,f) {
    g.save();g.translate(x,y);g.scale(a,b);
    rect(g,-1,-1,2,2,rad(g,0,0,1,alpha(rgb,f),alpha(rgb,f*.34),alpha(rgb,0)));g.restore()
  }
  function ponta(g,x,y,r,c,a) {
    halo(g,x,y,2*r,2*r,c,a*.64);
    const l=alpha(c,0),m=alpha('255,255,255',a);
    rect(g,x-r,y-.3,r*2,.6,lin(g,x-r,y,x+r,y,l,m,l));
    rect(g,x-.3,y-r,.6,r*2,lin(g,x,y-r,x,y+r,l,m,l));
    oval(g,x,y,.84,.84,m)
  }
  // Coordenadas da cena panorâmica. As mesmas funções atendem uma só conta, a barra deitada e o cartão.
  function cena(g,w,h) {
    const el = g.canvas.parentElement, unit = e=>e?.classList.contains('li-unit');
    if(w>100||!unit(el))return [0,0,w,h,false];
    let a=el,b=el;
    while(unit(a.previousElementSibling))a=a.previousElementSibling;
    while(unit(b.nextElementSibling))b=b.nextElementSibling;
    return [el.offsetLeft-a.offsetLeft,el.offsetTop-a.offsetTop,b.offsetLeft-a.offsetLeft+b.offsetWidth,
      b.offsetTop-a.offsetTop+b.offsetHeight,b.offsetLeft>a.offsetLeft];
  }


  function poly(g,xy,c,b,l=.6){
    g.beginPath();g.moveTo(xy[0],xy[1]);
    for(let j=2;j<xy.length;j+=2)g.lineTo(xy[j],xy[j+1]);
    g.closePath();
    if(c){g.fillStyle=c;g.fill()}
    if(b){g.lineWidth=l;g.strokeStyle=b;g.stroke()}
  }
  function zig(g,xy,c,l=1) {
    g.beginPath();g.moveTo(xy[0],xy[1]);
    for(let j=2;j<xy.length;j+=2)g.lineTo(xy[j],xy[j+1]);
    g.strokeStyle=c;g.lineWidth=l;g.stroke()
  }
  function star(g,x,y,r,c,rot=0,n=5) {
    let pts=[];
    for(let j=0;j<2*n;j++) {
      const a=rot+.5*PI+PI*j/n,b=(j%2?1:.42)*r;pts.push(x+cos(a)*b,y+sin(a)*b)
    }
    poly(g,pts,c);
  }
  function curva(g,arr,c,l) {
    g.beginPath();g.moveTo(arr[0],arr[1]);g.bezierCurveTo(...arr.slice(2));
    g.lineWidth=l;g.strokeStyle=c;g.stroke()
  }
  const frac=n=>n-floor(n);
  function fundo(g,w,h,mem,chave,callback){
    const d=g.getTransform().a, W=Math.ceil(w*d),H=Math.ceil(h*d);
    const key=chave+'|'+W+'|'+H;
    if(!mem.bg||mem.key!==key){
      const layer=document.createElement('canvas');layer.width=W;layer.height=H;
      const ctx=layer.getContext('2d',{willReadFrequently:true});ctx.scale(d,d);
      callback(ctx);mem.bg=layer;mem.key=key
    }
    g.drawImage(mem.bg,0,0,w,h)
  }
  function borda(g,w,h,wide,ox,W,rgb,esp=9){
    if(wide&&ox+w<W-.4){
      const s=g.createLinearGradient(w-esp,0,w,0);
      for(const [p,q] of [[0,0],[.28,.07],[.6,.35],[.85,.82],[1,1]])s.addColorStop(p,alpha(rgb,q));
      rect(g,w-esp,0,esp,h,s)
    }
  }
  function medidas(g,w,h,i) {
    const [ox,oy,W,H,wide]=cena(g,w,h),d=w>100;
    const solo=!wide&&H<=h,alto=H>1.5*h;
    const obj=d||solo?2:Math.round((wide?ox/w:oy/h))%3;
    const sx=d?w-54:w-13,sy=d?34:34;
    return {ox,oy,W,H,wide,d,solo,alto,obj,sx,sy,key:[ox,oy,W,H,wide,i].join('/')}
  }

  function saldo(g,w,h,d,k,V,escuro,cor,tipo) {
    const x=d?13:9, y=h-(d?8:15), l=d?87:37, b=sat(k)*l;
    const bg=escuro?'#ffffff42':'#10203d36';
    if(tipo===0||tipo===1){
      const q=tipo===0?10:8, step=l/q;
      for(let j=0;j<q;j++){
        let z=x+j*step, a=sat(q*k-j),larg=step-.75;
        rect(g,z,y-1.8,larg,3.6,bg);
        if(a>0){rect(g,z,y-1.8,larg*a,3.6,cor);rect(g,z,y-1.8,larg*a,.63,'#ffffff80')}
      }
    }else{
      rect(g,x-.6,y-1.6,l+1.2,3.2,bg,1.6);
      if(b<=0)return;
      rect(g,x,y-1.5,b,3,cor,min(1.5,b*.5));
      if(tipo===2){linea(g,x,y-.42,x+b,y-.42,'#ffffffbf',.67);ponta(g,x+b,y,2.2+.3*sin(V*4),'255,255,255',1)}
      if(tipo===3){oval(g,x+b,y,2.2,2.2,'#2e1410');oval(g,x+b,y,1.25,1.25,'#ffdd98')}
      if(tipo===4)poly(g,[x+b-2.45,y,x+b,y-3,x+b+2.45,y,x+b,y+3],'#efffff','#024473',.78);
    }
  }
  function luzes(g,X,Y,f,t,n,cor,b=1) {
    if(!f)return;
    for(let j=0;j<n;j++){
      let a=TAU*rnd(j+1),l=(.3+rnd(j+42))*b*(3+20*t),x=X+l*cos(a),y=Y+l*sin(a)+8*t*t;
      linea(g,x,y,x+3*cos(a),y+3*sin(a),alpha(cor,f),1.13)
    }
  }
  // A leitura é contínua. Os detalhes da mira ficam à direita dos números.
  function mira(g,X,Y,r,a,cor,central=1) {
    g.save();g.translate(X,Y);g.rotate(a);
    for(let j=0;j<4;j++){
      g.rotate(PI/2);arco(g,0,0,r,.18,PI/2-.18,'#020710',2.4);
      arco(g,0,0,r,.18,PI/2-.18,cor,1.26);
      linea(g,0,-r*1.37,0,-r*.32,'#040a0b',2.3);
      linea(g,0,-r*1.37,0,-r*.32,cor,1.21);
      rect(g,-.5,-r*.72,1,.85,'#fff')
    }
    if(central)oval(g,0,0,1.4,1.4,cor);
    g.restore()
  }
  function clutch(g,w,h,i,k,t,x,y,p,V=0,mem={}){
    const {d,ox,oy,W,wide,obj,key}=medidas(g,w,h,i),X=d?w-50:w-14,Y=d?35:34;
    const f=ativa(t,p),s=d?1.72:1;
    fondoTactico();
    function fondoTactico(){
      fundo(g,w,h,mem,key,C=>{
        rect(C,0,0,w,h,lin(C,0,0,0,h,'#202632','#141c22','#11151a'));
        const a=X-11;
        C.save();C.beginPath();C.moveTo(a+13,0);C.lineTo(w,0);C.lineTo(w,h);C.lineTo(a-11,h);C.closePath();C.clip();
        rect(C,0,0,w,h,lin(C,0,0,0,h,'#ffd36a','#f99a17','#c65408'));
        for(let j=0;j<12;j++){
          const xx=X-42+j*6,ht=11+32*rnd(j+ox);
          rect(C,xx,h-ht,7,ht,'#4c240564');
          rect(C,xx+1,h-ht-3,4,4,'#4c240564');rect(C,xx+2,h-ht+2,2,3,'#311e16a6')
        }
        for(let u=0;u<120;u++)rect(C,X+rnd(u+31)*56-32,rnd(490+u)*h,.9,.9,'#26170749');
        C.restore();
        for(let j=0;j<7;j++)linea(C,2+8*j,0,2+8*j,h,'#b2c3de0b',.58);
        for(let j=0;j<8;j++)linea(C,0,7+j*8,w,7+j*8,'#a3bac70b',.58);
        linea(C,a+13,0,a-11,h,'#ffba44',1.3);
        for(let j=0;j<10;j++)linea(C,a+10-j*2.43,1+j*7.66,a+8-j*2.43,1+j*7.66,'#ffba44',.82);
        for(let j=0;j<7;j++)poly(C,[w-33+j*6,h-2,w-29+j*6,h-2,w-25+j*6,h-8,w-29+j*6,h-8],'#181919');
        if(!d&&obj<2)rect(C,w-1.3,0,1.3,h,'#0b111d');
        if(obj===0){
          rect(C,X-11,18,26,30,'#292521',1);rect(C,X-10,19,24,28,'#f9ca80',1);
          for(let j=0;j<6;j++){linea(C,X-10,23+4*j,X+14,23+4*j,'#a96b31',.8);rect(C,X-9,20+4*j,10+rnd(j+4)*10,.55,'#fff2c588')}
          zig(C,[X-10,43,X-10,19,X+12,19,X+12,47,X-10,47,X-10,43],'#3f2c19',2);
          zig(C,[X-7,40,X+.8,22,X+7,40],'#bb2811',3.3);
          linea(C,X-6,35,X+8,33,'#bb2811',2.75);linea(C,X+6,39,X+6,42,'#bb2811',.89);
          poly(C,[X-5,44,X+1,43,X+1,41,X+6,43.5,X+1,46,X+1,44.8,X-5,45],'#b32d12')
        }
      });
    }
    for(let j=0;j<8;j++){
      let a=frac(.19*V+j*.138),u=w-1-a*37,z=h-11-a*19+sin(j*11+V)*3;
      halo(g,u,z,9+6*a,5+10*a,'192,198,187',.31*sin(a*PI))
    }
    g.save();g.translate(X,Y);g.scale(s,s);
    if(obj===0){
      const yy=20+cos(V*2)*1.2;
      poly(g,[-10,yy,-3,yy,-3,yy-3,3,yy+1,-3,yy+5,-3,yy+2,-10,yy+2],'#f5ebbb','#1a1e24',.97);
      ponta(g,5,yy,3.3,'255,199,68',.7+.29*cos(V*4))
    }else if(obj===1){
      oval(g,0,0,14.4,14.4,'#0b1017');arco(g,0,0,13.4,0,TAU,'#bed0bf',.65);
      for(let j=1;j<4;j++)arco(g,0,0,4*j,0,TAU,'#70ffc33d',.57);
      zig(g,[-10,-8,-3,-8,-3,0,7,0,7,9],'#4f6b62',2.55);
      zig(g,[-8,6,-8,3,2,3,2,7],'#597465',1.55);
      zig(g,[1,-10,1,-5,5,-5,5,-8,10,-8],'#53645b',1.32);
      for(let j=0;j<13;j++){const a=V*1.98-j*.08;linea(g,0,0,12.7*cos(a),12.7*sin(a),alpha('91,255,140',.5-j*.038),1.1)}
      for(let j=0;j<3;j++){const u=[6,-6,1][j],v=[-6,5,-9][j];oval(g,u,v,1.7,1.7,j===2?'#ff5846':'#fdca32');arco(g,u,v,2+3*frac(.85*V+j/3),0,TAU,alpha('248,204,49',1-frac(.85*V+j/3)),.7)}
      poly(g,[-2.8,3,0,-3.2,2.8,3,0,1.5],'#f8fff4')
    }else{
      oval(g,0,0,14.6,14.6,'#111a24');arco(g,0,0,13.75,0,TAU,'#ffeac5',.73);
      for(let j=0;j<24;j++){const a=j*TAU/24;linea(g,11.6*cos(a),11.6*sin(a),12.8*cos(a),12.8*sin(a),'#ecad4a',.52)}
      mira(g,.7*sin(V*2.2),cos(V*1.7),8.5+.65*sin(V*2.4)+f*2.8,0,'#ffac28');
      oval(g,0,0,1.1,1.1,'#ff5434')
    }
    g.restore();
    if(f){
      g.save();g.globalAlpha=sat(f*1.65);
      mira(g,x*w,y*h,5+11*Math.exp(-9*t),0,'#affc56');
      g.restore();luzes(g,x*w,y*h,f,t,11,'255,227,119');
    }
    saldo(g,w,h,d,k,V,true,'#ffac23',0)
  }

  function cubo(g,x,y,a,top,left,right,rel=1) {
    const b=a*.48,m=b*2*rel;
    poly(g,[x-a,y,x,y+b,x,y+b+m,x-a,y+m],left);
    poly(g,[x+a,y,x,y+b,x,y+b+m,x+a,y+m],right);
    poly(g,[x-a,y,x,y-b,x+a,y,x,y+b],top);
    linea(g,x-a,y,x,y+b,'#fff9',.38);
    linea(g,x,y+b,x+a,y,'#0003',.38)
  }
  function bioma(g,w,h,i,k,t,x,y,p,V=0,mem={}){
    const {d,ox,oy,W,wide,obj,key}=medidas(g,w,h,i),X=d?w-53:w-14,Y=33+1.86*sin(2.5*V+obj),f=ativa(t,p);
    fundo(g,w,h,mem,key,C=>{
      rect(C,0,0,w,h,lin(C,0,0,0,h,'#82d6fc','#d7faff','#f5ffce'));
      for(let j=0;j<12;j++){
        const xx=w-31+j*3,a=h-12-floor(rnd(ox+43+j)*4)*3;
        rect(C,xx,a,3,22,'#7eceae')
      }
      if(obj===0) {
        rect(C,X-2,32,5,13,'#80472f');rect(C,X+1,32,2,13,'#492919');
        for(let j=0;j<7;j++){const a=j<4?j*6-12:j*6-33;rect(C,X+a,23-(j>3?6:0),7,11,'#327640')}
        rect(C,X-8,16,16,6,'#4d9e33');rect(C,X-12,20,22,7,'#66b539');
        for(let j=1;j<45;j++){let v=j%3;rect(C,X-10+floor(rnd(j)*10)*2,19+2*floor(rnd(j*7)*6),2,2,['#316b23','#9fcf3655','#c8ff755c'][v])}
        rect(C,X+4,27,3.9,4.5,'#bf2117');rect(C,X+4,27,2,2,'#ff6951');rect(C,X+6,25,1,2,'#562718')
      }
      for(let j=0;j<3;j++)for(let l=0;l<26;l++){
        const X=l*3,a=X+ox,Y=h-7-j*0+((a+12)%84>57?-4:0)+j*3;
        rect(C,X,Y,3,9,j===0?'#64a632':j===1?'#774622':'#522f1d');
        rect(C,X,Y,3,2,j?rnd(a+j)>.55?'#9c6647':'#59382e':'#a4dd45')
      }
    });
    for(let j=0;j<2;j++){
      const xx=floor(frac(.043*V+j*.57+obj*.3)*(w+26))-20,a=5+3*j;
      rect(g,xx,a,16,2,'#ffffffae');rect(g,xx+4,a-2,7,2,'#fff9')
    }
    g.save();g.translate(X,Y);const scale=(d?1.7:1)*(1+f*.07);g.scale(scale,scale);
    if(obj===0){
      g.translate(0,10);
      cubo(g,0,0,11,'#86c833','#835033','#61361e',.8);
      cubo(g,0,0,11,'#93d73d','#52a12f','#36792b',.27);
      rect(g,-8,6,2,2,'#aa7657');rect(g,-4,10,2,2,'#583b21');rect(g,3,7,3,2,'#8b5636')
    }else if(obj===1){
      cubo(g,0,-2,11,'#b6d0d2','#68888a','#385662',1);
      for(const [x,y] of [[-9,1],[-6,2],[-4,8],[3,4],[7,1],[5,7],[-3,-5],[2,-4]]){
        rect(g,x,y,3,2.8,'#056069');rect(g,x+.6,y-.4,2.32,2.2,'#00e5cc');rect(g,x+.9,y,.91,1,'#f3ffff')
      }
      for(let j=0;j<3;j++){
        const a=frac(.4*V+j/3),u=floor((j-1)*6+3*sin(j+V)),v=floor(-8-11*a);
        rect(g,u,v,3,3,'#006478');rect(g,u+.6,v+.4,2,1.7,'#39ffe0')
      }
    }else{
      g.translate(-1,0);g.rotate(.08*cos(V*3)+f*1.33);g.translate(0,-1);
      zig(g,[-10,12,5,-4],'#391e15',5.6);
      for(let j=0;j<=7;j++){
        rect(g,-12+j*2,10-j*2,4,4,'#60351d');rect(g,-11+j*2,10-j*2,2.4,2.4,'#bd7d3c')
      }
      const a=['..XXXX.......','.XooooXX.....','..XXXoooX..X.','.....XooX.XX.','......XooYX..','.......XYoX..','......XXooX..','........XooX.','........XooX.','.........XoX.','.........XoX.','..........X..'];
      a.forEach((row,j)=>[...row].forEach((z,l)=>{if(z!=='.')rect(g,-12+2*l,-11+2*j,2.12,2.12,z==='X'?'#092d37':z==='Y'?'#b9fff5':j%3?'#0accb1':'#27f3df')}));
      ponta(g,-4,-9,4,'0,248,255',.58+sin(V*4)*.4)
    }
    g.restore();
    if(f)for(let l=0;l<14;l++){
      let a=l*2.4,u=floor(x*w+25*t*cos(a)),z=floor(y*h+31*t*sin(a)+39*t*t);
      rect(g,u,z,3,3,alpha(['0,132,133','86,159,23','99,55,10'][l%3],f));rect(g,u,z,2,1,alpha('215,255,233',f))
    }
    saldo(g,w,h,d,k,V,false,'#156839',1)
  }

  function futebol(g,x,y,r,a) {
    g.save();g.translate(x,y);g.scale(r/10,r/10);g.rotate(a);
    oval(g,0,0,10.6,10.6,'#111d3d');
    oval(g,0,0,10,10,rad(g,-2,-4,14,'#ffffff','#cfdeed','#6678a3'));
    g.beginPath();g.arc(0,0,10,0,TAU);g.clip();
    for(let j=0;j<5;j++){
      g.rotate(TAU/5);
      linea(g,0,-3,0,-7.2,'#233854',.83);
      poly(g,[-3.7,-10,-2.8,-8,0,-6.6,2.8,-8,3.7,-10,0,-12],'#13203e');
      linea(g,2.8,-8,6,-7.5,'#283a5d',.56)
    }
    poly(g,[0,-4,3.81,-1.24,2.35,3.25,-2.35,3.25,-3.81,-1.24],'#172545');
    for(let j=0;j<5;j++){g.rotate(TAU/5);linea(g,-1,-8.6,1,-8.6,'#00dfff',.9)}
    g.restore()
  }
  function aereo(g,w,h,i,k,t,x,y,p,V=0,mem={}){
    const {d,ox,oy,W,wide,obj,key}=medidas(g,w,h,i),X=d?w-49:w-15,Y=34;
    const f=ativa(t,p),a=.5+.5*sin(V*3.1),r=d?1.62:1;
    fundo(g,w,h,mem,key,C=>{
      const azul=obj===0;
      rect(C,0,0,w,h,lin(C,0,0,0,h,'#16144b','#0d1942','#14549a'));
      halo(C,X+4,31,30,54,azul?'9,103,255':obj===1?'53,84,198':'251,59,0',.88);
      for(let j=-1;j<9;j++)for(let l=-1;l<12;l++){
        const x=11*j+(l%2)*5.5,y=l*8.2;
        if(x<w-27)continue;
        zig(C,[x-5.5,y,x-5.5,y+4,x,y+7,x+5.5,y+4,x+5.5,y],'#ffffff27',.66)
      }
      for(let j=0;j<2;j++){
        const y=46+j*3;
        for(let v=0;v<w;v+=2)rect(C,v,y,1.4,2,alpha('164,217,255',rnd(ox+v*j)*.64))
      }
      rect(C,0,52,w,2,'#166eef');rect(C,0,52,w,1,'#c6eeff');
      rect(C,0,54,w,22,lin(C,0,54,0,h,'#091834','#004d81'));
      const mid=W/2-ox;
      for(let a=-8;a<=8;a++)linea(C,mid+8*a,54,mid+a*34,76,'#43a2d76e',.69);
      for(const y of [56,60,67,75])linea(C,0,y,w,y,'#5fbbee69',.68);
      if(obj===2){
        zig(C,[X-9,60,X-9,22,X+13,18,X+13,56],'#ed3706',4.5);
        zig(C,[X-9,60,X-9,22,X+13,18,X+13,56],'#ffcd71',2);
        for(let k=0;k<6;k++)linea(C,X-9+k*4,22-k*.71,X-9+k*4,59,'#ffcc9855',.64)
      }
    });
    for(let l=0;l<3;l++){let u=frac(.41*V+l/3);rect(g,w*u-6,52,6,.98,'#fff')}
    g.save();g.translate(X,Y);g.scale(r,r);
    if(obj===0){
      g.translate(-.5+sin(V*2),-4*a-8*f);g.scale(.91,.91);g.rotate(-.4-.13*cos(2*V)-f*.7);
      for(let l=0;l<4;l++){
        let xx=-10-12*frac(l/4+V*1.7);
        poly(g,[-9,-1+l,xx-9*f,-.5+l,-9,1+l],l===0?'#ff8118':l===1?'#fff993':'#ff5314bb')
      }
      poly(g,[-13,-4,-8,-4,-4,-10,3,-10,7,-5,13,-3,14,2,10,4,-11,4,-14,1],'#11b5ff','#0b1841',1.46);
      poly(g,[-7,-4,-3,-9,2,-9,6,-4],'#143464');
      zig(g,[-6,-5,-3,-8,1,-8],'#a3faff',.74);
      poly(g,[-11,-3,11,-3,3,-1,-4,1,-12,1],'#ebfafd');
      rect(g,-14,-8,6,2,'#52e7ff');linea(g,-10,-8,-11,-3,'#84e1ff',1.6);
      rect(g,9,-2.5,4,2.1,'#fff');ponta(g,12,-1,3,'42,211,255',.78);
      for(let h of [-8,8]){
        oval(g,h,3,4.6,4.6,'#030e22');oval(g,h,3,2.72,2.72,'#a6e9ff');
        oval(g,h,3,1.76,1.76,'#153b75');arco(g,h,3,2.17,V*10,V*10+3,'#fff',1)
      }
    } else if(obj===1) {
      const yy=9-18*abs(sin(V*1.63))-14*f;
      oval(g,0,22,9+yy*.26,1.94,'#040521b8');halo(g,0,yy,19,19,'41,207,255',.69);
      futebol(g,0,yy,10.9,V+4*f)
    }else{
      const fase=frac(.37*V),px=-9+17*fase,py=-6+11*fase*fase-9*f;
      for(let n=0;n<8;n++){
        const X=px-n*1.8;
        linea(g,X,py+n*.16,X-4,py+n*.26,alpha('255,175,50',1-n*.1),max(.53,5-n*.54))
      }
      halo(g,px,py,18,18,'255,134,0',.8);futebol(g,px,py,7-2*fase,V*3);
      const explosao=frac(.37*V+.21);
      if(explosao<.43)luzes(g,4,0,1-explosao*2.3,explosao*2,19,'255,213,115',1.6)
    }
    g.restore();luzes(g,x*w,y*h,f,t,14,'255,253,212');
    saldo(g,w,h,d,k,V,true,obj===2?'#ff8230':'#0bd7ff',2)
  }

  function deserto(g,x,y,a,c) {
    g.save();g.translate(x,y);g.scale(a,a);rect(g,-1.8,-24,3.6,25,c,1.8);
    zig(g,[-7,-17,-7,-12,-5,-10,0,-10],c,2.45);
    zig(g,[6,-21,6,-15,4,-13,0,-13],c,2.72);g.restore()
  }
  function poente(g,w,h,i,k,t,x,y,p,V=0,mem={}){
    const {d,ox,oy,W,wide,obj,key}=medidas(g,w,h,i),X=d?w-51:w-15,Y=33;
    const f=ativa(t,p);
    fundo(g,w,h,mem,key,C=>{
      rect(C,0,0,w,h,lin(C,0,0,0,h,'#710817','#b71b12','#f65b22'));
      for(let j=0;j<410;j++){
        let u=rnd(j)*w, v=rnd(j+490)*h;
        rect(C,u,v,rnd(j+27)*1.8,.61,j%3?'#3e060e27':'#ffd45e39')
      }
      oval(C,X+2,30,18.9,19.5,lin(C,0,8,0,50,'#fff8c4','#ffbd37','#f97411'));
      for(let j=0;j<7;j++)rect(C,X-23+8*rnd(j+43),40+2*j,41,.5+rnd(j+17),'#d92b14ae');
      poly(C,[0,55,17,51,33,54,39,49,42,48,44,37,47,36,47,33,51,33,54,47,71,50,w,52,w,h,0,h],'#7b170d');
      if(d)rect(C,44,28,73,23,'#90170b');
      poly(C,[0,h,0,54,27,56,46,51,55,54,w,47,w,h],'#240f0d');
      for(let j=0;j<w;j+=1.5){
        const y=h-6+2.7*cos((ox+j)*.15);
        linea(C,j,h,j-1.6,y-6*rnd(j+60),'#0e0909',1.68)
      }
      if(obj===0)deserto(C,X+8,56,.83,'#2b1512');
      for(let j=0;j<8;j++)linea(C,10+j*6,4,10+j*6+1.5,4,'#ffce9444',.48)
    });
    for(let j=0;j<2;j++){
      const l=X+12-33*frac((V*.12+j*.26)),u=12+6*j+2*cos(V*2+j),z=2*sin(V*5+.8*j);
      zig(g,[l-3,u+z,l,u,l+3,u+z],'#2f1914',.83)
    }
    g.save();g.translate(X,Y);if(d)g.scale(1.73,1.73);
    if(obj===0){
      g.rotate(-.16+.1*cos(2.1*V)+.32*f);g.translate(-.6,-5*f);
      g.beginPath();g.moveTo(-15,0);g.quadraticCurveTo(-13,7,1,7);g.quadraticCurveTo(13,8,15,-1);
      g.quadraticCurveTo(13,-3,7,0);g.lineTo(5,-10);g.quadraticCurveTo(4,-13,0,-10);
      g.quadraticCurveTo(-5,-13,-6,-10);g.lineTo(-8,0);g.quadraticCurveTo(-15,-3,-15,0);
      g.fillStyle='#1c100c';g.fill();g.lineWidth=1;g.strokeStyle='#ffe994';g.stroke();
      poly(g,[-7,-3,0,-2,7,-3,7,0,0,1,-8,0],'#a43517');
      rect(g,-1,-2,3,2.6,'#ffc54c');linea(g,-5,-9,-6,-5,'#905839',1.32);
      curva(g,[-13,1,-6,5,8,6,14,-1],'#a86738',1);
    }else if(obj===1){
      const a=V*1.1+f*3;
      g.rotate(a);
      arco(g,0,0,10.5,0,TAU,'#61240d',1.43);
      for(let j=0;j<6;j++){
        g.rotate(PI/3);poly(g,[-5,-2,0,-13.1,5,-2,0,1],'#ffc151','#40170f',.8);
        poly(g,[0,-13,0,0,4.6,-2],'#ab5b22');
        oval(g,0,-12,1.69,1.69,'#512312');oval(g,0,-12,1.09,1.09,'#ffef9d')
      }
      oval(g,0,0,6,6,'#3d2116');arco(g,0,0,5.4,0,TAU,'#ffe6a0',.72);
      star(g,0,0,4.38,'#ffde83',.7);ponta(g,0,-10,4,'255,236,138',.76)
    }else {
      // Locomotiva e bielas sob o sol.
      g.translate(0,6);g.scale(.94,.94);
      for(let j=0;j<9;j++){
        const a=frac(.47*V+j/9);
        oval(g,7-a*15,-13-a*17,1.8+6*a,2.5+3*a,alpha('51,24,18',.77*(1-a)))
      }
      rect(g,-12,-12,10,16,'#170e0d');rect(g,-14,-13,14,2.7,'#170e0d');rect(g,-10,-9,4,5,'#ffac35');
      rect(g,-4,-6,15,10,'#130b09',1.5);rect(g,-12,2,25,3,'#24120c');
      poly(g,[5,-4,5,-10,3,-13,11,-13,9,-10,9,-4],'#1b0c08');
      rect(g,-3,-7,5,1.66,'#805326');rect(g,9,-4,3,3,'#ffdeac');
      poly(g,[10,4,15,11,9,11],'#0c0908');
      for(let i of [-9,-2,5]){oval(g,i,6,3.7,3.7,'#080707');arco(g,i,6,2.7,0,TAU,'#aa632c',.67)}
      const dx=1.5*cos(V*7),dy=1.5*sin(V*7);
      linea(g,-9+dx,6+dy,5+dx,6+dy,'#f6c273',1);
      linea(g,-16,10,17,10,'#130b09',2);ponta(g,11,-2,3+sin(4*V),'255,202,88',1)
    }
    g.restore();
    if(f){
      for(let j=0;j<3;j++)arco(g,x*w,y*h,3+20*t+1.1*j,.28+V,5.9+V,alpha('255,217,132',f*.65),.75);
      luzes(g,x*w,y*h,f,t,14,'255,158,66')
    }
    saldo(g,w,h,d,k,V,true,'#ffcb71',3)
  }

  function nordico(g,w,h,i,k,t,x,y,p,V=0,mem={}){
    const {d,ox,oy,W,wide,obj,key}=medidas(g,w,h,i),X=d?w-52:w-15.3,Y=33;
    const f=ativa(t,p);
    fundo(g,w,h,mem,key,C=>{
      rect(C,0,0,w,h,lin(C,0,0,0,h,'#bad7e8','#f3fbfd','#a6dbe8'));
      for(let j=0;j<3;j++) {
        let u=w-20+12*j,v=13+rnd(obj+j)*17;
        poly(C,[u-21,67,u,v,u+20,66],['#88a8bc','#67879b','#a2bdc9'][j]);
        poly(C,[u-21,67,u,v,u-4,v+17,u,v+14,u-4,48],'#e5f5f8')
      }
      for(let j=0;j<2;j++){
        let a=[0,h];
        for(let u=0;u<=w;u+=2)a.push(u,h-20+j*5+2.5*cos(.125*(ox+u)+j)-4*rnd(j+u+ox));
        poly(C,a.concat([w,h]),j?'#558ba4':'#8fb2c1')
      }
      for(let j=0;j<16;j++){
        const a=w*.65+.39*rnd(j+ox+6)*w,l=5+17*rnd(j+12),b=h-6;
        for(let v=0;v<3;v++)poly(C,[a,b-l+v*l/4,a-1.21-v,b+v*l/5-l/2,a+1.21+v,b+v*l/5-l/2],'#163c52')
      }
      poly(C,[0,65,w*.73,69,w,60,w,h,0,h],'#204b60');
      linea(C,0,68,w,71,'#91ddee',.4);
      for(let q=0;q<6;q++)zig(C,[q*8,70,q*8+4,74,q*8+8,70],'#daebef8c',.85);
      poly(C,[X-12,0,X-10,0,X-15,9,X-15,6],'#bd402d');
      poly(C,[X-7,0,X-3,0,X-14,13,X-11,6],'#ad1b14')
    });
    const a=V*.32;
    g.save();g.translate(X,Y+1.2*sin(V*2+1));if(d)g.scale(1.78,1.78);
    if(obj===0) {
      g.rotate(a*.62+2*f);
      oval(g,0,0,13.1,13.1,'#132533');arco(g,0,0,12.3,0,TAU,'#d7ae61',1.15);
      for(let l=0;l<12;l++){
        g.rotate(PI/6);poly(g,[0,0,0,-11,5,-10],l%2?'#6e4226':'#936746','#201f21',.4);
        oval(g,0,-12,.7,.7,'#ffedaf')
      }
      poly(g,[-12,-2,-8,-5,11,1,8,4],'#bb3017');arco(g,0,0,5,0,TAU,'#d2b879',1.42);
      oval(g,0,0,4.5,4.5,rad(g,-2,-2,7,'#d1faff','#567989','#132631'))
    }else if(obj===1){
      oval(g,0,0,13.6,13.6,'#102d42');arco(g,0,0,12.7,0,TAU,'#d6b97d',1.18);
      halo(g,0,0,13,13,'0,188,252',.55);
      g.save();g.rotate(a+f*3.1);
      for(let j=0;j<12;j++){g.rotate(TAU/12);zig(g,[-1.1,-9,-1,-11.2,1,-10.2,0,-9.5],'#ceeff9',.56)}
      g.restore();arco(g,0,0,8,0,TAU,'#8ec4d5',.43);
      zig(g,[-4,-4,0,0,4,-4],'#81fcff',1.6);linea(g,0,6,0,-6,'#efffff',1.77);
      zig(g,[-3,5,0,2,3,5],'#d9ffff',1.18);ponta(g,0,0,4.4+sin(V*3),'35,239,255',1);
    }else{
      g.translate(-1.3,-.6);g.scale(.88,.9);g.rotate(.46+sin(a*5)*.075-f*1.38);g.translate(0,-2*f);
      zig(g,[0,-13,-1,10,1,17],'#1d2329',4.26);zig(g,[0,-13,-1,10,1,17],'#76422e',2.45);
      for(let j=0;j<5;j++)linea(g,-2.5,6+j*2,.6,7.3+j*2,'#e6b583',.81);
      poly(g,[-6,-12,1,-11,9,-16,13,-14,14,-7,11,2,7,5,6,1,5,-4,0,-5,-6,-6],'#243c50','#1c2933',.96);
      poly(g,[9,-16,13,-14,14,-7,11,2,7,5,11,-5,11,-11],lin(g,8,-12,12,1,'#edffff','#86ced2','#fafafa'));
      zig(g,[8,-13,9,-7,6,-8,9,-4,7,-3],'#4efaff',1.07);
      rect(g,-2,-11,4,6,'#b4884e',.73);linea(g,-1,-8,1,-8,'#fff1bd',1);
      zig(g,[-5,-11,-5,-7,-3,-7],'#92bace',1);ponta(g,10,-7,4,'0,207,255',.8)
    }
    g.restore();
    for(let j=0;j<21;j++){
      const u=w*frac(rnd(j+oy)+.021*V+.032*sin(j+V)),v=h*frac(rnd(j+ox+23)+V*(.093+.124*rnd(j)));
      oval(g,u,v,.88,.9,'#ffffffbc')
    }
    if(f){
      for(let j=0;j<6;j++){
        let a=j*PI/3+.16*t,l=5+24*t;
        zig(g,[x*w,y*h,x*w+.4*l*cos(a+.39),y*h+.4*l*sin(a+.39),x*w+l*cos(a),y*h+l*sin(a)],alpha('14,142,213',f*.84),1.14)
      }
      luzes(g,x*w,y*h,f,t,12,'255,255,255')
    }
    saldo(g,w,h,d,k,V,false,'#075585',4)
  }
  return {clutch,bioma,aereo,poente,nordico};
})();

// Cinco histórias de cinema e TV. O relógio, a pausa e o gesto vêm de Material.
const colecaoCinema = (() => {
  'use strict';
  const {cos, sin, PI, min, max, abs, floor} = Math, TAU = 2 * PI;
  const sat = v => min(1,max(0,v));
  const rnd = n => { const a = sin(n*59.813+4.71)*47787.2; return a-floor(a) };
  const alpha = (rgb,a) => 'rgba('+rgb+','+sat(a)+')';
  const ativa = (t,p) => !p||t<0||t>=2.4 ? 0 : p*(1-Math.exp(-18*t))*Math.exp(-1.28*t)*sat(4*(2.4-t));
  const tons = (f,a) => { a.forEach((v,i)=>f.addColorStop(i/(a.length-1),v));return f };
  const lin = (g,x,y,X,Y,...a) => tons(g.createLinearGradient(x,y,X,Y),a);
  const rad = (g,x,y,r,...a) => tons(g.createRadialGradient(x,y,0,x,y,r),a);
  function rect(g,x,y,w,h,c,r=0) {
    g.fillStyle=c;
    if(!r)g.fillRect(x,y,w,h);
    else {g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
  }
  function oval(g,x,y,a,b,c,angle=0) {
    g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,angle,0,TAU);g.fill()
  }
  function arco(g,x,y,r,desde,ate,c,w) {
    if(ate<=desde)return;
    g.beginPath();g.arc(x,y,r,desde,ate);g.lineWidth=w;g.strokeStyle=c;g.stroke()
  }
  function linea(g,x,y,X,Y,c,w) {
    g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.lineWidth=w;g.strokeStyle=c;g.stroke()
  }
  function halo(g,x,y,a,b,rgb,f) {
    g.save();g.translate(x,y);g.scale(a,b);
    rect(g,-1,-1,2,2,rad(g,0,0,1,alpha(rgb,f),alpha(rgb,f*.34),alpha(rgb,0)));g.restore()
  }
  function ponta(g,x,y,r,c,a) {
    halo(g,x,y,2*r,2*r,c,a*.64);
    const l=alpha(c,0),m=alpha('255,255,255',a);
    rect(g,x-r,y-.3,r*2,.6,lin(g,x-r,y,x+r,y,l,m,l));
    rect(g,x-.3,y-r,.6,r*2,lin(g,x,y-r,x,y+r,l,m,l));
    oval(g,x,y,.84,.84,m)
  }
  // Coordenadas da cena panorâmica. As mesmas funções atendem uma só conta, a barra deitada e o cartão.
  function cena(g,w,h) {
    const el = g.canvas.parentElement, unit = e=>e?.classList.contains('li-unit');
    if(w>100||!unit(el))return [0,0,w,h,false];
    let a=el,b=el;
    while(unit(a.previousElementSibling))a=a.previousElementSibling;
    while(unit(b.nextElementSibling))b=b.nextElementSibling;
    return [el.offsetLeft-a.offsetLeft,el.offsetTop-a.offsetTop,b.offsetLeft-a.offsetLeft+b.offsetWidth,
      b.offsetTop-a.offsetTop+b.offsetHeight,b.offsetLeft>a.offsetLeft];
  }


  function poly(g,xy,c,b,l=.6){
    g.beginPath();g.moveTo(xy[0],xy[1]);
    for(let j=2;j<xy.length;j+=2)g.lineTo(xy[j],xy[j+1]);
    g.closePath();
    if(c){g.fillStyle=c;g.fill()}
    if(b){g.lineWidth=l;g.strokeStyle=b;g.stroke()}
  }
  function zig(g,xy,c,l=1) {
    g.beginPath();g.moveTo(xy[0],xy[1]);
    for(let j=2;j<xy.length;j+=2)g.lineTo(xy[j],xy[j+1]);
    g.strokeStyle=c;g.lineWidth=l;g.stroke()
  }
  function star(g,x,y,r,c,rot=0,n=5) {
    let pts=[];
    for(let j=0;j<2*n;j++) {
      const a=rot+.5*PI+PI*j/n,b=(j%2?1:.42)*r;pts.push(x+cos(a)*b,y+sin(a)*b)
    }
    poly(g,pts,c);
  }
  function curva(g,arr,c,l) {
    g.beginPath();g.moveTo(arr[0],arr[1]);g.bezierCurveTo(...arr.slice(2));
    g.lineWidth=l;g.strokeStyle=c;g.stroke()
  }
  const frac=n=>n-floor(n);
  function fundo(g,w,h,mem,chave,callback){
    const d=g.getTransform().a, W=Math.ceil(w*d),H=Math.ceil(h*d);
    const key=chave+'|'+W+'|'+H;
    if(!mem.bg||mem.key!==key){
      const layer=document.createElement('canvas');layer.width=W;layer.height=H;
      const ctx=layer.getContext('2d',{willReadFrequently:true});ctx.scale(d,d);
      callback(ctx);mem.bg=layer;mem.key=key
    }
    g.drawImage(mem.bg,0,0,w,h)
  }
  function borda(g,w,h,wide,ox,W,rgb,esp=9){
    if(wide&&ox+w<W-.4){
      const s=g.createLinearGradient(w-esp,0,w,0);
      for(const [p,q] of [[0,0],[.28,.07],[.6,.35],[.85,.82],[1,1]])s.addColorStop(p,alpha(rgb,q));
      rect(g,w-esp,0,esp,h,s)
    }
  }
  function medidas(g,w,h,i) {
    const [ox,oy,W,H,wide]=cena(g,w,h),d=w>100;
    const solo=!wide&&H<=h,alto=H>1.5*h;
    const obj=d||solo?2:Math.round((wide?ox/w:oy/h))%3;
    const sx=d?w-54:w-13,sy=d?34:34;
    return {ox,oy,W,H,wide,d,solo,alto,obj,sx,sy,key:[ox,oy,W,H,wide,i].join('/')}
  }
  // Uma janela por conta. A faixa inferior se estende pelo conjunto no topo.
  function painel(g,w,h,i) {
    const m=medidas(g,w,h,i);
    return {...m,X:m.d?w-48:w-14.65,Y:m.d?36:34,S:m.d?1.75:.93};
  }
  function nivel(g,w,h,d,k,cor,fundo,estilo=0) {
    const x=d?13:9,y=h-(d?8:15),l=d?87:36,v=l*sat(k);
    if(estilo===1){
      const passo=l/9;
      for(let j=0;j<9;j++){
        const a=x+passo*j,p=sat(9*k-j);
        rect(g,a,y-1.6,passo-1,3.2,fundo,.45);
        if(p)rect(g,a,y-1.6,(passo-1)*p,3.2,cor,.45)
      }
      return
    }
    rect(g,x,y-1.65,l,3.3,fundo,1.65);
    if(!v)return;
    rect(g,x,y-1.65,v,3.3,cor,min(1.65,v/2));
    if(estilo===2){
      oval(g,x+v,y,2.5,2.5,'#18172d');
      oval(g,x+v,y,1.45,1.45,'#ff5091')
    }else if(estilo===3)rect(g,x+v-1,y-2.5,1.5,5,'#fff8dc',.6)
    else linea(g,x+.2,y-.65,x+v-.2,y-.65,'#ffffff84',.55)
  }
  function orbita(g,x,y,rx,ry,c,l,a=0,b=TAU) {
    g.beginPath();g.ellipse(x,y,rx,ry,0,a,b);g.strokeStyle=c;g.lineWidth=l;g.stroke()
  }
  function local(g,X,Y,S,ang=0){
    g.save();g.translate(X,Y);g.rotate(ang);g.scale(S,S);g.lineJoin='round';g.lineCap='round'
  }
  function estacao(g,V,f) {
    g.save();g.rotate(V*.57+f*2.35);
    arco(g,0,0,10.8,0,TAU,'#82939f',1.7);
    for(let j=0;j<12;j++){
      g.rotate(PI/6);
      if(j%3===0){
        linea(g,-.65,0,-.65,-10,'#9bafba',.76);
        linea(g,.65,0,.65,-10,'#f9f3e4',.84)
      }
      rect(g,-2.05,-13,4.1,4.7,lin(g,-2,-13,2,-9,'#eff9ff','#d7d7ce','#65727f'),.5);
      rect(g,-1.7,-12.45,3.4,1.5,j%3?'#2c4654':'#c78648',.3);
      rect(g,-1.65,-10.55,.85,1.65,'#f4eee3');
      if(j%3!==0){
        rect(g,-1.9,-14.7,3.8,1.9,'#52617b');
        linea(g,-1.7,-14.35,1.7,-14.35,'#a2c6d1',.58)
      }
    }
    oval(g,0,0,3.6,3.6,'#bbc2c5');rect(g,-1.8,-1.8,3.6,3.6,'#34414c',.65);
    ponta(g,0,-12.5,3,'222,252,255',.65+.3*sin(V*5));g.restore()
  }
  function horizonte(g,V,f) {
    const p=V*.8+f*2.1;
    g.rotate(-.18+.09*sin(.7*V)+f*.34);
    halo(g,-1,0,23,21,'255,159,79',.55);
    for(let j=0;j<8;j++){
      const r=10+j*.56;
      orbita(g,0,0,r,r*(j>2?.94:1),alpha('255,150,54',.62-j*.068),1.22,PI,TAU);
      orbita(g,0,0,r,r*.79,alpha('255,184,105',.51-j*.055),.92,0,PI)
    }
    arco(g,0,0,10.9,PI,TAU,'#ffe7b1',1.32);
    arco(g,0,0,10.15,PI,TAU,'#fffce6',.7);
    orbita(g,0,0,10.6,8.45,'#ffcb87',.92,0,PI);
    oval(g,0,0,9.98,9.76,'#030303');
    halo(g,0,.25,22,5,'255,168,83',.95);
    for(let j=0;j<7;j++){
      const r=(j-3)*.48;
      curva(g,[-18,r+.8,-7,r-1.6,9,r+1.6,21,r-.85],['#fb771540','#ffb2659e','#fff3c7','#fffcf1','#fff2b5','#ffb65aab','#ff852433'][j],.88)
    }
    for(let j=0;j<11;j++){
      const a=p*1.9+j*TAU/11,z=sin(a);
      if(z<-.1)continue;
      const u=16*cos(a);
      linea(g,u,1.65*z,u-2.35*z,1.65*z+.14,alpha('255,252,228',.85*z),.54)
    }
    for(const a of [p,p+PI])ponta(g,11.2*cos(a),sin(a)*(sin(a)>0?8.9:11.1),3.4,'255,197,107',.9)
  }
  function dobra(g,w,h,i,k,t,x,y,p,V=0,mem={}){
    const {d,ox,W,wide,obj,X,Y,S,key}=painel(g,w,h,i),f=ativa(t,p);
    fundo(g,w,h,mem,key,c=>{
      rect(c,0,0,w,h,lin(c,0,0,0,h,'#071422','#07121e','#030a12','#0c2132','#87b8c9'));
      halo(c,X,28,38,36,obj===2?'242,143,62':'64,134,179',.27);
      for(let j=0;j<96;j++){
        const z=i*313+j; oval(c,w*rnd(35+z),h*rnd(211+z),.15+.4*rnd(z),.43,alpha('235,245,244',.22+.62*rnd(z+9)))
      }
      if(!d){
        for(let j=0;j<3;j++){
          const borde=[],s=(wide?ox:0);
          for(let u=-3;u<=w+3;u+=3){
            const a=u+s;
            const b=h-6+j*3+sin(.105*a+j*17)*2.54+1.42*cos(.19*a+j*3)-3.7*rnd(44*j+a);
            borde.push(u,b)
          }
          poly(c,[-3,h+1,...borde,w+3,h+1],['#799bab','#455e75','#182f45'][j]);
          for(let z=2;z<borde.length-2;z+=2){
            const a=borde[z],v=borde[z+1];
            if(borde[z+3]>v)poly(c,[a,v,a+3,borde[z+3],a+7,v+8,a+1,v+3],['#cee4ec','#8cb4c4','#54798b'][j])
          }
          zig(c,borde,['#d4eaf0','#a7c8d5','#759aa8'][j],.43)
        }
      }
    });
    for(let j=0;j<5;j++){
      const a=frac(.053*V+j*.209+i*.22),b=w*a,e=5+sin(i+j*24)*2+j*2;
      ponta(g,b,e,1.4,'214,236,255',(.4+.35*sin(3*V+j))*sin(PI*a))
    }
    local(g,X,Y+1.33*sin(V*.86+i),S);
    if(obj===0){
      const r=12.8;
      halo(g,0,0,19,19,'112,201,255',.72);
      oval(g,0,0,r,r,rad(g,-7,-10,23,'#fbfbde','#6cb8dd','#153b61','#031226'));
      g.save();g.beginPath();g.arc(0,0,r,0,TAU);g.clip();g.rotate(-.32);
      for(let j=0;j<22;j++){
        const xx=32*frac(V*.037+j*.183)-16,yy=rnd(j+410)*24-12;
        oval(g,xx,yy,2+rnd(211+j)*6,.29+rnd(j)*1.28,alpha('240,248,255',.12+.33*rnd(j)),.08)
      }
      oval(g,4.5,3.6,13.5,13.5,rad(g,6,7,15,'#020915','#030d1fec','#111c3044'));
      g.restore();
      arco(g,0,0,r,PI*.87,PI*1.73,'#d1f2ff',.95);
      const a=V*.51+2.8*f;
      oval(g,12.8*cos(a),8*sin(a),2.25,2.25,rad(g,12.8*cos(a)-1,8*sin(a)-1,3.2,'#fff1c8','#585c6a','#091229'))
    } else if(obj===1)estacao(g,V,f);
    else horizonte(g,V,f);
    g.restore();
    if(f){
      for(let j=0;j<23;j++){
        const a=j*2.4+f,r=5+rnd(j+8)*38+7*t,u=x*w+r*cos(a),v=y*h+r*sin(a);
        linea(g,u,v,u+12*f*cos(a),v+12*f*sin(a),alpha('201,241,255',f),.8)
      }
      arco(g,x*w,y*h,4+t*15,0,TAU,alpha('255,213,152',.66*f),.88)
    }
    nivel(g,w,h,d,k,'#ffcd8e','#8fadc254',3)
  }
  function pinho(c,x,y,h,tinta) {
    rect(c,x-.45,y-h,.9,h,tinta);
    for(let n=0;n<5;n++){
      const y0=y-h+n*.134*h,r=h*(.08+n*.039);
      poly(c,[x,y0,x+r,y0+h*.286,x,y0+h*.23,x-r,y0+h*.286],tinta)
    }
  }
  function raio(g,a,b,c,d,j,f){
    const xy=[a,b];
    for(let q=1;q<=8;q++)xy.push(a+(c-a)*q/9+5*rnd(q+j)-2.5,b+(d-b)*q/9+3*rnd(q*3+j)-1.5);
    xy.push(c,d);
    zig(g,xy,alpha('251,22,43',f*.6),3.2);
    zig(g,xy,alpha('255,192,141',f),1);
    zig(g,xy,alpha('255,245,221',f),.42)
  }
  function bike(g,V,f) {
    const m='#080817';
    for(const a of [-8.4,8.4]){
      oval(g,a,3,5.26,5.26,'#f26c4c33');arco(g,a,3,5.31,0,TAU,m,1.33);
      for(let q=0;q<6;q++){const r=q*PI/3+V*2+f*3;linea(g,a,3,a+4.8*cos(r),3+4.8*sin(r),'#160f215f',.52)}
    }
    zig(g,[-8.4,3,-3.3,-4.5,5,-4.5,-.7,3,-8.4,3,-.7,3,-4,-6],m,1.52);
    zig(g,[8.4,3,4,-7,7,-7],m,1.61);linea(g,-5.4,-6,-2.6,-6,m,1.7);
    oval(g,-.7,3,1.55,1.55,m);
    poly(g,[6,-4,22,-7,21,.4],'#fff39994');ponta(g,6,-3.8,3.55,'255,248,170',1)
  }
  function avesso(g,w,h,i,k,t,x,y,p,V=0,mem={}) {
    const {obj,X,Y,S,d,wide,ox,W,key}=painel(g,w,h,i),f=ativa(t,p);
    const pulsar=Math.pow(max(0,sin(V*1.33+i*2)),7);
    fundo(g,w,h,mem,key,c=>{
      rect(c,0,0,w,h,lin(c,0,0,0,h,'#08091b','#171125','#230b1d','#480b1b','#0b1222'));
      halo(c,X,34,25,45,'255,22,30',.9);
      halo(c,X,54,27,21,'255,71,26',.71);
      for(let j=0;j<60;j++){
        const a=ox+j*7;
        oval(c,rnd(a+4)*w,rnd(110+a)*h,5+8*rnd(17+a),1.3+rnd(2+a)*1.9,alpha('6,7,20',.08+rnd(a)*.19),-.12)
      }
      if(!d){
        for(let z=0;z<2;z++)for(let a=-3;a<w+3;a+=3.5){
          const j=(wide?ox:0)+a+z*94;
          pinho(c,a,h+1,6+5*rnd(j)+max(0,1-abs(a-X)/19)*(8+14*rnd(j+1)),z?'#080a17':'#3e0918')
        }
      }
      if(obj===0){
        oval(c,X,34,14,14,lin(c,0,19,0,49,'#fffac9','#ffae72','#e52b34'));
        for(let j=0;j<6;j++)oval(c,X+9-j*2,41+1.7*j,10,.48,'#dc162d91')
      }
      const U=wide?ox:0;
      for(let a=0;a<w;a+=2){
        let b=3.6+sin((U+a)*TAU/72)*2.1;
        linea(c,a,b,a+2,3.6+sin((U+a+2)*TAU/72)*2.1,'#000009',1.36)
      }
    });
    const on=f+.73*pulsar;
    if(on>.012){
      halo(g,X,25,26,32,'255,41,18',on*.64);
      raio(g,X-5,0,X+2,23,14*i+2,on);raio(g,X-1,11,X-13,17,12+i,on)
    }
    for(let j=0;j<(d?16:6);j++){
      const u=j*12+5,a=3.6+2.1*sin(u*TAU/72);
      const z=1-sat(abs(frac(.25*V+i*.25)-j/6)*4),c=['255,33,50','255,186,25','94,161,255','27,247,195'][(j+i)%4];
      linea(g,u,a,u,a+2.2,'#160f1d',1.1);
      halo(g,u,a+3,5.4,5.3,c,.36+z*.63+f);oval(g,u,a+3,1.04,1.43,alpha(c,.66+z*.33));oval(g,u,a+2.8,.36,.66,alpha('255,254,225',.3+z+f))
    }
    local(g,X,Y,S);
    if(obj===0){
      g.translate(1.1*sin(V*1.8),1.9*cos(V*2.2)-f*4);g.rotate(-.12-.34*f);
      bike(g,V,f)
    }else if(obj===1){
      g.rotate(.15+sin(V*1.96)*.095-.13*f);
      linea(g,4,-9,4,-20,'#080c16',2.1);linea(g,5,-20,5,-10,'#ffd2b0',.53);
      rect(g,-7,-12,14,24,'#090b17',2);rect(g,-6,-11,12,22,'#25303b',1);
      rect(g,-4.5,-9,9,5,'#ff8d53',.5);
      for(let z=0;z<4;z++)rect(g,-3.7+z*2,-8,1,2+rnd(z)*1.8,'#5f220b');
      for(let z=0;z<6;z++)rect(g,-4.5,-2+1.8*z,9,1,'#030811',.5);
      rect(g,-8,-6,1.8,6,'#111420');oval(g,-3,9,1,1,'#ff2041');rect(g,-5,-14.5,4,3,'#0f0c17',.65);
      for(let j=0;j<3;j++)arco(g,4,-19.6,2+3.2*frac(V+j/3)+j*2,.98*PI,PI*1.58,alpha('255,224,157',1-frac(V+j/3)),1)
    }else{
      g.translate(0,1.35*sin(V*1.58));
      rect(g,-6,-8,12,26,'#150919',1);rect(g,-4.1,3,8.2,13.5,'#54201e',1);
      const xx=2.7*sin(V*4.35+f*3);
      linea(g,0,4,xx,13,'#f8aa61',.65);oval(g,xx,13,1.85,1.85,'#e79c53');
      rect(g,-7.5,16.8,15,1.7,'#170917',.6);
      g.translate(0,-4);
      oval(g,0,0,11.5,11.5,'#090b17');arco(g,0,0,10.5,0,TAU,'#ea7844',1.3);
      oval(g,0,0,8.9,8.9,rad(g,0,0,10,'#ffe6ac','#fbb970','#97251a'));
      for(let n=0;n<12;n++){g.rotate(PI/6);linea(g,0,-8,0,-6.6,'#2f1521',n%3?.69:1.44)}
      g.rotate(-.26+f*PI);linea(g,0,0,0,-6,'#161220',1.33);linea(g,0,0,-4,1,'#161220',1.49);g.rotate(V*.89);
      linea(g,0,0,0,-7,'#c10d31',.7);oval(g,0,0,1.3,1.3,'#110c1a')
    }
    g.restore();
    for(let j=0;j<15;j++){
      let a=frac(rnd(j*17)+V*.13);
      oval(g,frac(rnd(j+22)+.065*V)*w,h*(1-a),.53,.52,alpha('255,231,214',.64*sin(PI*a)))
    }
    if(f){
      raio(g,x*w,y*h,X,4,8,f);raio(g,x*w,y*h,X,h,31,f);
      ponta(g,x*w,y*h,8,'255,57,25',f)
    }
    nivel(g,w,h,d,k,'#ff5053','#ffbea161');
  }
  function folha(g,x,y,z,a,c){
    local(g,x,y,z,a);
    curva(g,[0,0,4,-6,16,-7,25,-3],c,.84);
    for(let j=0;j<10;j++){
      let u=j*2.26,v=-5.3*sin(j*.27),b=1.45+4.9*sin((j+2)*PI/12);
      for(let l of [-1,1]){
        g.beginPath();g.moveTo(u,v);
        g.quadraticCurveTo(u+.47,v+l*b*.66,u+5,v+l*b);
        g.quadraticCurveTo(u+3.7,v+l*b*.25,u,v);
        g.fillStyle=c;g.fill()
      }
    }
    g.restore()
  }
  function inseto(g,V) {
    g.rotate(-.56+.08*cos(2.5*V));
    const cor='#431b0d';
    for(let l of [-1,1]){
      oval(g,4.3,-3.8*l,5.1,2.36,'#ffedb079',-.58*l);
      local(g,4.3,-3.8*l,1,-.58*l);orbita(g,0,0,5.1,2.36,'#713813',.63);
      linea(g,-4.8,0,4.6,0,'#90521c',.4);g.restore();
      zig(g,[-2,0,-6,-5*l,-7,-4*l],cor,.76);
      zig(g,[-2,0,-2,-5.4*l,-3,-7.6*l],cor,.74);
      zig(g,[0,0,2,4*l,5,7*l],cor,.77)
    }
    oval(g,-3.3,0,1.6,1.6,cor);oval(g,-.65,0,2.5,1.82,cor);
    oval(g,4.8,.62,4.8,1.1,cor,.13);linea(g,-4.1,0,-9,1.9,cor,.76)
  }
  function olho(g,V,f,t,x,y) {
    const u=sin(V*1.25)*1.4+f*sat(1.1-x)*-4,v=cos(V*.84)+f*(y-.5)*6;
    const fecha=Math.pow(max(0,cos(V*1.47+1.38)),80)*.94+(f?f*Math.exp(-120*(t-.45)**2):0);
    for(let j=0;j<15;j++){
      g.rotate(TAU/15);oval(g,0,-13.2,3,3.4,j%2?'#5c7d3d':'#375732');
      oval(g,-.26,-14.5,1.75,.73,'#abaf55')
    }
    oval(g,0,0,14.2,13.1,'#1b290f');
    g.scale(1,max(.047,1-fecha));
    oval(g,0,0,13.1,11.85,rad(g,-1,0,14,'#ffee66','#f4a217','#c95506','#2c2106'));
    g.save();g.beginPath();g.ellipse(0,0,13,11.84,0,0,TAU);g.clip();
    g.translate(u,v);
    for(let j=0;j<41;j++){
      let a=j*TAU/41, r=3+3.2*rnd(j);
      linea(g,r*cos(a),r*sin(a),13*cos(a),13*sin(a),j%2?'#75260078':'#fff27484',.66)
    }
    g.beginPath();g.moveTo(0,-12);g.bezierCurveTo(3.9,-5.6,4.2,6,0,12);g.bezierCurveTo(-4.2,6,-3.9,-5.6,0,-12);
    g.fillStyle='#101302';g.fill();
    g.restore();
    oval(g,-3.7,-5.2,3.8,2.1,'#ffffffcc',-.48);oval(g,4,-5,1.4,1.4,'#fff6c1');
    arco(g,0,-1,10.1,.26*PI,.68*PI,'#ffe46f',.72)
  }
  function ambar(g,w,h,i,k,t,x,y,p,V=0,mem={}){
    const {obj,X,Y,S,d,ox,key}=painel(g,w,h,i),f=ativa(t,p);
    fundo(g,w,h,mem,key,c=>{
      rect(c,0,0,w,h,lin(c,0,0,0,h,'#ffde85','#fff3c4','#ffdc83','#ffb43c','#9f7633'));
      for(let j=0;j<150;j++)rect(c,rnd(j*3)*w,rnd(771+j)*h,.78,.8,'#ab41161c');
      if(!d){
        for(let j=0;j<10;j++){
          const a=8*j;oval(c,a,h+2,9,6+rnd(a+ox)*6,'#36552e')
        }
        for(let j=0;j<4;j++)folha(c,w-2,55-j*11,.88,3.23+.2*j,'#aa90336b');
        folha(c,-5,1,1.1,.23,'#314823');folha(c,3,2,1.12,-.13,'#506930');
        folha(c,w+3,0,1.21,2.96,'#1e3b28');
        folha(c,1,h,.93,-.08,'#182d1e');folha(c,41,h+1,1.2,3.3,'#142f21')
      }
    });
    if(!d){
      folha(g,w+1,h,.99,3.79+.11*sin(V*2+i)+.25*f,'#17442e');
      folha(g,w+6,h-13,.8,3.6+.14*sin(V*1.77+i),'#437138');
      folha(g,w-2,1,.90,2.02+.12*cos(V*1.72+i)-f*.2,'#4f6f27')
    }
    local(g,X,Y,S);
    if(obj===0){
      g.translate(.28*sin(V),sin(V*2.1)-f*3);
      g.rotate(-.12+.12*sin(V*1.6)+.43*f);
      oval(g,.35,1.4,12.8,16,'#522a05');
      oval(g,0,0,12.6,16,rad(g,2.5,2,15,'#fff070','#ffac0b','#ff7900','#84300b'));
      orbita(g,0,0,11,14.45,'#ffd438',.93);
      for(let j=0;j<9;j++)oval(g,8*cos(6.1*j),9*sin(3.82*j),.77,.74,'#ffef81');
      curva(g,[-10,-5,-9,-11,-5,-12,-3,-12.5],'#fff6c1',2.05);
      curva(g,[4,12,6,11,8,9,9,5],'#ffe760',1.12);
      g.save();inseto(g,V);g.restore();
      ponta(g,-7+sin(V*2)*2,-10,4.4,'255,255,223',.81+.18*cos(V*3))
    }else if(obj===1){
      g.translate(0,2);g.rotate(.095*sin(V*2.9)+f*.32);
      oval(g,0,14,13.25,2.3,'#52290572');
      oval(g,0,0,11,14.52,'#372310');
      g.save();g.beginPath();g.ellipse(0,0,10.4,13.92,0,0,TAU);g.clip();
      rect(g,-11,-15,22,30,rad(g,-4,-6,18,'#fffddd','#f6d595','#916233'));
      for(let j=0;j<29;j++)oval(g,rnd(j+5)*22-11,rnd(171+j)*30-15,.46+rnd(j)*1.12,1,'#52341c82',j);
      g.restore();
      const n=1.8+1.65*sin(V*2.9)+4.3*f;
      poly(g,[-10.5,-4,-6,-2-n,-3,-5-n,.25,-1.6-n,4,-5-n,6.8,-2.5-n,10,-5,7,-1,3,-2,-1,3,-4,-1,-7,1],'#322410');
      zig(g,[-1,2,-3,5,0,8,-2,11],'#423018',1.05);
      zig(g,[7,-1,4,1.4,7,5],'#423018',1)
    }else olho(g,V,f,t,x,y);
    g.restore();
    if(f){
      for(let n=0;n<13;n++){
        const a=n*2.4,r=(.3+rnd(n+4))*(4+22*t);
        oval(g,x*w+r*cos(a),y*h+r*sin(a)+22*t*t,2.55*f,1.08*f,n%2?'#346332':'#996128',a+t*5)
      }
      arco(g,x*w,y*h,3+13*t,0,TAU,alpha('99,63,15',f*.47),.8)
    }
    nivel(g,w,h,d,k,'#163525','#43220136')
  }
  function degraus(g,x,y,n,z,a) {
    local(g,x,y,z);
    for(let j=0;j<n;j++){
      const u=j*5,v=-j*3.5;
      poly(g,[u,v,u+5,v,u+5,v+14,u,v+17.5],a[1]);
      poly(g,[u,v,u+5,v,u+10,v-3,u+5,v-3],a[0]);
      linea(g,u,v+.4,u+5,v+.4,'#fff8da75',.75)
    }
    g.restore()
  }
  function doce(g,f,V) {
    g.rotate(-.18+.13*cos(1.83*V)+f*.36);
    oval(g,.6,1.75,13.6,13.4,'#743718');
    oval(g,0,0,13.65,13.65,rad(g,-3,-4,18,'#ffe69a','#f4b04b','#d8751f'));
    arco(g,0,0,12.73,0,TAU,'#ffdb78',1);
    for(let j=0;j<38;j++){
      const r=12*rnd(j+1),a=j*2.4;
      oval(g,r*cos(a),r*sin(a),.5,.55,j%2?'#fff39f9c':'#9a4d177a')
    }
    for(let j=0;j<2;j++){
      const c=j?'#954813':'#ffe6a5',y=j?0:1;
      arco(g,0,y,8.76,PI,TAU,c,1.31);
      for(let p=0;p<3;p++)curva(g,[-8.76+p*5.84,y,-7.8+p*5.84,y-2,-4+p*5.84,y-2,-2.92+p*5.84,y],c,1.24);
      linea(g,0,y-1,0,y+5.9,c,1.36);arco(g,-2,y+5.8,2,0,PI,c,1.36)
    }
    if(f){
      zig(g,[0,-8.8,1,-10.3,-.4,-11,.9,-13.4],alpha('82,33,2',f),.94);
      zig(g,[-8.6,0,-10,2,-10.9,1.38,-13,3],alpha('82,33,2',f),.88)
    }
    const a=V*.92+3*f;
    linea(g,8.8*cos(a),8.8*sin(a),15*cos(a),15*sin(a),'#4a4451',1.34);
    linea(g,9*cos(a),9*sin(a),15*cos(a),15*sin(a),'#eefcff',.7);
    ponta(g,8.65*cos(a),8.65*sin(a),2.43,'255,255,223',.9)
  }
  function bola(g,X,Y,r,c,b){
    oval(g,X,Y+.7*r,r*.85,r*.37,'#4e102a55');
    oval(g,X,Y,r,r,rad(g,X-r*.3,Y-r*.4,r*1.48,'#fcffff',c,b,'#1b1029'));
    curva(g,[X-r*.63,Y+r*.65,X+r*.6,Y+r*.72,X-r*.37,Y-r*.4,X+r*.83,Y-r*.28],'#fffae3aa',r*.26);
    oval(g,X-r*.33,Y-r*.4,r*.23,r*.15,'#ffffffeb',-.44)
  }
  function dalgona(g,w,h,i,k,t,x,y,p,V=0,mem={}){
    const {d,obj,X,Y,S,ox,key}=painel(g,w,h,i),f=ativa(t,p);
    fundo(g,w,h,mem,key,c=>{
      rect(c,0,0,w,h,'#ffbdd5');
      poly(c,[0,0,w,0,w,22,44,14,0,2],'#fb81b6');
      poly(c,[w-26,9,w,16,w,h,w-26,h],'#87dece');
      poly(c,[0,h,w,h,w,49,w-27,h-9,0,h-5],'#f970ac');
      for(let a=0;a<6;a++)rect(c,a*13-1,h-10-a*2,6,14,'#ec4189',2);
      if(!d){
        degraus(c,-5,8,5,.81,['#ffeb98','#f0789d']);
        degraus(c,44,12,6,.98,['#fbffe4','#55b9bf']);
        degraus(c,30,77,9,1.04,['#ffe39b','#ed5790']);
        poly(c,[w-10,8,w,4,w,21,w-10,21],'#367a92');
        rect(c,w-10,6,9,14,'#493489',.6);rect(c,w-9,7,7,13,'#221b42')
      }
    });
    if(!d){
      const b=frac(.36*V+.38*i),e=frac(b*6);
      bola(g,31+29*b,73.1-20*b-abs(sin(e*PI))*2.2,1.84,'#f42775','#c51947')
    }
    local(g,X,Y,S);
    if(obj===0){
      const a=V*2.38;
      bola(g,-6-2*f,4-abs(sin(a))*5-6*f,7.7,'#12bbad','#0b4966');
      bola(g,5+2*f,6-abs(cos(a))*3-4*f,6.6,'#fb3879','#b51d48');
      bola(g,2, -6-abs(cos(a+.27))*2.5-6*f,5.4,'#ffdf65','#d45c18')
    }else if(obj===1)doce(g,f,V);
    else{
      g.rotate(.15*sin(V*1.5)+f*.38);
      for(let j=-1;j<=1;j++){
        local(g,j*5.6+f*6*j,j*9.4+cos(V*2+j)*1.28,j===0?1:.91,j*.18);
        oval(g,0,.89,7.95,7.95,'#871443');oval(g,0,0,8,8,'#f32972');oval(g,0,0,6.56,6.56,'#1c1526');
        if(j===0)poly(g,[-4,2.9,0,-3.9,4,2.9],null,'#fff4f6',1.41);
        if(j<0)arco(g,0,0,3.55,0,TAU,'#fff4f6',1.47);
        if(j>0)poly(g,[-3,-3,3,-3,3,3,-3,3],null,'#fff4f6',1.36);
        g.restore()
      }
    }
    g.restore();
    if(f){
      for(let j=0;j<8;j++){
        const a=j*2.4,r=3+22*t+rnd(j+3)*4;
        local(g,x*w+r*cos(a),y*h+r*sin(a)+28*t*t,f*.96,a+t*3);
        if(j%3===0)arco(g,0,0,1.77,0,TAU,'#ee1660',1.12);
        else if(j%3===1)poly(g,[-2,2,0,-2,2,2],null,'#006259',1.15);
        else rect(g,-1.7,-1.7,3.4,3.4,'#d17208',.24);
        g.restore()
      }
    }
    nivel(g,w,h,d,k,'#25192e','#38143140',2)
  }
  // Alfabeto de pontos próprio. O atlas evita desenhar centenas de letras por quadro.
  function alfabeto(){
    const atlas=document.createElement('canvas');
    atlas.width=12*16;atlas.height=18;
    const c=atlas.getContext('2d',{willReadFrequently:true});
    const mapas=[0x7b6f,0x2c97,0x74e7,0x72cf,0x5bc9,0x79cf,0x79ef,0x7292,
                 0x7bef,0x7bc9,0x66d2,0x2e92,0x76e4,0x26bd,0x5ba9,0x4937];
    for(let j=0;j<16;j++)for(let u=0;u<15;u++){
      if(mapas[j]&(1<<u))rect(c,j*12+1+3*(2-u%3),1+3*(4-floor(u/3)),2.4,2.45,'#46ff91')
    }
    return atlas
  }
  function capsula(g,azul,V,f) {
    g.rotate((azul?-.58:.58)+.11*sin(V*2.13)+f*(azul?-1:1)*.8);
    const c=azul?['#0a154a','#365cfd','#79ccff','#1b56c9','#08174a']:['#570012','#ff2434','#ff946f','#ee091b','#650219'];
    halo(g,0,0,13,20,azul?'45,101,255':'255,33,45',.48+.43*f);
    rect(g,-7.3,-14.25,14.6,28.5,'#02080d',7.3);
    rect(g,-6.66,-13.84,13.32,27.68,lin(g,-6.66,0,6.66,0,...c),6.66);
    rect(g,-6.55,0,13.1,7,'#09071444');
    rect(g,-6.68,-.76,13.36,1.19,'#180514bb');
    linea(g,-5.8,.61,5.6,.61,'#ffffff70',.6);
    curva(g,[-4.4,-6,-4.5,-10,-2.2,-11.8,1,-11.9],'#fff2e6',1.55);
    curva(g,[4.87,5,5,9,3,11,1,11.5],'#fff9dd9e',1.02);
    rect(g,-4.46,-4.63,1.39,3.15,'#ffffffc9',.7);rect(g,-4.46,.71,1.38,4.6,'#ffffff86',.65);
    ponta(g,-3,-10,3.7,'255,255,242',.7+.2*sin(V*2.75))
  }
  function escolha(g,w,h,i,k,t,x,y,p,V=0,mem={}){
    const {d,obj,X,Y,S,key}=painel(g,w,h,i),f=ativa(t,p);
    fundo(g,w,h,mem,key,c=>{
      rect(c,0,0,w,h,'#010c08');halo(c,X,37,34,46,'0,120,61',.48);
      for(let j=0;j<14;j++)linea(c,3+j*5.4,0,3+j*5.4,h,'#05603551',.33)
    });
    if(!mem.atlas)mem.atlas=alfabeto();
    g.save();
    for(let j=0;j<w/5.4;j++){
      const u=1+j*5.4,z=j+i*89;
      const a=frac((.12+rnd(z)*.17)*V+rnd(z*7+83)+.059*f);
      const Y0=(h+65)*a-6;
      for(let l=0;l<11;l++){
        let b=Y0-l*6.48;
        if(b< -7||b>h)continue;
        let dist=Math.hypot(u-x*w,b-y*h),ripple=f*Math.exp(-.032*(dist-32*t)**2);
        const X0=u+(u-x*w)*.47*ripple;
        b+=(b-y*h)*.47*ripple;
        const visible=(u<43&&b>9&&b<h-11) ? .22 : 1;
        g.globalAlpha=sat(visible*(.95-l*.089)+.45*ripple);
        const r=floor(rnd(l*7+z+floor(V*3.5+j)) * 16);
        g.drawImage(mem.atlas,r*12,0,12,18,X0,b,4.78,7.16);
        if(!l){rect(g,X0+1,b+1,2.17,4.3,'#d2ffde');halo(g,X0+2,b+3,4.2,5.4,'0,255,109',.66)}
      }
    }
    g.restore();
    local(g,X,Y+1.58*cos(V*1.67+i*2),S);
    if(obj===1){
      g.rotate(-.13+.059*sin(V*1.8)+f*.2);
      for(let j of [-1,1]){
        g.save();g.scale(j,1);
        zig(g,[14,-2.7,9,-7.4,5,-7.4],'#05130d',1.5);
        zig(g,[14,-3,9,-7.4,5,-7.4],'#9beebc',.71);
        oval(g,8,.4,6.75,7.28,lin(g,3,-6,12,7,'#02040b','#244537','#001507','#03050a'));
        orbita(g,8,.4,6.75,7.28,'#acfabb',1.13);
        curva(g,[3.2,1,4,-3,4.4,-3.6,6.7,-4.3],'#eefffc',1.03);
        curva(g,[8,5,10,4.8,11,3.3,12,2.1],j<0?'#ff202e':'#248bff',1.64);
        g.restore()
      }
      curva(g,[-2,-2,-1,-3.9,1,-3.9,2,-2],'#cef8e2',1.4);
      ponta(g,-8.6,-5,3.34,'178,255,213',.6+.35*cos(V*3))
    }else capsula(g,obj===2,V,f);
    g.restore();
    if(f){
      for(let j=0;j<3;j++)arco(g,x*w,y*h,1+(22+9*j)*t,0,TAU,alpha('155,255,191',f*(.95-j*.24)),1.23-.24*j);
      ponta(g,x*w,y*h,8,'74,250,126',f)
    }
    nivel(g,w,h,d,k,'#60ff9e','#295b44',1)
  }
  return {dobra,avesso,ambar,dalgona,escolha};
})();

// Cinco temas de super-heróis. O relógio, a pausa e o gesto vêm de Material.
const colecaoHerois = (() => {
  'use strict';
  const {cos, sin, PI, min, max, abs, floor} = Math, TAU = 2 * PI;
  const sat = v => min(1,max(0,v));
  const rnd = n => { const a = sin(n*59.813+4.71)*47787.2; return a-floor(a) };
  const alpha = (rgb,a) => 'rgba('+rgb+','+sat(a)+')';
  const ativa = (t,p) => !p||t<0||t>=2.4 ? 0 : p*(1-Math.exp(-18*t))*Math.exp(-1.28*t)*sat(4*(2.4-t));
  const tons = (f,a) => { a.forEach((v,i)=>f.addColorStop(i/(a.length-1),v));return f };
  const lin = (g,x,y,X,Y,...a) => tons(g.createLinearGradient(x,y,X,Y),a);
  const rad = (g,x,y,r,...a) => tons(g.createRadialGradient(x,y,0,x,y,r),a);
  function rect(g,x,y,w,h,c,r=0) {
    g.fillStyle=c;
    if(!r)g.fillRect(x,y,w,h);
    else {g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
  }
  function oval(g,x,y,a,b,c,angle=0) {
    g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,angle,0,TAU);g.fill()
  }
  function arco(g,x,y,r,desde,ate,c,w) {
    if(ate<=desde)return;
    g.beginPath();g.arc(x,y,r,desde,ate);g.lineWidth=w;g.strokeStyle=c;g.stroke()
  }
  function linea(g,x,y,X,Y,c,w) {
    g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.lineWidth=w;g.strokeStyle=c;g.stroke()
  }
  function halo(g,x,y,a,b,rgb,f) {
    g.save();g.translate(x,y);g.scale(a,b);
    rect(g,-1,-1,2,2,rad(g,0,0,1,alpha(rgb,f),alpha(rgb,f*.34),alpha(rgb,0)));g.restore()
  }
  function ponta(g,x,y,r,c,a) {
    halo(g,x,y,2*r,2*r,c,a*.64);
    const l=alpha(c,0),m=alpha('255,255,255',a);
    rect(g,x-r,y-.3,r*2,.6,lin(g,x-r,y,x+r,y,l,m,l));
    rect(g,x-.3,y-r,.6,r*2,lin(g,x,y-r,x,y+r,l,m,l));
    oval(g,x,y,.84,.84,m)
  }
  // Coordenadas da cena panorâmica. As mesmas funções atendem uma só conta, a barra deitada e o cartão.
  function cena(g,w,h) {
    const el = g.canvas.parentElement, unit = e=>e?.classList.contains('li-unit');
    if(w>100||!unit(el))return [0,0,w,h,false];
    let a=el,b=el;
    while(unit(a.previousElementSibling))a=a.previousElementSibling;
    while(unit(b.nextElementSibling))b=b.nextElementSibling;
    return [el.offsetLeft-a.offsetLeft,el.offsetTop-a.offsetTop,b.offsetLeft-a.offsetLeft+b.offsetWidth,
      b.offsetTop-a.offsetTop+b.offsetHeight,b.offsetLeft>a.offsetLeft];
  }


  function poly(g,xy,c,b,l=.6){
    g.beginPath();g.moveTo(xy[0],xy[1]);
    for(let j=2;j<xy.length;j+=2)g.lineTo(xy[j],xy[j+1]);
    g.closePath();
    if(c){g.fillStyle=c;g.fill()}
    if(b){g.lineWidth=l;g.strokeStyle=b;g.stroke()}
  }
  function zig(g,xy,c,l=1) {
    g.beginPath();g.moveTo(xy[0],xy[1]);
    for(let j=2;j<xy.length;j+=2)g.lineTo(xy[j],xy[j+1]);
    g.strokeStyle=c;g.lineWidth=l;g.stroke()
  }
  function star(g,x,y,r,c,rot=0,n=5) {
    let pts=[];
    for(let j=0;j<2*n;j++) {
      const a=rot+.5*PI+PI*j/n,b=(j%2?1:.42)*r;pts.push(x+cos(a)*b,y+sin(a)*b)
    }
    poly(g,pts,c);
  }
  function curva(g,arr,c,l) {
    g.beginPath();g.moveTo(arr[0],arr[1]);g.bezierCurveTo(...arr.slice(2));
    g.lineWidth=l;g.strokeStyle=c;g.stroke()
  }
  const frac=n=>n-floor(n);
  function fundo(g,w,h,mem,chave,callback){
    const d=g.getTransform().a, W=Math.ceil(w*d),H=Math.ceil(h*d);
    const key=chave+'|'+W+'|'+H;
    if(!mem.bg||mem.key!==key){
      const layer=document.createElement('canvas');layer.width=W;layer.height=H;
      const ctx=layer.getContext('2d',{willReadFrequently:true});ctx.scale(d,d);
      callback(ctx);mem.bg=layer;mem.key=key
    }
    g.drawImage(mem.bg,0,0,w,h)
  }
  function borda(g,w,h,wide,ox,W,rgb,esp=9){
    if(wide&&ox+w<W-.4){
      const s=g.createLinearGradient(w-esp,0,w,0);
      for(const [p,q] of [[0,0],[.28,.07],[.6,.35],[.85,.82],[1,1]])s.addColorStop(p,alpha(rgb,q));
      rect(g,w-esp,0,esp,h,s)
    }
  }
  function medidas(g,w,h,i) {
    const [ox,oy,W,H,wide]=cena(g,w,h),d=w>100;
    const solo=!wide&&H<=h,alto=H>1.5*h;
    const obj=d||solo?2:Math.round((wide?ox/w:oy/h))%3;
    const sx=d?w-54:w-13,sy=d?34:34;
    return {ox,oy,W,H,wide,d,solo,alto,obj,sx,sy,key:[ox,oy,W,H,wide,i].join('/')}
  }
  // Uma janela por conta. A faixa inferior se estende pelo conjunto no topo.
  function painel(g,w,h,i) {
    const m=medidas(g,w,h,i);
    return {...m,X:m.d?w-48:w-14.65,Y:m.d?36:34,S:m.d?1.75:.93};
  }
  function nivel(g,w,h,d,k,cor,fundo,estilo=0) {
    const x=d?13:9,y=h-(d?8:15),l=d?87:36,v=l*sat(k);
    if(estilo===1){
      const passo=l/9;
      for(let j=0;j<9;j++){
        const a=x+passo*j,p=sat(9*k-j);
        rect(g,a,y-1.6,passo-1,3.2,fundo,.45);
        if(p)rect(g,a,y-1.6,(passo-1)*p,3.2,cor,.45)
      }
      return
    }
    rect(g,x,y-1.65,l,3.3,fundo,1.65);
    if(!v)return;
    rect(g,x,y-1.65,v,3.3,cor,min(1.65,v/2));
    if(estilo===2){
      oval(g,x+v,y,2.5,2.5,'#18172d');
      oval(g,x+v,y,1.45,1.45,'#ff5091')
    }else if(estilo===3)rect(g,x+v-1,y-2.5,1.5,5,'#fff8dc',.6)
    else linea(g,x+.2,y-.65,x+v-.2,y-.65,'#ffffff84',.55)
  }
  function orbita(g,x,y,rx,ry,c,l,a=0,b=TAU) {
    g.beginPath();g.ellipse(x,y,rx,ry,0,a,b);g.strokeStyle=c;g.lineWidth=l;g.stroke()
  }
  function local(g,X,Y,S,ang=0){
    g.save();g.translate(X,Y);g.rotate(ang);g.scale(S,S);g.lineJoin='round';g.lineCap='round'
  }

  // Impressão em quatro cores. A malha se deforma pelo centro sem soltar as pontas.
  function fiacao(g,X,Y,R,mx,my){
    const braco=(j,r)=>{
      const a=j*TAU/9-.16;
      return [X+r*cos(a)+mx*(1-r/R),Y+r*sin(a)+my*(1-r/R)]
    };
    g.beginPath();
    for(let j=0;j<9;j++) {
      g.moveTo(X+mx,Y+my);g.lineTo(...braco(j,R));
      for(let r=4;r<R;r=r*1.48+1.5) {
        g.moveTo(...braco(j,r));
        g.quadraticCurveTo(...braco(j+.5,.68*r),...braco(j+1,r))
      }
    }
    g.strokeStyle='#210f2a9c';g.lineWidth=1.55;g.stroke();
    g.strokeStyle='#fffdf2';g.lineWidth=.82;g.stroke()
  }
  function teia(g,w,h,i,k,t,x,y,p,V=0,mem={}){
    const {d,ox,W,wide,obj,X,Y,S,key}=painel(g,w,h,i),f=ativa(t,p),ink='#111733';
    const tx=(x-.75)*8*f,ty=(y-.5)*9*f;
    fundo(g,w,h,mem,key,c=>{
      rect(c,0,0,w,h,lin(c,2,0,w,h,'#fff8e0','#ffdf58','#ffaf27'));
      for(let j=0;j<h/2.8;j++)for(let z=0;z<w/2.8;z++){
        const a=z*2.8+(j%2)*1.4,b=j*2.8,r=.16+min(.87,Math.pow(abs(b-36)/40,2));
        oval(c,a,b,r,r,'#d8411677')
      }
      local(c,X+2.2*S,Y,S);
      poly(c,[-1,-49,42,-45,29,47,-26,53,-9,14,-16,17,-6,-3,-13,-2],'#f02036',ink,2);
      poly(c,[-9,14,-16,17,-6,-3,-13,-2,-1,-48,-7,-6,-1,-8,-11,13],'#fff8ed');
      for(let j=-12;j<17;j+=3)for(let z=0;z<14;z++){
        const a=z*3+j%2*1.5-14,b=j*3;
        if(a>1-b*.21)oval(c,a,b,1,1,'#9e002f7a')
      }
      c.restore();
      // Telhados, antenas e janelas na borda do quadro.
      if(!d)for(let a=-4;a<w+4;a+=6){
        const l=rnd(ox+a+obj*132),b=72-l*4-max(0,a-43)*.51;
        rect(c,a,b,6.4,h-b,ink);rect(c,a+1,b+1,4.4,h-b,'#1663bf');
        if(l>.55)linea(c,a+3,b,a+3,b-(a>43?7:3),ink,1);
        for(let u=b+2;u<h;u+=3)rect(c,a+2,u,1.6,1.2,l>.45?'#fff8b0':ink)
      }
      if(wide&&ox)poly(c,[0,0,2,0,.9,h,0,h],ink)
    });
    local(g,X,Y,S);
    const ax=sin(V*2)*1.5+tx,ay=sin(V*1.65)*1.5+ty;
    g.save();g.beginPath();g.rect(-10,-38,39,54);g.clip();
    if(obj===0)fiacao(g,1,-1,33,ax,ay);
    else fiacao(g,9,-20,24,ax*.45,ay*.6);
    g.restore();
    if(obj===1){
      local(g,0,ay,1+.08*f,-.15+.07*sin(V*1.9)+f*.26);
      poly(g,[-12,-7,-6,-7,-3,-11,3,-11,6,-7,12,-7,12,8,-12,8],ink,'#fffbe8',1.6);
      rect(g,-11,-6,22,3,'#77c8ff');rect(g,-10,-9,4,1.8,ink);
      rect(g,6,-5,4,2,'#ffffec');rect(g,-10,-1,2,6,'#e4353e');
      oval(g,0,1,7,7,'#ffecc0');oval(g,0,1,6,6,ink);oval(g,0,1,4.4,4.4,'#2465bd');
      oval(g,1,2,3,3,ink);oval(g,-1.5,-.5,1.65,1.65,'white');
      ponta(g,8,-4,2+16*f,'255,255,243',.55+.5*sin(V*2.3)+f);g.restore()
    }else if(obj===2){
      const b=ay*1.55-f*7;
      linea(g,3,-45,ax,b,ink,2.3);linea(g,3,-45,ax,b,'white',1.15);
      local(g,ax,b,1,.16*sin(V*2));
      for(const [col,l] of [['#fff9e5',3.1],[ink,1.7]])for(let j of [-1,1])for(let n=0;n<4;n++){
        const z=n-1.5,B=(1-abs(z)/2)*3.4+7;
        zig(g,[j*2,z*1.8,j*B*.81,z*5-2,j*(B+sin(V*4+n)*.8),z*7.3+1],col,l)
      }
      oval(g,0,-2,5.4,6.6,'#fff9e5');oval(g,0,-2,4.55,5.85,ink);
      oval(g,0,4.6,3.7,3.5,ink);oval(g,-1.3,-3.5,1.85,2.6,'#ea2746',.46);
      for(let j of [-1,1])oval(g,j*1.5,5.5,.74,.7,'#f9f4df');g.restore()
    }
    if(f>.01){
      const a=(x*w-X)/S,b=(y*h-Y)/S;
      for(let j=-1;j<=1;j++)curva(g,[0,0,a*.37,b*.36+j*6,a*.74+j*4,b*.75,a,b],'#fffdf5',f*1.65);
      star(g,a,b,f*10+1,alpha('255,255,255',f),V,8)
    }
    g.restore();
    nivel(g,w,h,d,k,'#ef1834',ink);
  }

  function morcego(g,x,y,s,a,v) {
    local(g,x,y,s,a);
    const b=3.4*sin(v)-1.1;
    g.fillStyle='#080b14';g.beginPath();g.moveTo(0,3.3);
    for(const m of [-1,1]){
      g.lineTo(.7*m,-.3);
      g.quadraticCurveTo(3*m,b-4,9*m,b-3);
      g.quadraticCurveTo(7*m,b-2,6.4*m,b+.55);
      g.quadraticCurveTo(4.4*m,b-.4,3.1*m,b+2.3);
      g.quadraticCurveTo(1.8*m,1,0,3.3)
    }
    g.fill();oval(g,0,-.4,1,2,'#080b14');g.restore()
  }
  function vigilia(g,w,h,i,k,t,x,y,p,V=0,mem={}) {
    const {d,ox,W,wide,obj,X,Y,S,key}=painel(g,w,h,i),f=ativa(t,p),m='#090c14';
    fundo(g,w,h,mem,key,c=>{
      rect(c,0,0,w,h,lin(c,0,0,0,h,'#0b0e19','#1b2638','#594930','#0c101d'));
      halo(c,X,Y+8,33*S,48*S,'255,175,44',.97);
      for(let j=0;j<30;j++){
        const u=rnd(j+obj*23)*w,v=rnd(j+324)*h*.86;
        oval(c,u,v,3+6*rnd(j+4),.59,alpha('255,222,160',.1*rnd(j+14)))
      }
      if(obj!==1){
        const R=obj===2?11.9:8.4;
        local(c,X,Y-3*S,S);
        oval(c,0,0,R,R,lin(c,0,-R,2,R,'#ffffe2','#ffe16d','#ff991b'));
        for(let j=0;j<43;j++){
          const a=j*3.52,r=rnd(j+5)*R*.86,l=.3+rnd(j)*1.1;
          oval(c,cos(a)*r,sin(a)*r,l,l*.67,'#ed994640')
        }
        if(obj===0)oval(c,-3,-2,6.9,6.9,'#725134');
        c.restore()
      }
      for(let j=0;j<2;j++)for(let a=-3;a<w+5;a+=5+j){
        const z=a+ox+obj*58+j*59,r=rnd(z+42),b=h-2-r*(j?8:14)-(a>X-11*S?(j?7:16):0);
        const cor=j?m:'#1317259c';
        rect(c,a,b,6+j,h-b,cor);
        if(r>.51){rect(c,a+1,b-3,4,4,cor);linea(c,a+3,b-3,a+3,b-6*r,cor,.84)}
        for(let e=b+1;e<h;e+=2.6)for(let l=1;l<5;l+=2)if(rnd(z+e+l)>.52)rect(c,a+l,e,.87,1.2,alpha('255,197,97',r*.84))
      }
      if(!d){
        rect(c,0,0,w,h,lin(c,0,0,47,0,'#080c16','#090d1ae0','#0b101d00'));
        borda(c,w,h,wide,ox,W,'8,12,22',8)
      }
    });
    local(g,X,Y,S);
    const a=sin(V*.48+obj)*.27+(x-.78)*f,px=obj===1?0:5;
    if(obj!==2){
      local(g,px,19,1,a+(obj===1?.28:-.03));
      poly(g,[-1.2,0,-12,-69,12,-69,1.2,0],lin(g,0,0,0,-62,'#fff9c4d9','#ffeb9868','#ffe8ab00'));
      ponta(g,0,0,4+f*7,'255,221,151',.8);g.restore()
    }
    if(obj===1){
      halo(g,0,-1,18,28,'255,185,40',.72);
      poly(g,[-8,42,-8,-4,-6,-4,-4,-11,-2,-9,0,-22,2,-9,4,-11,6,-4,8,-4,8,42],m);
      for(let v of [-1,1]){
        rect(g,v*6-.65,9,1.3,31,'#60432c');
        for(let j=0;j<3;j++)rect(g,v*3-.57,11+5*j,1.15,3,'#efa942')
      }
      linea(g,-9,8,9,8,'#bf873f',.82);linea(g,-8,-4,8,-4,'#cca763',.83);
      oval(g,0,1.6,4.75,4.75,'#ffd45f');oval(g,0,1.6,3.9,3.9,'#221f22');oval(g,0,1.6,3.4,3.4,'#ffed9c');
      const b=V*.22+f*5;
      zig(g,[-2,1,0,1.6,3*sin(b),1.6-3*cos(b)],m,.88);
      ponta(g,0,-21,2.6,'255,74,0',.56+.44*sin(V*3))
    }
    for(let j=0;j<(obj===1?3:4);j++){
      const z=frac(V*.098+j*.257),u=23-z*45,v=-4+7*sin(z*6+j*17+V*.7);
      morcego(g,u,(obj===1?-12:1)+v,.14+.22*sin(z*PI),.15*sin(j+V*3),V*11+j)
    }
    if(obj===2)morcego(g,sin(V*1.5)*3,-3+sin(V*2.2)*2,1.04,.3*sin(V*1.8),V*6);
    if(f>.01)for(let j=0;j<10;j++){
      const r=min(t,2)*43,a=j*2.4;
      morcego(g,cos(a)*r,-7+sin(a)*r-t*9,min(1,f)*(.35+rnd(j)),a*.16,V*16+j)
    }
    g.restore();
    for(let j=0;j<21;j++){
      const b=h*frac(rnd(j+19)+V*(.78+rnd(j))),a=w*frac(rnd(j*9+obj)-b*.35/w);
      linea(g,a,b,a-1.48,b+4.6,alpha('237,235,224',.04+rnd(j+76)*.19),.58)
    }
    nivel(g,w,h,d,k,'#ffc03a','#ffdb9045',3)
  }

  // Chapa de metal, aletas da turbina e bobinas de cobre.
  function poligono(n,r,a=0){
    const pts=[];
    for(let j=0;j<n;j++)pts.push(r*cos(a+TAU*j/n),r*sin(a+TAU*j/n));
    return pts
  }
  function forja(g,w,h,i,k,t,x,y,p,V=0,mem={}){
    const {d,ox,W,wide,obj,X,Y,S,key}=painel(g,w,h,i),f=ativa(t,p),aco='#211621';
    fundo(g,w,h,mem,key,c=>{
      const ouro=lin(c,0,0,16,h,'#875300','#ffda72','#fff7d5','#c97c2e','#71381d','#ffca4c');
      rect(c,0,0,w,h,lin(c,0,0,w,h,'#610714','#b3171c','#800719','#370415'));
      poly(c,[0,9,13,1,w,1,w-9,13,w-25,13,w-35,4,18,4],ouro,'#3a0909',.8);
      poly(c,[0,h-5,w-32,h-5,w-15,h-21,w,h-21,w,h,0,h],lin(c,w-27,h-14,w,h,
        '#2c151a','#ca1c1f','#490815','#f34226'),aco,1.2);
      zig(c,[0,h-4,w-32,h-4,w-15,h-20,w,h-20],'#ff985d',1.15);
      poly(c,[w-24,h,w-10,h-14,w,h-14,w,h],ouro,aco,1);
      local(c,X,Y,S);
      poly(c,[-15,-32,-4,-20,18,-20,18,21,-3,21,-15,34,-9,12,-18,1,-12,-11],
        lin(c,-18,1,15,0,'#500815','#fc3923','#651820','#e0251a'),aco,1.2);
      poly(c,[-11,-12,-4,-19,18,-19,18,18,-5,18,-11,12,0,0],lin(c,-11,-19,5,18,
        '#8b4513','#fff7b5','#f6b844','#5a230e','#d37d1c'),aco,1);
      for(let n of [-1,1])for(let j=0;j<3;j++)linea(c,5*j-3,16*n,5*j-.7,16*n,aco,1.55);
      c.restore();
      if(wide&&ox)linea(c,.7,0,.7,h,'#35121b',1.32)
    });
    const z=V*(obj===0?1.86:.64)+f*4.9;
    local(g,X,Y,S);
    oval(g,0,0,14,14,aco);
    arco(g,0,0,13.2,0,TAU,lin(g,0,-14,0,14,'#fffadc','#65320b','#ffae47'),1.05);
    arco(g,0,0,11.3,0,TAU,'#17587f',1.7);
    for(let j=0;j<12;j++){
      const b=j*TAU/12+z;
      arco(g,0,0,11.2,b,b+.39,'#83ffff',1.28);
      local(g,0,0,1,b);
      if(obj===0)poly(g,[2,2,8,-5,10,-2,4,2],lin(g,4,2,8,-4,'#167cc0','#d6ffff','#2188c7'),aco,.56);
      else {
        poly(g,[7,-1.5,10,-1.95,10,1.6,7,1.22],j%3?'#d37d3a':'#aff8ff',aco,.6);
        linea(g,7,-.74,9.6,-1.1,'#fff2cc',.65)
      }
      g.restore()
    }
    const brilho=.6+.18*sin(3*V)+f;
    halo(g,0,0,14,14,'1,198,255',brilho);
    if(obj===1){
      local(g,0,0,1,-.35*z);
      poly(g,poligono(6,7),aco,'#9fefff',1.12);poly(g,poligono(6,5.1),'#53ecff','#fff',.75);g.restore()
    }else if(obj===2){
      poly(g,[-8,-5,8,-5,0,8.8],'#2d454b','#fff4cd',1.55);
      poly(g,[-5.7,-3.52,5.7,-3.52,0,6.1],'#8ffaff','white',1)
    }else oval(g,0,0,3.5,3.5,'#12cfff');
    halo(g,0,0,7+f*12,8+f*9,'126,248,255',brilho);
    oval(g,0,0,2.47+f*2,2.47+f*2,'#f5ffff');
    ponta(g,0,0,5+17*f,'143,249,255',brilho);
    if(f>.01){
      const r=12+t*31;
      arco(g,0,0,r,0,TAU,alpha('180,247,255',f*.58),1.1);
      halo(g,0,0,68*f,2+f*2,'151,245,255',f);
      for(let j=0;j<22;j++) {
        const u=j*2.4,q=12+(r-11)*(.5+rnd(j+15));
        linea(g,q*cos(u),q*sin(u),(q+4)*cos(u),(q+4)*sin(u),alpha('255,220,121',f),.8)
      }
    }
    g.restore();nivel(g,w,h,d,k,'#92faff','#2a0711',1)
  }

  function tridente(g,w,h,i,k,t,x,y,p,V=0,mem={}){
    const {d,ox,W,wide,obj,X,Y,S,key}=painel(g,w,h,i),f=ativa(t,p);
    const fio='#684317',verde='#005760';
    fundo(g,w,h,mem,key,c=>{
      rect(c,0,0,w,h,lin(c,0,0,8,h,'#19d3d1','#b5fff0','#61eade','#00a6ae','#014259'));
      halo(c,X,Y,22*S,56*S,'0,82,97',.82);
      for(let j=-2;j<7;j++){
        const a=j*16;
        poly(c,[a,-2,a+11,-2,a-28,h,a-32,h],lin(c,0,0,0,h,'#e8ffffa4','#b8fff709','#affee900'))
      }
      for(let j=0;j<42;j++){
        const a=rnd(j+91)*w,b=rnd(j+48)*h,r=rnd(j*5)*.75;
        oval(c,a,b,r,r,'#edfffba7')
      }
      for(let j=0;j<w;j+=3.5){
        const a=j+ox,r=rnd(a+15),v=h-3-r*(j>X-7?19:6);
        curva(c,[j,h,j-3,h-7,j+4,v+2,j,v],r>.55?'#053f53':'#057677',1.7);
        for(let z=0;z<4;z++)oval(c,j+(z%2?2:-1),v+2.5*z,2.9,.95,z%2?'#04696d':'#006065',z%2?-1:1)
      }
      if(d){
        // Clareia o trecho sob a legenda do cartão sem deslocar a linha dos recifes.
        c.save();c.translate(40,h-21);c.scale(108,28);
        rect(c,-1,-1,2,2,rad(c,0,0,1,'#a2fff3dc','#81fce7b8','#71f9e300'));c.restore()
      }
    });
    for(let j=0;j<5;j++){
      const u=6+13*j,v=2+sin(V+j)*2;
      curva(g,[u-14,v,u-7,v+6,u+2,v-5,u+10,v+2],'#e9fff399',1)
    }
    local(g,X+sin(V*1.6)*1.7,Y+sin(V*1.4+i)*2.2,S,.14*sin(V*.91)+f*(x-.52)*1.28);
    const oro=lin(g,-9,-8,9,4,'#ad5816','#ff9e23','#fff993','#fffcdc','#fecd3a','#c46912','#fff491');
    halo(g,0,0,19,17,'0,67,91',.65);
    if(obj===0){
      const a=12+2*sin(V*4);
      poly(g,[4,0,a,-7,a-2,0,a,7],oro,fio,.74);
      poly(g,[-6,-2,1,-11,5,-10,3,-5,7,0,1,5,3,9,-5,5],'#ff9736',fio,.81);
      oval(g,-2,0,9.4,6.4,oro,-.15);
      for(let n=0;n<2;n++)curva(g,[-3+5*n,-6,-1+5*n,-4,5*n,1,-1+5*n,6],n?'#ef6221':'#ff9322',2);
      oval(g,-7,-.45,2.1,2.1,'#fffce1');oval(g,-7.2,-.45,1.3,1.34,'#0d242c');
      oval(g,0,1.9,3,1.14,'#ffe480',.39*sin(V*6))
    }else if(obj===1){
      for(let j=-4;j<=4;j++) {
        local(g,0,5,.94,-.317*j);
        oval(g,0,-8,3.3,8.9,lin(g,-3,-7,3,-7,'#b66f37','#ffae7a','#fff2c6','#ffe491','#ff9942'));
        g.restore()
      }
      oval(g,0,6,11,4.2,'#ffce62');oval(g,0,5.5,9,2.9,'#a95237');
      const a=1+sin(V*1.98)*1.3-f*7;
      halo(g,0,a,10,10,'255,245,223',.7);
      oval(g,0,a,5.35,5.35,rad(g,-1.7,a-2,7.5,'#fff','#fff3ed','#f9cee5','#9880a4'));
      ponta(g,-2,a-2.7,4,'255,245,239',.87);
      curva(g,[-10,6,-8,11,8,11,10,6],oro,2.5)
    }else{
      local(g,0,-1,1.07,.26);
      poly(g,[-1.3,22,-1.5,5,-7,1,-9,-8,-11,-8,-9,-14,-5,-7,-6.5,-8,-4.5,-1,-1.25,1,-1.25,-10,
        -3.5,-8,0,-18,3.5,-8,1.25,-10,1.25,1,4.5,-1,6.5,-8,5,-7,9,-14,11,-8,9,-8,7,1,1.5,5,1.3,22],oro,fio,.85);
      linea(g,-.5,-13,-.5,18,'#fffee6',.82);
      poly(g,[0,0,3,3.6,0,7.3,-3,3.6],'#05738d','#ffdf62',1.22);
      ponta(g,0,-17,4+f*7,'255,249,190',.66+.32*sin(V*3));g.restore()
    }
    g.restore();
    for(let j=0;j<17+(f>.02?19:0);j++){
      const b=j<17?frac(rnd(j+53)+V*(.07+.086*rnd(j+5))):t*(.43+rnd(j+28)*.25);
      const a=j<17?rnd(j+48)*w+sin(b*8+j)*2.6:X+sin(j*6.8+b*6)*(b*33+6);
      const v=j<17?h-b*h:Y-b*h+16,r=.46+rnd(j*3)*1.86;
      const l=(a<X-12&&v<59?.29:.86)*(j<17?1:f);
      orbita(g,a,v,r,r,alpha('193,255,251',l),.55);
      oval(g,a-r*.35,v-r*.54,.44*r,.25*r,alpha('255,255,243',l),-.6)
    }
    nivel(g,w,h,d,k,'#ffe973','#003950')
  }

  function arcano(g,w,h,i,k,t,x,y,p,V=0,mem={}){
    const {d,ox,W,wide,obj,X,Y,S,key}=painel(g,w,h,i),f=ativa(t,p),laranja='255,115,16';
    fundo(g,w,h,mem,key,c=>{
      rect(c,0,0,w,h,lin(c,w,0,0,h,'#451145','#180d34','#28114c','#481440'));
      halo(c,X,Y,32*S,35*S,'195,28,38',.5);
      for(let n=0;n<8;n++){
        const a=5+n*3.6;
        orbita(c,X,Y,a*S,a*S,'#ff836639',.52);
        if(!(n%2)){
          local(c,X,Y,S,n*.26);poly(c,poligono(6,a+4),null,'#f2514759',.59);c.restore()
        }
      }
      for(let j=0;j<45;j++){
        const a=rnd(j+ox+4)*w,b=rnd(37+j)*h;
        oval(c,a,b,.51,.65,alpha('255,203,122',rnd(j)*.61))
      }
      if(wide&&ox)rect(c,0,0,14,h,lin(c,0,0,14,0,'#1c0f34','#1c0f3400'));
      borda(c,w,h,wide,ox,W,'28,15,52',7)
    });
    local(g,X,Y,S);
    const a=V*.51+f*2.35;
    if(obj===0){
      halo(g,0,0,21,21,laranja,.68);
      for(let j of [-1,1]){
        local(g,0,0,1,j*a);
        poly(g,poligono(4,11),null,'#ffda74',1.04);
        for(let z=0;z<8;z++)arco(g,0,0,j===1?13:7,z*PI/4,z*PI/4+.66,'#ff982d',1.12);
        g.restore()
      }
      star(g,0,0,5.8,'#ffbe32',-a,8);ponta(g,0,0,4.8,'255,255,174',.89)
    }else if(obj===1){
      const metal=lin(g,0,-12,2,13,'#b05a1d','#fff096','#b56a23','#fcdb76','#ac4717');
      for(let j of [-1,1])curva(g,[j*1,-10,j*7,-15,j*9,-24,j*13,-45],metal,1.4);
      local(g,0,sin(V*1.85)*1.48,1,.075*sin(V));
      oval(g,0,0,11,11,'#482016');arco(g,0,0,11,0,TAU,metal,1.78);
      for(let n=0;n<12;n++)arco(g,0,0,8.69,n*PI/6+a,n*PI/6+a+.39,'#fcbb57',.84);
      poly(g,[-13,0,-7,-5.6,0,-7,7,-5.6,13,0,7,5.6,0,7,-7,5.6],'#182e2a',metal,1.9);
      const u=f*(x-.5)*6;
      halo(g,u,0,14,14,'77,255,113',.82);
      oval(g,u,0,5,5,rad(g,u-2,-2,7,'#f5ffb3','#56f98b','#06834b'));
      poly(g,[u,-4,u+2,0,u,4,u-2,0],'#004537');
      ponta(g,u-1.6,-2,3.2,'228,254,180',.88);g.restore()
    }else{
      const R=10.6+f*8.5;
      halo(g,0,0,R*1.94,R*1.94,laranja,.95);
      g.save();g.beginPath();g.arc(0,0,R,0,TAU);g.clip();
      rect(g,-R,-R,2*R,2*R,lin(g,0,-R,0,R,'#255fbe','#8be9fd','#fff4cc','#31619e'));
      oval(g,4,-3,2.1,2.1,'#ffffee');
      local(g,(x-.6)*f*6,0,1);
      poly(g,[-26,7,-10,-1,-7,2,-2,-6,6,4,10,-1,27,3,27,27,-26,27],'#305da3');
      poly(g,[-7,2,-2,-6,3,.25,-1,-2,-1.9,.55,-3,-2],'white');
      poly(g,[-24,-1,-5,8,3,4,6,5,24,-3,24,24,-24,24],'#12375d');g.restore();g.restore();
      arco(g,0,0,R,0,TAU,'#ff6816',3.42);
      arco(g,0,0,R,0,TAU,'#fff892',1.57)
    }
    const r=(obj===2?11+f*8.5:13.3);
    for(let n=0;n<(obj===1?14:39);n++){
      const u=frac(rnd(n)+V*(.6+.7*rnd(n+3))),b=n*2.4+2*a+u*.33;
      const l=r+u*u*(3+rnd(n+81)*9),vx=l*cos(b),vy=l*sin(b)+2.4*u*u;
      linea(g,vx,vy,vx+(1+3*u)*sin(b),vy-(1+3*u)*cos(b),alpha(n%3?laranja:'255,232,100',1-u*u),1.12-u*.65)
    }
    for(let n=0;n<3;n++){
      const q=a*3+n*2.17;
      ponta(g,cos(q)*r,sin(q)*r,2.7+1.8*sin(V*4+n),'255,169,31',.74)
    }
    g.restore();
    nivel(g,w,h,d,k,'#ffb536','#e270744f',3)
  }
  return {teia,vigilia,forja,tridente,arcano};
})();

  const renderers={aquario,ima,duna,aurora,soda,origami,giro,jardim,arcade,vitral,neve,vinil,lava,pisca,enfeite,quasar,foguete,donut,holograma,chip,escudo,neon,prisma,nanquim,voo,perola,marmore,seda,cromo,orbita,tempestade,nevoa,calibre,dragao,...cincoMostradores,...colecaoPop,...colecaoJogos,...colecaoCinema,...colecaoHerois};
  // Temas vivos: além do gesto, têm um movimento lento que não para. São 16 quadros por segundo em repouso e
  // 36 com o cartão aberto. Tudo para com jogo em tela cheia, com a pílula escondida ou com menos movimento no Windows.
  const vivos=new Set(['nanquim','voo','perola','marmore','seda','cromo','orbita','tempestade','nevoa','calibre','dragao','eclipse','hanami','pulso','gota','farol','shinobi','esferas','corsario','nitro','salto','lumina','clutch','bioma','aereo','poente','nordico','dobra','avesso','ambar','dalgona','escolha','teia','vigilia','forja','tridente','arcano']);
  const calmo=matchMedia('(prefers-reduced-motion: reduce)');
  const donos=new WeakMap();
  // O relógio congela na pausa e depois continua do mesmo ponto, sem salto.
  let espera=0,volta=0,pausa=0,atraso=0;
  const vida=()=>((pausa||performance.now())-atraso)/1000;
  function agenda(ms){
    clearTimeout(espera);
    const n=++volta;
    if(!pausa)espera=setTimeout(()=>requestAnimationFrame(()=>{if(n===volta)respira()}),ms);
  }
  function respira(){
    let ms=0;
    if(!calmo.matches)for(const node of document.querySelectorAll('canvas.li-water')){
      const m=donos.get(node);
      // O cartão reaproveita a tela quando só o visual muda. O dono anterior não pinta mais nela.
      if(!m||m.theme!==document.documentElement.dataset.art)continue;
      const visivel=node.checkVisibility({opacityProperty:true,visibilityProperty:true});
      ms=visivel&&m.wide?26:ms||50;
      // Durante o gesto, quem desenha é o painel, em todos os quadros.
      if(visivel&&!m.hits.length)m.draw(0,true);
    }
    if(ms)agenda(ms);
  }
  calmo.addEventListener('change',()=>agenda(50));
  window.ponte?.ouvir('pausa',cheia=>{
    if(!!pausa===!!cheia)return;
    const agora=performance.now();
    if(cheia)pausa=agora;else{atraso+=agora-pausa;pausa=0}
    agenda(50);
  });
  // Nos demais temas, um fundo estático por indicador. Só há novos quadros durante um gesto.
  class Material{
    constructor(node,i,p,wide,theme,pixels){
      this.node=node;this.i=i;this.p=p;this.wide=wide;this.theme=theme;
      this.hits=[];this.duration=2400;this.vivo=vivos.has(theme);this.mem={};
      this.w=wide?234:node.parentElement.offsetWidth||60;
      this.h=wide?74:node.parentElement.offsetHeight||66;
      node.width=this.w*pixels;node.height=this.h*pixels;
      this.g=(Object.hasOwn(cincoMostradores,theme)||cenaComDetalhe(theme))?node.getContext('2d',{willReadFrequently:true}):node.getContext('2d');
      this.g.scale(pixels,pixels);
      this.draw(0,true);
      if(this.vivo){donos.set(node,this);agenda(26)}
      else this.still=this.copy();
    }
    copy(reuse){
      const result=reuse||this.node.cloneNode(false);
      const g=result.getContext('2d');
      g.globalCompositeOperation='copy';g.drawImage(this.node,0,0);
      return result;
    }
    hit(t,x,amp,y){
      if(!this.p)return;
      const last=this.hits[0];
      // Recomeça do último quadro quando há outro impulso ou uma inversão do gesto.
      const blend=last&&samples[this.theme]!==undefined&&
        (t-last.t>=330||Math.abs(x-last.x)>.28||(x<.5)!==(last.x<.5));
      if(last&&(this.theme==='soda'||blend))this.blend=this.copy(this.blend);
      else if(last&&t-last.t<330){
        last.x=x;last.y=y;last.amp=Math.max(last.amp,amp);
        return;
      }
      this.hits=[{t,x,y,amp}];
    }
    draw(now,still=false){
      const hit=still?null:this.hits[0],g=this.g;
      if(!hit&&this.still){
        g.save();g.resetTransform();g.globalCompositeOperation='copy';g.drawImage(this.still,0,0);g.restore();
        this.blend=null;return;
      }
      const t=hit?(now-hit.t)/1000:0;
      if(t<0||(t===0&&this.blend))return;
      g.save();g.clearRect(0,0,this.w,this.h);
      renderers[this.theme](g,this.w,this.h,this.i,this.p,t,hit?.x??.5,hit?.y??.5,hit?.amp??0,
        this.vivo&&!calmo.matches?vida():0,this.mem);
      g.restore();
      if(this.blend){
        const f=limit(t/.14);
        if(f<1){
          g.save();g.resetTransform();g.globalAlpha=1-f*f*(3-2*f);g.drawImage(this.blend,0,0);g.restore();
        }else this.blend=null;
      }
    }
  }
  // O Emblema compartilha a simulação de água do Maré.
  function badge(Vessel){
    // Cada impulso move a base da insígnia e deixa duas ondas elípticas na água.
    const enamel=[
      ['#c2f9e6','#54dbb7','#06a68b','#88fdd8'],
      ['#d7d6ff','#939dfb','#6657e9','#87daff'],
      ['#ccf1ff','#72baff','#3a8cff','#a8eaff']
    ];
    class BadgeVessel extends Vessel{
      get palette(){return enamel[this.i]}
      resetPlate(){this.node.parentElement.querySelector('.li-plate')?.style.removeProperty('transform')}
      draw(now,still=false){
        super.draw(now,still);
        if(this.wide)return;
        if(still||!this.p||!this.hits.length){this.resetPlate();return}
        const plate=this.node.parentElement.querySelector('.li-plate');
        if(!plate)return;
        const g=this.ctx;
        let dx=0,dy=0;
        g.save();
        for(const hit of this.hits){
          const t=(now-hit.t)/1000;
          if(t<0||t>1.62)continue;
          const amp=hit.amp*Math.exp(-3.5*t)*limit((1.62-t)*5);
          dx+=(hit.source-.5)*6*amp*Math.sin(t*14);
          dy-=3.95*amp*Math.sin(t*15.3);
          for(let k=0;k<2;k++){
            const f=(t-k*.185)/.93;
            if(f<=0||f>=1)continue;
            const r=10+f*(1.4-.4*f)*33;
            g.globalAlpha=limit(1.5*hit.amp*Math.sin(Math.PI*f)**.52*(1-f));
            const x=20+(hit.source-.5)*f*13,y=21+f*3;
            for(const [offset,color,weight] of [[1.2,enamel[this.i][2]+'80',1.05],[0,'#ffffff',1.22]]){
              g.beginPath();g.ellipse(x,y+offset,r,r*.65,0,0,tau);
              g.lineWidth=weight*(1-f*.6);g.strokeStyle=color;g.stroke();
            }
          }
        }
        g.restore();
        plate.style.transform='translate('+limit(dx,-2.7,2.7)+'px,'+limit(dy,-4,3)+'px)';
      }
    }
    return BadgeVessel;
  }
  return {known,custom,nameOf,options,picker,plate,Material,badge,ids:list.map(row=>row[0])};
})();
