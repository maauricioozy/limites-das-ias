// Janela de ajustes. Cada escolha vale na hora: a página pede ao programa e se redesenha com a resposta.
const TABS=['look','panel','tray','privacy','about'];
const TOOLS={claude:'Claude',codex:'Codex',antigravity:'Antigravity'};
const main=document.querySelector('main'), nav=document.querySelector('nav'), toast=document.getElementById('toast');
let data, tab='look', sizeTimer=0, builtFor='';

const ask=(cmd,args)=>window.ponte.pedir(cmd,args);
function esc(text){const d=document.createElement('div');d.textContent=text??'';return d.innerHTML.replace(/"/g,'&quot;')}
const $=selector=>main.querySelector(selector);

function fail(error){
  const key='fail.'+error.message;
  toast.textContent=T(key in liTexts.pt?key:'fail.other');
  toast.classList.add('show');
  clearTimeout(fail.timer);
  fail.timer=setTimeout(()=>toast.classList.remove('show'),7000);
}
const set=(name,value)=>ask('set_option',{name,value}).catch(error=>{fail(error);paint()});

// ---------------- Peças ----------------

const text=(title,why='')=>'<div class="text"><b>'+T(title)+'</b>'+(why?'<small>'+T(why)+'</small>':'')+'</div>';
const row=(title,why,control)=>'<label class="row">'+text(title,why)+control+'</label>';
const toggle=(name,extra='')=>'<input type="checkbox" role="switch" class="switch" data-switch="'+name+'"'+extra+'>';
const choices=(name,values,prefix)=>'<div class="choices" role="group" data-choice="'+name+'">'+
  values.map(v=>'<button type="button" data-value="'+v+'">'+T(prefix+v)+'</button>').join('')+'</div>';
const mark=id=>'<span class="mark" data-p="'+id+'" aria-hidden="true">'+(data.glyphs[id]||'')+'</span>';
const button=(action,label)=>'<button type="button" class="button" data-action="'+action+'">'+T(label)+'</button>';
const tools=(list,states)=>Object.keys(TOOLS).map(id=>'<label class="row sub">'+mark(id)+'<div class="text"><b>'+TOOLS[id]+'</b></div>'+
  (states?'<span class="state" data-state="'+id+'"></span>':'')+toggle(list+':'+id)+'</label>').join('');
const logo=()=>document.querySelector('.logo').outerHTML;

const sections={
  look:()=>'<p class="lead">'+T('look.lead')+'</p><div class="block"><label class="row">'+text('look.size','look.size-why')+
    '<span class="size"><input id="size" type="range" min="40" max="100" step="5"><output for="size"></output></span></label></div>'+
    '<div id="theme-modes" role="group" aria-label="'+T('pill.theme-group')+'">'+liThemes.options(liLang,true)+'</div>',

  panel:()=>'<div class="block">'+row('panel.show','panel.show-why',toggle('pill_visible'))+
    '<div class="row">'+text('panel.tools','panel.tools-why')+'</div>'+tools('pill_providers',true)+'</div>'+
    '<div class="block"><div class="row">'+text('panel.ag','panel.ag-why')+'</div>'+
    '<div class="row sub">'+text('panel.ag-limit')+choices('antigravity_limit',['automatic','weekly','5h'],'ag.')+'</div>'+
    '<div class="row sub">'+text('panel.ag-model')+choices('antigravity_model',['gemini','3p'],'ag.')+'</div></div>'+
    '<div class="block">'+row('panel.sessions','panel.sessions-why',toggle('show_sessions'))+'</div>'+
    '<div class="block"><div class="row">'+text('panel.place','panel.place-why')+button('reset_position','panel.reset')+'</div>'+
    row('panel.start','panel.start-why',toggle('autostart'))+
    '<label class="row">'+text('panel.lang','panel.lang-why')+'<select id="lang"><option value="auto">'+T('lang.auto')+'</option><option value="pt">Português</option><option value="en">English</option></select></label></div>',

  tray:()=>'<div class="block">'+row('tray.show','tray.show-why',toggle('tray_visible'))+'</div>'+
    '<div class="block" data-tray><div class="row">'+text('tray.draw','tray.draw-why')+'</div><div class="formats" role="group" aria-label="'+T('tray.draw')+'">'+
    ['numbers','bars','off'].map(mode=>'<button type="button" data-mode="'+mode+'"><span class="shot"></span><b>'+T('tray.'+mode)+'</b><small>'+T('tray.'+mode+'-why')+'</small></button>').join('')+
    '</div></div><div class="block" data-tray><div class="row">'+text('tray.tools','tray.tools-why')+'</div>'+tools('tray_providers')+'</div>',

  privacy:()=>'<p class="lead">'+T('privacy.lead')+'</p><div class="block">'+
    Object.keys(TOOLS).map(id=>'<div class="row">'+mark(id)+'<div class="text"><b>'+TOOLS[id]+'</b><small>'+T('privacy.'+id)+'</small></div></div>').join('')+
    '</div><p class="lead">'+T('privacy.never')+'</p>'+
    '<div class="block"><label class="row"><div class="text"><b>'+T('privacy.hooks')+'</b><small>'+T('privacy.hooks-why')+'</small><small id="outdated" hidden>'+T('hooks.outdated')+'</small></div>'+toggle('hooks')+'</label></div>'+
    '<div class="block"><div class="row"><div class="text"><b>'+T('privacy.folder')+'</b><small>'+T('privacy.folder-why')+'</small><small>'+esc(data.dataDir)+'</small></div>'+button('open_data_dir','privacy.open')+'</div></div>',

  about:()=>'<div class="block"><div class="about">'+logo()+'<div><b>Limites das IAs</b><small>'+T('about.what')+'</small><small>'+T('about.version',{n:data.version})+'</small></div></div>'+
    '<div class="row"><div class="text"><b>'+T('about.based')+'</b><small>'+T('about.credits')+'</small><div class="links">'+
    [['projeto',T('about.project')],['codenotch','Codenotch'],['codenotch-windows','codenotch-windows']].map(([id,label])=>'<button type="button" class="button" data-link="'+id+'">'+label+'</button>').join('')+
    '</div></div></div><div class="row"><div class="text"><small>'+T('about.marks')+'</small></div></div></div>'
};

// ---------------- Desenho ----------------

// O texto só é refeito quando o idioma muda. O resto atualiza os controles que já estão na tela.
function build(){
  setLang(data.langResolved);
  document.title=T('title');
  nav.setAttribute('aria-label',T('tabs'));
  nav.innerHTML=TABS.map(id=>'<button type="button" role="tab" id="tab-'+id+'" aria-controls="'+id+'">'+T('tab.'+id)+'</button>').join('');
  main.innerHTML='<p class="banner"><b>'+T('demo.title')+'.</b> '+T('demo.text')+'</p>'+
    TABS.map(id=>'<section id="'+id+'" role="tabpanel" aria-labelledby="tab-'+id+'">'+sections[id]()+'</section>').join('');
  builtFor=data.langResolved;
}
function openTab(id){
  tab=id;
  for(const b of nav.children){
    b.setAttribute('aria-selected',String(b.id==='tab-'+id));
    b.tabIndex=b.id==='tab-'+id?0:-1;
  }
  for(const name of TABS)document.getElementById(name).hidden=name!==id;
  main.scrollTop=0;
}
const stateText=({status,note,left})=>left!==null?T('percent.left',{n:left}):
  T('state.'+(status==='absent'?'absent':status==='needsAuth'?'login':note==='install'?'install':'none'));

function paint(){
  if(builtFor!==data.langResolved){build();openTab(tab)}
  const o=data.options;
  const values={pill_visible:o.pill_visible,tray_visible:o.tray_visible,show_sessions:o.show_sessions,
    autostart:data.autostart,hooks:data.hooks!=='off'};
  // Lista vazia significa todas as que forem encontradas.
  for(const id of Object.keys(TOOLS)){
    values['pill_providers:'+id]=!o.pill_providers.length||o.pill_providers.includes(id);
    values['tray_providers:'+id]=o.tray_providers.includes(id);
  }
  for(const input of main.querySelectorAll('[data-switch]'))input.checked=values[input.dataset.switch];
  for(const group of main.querySelectorAll('[data-choice]'))for(const b of group.children)b.setAttribute('aria-pressed',String(b.dataset.value===o[group.dataset.choice]));
  for(const b of main.querySelectorAll('.mode')){const on=b.dataset.theme===o.theme;b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on))}
  for(const p of data.providers){const el=$('[data-state='+p.id+']');if(el)el.textContent=stateText(p)}
  $('#lang').value=o.lang;
  $('#outdated').hidden=data.hooks!=='outdated';
  main.querySelector('.banner').hidden=!data.demo;
  if(!sizeTimer){$('#size').value=Math.round(o.scale*100);$('.size output').textContent=$('#size').value+'%'}
  for(const block of main.querySelectorAll('[data-tray]'))block.inert=!o.tray_visible;
  paintTray();
}
async function paintTray(){
  const o=data.options, icons={};
  await Promise.all(['numbers','bars'].map(async mode=>{icons[mode]=await ask('tray_preview',{mode,providers:o.tray_providers}).catch(()=>null)}));
  const picture=(mode,name)=>icons[mode]?'<img alt="" class="'+name+'" src="'+icons[mode]+'">':logo().replace('"logo"','"'+name+'"');
  for(const b of main.querySelectorAll('[data-mode]')){
    b.setAttribute('aria-pressed',String(b.dataset.mode===o.tray_mode));
    b.querySelector('.shot').innerHTML=picture(b.dataset.mode,'large')+picture(b.dataset.mode,'real');
  }
}
async function reload(){
  data=await ask('get_settings');
  paint();
}

