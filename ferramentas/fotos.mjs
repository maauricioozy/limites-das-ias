// As fotos e o GIF do README: as páginas de verdade do app, com os dados da demonstração e um relógio parado.
//     node ferramentas/fotos.mjs [nome ...]
// Sem nome, faz todas: galeria cartao avisos menu bandeja ajustes gif. O GIF precisa do ffmpeg.
import {spawn} from 'node:child_process';
import {mkdirSync,mkdtempSync,readFileSync,rmSync,statSync,writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {ROOT,bridgeScript,clockScript,demoData,openBrowser} from './navegador.mjs';

const OUT=path.join(ROOT,'docs','telas');
const data=demoData();
const browser=await openBrowser();
const dataUrl=(bytes,type='png')=>'data:image/'+type+';base64,'+bytes.toString('base64');
const save=(name,bytes)=>{
  const file=path.join(OUT,name);
  writeFileSync(file,bytes);
  const [width,height]=name.endsWith('.webp')?[bytes.readUIntLE(24,3)+1,bytes.readUIntLE(27,3)+1]:[bytes.readUInt32BE(16),bytes.readUInt32BE(20)];
  console.log(name,width+' x '+height,Math.round(bytes.length/1000)+' KB');
};

// Uma página comum que recebe o app em <iframe>. O relógio e a ponte de mentira entram em cada quadro.
async function openStage(html,{width,height,dpr=2,dark=false,config={}}){
  browser.extras.set('/palco.html','<!DOCTYPE html><html lang="pt-BR"><meta charset="UTF-8"><link rel="icon" href="data:,"><style>'+STAGE_CSS+'</style>'+html);
  const page=await browser.openPage({width,height,dpr,dark,scripts:[clockScript(),bridgeScript(data,config)]});
  await page.open('/palco.html');
  page.wait=ms=>page.js('for(let i=0;i<'+Math.ceil(ms/16)+';i++)for(const w of [window,...Array.from({length:length},(_,n)=>window[n])])w.relogio.avancar(16)');
  page.app=(expression,frame=0)=>page.js('window['+frame+'].eval('+JSON.stringify(expression)+')');
  const frames=await page.js('window.length');
  for(let n=0;n<frames;n++)await page.until('window['+n+'].palco?.calls.some(c=>c[0]==="page_ready")||([...Array('+frames+').keys()].forEach(i=>window[i].relogio?.avancar(50)),false)');
  page.point=async(x,y)=>{
    await page.mouse('mouseMoved',x,y);
    await page.js('(()=>{const a=document.querySelector("#seta");if(a)a.style.transform="translate('+x+'px,'+y+'px)"})()');
  };
  // Onde está uma peça do app, nas medidas da página de fora
  page.spot=(selector,frame=0)=>page.js('(()=>{const f=document.querySelectorAll("iframe")['+frame+'].getBoundingClientRect(),r=window['+frame+'].document.querySelector('+
    JSON.stringify(selector)+').getBoundingClientRect();return {x:f.left+r.left+r.width/2,y:f.top+r.top+r.height/2}})()');
  page.done=async()=>{if(page.problems.length)throw new Error(page.problems.join('\n'));await page.close()};
  return page;
}
const APP='<iframe src="/ui/pilula.html"></iframe>';
const ARROW='<svg id="seta" viewBox="0 0 24 32"><path d="M2 2v24l6-6 4 9 4.6-2-4-8.8H21z" fill="#fff" stroke="#15171c" stroke-width="1.6" stroke-linejoin="round"/></svg>';
const STAGE_CSS=`
*{box-sizing:border-box}
html,body{height:100%}
body{margin:0;overflow:hidden;font-family:"Segoe UI Variable Text","Segoe UI",sans-serif;color:#f2f3f6;background:#141416;position:relative}
iframe{border:0;position:absolute;width:384px;height:520px;background:none}
#seta{position:absolute;left:0;top:0;width:18px;height:24px;margin:-1px 0 0 -1px;z-index:9;pointer-events:none;filter:drop-shadow(0 1px 2px #0006)}
`;

// Cada visual sozinho, com fundo transparente
async function pills(themes,{config={},padding=14,dpr=2}={}){
  const page=await openStage(APP+'<style>body{background:none}iframe{inset:0}</style>',{width:384,height:520,dpr,config});
  const shots=[];
  for(const theme of themes){
    await page.app('palco.options.theme='+JSON.stringify(theme)+";palco.emit('options',palco.options)");
    await page.wait(3000);
    const box=await page.app("(()=>{const r=document.querySelector('#pill').getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height}})()");
    const clip={x:box.x-padding,y:box.y-padding,width:Math.min(box.width+2*padding,384-box.x+padding),height:box.height+2*padding};
    shots.push({theme,name:await page.app('liThemes.nameOf(liTheme,"pt")'),...clip,url:dataUrl(await page.photo({clip,transparent:true}))});
  }
  await page.done();
  return shots;
}

// A pílula e o que abre ao lado dela, com fundo transparente: act leva o ponteiro até lá
async function portrait({act,crop,...config}){
  const page=await openStage(APP+'<style>body{background:none}iframe{inset:0}</style>',{width:384,height:520,config});
  await act(page);
  await page.wait(3000);
  const [x,y,width,height]=crop;
  const url=dataUrl(await page.photo({clip:{x,y,width,height},transparent:true}));
  await page.done();
  return '<img src="'+url+'" width="'+width+'" height="'+height+'">';
}
const hover=id=>async page=>{const {x,y}=await page.spot('#pill [data-p='+id+']');await page.point(x-30,y+9);await page.wait(200);await page.point(x,y+9)};

// Uma tela de computador desenhada aqui, para mostrar onde a pílula fica
const bars=(...widths)=>widths.map(([w,c])=>'<i style="width:'+w+'px;background:'+c+'"></i>').join('');
const CORNER=icon=>'<span class="lado"><svg viewBox="0 0 16 16"><path d="m4 10 4-4 4 4"/></svg>'+(icon?'<img src="'+icon+'" width="16" height="16">':'')+
  '<svg viewBox="0 0 16 16"><path d="M2 6.5a9 9 0 0 1 12 0M4.3 9a5.6 5.6 0 0 1 7.4 0M7.9 12h.2"/></svg><svg viewBox="0 0 16 16"><path d="M3 6.2h2L8 3.6v8.8L5 9.8H3zM10.6 5.8a3 3 0 0 1 0 4.4"/></svg><b>10:00<br>10/03/2027</b></span>';
const TASKBAR=icon=>'<div class="barra"><span class="apps">'+['#6ea8fe','#ffb454','#7bd88f','#c792ea','#ff7a93'].map(c=>'<i style="background:'+c+'"></i>').join('')+'</span>'+CORNER(icon)+'</div>';
const DESK_CSS=`
.mesa{position:absolute;inset:0;background:radial-gradient(90% 120% at 12% 0,#4b6fb5 0,#0000 60%),radial-gradient(80% 110% at 88% 100%,#e79a7a 0,#0000 62%),linear-gradient(150deg,#27365f,#6a5590 58%,#b9778c)}
.janela{position:absolute;left:44px;top:40px;width:470px;height:366px;border-radius:12px;background:#1d2027;box-shadow:0 26px 60px -18px #0009,0 0 0 1px #ffffff1c;overflow:hidden}
.janela header{height:34px;display:flex;align-items:center;padding:0 14px;background:#272b34;color:#aeb5c2;font-size:12px}
.linhas{padding:20px 22px;display:grid;gap:12px}.linhas p{margin:0;display:flex;gap:8px}.linhas i{height:7px;border-radius:4px;opacity:.85}
.barra{position:absolute;left:0;right:0;bottom:0;height:44px;background:#15171ce0;display:flex;align-items:center;justify-content:center}
.apps{display:flex;gap:14px}.apps i{width:22px;height:22px;border-radius:7px}
.lado{position:absolute;right:14px;display:flex;align-items:center;gap:11px;color:#eef0f4}.lado svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round}
.lado b{font:400 11px/1.3 "Segoe UI",sans-serif;text-align:right}
`;
const [BLUE,GRAY,GREEN,PINK,GOLD]=['#7aa2f7','#59606e','#9ece6a','#c792ea','#e0af68'];
const DESK=icon=>'<style>'+DESK_CSS+'</style><div class="mesa"></div><div class="janela"><header>loja-virtual</header><div class="linhas">'+
  [[[46,PINK],[92,BLUE],[30,GRAY]],[[24,'#0000'],[64,GRAY],[120,GREEN]],[[24,'#0000'],[86,BLUE],[44,GRAY],[70,GOLD]],[[24,'#0000'],[52,PINK],[134,GRAY]],[[48,'#0000'],[110,GREEN],[38,GRAY]],
    [[48,'#0000'],[70,BLUE],[96,GOLD]],[[24,'#0000'],[34,GRAY]],[[20,GRAY]],[[46,PINK],[128,BLUE]],[[24,'#0000'],[150,GRAY],[56,GREEN]],[[24,'#0000'],[78,GOLD],[62,GRAY]],[[24,'#0000'],[118,BLUE]],
    [[48,'#0000'],[58,PINK],[104,GRAY]],[[24,'#0000'],[40,GRAY]],[[20,GRAY]]].map(line=>'<p>'+bars(...line)+'</p>').join('')+'</div></div>'+TASKBAR(icon);
const trayIcon=(scene,mode,ids='claude,codex')=>data.scenes[scene].icons[mode+':'+ids];

const PHOTOS={
  // Todos os visuais em uma folha, com o nome de cada um. São tantas cores que, em PNG, ela pesaria quatro vezes mais
  async galeria(){
    const shots=await pills(data.themes), rows=Array.from({length:Math.ceil(shots.length/9)},(_,i)=>shots.slice(i*9,i*9+9));
    const page=await openStage('<style>body{background:none}main{padding:20px 22px 24px;display:grid;gap:14px;position:absolute;inset:0 0 auto;background:#141416;border:1.6px solid #3d444d;border-radius:11.2px}.fila{display:flex;justify-content:center}'+
      'figure{margin:0;width:110px;display:flex;flex-direction:column;align-items:center}figure div{height:326px;display:flex;align-items:center}'+
      'figcaption{font-weight:600;font-size:14px;line-height:1;color:#d5d8df;padding-top:4px}</style><main>'+
      rows.map(row=>'<div class="fila">'+row.map(s=>'<figure><div><img src="'+s.url+'" width="'+s.width+'" height="'+s.height+'"></div><figcaption>'+s.name+'</figcaption></figure>').join('')+'</div>').join('')+'</main>',
      {width:1040,height:360*rows.length+40,dpr:1.25});
    save('galeria.webp',await page.photo({webp:95,transparent:true,clip:{x:0,y:0,width:1040,height:await page.js('document.querySelector("main").offsetHeight')}}));
    await page.done();
  },

  // O cartão que abre com o ponteiro, no lugar dele na tela
  async cartao(){
    const page=await openStage(DESK(trayIcon('normal','numbers'))+'<style>iframe{right:0;top:-38px}</style>'+APP+ARROW,{width:900,height:490,dpr:1.6});
    const {x,y}=await page.spot('#pill [data-p=claude]');
    for(let i=0;i<30;i++){await page.point(x-46+i*1.5,y+6+i*.7);await page.wait(33)}
    await page.wait(400);
    save('cartao.png',await page.photo());
    await page.done();
  },

  // Pouco saldo à esquerda; à direita, o motivo de não haver número
  async avisos(){
    const crop=[4,96,380,328], shots=[await portrait({scene:'baixo',options:{theme:'escudo',show_sessions:false},act:hover('claude'),crop}),
      await portrait({scene:'avisos',options:{theme:'prisma',show_sessions:false},act:hover('claude'),crop})];
    const page=await openStage('<style>main{height:100%;display:flex;align-items:center;justify-content:center;gap:36px}</style><main>'+shots.join('')+'</main>',{width:860,height:356,dpr:1.6});
    save('avisos.png',await page.photo());
    await page.done();
  },

  // O menu do botão direito
  async menu(){
    const shot=await portrait({options:{theme:'vigilia',show_sessions:false},crop:[0,0,384,520],async act(page){
      await page.app("document.querySelector('#pill [data-p=claude]').dispatchEvent(new MouseEvent('contextmenu',{bubbles:true,cancelable:true,button:2}))");
      await page.until("window[0].document.querySelectorAll('#card.show .li-themes button').length==="+data.themes.length);
      await page.wait(360);
      await page.app("document.querySelector('[data-category=screen] summary').click()");
      const {x,y}=await page.spot('.li-themes [data-theme=lumina]');
      await page.point(x,y);
      await page.wait(300);
      if(!await page.app("liTheme==='lumina'&&options.theme==='vigilia'"))throw Error('Confira a prévia no menu');
    }});
    const page=await openStage('<style>main{height:100%;display:flex;align-items:center;justify-content:center}</style><main>'+shot+'</main>',{width:420,height:520,dpr:2});
    save('menu.png',await page.photo());
    await page.done();
  },

  // Os três desenhos do ícone perto do relógio, com o dobro do tamanho
  async bandeja(){
    const symbol=dataUrl(readFileSync(path.join(ROOT,'docs','icone.png')));
    const page=await openStage('<style>'+DESK_CSS+'main{height:100%;display:flex;align-items:center;justify-content:center;gap:22px}figure{margin:0;text-align:center}'+
      '.barra,.lado{position:static}.barra{width:180px;zoom:2;border-radius:7px;background:#23262d}.lado img{image-rendering:pixelated}figcaption{margin-top:14px;font-weight:600;font-size:16px;color:#d5d8df}</style><main>'+
      [['Números',trayIcon('normal','numbers')],['Barras',trayIcon('normal','bars')],['Símbolo',symbol]].map(([name,icon])=>
        '<figure><div class="barra">'+CORNER(icon).replace('width="16" height="16">',name==='Símbolo'?'width="16" height="16" style="image-rendering:auto">':'width="16" height="16">')+'</div><figcaption>'+name+'</figcaption></figure>').join('')+'</main>',{width:1180,height:180,dpr:2});
    save('bandeja.png',await page.photo());
    await page.done();
  },

  async ajustes(){
    for(const dark of [false,true]){
      const page=await browser.openPage({width:584,height:661,dpr:1.5,dark,scripts:[clockScript(),bridgeScript(data)]});
      await page.open('/ui/ajustes.html');
      await page.until("document.querySelector('#tab-panel')");
      await page.js("document.querySelector('#tab-panel').click();relogio.avancar(400)");
      save('ajustes-'+(dark?'escuro':'claro')+'.png',await page.photo());
      await page.close();
    }
  },

  // Abre a categoria de filmes, compara duas prévias e salva a segunda.
  async gif(){
    const STEP=60;
    const page=await openStage('<style>iframe{right:0;top:-28px}#marca{position:absolute;left:26px;top:32px;display:flex;align-items:center;gap:8px;font-weight:600;font-size:15px;color:#bec3cb}'+
      '#marca img{border-radius:5px}#guia{position:absolute;left:26px;top:184px;width:184px}strong{display:block;font:700 27px/1.16 "Segoe UI Variable Display","Segoe UI",sans-serif;letter-spacing:-.02em}'+
      '#guia span{display:block;margin-top:10px;font-size:16px;line-height:1.35;color:#bec3cb}</style><div id="marca"><img src="'+dataUrl(readFileSync(path.join(ROOT,'docs','icone.png')))+'" width="22" height="22">Limites das IAs</div>'+
      '<div id="guia"><strong></strong><span></span></div>'+APP+ARROW,{width:594,height:464,dpr:1,config:{options:{show_sessions:false,theme:'mare'}}});
    const folder=mkdtempSync(path.join(tmpdir(),'limites-gif-')), frame=n=>path.join(folder,'f'+String(n).padStart(4,'0')+'.png');
    let count=0, pointer=await page.spot('#pill [data-p=codex]');
    const cuts=[];
    const caption=(title,detail)=>page.js('document.querySelector("#guia strong").textContent='+JSON.stringify(title)+';document.querySelector("#guia span").textContent='+JSON.stringify(detail));
    // Mantém a posição do mouse em pixels da página. Só a captura ganha resolução.
    const clip={x:0,y:0,width:594,height:464,scale:1.5};
    const capture=async()=>{await page.wait(STEP);writeFileSync(frame(count++),await page.photo({clip}))};
    const hold=async n=>{for(let i=0;i<n;i++)await capture()};
    const move=async(selector,n)=>{
      const next=await page.spot(selector);
      for(let i=1;i<=n;i++){
        const t=i/n,k=t*t*(3-2*t);
        await page.point(pointer.x*(1-k)+next.x*k,pointer.y*(1-k)+next.y*k);
        await capture();
      }
      pointer=next;
    };
    const click=async button=>{
      for(const event of ['mousePressed','mouseReleased'])await page.mouse(event,pointer.x,pointer.y,button);
    };
    await page.point(pointer.x,pointer.y);
    await page.wait(3000);
    cuts.push(count);
    await caption('Botão direito','Abra o menu na pílula.');
    await hold(20);
    await click('right');
    await hold(14);
    await caption('Categorias','Escolha um grupo, como Filmes e séries.');
    cuts.push(count);
    await move('[data-category=screen] summary',12);
    await hold(8);
    await click('left');
    await hold(18);
    if(!await page.app("document.querySelector('details[open]').dataset.category==='screen'&&options.theme==='mare'"))throw Error('Categoria ausente');
    await caption('Passe o mouse','Veja a prévia com seus números.');
    for(const id of ['lumina','dobra']){
      cuts.push(count);
      await move('.li-themes [data-theme='+id+']',10);
      await hold(23);
      if(!await page.app("liTheme==='"+id+"'&&options.theme==='mare'"))throw Error('Prévia de '+id);
    }
    await caption('Um clique','A marca indica o visual salvo.');
    await click('left');
    await page.point(pointer.x+7,pointer.y+2);
    await hold(38);
    if(!await page.app("menuOpen&&isOpen()&&options.theme==='dobra'&&document.querySelector('[aria-pressed=true]').dataset.theme==='dobra'"))throw Error('Escolha ausente');
    await page.done();
    // Cada cena vira um GIF com as próprias 256 cores, e o arquivo final é a soma delas
    const parts=await Promise.all(cuts.map(async(start,n)=>{
      const file=path.join(folder,'cena'+n+'.gif');
      await ffmpeg('-framerate','100/'+STEP/10,'-start_number',start,'-i',path.join(folder,'f%04d.png'),'-frames:v',(cuts[n+1]??count)-start,
        '-filter_complex','trim=end_frame='+((cuts[n+1]??count)-start)+',split[a][b];[a]palettegen=stats_mode=full[p];[b][p]paletteuse=dither=none:diff_mode=rectangle',file);
      return readFileSync(file);
    }));
    const file=path.join(ROOT,'docs','demo.gif');
    writeFileSync(file,joinGifs(parts));
    rmSync(folder,{recursive:true});
    console.log('demo.gif',count+' quadros,',(count*STEP/1000).toFixed(1)+' s,',(statSync(file).size/2**20).toFixed(2)+' MB');
  }
};
// Junta GIFs do mesmo tamanho em um só: a tabela de cores geral de cada um passa a acompanhar cada quadro dele.
function joinGifs(files){
  const out=[];
  for(const [n,gif] of files.entries()){
    const colors=gif[10]&0x80?3<<((gif[10]&7)+1):0, table=gif.subarray(13,13+colors);
    if(!n)out.push(Buffer.concat([gif.subarray(0,10),Buffer.from([gif[10]&0x70,0,0])]));
    const skip=at=>{while(gif[at])at+=gif[at]+1;return at+1};
    for(let at=13+colors;gif[at]!==0x3b;){
      const start=at;
      if(gif[at]===0x21){
        at=skip(at+2);
        if(gif[start+1]===0xf9||!n)out.push(gif.subarray(start,at));  // o tempo de cada quadro e, uma vez, a repetição
      }else{
        const own=gif[at+9]&0x80?3<<((gif[at+9]&7)+1):0, pixels=at+10+own;
        at=skip(pixels+1);
        const head=Buffer.from(gif.subarray(start,start+10));
        if(!own)head[9]|=0x80|(gif[10]&7);
        out.push(head,own?gif.subarray(start+10,pixels):table,gif.subarray(pixels,at));
      }
    }
  }
  return Buffer.concat([...out,Buffer.from([0x3b])]);
}
const ffmpeg=(...args)=>new Promise((done,fail)=>{
  const child=spawn('ffmpeg',['-y','-v','error',...args.map(String)],{stdio:['ignore','inherit','inherit'],windowsHide:true});
  child.once('error',()=>fail(new Error('O GIF precisa do ffmpeg.')));
  child.once('exit',code=>code?fail(new Error('O ffmpeg terminou com o código '+code)):done());
});

const wanted=process.argv.slice(2);
mkdirSync(OUT,{recursive:true});
try{
  for(const [name,take] of Object.entries(PHOTOS))if(!wanted.length||wanted.includes(name))await take();
}finally{await browser.close()}
