// Abre as páginas do app no Edge, sem janela, para as fotos e os testes de interface.
// Conversa com ele pelo protocolo de depuração do próprio navegador: não há nada para instalar.
import {execFileSync,spawn} from 'node:child_process';
import {existsSync,mkdtempSync,readFileSync,rmSync} from 'node:fs';
import {createServer} from 'node:http';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

export const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
export const NOW=Date.UTC(2027,2,10,13,0);  // as fotos usam um relógio parado: 10/03/2027, 10h em Brasília
const TYPES={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8',
  '.svg':'image/svg+xml','.png':'image/png'};

export const sleep=ms=>new Promise(done=>setTimeout(done,ms));

export function demoData(now=NOW){
  const python=process.env.LIMITES_PYTHON||'python';
  const args=['-I','-X','utf8','-B',path.join(ROOT,'ferramentas','dados_demo.py'),String(now)];
  return JSON.parse(execFileSync(python,args,{encoding:'utf8',maxBuffer:64<<20,windowsHide:true}));
}

function findBrowser(){
  const bases=[process.env['ProgramFiles(x86)'],process.env.ProgramFiles,process.env.LOCALAPPDATA].filter(Boolean);
  const names=['Microsoft/Edge/Application/msedge.exe','Google/Chrome/Application/chrome.exe'];
  const found=[process.env.LIMITES_NAVEGADOR,...names.flatMap(name=>bases.map(base=>path.join(base,name)))].find(file=>file&&existsSync(file));
  if(!found)throw new Error('Edge ou Chrome não encontrado. Informe o caminho em LIMITES_NAVEGADOR.');
  return found;
}