// ---------------- Escolhas ----------------

nav.addEventListener('click',e=>{const b=e.target.closest('button');if(b)openTab(b.id.slice(4))});
nav.addEventListener('keydown',e=>{
  const step={ArrowRight:1,ArrowLeft:-1}[e.key];
  if(!step)return;
  openTab(TABS[(TABS.indexOf(tab)+step+TABS.length)%TABS.length]);
  document.getElementById('tab-'+tab).focus();
});
main.addEventListener('click',e=>{
  const b=e.target.closest('button');
  if(!b)return;
  const d=b.dataset;
  if(d.theme)set('theme',d.theme);
  else if(d.mode)set('tray_mode',d.mode);
  else if(d.value)set(b.parentElement.dataset.choice,d.value);
  else if(d.link)ask('open_link',{id:d.link}).catch(fail);
  else if(d.action)ask(d.action).catch(fail);
});
main.addEventListener('change',async e=>{
  const input=e.target, name=input.dataset.switch;
  if(input.id==='lang')set('lang',input.value).then(reload);
  if(!name)return;
  const [list,id]=name.split(':');
  if(id){
    const chosen=Object.keys(TOOLS).filter(tool=>$('[data-switch="'+list+':'+tool+'"]').checked);
    set(list,chosen);
  }else if(name==='autostart'||name==='hooks'){
    // Mexem fora da pasta do app e podem demorar: o controle espera a resposta e mostra o que ficou valendo.
    input.setAttribute('aria-busy','true');
    input.disabled=true;
    const done=await ask('set_'+name,{on:input.checked}).catch(error=>{fail(error);return null});
    if(done!==null)data[name]=done;
    input.disabled=false;
    input.removeAttribute('aria-busy');
    paint();
  }else set(name,input.checked);
});
main.addEventListener('input',e=>{
  if(e.target.id!=='size')return;
  $('.size output').textContent=e.target.value+'%';
  clearTimeout(sizeTimer);
  sizeTimer=setTimeout(()=>{sizeTimer=0;set('scale',e.target.value/100)},120);
});

ponte.ouvir('options',options=>{data.options=options;paint()});
ponte.ouvir('state',state=>{if(state.lang_resolved!==data.langResolved)reload()});
ponte.ouvir('reading',()=>{clearTimeout(reload.timer);reload.timer=setTimeout(reload,150)});
ponte.ouvir('shown',reload);
addEventListener('error',e=>ask('log_js',{msg:e.message+' em '+(e.filename||'').split('/').pop()+':'+e.lineno}).catch(()=>{}));

reload().then(()=>ask('page_ready',{page:'ajustes',info:main.querySelectorAll('.mode').length+' visuais'}));