// Serve a pasta limites/ui em /ui e o que for registrado em `extras` nos outros endereços.
async function startServer(extras){
  const folder=path.join(ROOT,'limites','ui');
  const server=createServer((request,response)=>{
    const {pathname}=new URL(request.url,'http://127.0.0.1');
    const file=path.normalize(path.join(folder,pathname.replace(/^\/ui\//,'')));
    let body=extras.get(pathname);
    if(body===undefined&&pathname.startsWith('/ui/')&&file.startsWith(folder+path.sep)&&existsSync(file))body=readFileSync(file);
    response.writeHead(body===undefined?404:200,{'Content-Type':TYPES[path.extname(pathname)]||'text/plain','Cache-Control':'no-store'});
    response.end(body);
  });
  await new Promise(done=>server.listen(0,'127.0.0.1',done));
  return server;
}

export async function openBrowser(){
  const extras=new Map(), server=await startServer(extras);
  const profile=mkdtempSync(path.join(tmpdir(),'limites-navegador-'));
  const child=spawn(findBrowser(),['--headless=new','--remote-debugging-port=0','--user-data-dir='+profile,'--no-first-run',
    '--no-default-browser-check','--disable-extensions','--disable-sync','--disable-background-networking','--hide-scrollbars',
    '--disable-backgrounding-occluded-windows','--disable-renderer-backgrounding','--disable-background-timer-throttling',
    '--force-color-profile=srgb','--lang=pt-BR','about:blank'],{stdio:['ignore','ignore','pipe'],windowsHide:true});
  const address=await new Promise((done,fail)=>{
    let text='';
    const timer=setTimeout(()=>fail(new Error('O navegador não respondeu em 30 s.\n'+text)),30_000);
    child.stderr.on('data',chunk=>{
      text+=chunk;
      const match=/ws:\/\/\S+/.exec(text);
      if(match){clearTimeout(timer);done(match[0])}
    });
    child.once('exit',code=>fail(new Error('O navegador fechou ao abrir, código '+code+'.\n'+text)));
  });
  const socket=new WebSocket(address), pending=new Map(), pages=new Map();
  await new Promise((done,fail)=>{socket.onopen=done;socket.onerror=()=>fail(new Error('Sem conexão com o navegador.'))});
  let counter=0;
  const send=(method,params={},sessionId)=>new Promise((done,fail)=>{
    const id=++counter;
    pending.set(id,{done,fail,method});
    socket.send(JSON.stringify({id,method,params,sessionId}));
  });
  socket.onmessage=({data})=>{
    const message=JSON.parse(data);
    if(message.id){
      const {done,fail,method}=pending.get(message.id);
      pending.delete(message.id);
      if(message.error)fail(new Error(method+': '+message.error.message));else done(message.result);
    }else pages.get(message.sessionId)?.(message.method,message.params);
  };

  // Cada página abre na própria janela: em abas da mesma janela, a que fica atrás para de desenhar.
  // `scripts` rodam antes dos da página; `width` e `height` são pontos, `dpr` é a escala do monitor.
  async function openPage({width=384,height=520,dpr=1,dark=false,reduced=false,scripts=[]}={}){
    const {targetId}=await send('Target.createTarget',{url:'about:blank',newWindow:true});
    const {sessionId}=await send('Target.attachToTarget',{targetId,flatten:true});
    const call=(method,params)=>send(method,params,sessionId);
    const problems=[], waiting=new Map();
    pages.set(sessionId,(method,params)=>{
      if(method==='Runtime.exceptionThrown')problems.push(params.exceptionDetails.exception?.description||params.exceptionDetails.text);
      if(method==='Runtime.consoleAPICalled'&&params.type==='error')problems.push(params.args.map(a=>a.value??a.description).join(' '));
      if(method==='Network.responseReceived'&&params.response.status>=400)problems.push(params.response.status+' '+params.response.url);
      waiting.get(method)?.();
      waiting.delete(method);
    });
    await Promise.all(['Page.enable','Runtime.enable','Network.enable'].map(method=>call(method)));
    const size=(w,h,scale=dpr)=>call('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:scale,mobile:false});
    await size(width,height);
    await call('Emulation.setEmulatedMedia',{features:[{name:'prefers-color-scheme',value:dark?'dark':'light'},
      {name:'prefers-reduced-motion',value:reduced?'reduce':'no-preference'}]});
    await call('Emulation.setTimezoneOverride',{timezoneId:'America/Sao_Paulo'});
    for(const source of scripts)await call('Page.addScriptToEvaluateOnNewDocument',{source});
    const page={
      call,size,problems,
      async open(address){
        const loaded=new Promise(done=>waiting.set('Page.loadEventFired',done));
        await call('Page.navigate',{url:'http://127.0.0.1:'+server.address().port+address});
        await loaded;
      },
      async js(expression){
        const {result,exceptionDetails}=await call('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});
        if(exceptionDetails)throw new Error(exceptionDetails.exception?.description||exceptionDetails.text);
        return result.value;
      },
      async until(expression,ms=10_000){
        for(const end=Date.now()+ms;Date.now()<end;await sleep(30))if(await page.js(expression))return;
        throw new Error('Não aconteceu em '+ms/1000+' s: '+expression);
      },
      async photo({clip,transparent=false,webp=0}={}){
        if(transparent)await call('Emulation.setDefaultBackgroundColorOverride',{color:{r:0,g:0,b:0,a:0}});
        const {data}=await call('Page.captureScreenshot',{...(webp?{format:'webp',quality:webp}:{format:'png'}),...(clip&&{clip:{scale:1,...clip},captureBeyondViewport:true})});
        return Buffer.from(data,'base64');
      },
      mouse:(type,x,y,button='none')=>call('Input.dispatchMouseEvent',{type,x,y,button,buttons:button==='left'?1:button==='right'?2:0,
        clickCount:type==='mouseMoved'?0:1}),
      close:()=>send('Target.closeTarget',{targetId})
    };
    return page;
  }
  return {
    openPage,extras,
    async close(){
      const gone=new Promise(done=>child.once('exit',done));
      send('Browser.close').catch(()=>{});
      const kill=setTimeout(()=>child.kill(),20_000);  // em computador ocupado, o Edge pode levar segundos para fechar
      await gone;
      clearTimeout(kill);
      server.close();
      for(let i=0;i<20;i++){
        try{rmSync(profile,{recursive:true,force:true});break}catch{await sleep(250)}  // o navegador demora a soltar os arquivos
      }
    }
  };
}

// O lugar do programa em Python: responde aos pedidos das páginas com os dados da demonstração.
// A página vê a mesma window.ponte que recebe no app, e `palco` deixa o teste mandar avisos e conferir os pedidos.
function fakeBridge(data,config){
  const listeners={}, copy=value=>JSON.parse(JSON.stringify(value)), left=scene=>data.scenes[scene].left;
  const stage=window.palco={
    calls:[],fail:{},scene:config.scene||'normal',edge:config.edge||'right',autostart:false,hooks:'off',demo:config.demo??false,
    options:{...data.options,lang:'pt',...config.options},sessions:data.sessions,readings:config.readings||null,
    emit:(name,payload)=>(listeners[name]||[]).forEach(fn=>fn(copy(payload??null))),
    lang:()=>stage.options.lang==='auto'?'pt':stage.options.lang,
    state:()=>({sessions:stage.options.show_sessions?stage.sessions:[],agg:'idle',lang_resolved:stage.lang(),clock_24h:config.clock24??true}),
    current:()=>stage.readings||data.scenes[stage.scene].readings,
    show(scene){stage.scene=scene;for(const [id,snapshot] of Object.entries(stage.current()))stage.emit('reading',{id,snapshot})}
  };
  const commands={
    get_pill:()=>({options:stage.options,edge:stage.edge,glyphs:data.glyphs,state:stage.state(),readings:stage.current()}),
    get_settings:()=>({options:stage.options,langResolved:stage.lang(),glyphs:data.glyphs,
      providers:Object.entries(stage.current()).map(([id,r])=>({id,status:r.status,note:r.note||'',left:stage.readings?null:left(stage.scene)[id]})),
      autostart:stage.autostart,hooks:stage.hooks,version:data.version,demo:stage.demo,dataDir:'C:\\Users\\voce\\AppData\\Roaming\\limites-das-ias'}),
    set_option({name,value}){
      stage.options[name]=value;
      stage.emit('options',stage.options);
      stage.emit('state',stage.state());
      return stage.options;
    },
    tray_preview:({mode,providers})=>data.scenes[stage.scene].icons[mode+':'+providers.join()]??null,
    set_autostart:({on})=>stage.autostart=on,
    set_hooks:({on})=>stage.hooks=on?'on':'off'
  };
  window.ponte={
    ouvir:(name,fn)=>{(listeners[name]??=[]).push(fn)},
    pedir:async(name,args={})=>{
      stage.calls.push([name,copy(args)]);
      if(stage.fail[name])throw new Error(stage.fail[name]);
      return copy(commands[name]?.(copy(args))??null);
    }
  };
}

// Relógio na mão: o tempo só anda com relogio.avancar(ms), então cada quadro sai igual em qualquer computador.
function handClock(start){
  let time=0, counter=0;
  const frames=new Map(), timers=new Map(), RealDate=Date;
  window.Date=class extends RealDate{constructor(...args){super(...(args.length?args:[start+time]))}static now(){return start+time}};
  performance.now=()=>time;
  window.requestAnimationFrame=fn=>{frames.set(++counter,fn);return counter};
  window.cancelAnimationFrame=id=>frames.delete(id);
  window.setTimeout=(fn,ms=0,...args)=>{timers.set(++counter,{at:time+ms,fn:()=>fn(...args)});return counter};
  window.setInterval=(fn,ms=0,...args)=>{timers.set(++counter,{at:time+ms,every:Math.max(1,ms),fn:()=>fn(...args)});return counter};
  window.clearTimeout=window.clearInterval=id=>timers.delete(id);
  window.relogio={
    avancar(ms){
      const end=time+ms;
      for(;;){
        const [id,next]=[...timers].filter(([,t])=>t.at<=end).sort((a,b)=>a[1].at-b[1].at)[0]||[];
        if(!next)break;
        time=Math.max(time,next.at);
        if(next.every)next.at+=next.every;else timers.delete(id);
        next.fn();
      }
      time=end;
      const due=[...frames.values()];
      frames.clear();
      for(const fn of due)fn(time);
      for(const animation of document.getAnimations()){  // transições do CSS andam junto
        animation.pause();
        animation.currentTime=(animation.currentTime||0)+ms;
        if(animation.currentTime>=animation.effect.getComputedTiming().endTime)animation.finish();
      }
    }
  };
}
export const bridgeScript=(data,config={})=>`(${fakeBridge})(${JSON.stringify(data)},${JSON.stringify(config)})`;
export const clockScript=(start=NOW)=>`(${handClock})(${start})`;
