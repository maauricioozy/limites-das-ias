// A pílula na borda da tela, o cartão que abre com o ponteiro e o menu do botão direito.
// Os números chegam do programa em Python por window.ponte (pedir e ouvir).
const root=document.documentElement;
const [pill,card,low,noticeBox]=['pill','card','low','notice'].map(id=>document.getElementById(id));
const NAMES={claude:'Claude',codex:'Codex',antigravity:'Antigravity'};
const MAX_AGE=15*60_000;  // leitura mais velha que isso não é mostrada como atual
const LOW_LEFT=20;        // a partir daqui o painel avisa que o saldo está acabando
const SESSION_ROWS=5;

let options={theme:'mare',scale:1,pill_providers:[],antigravity_limit:'automatic',antigravity_model:'gemini'};
let liTheme='mare', edge='right', glyphs={}, readings={}, state={sessions:[],clock_24h:true};
let hoverId='claude', menuOpen=false, press=null, dragging=false, scaleDragging=false, hideTimer=0, saveTimer=0;

const ask=(cmd,args)=>window.ponte.pedir(cmd,args);
const tell=(cmd,args)=>ask(cmd,args).catch(()=>{});  // recado sem resposta
const across=()=>edge==='top'||edge==='bottom';
const isMoon=()=>liTheme==='luar';
const isOpen=()=>card.classList.contains('show');
function esc(text){const d=document.createElement('div');d.textContent=text??'';return d.innerHTML}

// ---------------- Qual janela vira o número da pílula ----------------
// A mesma regra de ring_window, em config_store.py, que desenha o ícone da bandeja.

const tightest=ws=>ws.reduce((a,b)=>!a||b.used>a.used||(b.used===a.used&&b.id<a.id)?b:a,null);
function family(w){const id=w.id.toLowerCase();return id.startsWith('gemini')?'gemini':/^(3p|claude)/.test(id)?'3p':''}
const isWeek=w=>/weekly/i.test(w.id+' '+w.label);
const isHours=w=>/5h|5-hour|five[ -]hour|hourly|session/i.test(w.id+' '+w.label);

function headline(windows,id){
  if(id==='claude'){
    const weekly=windows.filter(w=>w.id.startsWith('weekly'));
    return weekly.some(w=>w.id==='weekly_all')?tightest(weekly):windows.find(w=>w.id==='session')||null;
  }
  if(id==='codex')return tightest(windows.filter(isWeek))||windows[0]||null;
  const own=windows.filter(w=>family(w)===options.antigravity_model), lanes=own.length?own:windows;
  const wanted=options.antigravity_limit==='5h'?isHours:isWeek;
  return tightest(lanes.filter(wanted))||tightest(lanes.filter(w=>w.used<1))||tightest(lanes)||lanes[0]||null;
}

function providers(){
  const found=Object.keys(NAMES).map(id=>({id,name:NAMES[id],reading:readings[id]||{status:'',windows:[],note:''}}))
    .filter(p=>p.reading.status!=='absent');
  const picked=found.filter(p=>options.pill_providers.includes(p.id));
  if(picked.length)return picked;
  return found.length?found:[{id:'claude',name:NAMES.claude,reading:{status:'error',windows:[],note:'install'}}];
}

// ---------------- O que dizer de cada leitura ----------------

const left=w=>Math.min(1,Math.max(0,1-w.used));
const leftPct=w=>Math.round(left(w)*100);
function percentText(w){
  const n=left(w)*100;
  if(n<=0||n>=1)return String(Math.round(n));
  return (n<.1?'<0.1':n.toFixed(1)).replace('.',liLang==='pt'?',':'.');
}

// Número velho, vencido ou com falha nunca aparece como se fosse atual: no lugar dele vem o motivo.
function viewOf(p){
  const r=p.reading, now=Date.now(), note=r.note||'';
  const warn=(icon,key)=>{
    const [short,title,message]=T('warn.'+key,{app:p.id==='claude'?'Claude Code':p.name});
    return {warn:key,icon,short,title,message};
  };
  if(r.status==='needsAuth')return warn('lock','login');
  if(r.status!=='ok'){
    if(note==='install')return warn('get','install-'+p.id);
    if(note==='update')return warn('get','update');
    if(note==='no-plan')return warn('off','no-plan');
    if(note==='timeout')return warn('clock','late');
    if(note==='network')return warn('off','offline');
    if(r.status==='backoff'||r.backoff_until>now)return warn('clock','paused');
    if(!r.status||r.status==='none'||note==='waiting')return warn('clock','waiting');
    return warn('clock','failed');
  }
  if(!r.fetched_at||now-r.fetched_at>=MAX_AGE)return warn('clock','waiting');
  const credit=p.id==='codex'?r.credits:null;
  if(credit?.resets_at&&credit.resets_at<=now)return warn('clock','waiting');
  if(credit&&(credit.active||!r.windows.length))return {credit};
  const main=headline(r.windows,p.id);
  const current=w=>w&&Number.isFinite(w.used)&&(!w.resets_at||w.resets_at>now);
  if(!current(main))return warn('clock','waiting');
  const others=r.windows.filter(w=>w!==main&&current(w)&&(w.group||null)===(main.group||null));
  // O número é o da semana, mas o aviso vale para qualquer limite que pare a ferramenta, como o de 5 horas
  const least=tightest([main,...others]);
  return {main,others,left:left(main),low:leftPct(least)<=LOW_LEFT,empty:left(least)===0};
}

function daysBetween(from,to){
  const day=ms=>{const d=new Date(ms);return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())};
  return Math.round((day(to)-day(from))/86_400_000);
}
function deadline(ms){
  if(!ms)return '';
  const now=Date.now(), days=daysBetween(now,ms), minutes=Math.max(1,Math.ceil((ms-now)/60_000));
  if(days>0)return T('unit.day',{n:days});
  return minutes>=60?T('unit.hour',{n:Math.floor(minutes/60)}):T('unit.minute',{n:minutes});
}
function timeText(ms,renews=false){
  if(!ms)return T(renews?'time.unknown':'time.never');
  const d=new Date(ms), two=n=>String(n).padStart(2,'0'), dated=renews||daysBetween(Date.now(),ms)!==0;
  if(liLang==='pt'){
    const hour=two(d.getHours())+'h'+(renews&&!d.getMinutes()?'':two(d.getMinutes()));
    return (dated?two(d.getDate())+'/'+two(d.getMonth()+1)+' às ':'')+hour;
  }
  const hour=d.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit',hourCycle:state.clock_24h?'h23':'h12'});
  return (dated?d.toLocaleDateString('en-US',{month:'short',day:'numeric'})+', ':'')+hour;
}
function windowLabel(w,id){
  if(w.id==='weekly_scoped')return w.model?T('window.model-week',{model:w.model}):T('window.model');
  if(isWeek(w))return T(id==='antigravity'?(family(w)==='3p'?'window.3p-week':'window.gemini-week'):'window.week');
  return isHours(w)?T('window.hours'):w.label;
}

// ---------------- Peças do desenho ----------------

const ICONS={
  coins:'<ellipse cx="9" cy="6" rx="7" ry="3"/><path d="M2 6v4c0 1.6 3 3 7 3M2 10v4c0 1.6 3 3 6 3M16 6v3"/><ellipse cx="16" cy="14" rx="6" ry="3"/><path d="M10 14v4c0 4 12 4 12 0v-4"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="4"/><path d="M8 3v4m8-4v4M3 10h18m-13 5h2"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  again:'<path d="M20 12a8 8 0 1 1-2.4-5.7M20 3v4.5h-4.5"/>',
  get:'<path d="M12 4v11m-4.5-4.5L12 15l4.5-4.5M5 20h14"/>',
  lock:'<rect x="4" y="10" width="16" height="11" rx="3"/><path d="M7.5 10V7a4.5 4.5 0 0 1 9 0v3M12 14v3"/>',
  off:'<path d="m3 3 18 18M5 6a12 12 0 0 0-3 2m20 0a15 15 0 0 0-12-4M5 12a10 10 0 0 1 4-2m5 0a12 12 0 0 1 5 2M8 16a7 7 0 0 1 7-1M12 20h.1"/>',
  sliders:'<path d="M4 7h9m5 0h2M4 17h3m5 0h8"/><circle cx="15.5" cy="7" r="2.5"/><circle cx="9.5" cy="17" r="2.5"/>'
};
const icon=id=>'<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round" fill="none" aria-hidden="true">'+ICONS[id]+'</svg>';
const brand=p=>'<span class="li-brand" aria-hidden="true"><span class="mark">'+(glyphs[p.id]||'')+'</span></span>';
const infoRow=(id,label,text)=>'<div><dt>'+icon(id)+esc(label)+'</dt><dd>'+esc(text)+'</dd></div>';

// O estojo do Luar acompanha a sequência de luas nas quatro bordas.
function moonCase(count){
  const h=76+71*(count-1);
  let path='M38 0';
  for(let i=0;i<count-1;i++)path+=`A38 38 0 0 1 68.05 ${61.26+71*i}A20 20 0 0 0 68.05 ${85.74+71*i}`;
  path+='A38 38 0 0 1 38 '+h;
  for(let i=count-2;i>=0;i--)path+=`A38 38 0 0 1 7.95 ${85.74+71*i}A20 20 0 0 0 7.95 ${61.26+71*i}`;
  path+='A38 38 0 0 1 38 0Z';
  const [box,turn]=across()?[h+' 76',`translate(${h} 0) rotate(90)`]:['76 '+h,''];
  return `<svg class="li-moon-case" aria-hidden="true" viewBox="0 0 ${box}">
    <defs><linearGradient id="li-case" x2="1" y2="1"><stop stop-color="#34324a"/><stop offset=".34" stop-color="#1b1a29"/><stop offset="1" stop-color="#0e0d17"/></linearGradient></defs>
    <path fill="url(#li-case)" transform="${turn}" d="${path}"/></svg>`;
}
// A elipse divide a lua na proporção da cota. As duas faces mantêm o contraste.
function moonLight(id,k,contents){
  if(k<=0)return '';
  const d=`M.5 0A.5 .5 0 0 0 .5 1A${(Math.abs(2*k-1)/2).toFixed(6)} .5 0 0 ${k>.5?0:1} .5 0Z`;
  const clip=k>=1?'':`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><clipPath id="${id}" clipPathUnits="objectBoundingBox"><path d="${d}"/></clipPath></defs></svg>`;
  const style=clip?'clip-path:url(#'+id+')':'';
  return clip+(contents?`<span class="li-moon-face lit" style="${style}" aria-hidden="true">${contents}</span>`:`<i style="${style}"></i>`);
}
// Perto da passagem da sombra, o texto se desloca um pouco para continuar legível: [% que resta, ícone, número]
const MOON_SHIFT=[[0,0,0],[13,0,0],[26,6,6.7],[32,5,6],[50,0,5.3],[68,-5,-5],[78,-4,-5],[90,0,0],[100,0,0]];
function moon(cell,p,k,contents){
  const n=Math.max(1,MOON_SHIFT.findIndex(row=>row[0]>=100*k)), a=MOON_SHIFT[n-1], b=MOON_SHIFT[n];
  const f=(100*k-a[0])/(b[0]-a[0]), shift=j=>(a[j]*(1-f)+b[j]*f).toFixed(1)+'px';
  cell.style.setProperty('--top-dx',shift(1));
  cell.style.setProperty('--num-dx',shift(2));
  return '<span class="li-moon-face">'+contents+'</span>'+moonLight('li-lit-'+p.id,k,contents);
}

// ---------------- Créditos do Codex, quando a cota do plano acaba ----------------

function creditText(n,compact=false){
  if(!Number.isFinite(n))return T('credit.none');
  const locale=liLang==='pt'?'pt-BR':'en-US';
  if(n>0&&n<.01)return '<'+(.01).toLocaleString(locale);
  if(compact&&n>=999.5)return n.toLocaleString(locale,{notation:'compact',maximumFractionDigits:n<99_950?1:0});
  return n.toLocaleString(locale,{maximumFractionDigits:compact?(n<10?2:n<100?1:0):2});
}
const creditBalance=c=>c.unlimited?T('credit.unlimited'):Number.isFinite(c.balance)?creditText(c.balance)+' cr':T('credit.unavailable');
const creditUsed=c=>c.active&&Number.isFinite(c.spent);

function creditFace(p,c){
  const n=creditUsed(c)?c.spent:c.balance, amount=c.unlimited&&!creditUsed(c)?'∞':Number.isFinite(n)?creditText(n,true):'···';
  const label=creditUsed(c)?'credit.used-short':c.unlimited||Number.isFinite(n)?'credit.balance-short':'credit.none-short';
  const size=[23,23,23,21,19,17,14,12,11][Math.min(8,amount.length)];
  return '<div class="li-cr-face"><span>'+brand(p)+'cr</span><b style="font-size:'+size+'px">'+esc(amount)+'</b><small>'+T(label)+'</small></div>';
}
function creditPanel(c){
  const used=creditUsed(c), known=Number.isFinite(c.balance);
  const value=used?creditText(c.spent):c.unlimited?T('credit.unlimited'):creditText(c.balance);
  const detail=used?T('credit.since',{t:timeText(c.since)}):c.unlimited?T('credit.no-limit'):
    T(!c.active?'credit.no-plan':known?'credit.wait-date':'credit.wait-balance');
  return '<div class="li-cr-panel">'+icon('coins')+'<span>'+T(used?'credit.used':'credit.balance')+'</span>'+
    '<b'+(value.length>11?' style="font-size:17px"':'')+'>'+esc(value)+(used||known&&!c.unlimited?' <small>cr</small>':'')+'</b><em>'+esc(detail)+'</em></div><dl>'+
    (used?infoRow('coins',T('row.balance'),creditBalance(c)):'')+
    (c.resets_at?infoRow('calendar',T('row.plan-renews'),timeText(c.resets_at,true)):'');
}

// ---------------- Pílula ----------------

function drawCell(cell,p){
  const v=viewOf(p), days=v.main?deadline(v.main.resets_at):'';
  const key=[liLang,v.credit?'cr'+JSON.stringify(v.credit):v.warn||[v.main.used,days,v.main.resets_at,v.low].join()].join();
  if(cell.dataset.reading===key)return;
  cell.dataset.reading=key;
  cell.classList.toggle('warn',!!v.warn);
  cell.toggleAttribute('data-low',!!v.low);
  let name;
  if(v.credit){
    cell.innerHTML=creditFace(p,v.credit);
    name=creditUsed(v.credit)?T('credit.aria-used',{app:p.name,n:creditText(v.credit.spent),t:timeText(v.credit.since),b:creditBalance(v.credit)}):
      T('credit.aria',{app:p.name,b:creditBalance(v.credit)});
  }else if(v.warn){
    cell.innerHTML=brand(p)+'<span class="li-action">'+icon(v.icon)+esc(v.short)+'</span>';
    name=p.name+', '+v.title;
  }else{
    const n=percentText(v.main), mark=liTheme==='emblema'?liThemes.plate(brand(p)):brand(p);
    const contents='<span class="li-top">'+mark+'<span class="li-days">'+days+'</span></span>'+
      '<span class="li-value'+(n.length>3?' long':n.length===3?' three':'')+'">'+esc(n)+'<small>%</small></span>';
    cell.innerHTML=isMoon()?moon(cell,p,v.left,contents):liTide.canvas+contents;
    name=T('aria.left',{app:p.name,n})+(v.low?T('aria.low'):'')+(v.main.resets_at?T('aria.renews',{t:timeText(v.main.resets_at,true)}):'');
  }
  cell.setAttribute('aria-label',name);
  liTide.bind(cell,p.id,v.main?v.left:0);
}

function drawPill(){
  const list=providers();
  // As células só são recriadas quando a composição muda: trocar o elemento sob o ponteiro cortaria a animação.
  const shape=[liTheme,across()?'h':'v',...list.map(p=>p.id+(glyphs[p.id]?'+':''))].join();
  if(pill.dataset.shape!==shape){
    liTide.settle();
    pill.innerHTML=(isMoon()?moonCase(list.length):'')+list.map(p=>'<div class="cell li-unit" role="group" data-p="'+p.id+'"></div>').join('');
    pill.dataset.shape=shape;
  }
  for(const p of list)drawCell(pill.querySelector('[data-p='+p.id+']'),p);
  if(!list.some(p=>p.id===hoverId))hoverId=list[0].id;
  markHover();
  placeLow();
  reportHot();
}
function markHover(){
  for(const cell of pill.querySelectorAll('.cell'))cell.classList.toggle('sobre',isOpen()&&!menuOpen&&cell.dataset.p===hoverId);
}
// O selo fica fora das células, na divisa com a tela, e por isso cabe em todos os visuais sem cobrir nada.
function placeLow(){
  low.innerHTML=[...pill.querySelectorAll('[data-low]')].map(cell=>{
    const r=cell.getBoundingClientRect(), size=Math.max(12,Math.round(16*options.scale)), inset=r.height*.16;
    const x=edge==='right'?r.left+1:edge==='left'?r.right-1:r.right-inset, y=edge==='top'?r.bottom-1:edge==='bottom'?r.top+1:r.top+inset;
    return `<i style="left:${x-size/2}px;top:${y-size/2}px;width:${size}px;height:${size}px;font-size:${size*.72}px;line-height:${size}px">!</i>`;
  }).join('');
}

// ---------------- Cartão ----------------

function sessionRows(p){
  const rows=p.id==='claude'?state.sessions.filter(s=>s.state!=='idle'):[];
  if(!rows.length)return '';
  const more=rows.length-SESSION_ROWS;
  return '<div class="c-sessions">'+rows.slice(0,SESSION_ROWS).map(s=>
    '<div class="s-row"><i class="s-dot '+esc(s.state)+'"></i><span class="s-t">'+esc(s.title)+'</span>'+(s.state==='attention'?'<em>'+T('session.waiting')+'</em>':'')+'</div>').join('')+
    (more>0?'<div class="s-more">'+T('session.more',{n:more})+'</div>':'')+'</div>';
}
function cardHtml(p,v){
  const plan=v.credit?.active;
  const flag=v.warn?'none':v.credit?(plan?'plan-empty':'credits'):v.empty?'empty':v.low?'low':'ok';
  let html='<header>'+brand(p)+'<strong>'+esc(p.name)+'</strong><span class="li-flag'+(v.warn||plan||v.low?' warn':'')+'">'+T('flag.'+flag)+'</span></header>';
  if(v.credit)html+=creditPanel(v.credit);
  else if(v.warn)html+='<div class="li-alert">'+icon(v.icon)+esc(v.title)+'</div><p class="li-help">'+esc(v.message)+'</p><dl>';
  else{
    const metric=w=>'<div class="li-line'+(leftPct(w)<=LOW_LEFT?' low':'')+'"><div class="li-metric"><span>'+esc(windowLabel(w,p.id))+
      (isHours(w)&&w.resets_at?' <small>'+T('window.renews',{t:deadline(w.resets_at)})+'</small>':'')+'</span><b>'+esc(percentText(w))+'%</b></div>'+
      '<span class="li-track" aria-hidden="true"><i style="width:'+100*left(w)+'%"></i></span></div>';
    html+='<div class="li-tank">'+(isMoon()?'<span class="li-moon-sample" aria-hidden="true">'+moonLight('li-sample',v.left,'')+'</span>':liTide.canvas)+
      '<span class="li-value">'+esc(percentText(v.main))+'<small>%</small></span><span class="li-label">'+esc(windowLabel(v.main,p.id))+'</span></div>'+
      v.others.map(metric).join('')+'<dl>'+
      (p.reading.credits?infoRow('coins',T('row.balance'),creditBalance(p.reading.credits)):'')+
      infoRow('calendar',T('row.renews'),timeText(v.main.resets_at,true));
  }
  if(!v.warn&&p.reading.early_resets>0)html+=infoRow('again',T('row.resets'),p.reading.early_resets);
  html+=infoRow('clock',T('row.read'),timeText(p.reading.fetched_at))+'</dl>';
  if(v.credit&&creditUsed(v.credit))html+='<p class="li-cr-note">'+T('credit.note')+'</p>';
  return html+sessionRows(p);
}
let shownHtml='';
function drawCard(){
  if(menuOpen){drawMenu();return}
  const p=providers().find(p=>p.id===hoverId);
  if(!p)return;
  const v=viewOf(p), html=cardHtml(p,v);
  card.className='li-detail'+(isOpen()?' show':'');
  card.dataset.p=p.id;
  if(shownHtml!==html||!card.querySelector('.li-flag')){card.innerHTML=html;shownHtml=html}
  liTide.bind(card,p.id,v.main?v.left:0,true);
  settleCard();
}
const picker=liThemes.picker(card,theme=>{
  setArt(theme);
  drawPill();
},value=>ask('set_option',{name:'theme',value}),()=>notice(T('error.save')));
function drawMenu(){
  if(!card.querySelector('.li-themes')||card.dataset.lang!==liLang){
    card.className=isOpen()?'show':'';
    delete card.dataset.p;
    card.dataset.lang=liLang;
    card.innerHTML='<div class="c-head li-picker"><span class="c-title"></span><span class="li-name" role="status"></span><button type="button" class="c-link">'+icon('sliders')+T('pill.settings')+'</button></div>'+
      '<div class="li-hint" id="li-hint"><span></span><b></b><button class="li-toggle" type="button"></button></div>'+
      '<div class="li-themes" role="group" aria-describedby="li-hint" aria-label="'+T('pill.theme-group')+'">'+liThemes.options(liLang)+'</div>'+
      '<label class="li-size-label" for="size">'+T('pill.size')+'</label>'+
      '<div class="c-scale"><input id="size" type="range" min="40" max="100" step="5"><output for="size"></output></div>';
    shownHtml='';
    card.querySelector('.c-link').addEventListener('click',()=>{hideCard();tell('open_settings')});
    const size=card.querySelector('#size');
    size.addEventListener('input',()=>resize(size.value/100));
    size.addEventListener('pointerdown',()=>{scaleDragging=true});
  }
  picker.mount(card.querySelector('.li-themes'),{
    title:T('pill.theme'),preview:T('pill.preview'),hint:T('pill.hover'),apply:T('pill.choose'),
    all:T('pill.all'),categories:T('pill.categories')
  });
  showSize();
  settleCard();
}
function showSize(){
  const size=card.querySelector('#size');
  if(!size)return;
  size.value=Math.round(options.scale*100);
  card.querySelector('output').textContent=size.value+'%';
}

// O cartão acompanha a pílula, sempre dentro da janela. Durante o ajuste de tamanho ele fica parado,
// senão o controle fugiria do ponteiro.
function placeCard(){
  if(scaleDragging)return;
  const r=pill.getBoundingClientRect(), w=card.offsetWidth, h=card.offsetHeight;
  // Reserva espaço para o visual mais largo e o mais alto. A grade não foge do ponteiro.
  const zoom=options.scale/.8, side=Math.round((8+80)*zoom)+12, end=Math.round((8+88)*zoom)+6;
  const fit=(v,size,limit)=>Math.max(8,Math.min(Math.round(v),limit-size-8));
  if(across()){
    card.style.right='';
    card.style.left=fit(r.left+r.width/2-w/2,w,innerWidth)+'px';
    const top=menuOpen?(edge==='top'?end:innerHeight-end-h):edge==='top'?r.bottom+10:r.top-h-10;
    card.style.top=fit(top,h,innerHeight)+'px';
    return;
  }
  card.style.left=edge==='left'?(menuOpen?side:Math.round(r.right+12))+'px':'';
  card.style.right=edge==='left'?'':(menuOpen?side:Math.round(innerWidth-r.left+12))+'px';
  card.style.top=fit(r.top+r.height/2-h/2,h,innerHeight)+'px';
}
function settleCard(){placeCard();requestAnimationFrame(reportHot)}  // espera o novo conteúdo ganhar tamanho
function showCard(){clearTimeout(hideTimer);card.classList.add('show');drawCard();markHover()}
function hideCard(){
  clearTimeout(hideTimer);
  liTide.leave();
  card.classList.remove('show');
  menuOpen=scaleDragging=false;
  picker.close();
  markHover();
  reportHot();
}
card.addEventListener('transitionend',e=>{if(e.target===card&&e.propertyName==='transform'&&isOpen())reportHot()});

// O programa só deixa clicar nestas áreas; no resto da janela, o clique vai para o que está embaixo.
function reportHot(){
  const area=el=>{const r=el.getBoundingClientRect(),k=devicePixelRatio||1;return [r.left*k,r.top*k,r.width*k,r.height*k]};
  tell('set_hot',{rects:isOpen()?[area(pill),area(card)]:[area(pill)],expanded:isOpen()});
}

// ---------------- Tamanho, borda e escala do monitor ----------------

function resize(scale){
  options.scale=scale;
  pill.style.zoom=scale/.8;  // na escala de 80%, a coluna do Maré mede 70 px
  showSize();
  placeLow();
  if(isOpen())settleCard();else reportHot();
  if(!scaleDragging)return;
  clearTimeout(saveTimer);
  saveTimer=setTimeout(()=>save('scale',scale),150);
}
function applyEdge(value){
  edge=['left','top','bottom'].includes(value)?value:'right';
  for(const name of ['left','top','bottom'])root.classList.toggle('edge-'+name,edge===name);
  fitZoom();
  drawPill();
  if(isOpen())settleCard();
}
// A janela tem 384 px de largura nas laterais e 760 em cima e embaixo. Se a página medir outra coisa,
// o zoom traz o desenho de volta ao tamanho certo.
function fitZoom(){
  const z=innerWidth/(across()?760:384);
  root.style.zoom=Math.abs(z-1)>.02?z:'';
}
function screenChanged(){
  fitZoom();
  tell('report_dpr',{dpr:devicePixelRatio||1});
  placeLow();
  if(isOpen())settleCard();else reportHot();
}
let screenTimer=0;
addEventListener('resize',()=>{clearTimeout(screenTimer);screenTimer=setTimeout(screenChanged,120)});
(function watchScale(){
  matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener('change',()=>{screenChanged();watchScale()},{once:true});
})();

// ---------------- Ponteiro ----------------

const inside=(x,y,r,pad=0)=>x>=r.left-pad&&y>=r.top-pad&&x<r.right+pad&&y<r.bottom+pad;
function cellAt(x,y){
  return [...pill.querySelectorAll('.cell')].find(cell=>inside(x,y,cell.getBoundingClientRect(),2.5*options.scale))?.dataset.p;
}
// O caminho entre a pílula e o cartão também conta, para ele não fechar no meio da passagem.
function overPanel(x,y){
  const p=pill.getBoundingClientRect();
  if(inside(x,y,p,4))return true;
  if(!isOpen())return false;
  const c=card.getBoundingClientRect();
  return inside(x,y,c,4)||inside(x,y,{left:Math.min(p.left,c.left),top:Math.min(p.top,c.top),right:Math.max(p.right,c.right),bottom:Math.max(p.bottom,c.bottom)});
}
const hideSoon=()=>{clearTimeout(hideTimer);hideTimer=setTimeout(hideCard,250)};

document.addEventListener('mousemove',e=>{
  if(dragging)return;
  if(press&&Math.hypot(e.clientX-press.x,e.clientY-press.y)>4){
    dragging=true;
    hideCard();
    ask('drag_begin').catch(()=>{dragging=false});
    return;
  }
  if(!overPanel(e.clientX,e.clientY)){
    if(isOpen()&&!scaleDragging){liTide.leave();hideSoon()}
    return;
  }
  clearTimeout(hideTimer);
  const id=cellAt(e.clientX,e.clientY);
  if(id&&id!==hoverId&&!menuOpen){hoverId=id;if(isOpen()){drawCard();markHover()}}
  if(!isOpen())showCard();
  if(!isMoon())liTide.move(id,e.clientX,false,e.clientY);
});
document.addEventListener('mouseout',e=>{if(!e.relatedTarget&&isOpen()&&!scaleDragging)hideSoon()});
// Um clique leva à página de uso do serviço ou, quando falta o programa ou o login, à de instalação.
function openPage(id){
  const p=providers().find(p=>p.id===id), missing=p&&/^(install|login)/.test(viewOf(p).warn||'');
  tell('open_link',{id:missing&&id!=='antigravity'?'instalar-'+id:id});
}
pill.addEventListener('pointerdown',e=>{
  if(e.button!==0)return;
  const id=cellAt(e.clientX,e.clientY);
  press={x:e.clientX,y:e.clientY,id};
  if(!id||menuOpen)return;
  if(id!==hoverId||!isOpen()){hoverId=id;showCard()}
  if(!isMoon())liTide.move(id,e.clientX,true,e.clientY);
});
pill.addEventListener('contextmenu',e=>{e.preventDefault();liTide.leave();menuOpen=true;showCard()});
document.addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('pointerup',e=>{
  if(e.button!==0)return;
  if(press?.id&&!dragging&&!menuOpen)openPage(press.id);
  press=null;
  if(scaleDragging){scaleDragging=false;setTimeout(()=>{if(isOpen())settleCard()})}
});
document.addEventListener('pointercancel',()=>{press=null;scaleDragging=false});

// ---------------- Programa ----------------

function notice(text){
  noticeBox.textContent=text;
  noticeBox.classList.add('show');
  clearTimeout(notice.timer);
  notice.timer=setTimeout(()=>noticeBox.classList.remove('show'),6000);
}
const save=(name,value)=>ask('set_option',{name,value}).catch(()=>notice(T('error.save')));

function setArt(theme){
  liTheme=theme;
  root.classList.toggle('luar',isMoon());
  if(liThemes.custom(liTheme))root.dataset.art=liTheme;else delete root.dataset.art;
}
function applyOptions(next){
  const scale=scaleDragging?options.scale:next.scale;
  options={...next,scale};
  picker.select(next.theme);
  setArt(picker.current());
  pill.style.zoom=scale/.8;
  redraw();
}
function applyState(next){state=next;setLang(next.lang_resolved)}
function redraw(){drawPill();if(isOpen())drawCard()}

ponte.ouvir('reading',({id,snapshot})=>{readings[id]=snapshot;redraw()});
ponte.ouvir('state',next=>{applyState(next);redraw()});
ponte.ouvir('options',applyOptions);
ponte.ouvir('edge',applyEdge);
ponte.ouvir('drag_end',()=>{dragging=false;press=null;reportHot()});
ponte.ouvir('pointer_left',()=>{if(scaleDragging)return;press=null;hideCard()});
addEventListener('error',e=>tell('log_js',{msg:e.message+' em '+(e.filename||'').split('/').pop()+':'+e.lineno}));

ask('get_pill').then(data=>{
  glyphs=data.glyphs;
  readings=data.readings;
  applyState(data.state);
  applyEdge(data.edge);
  applyOptions(data.options);
  screenChanged();
  requestAnimationFrame(()=>tell('page_ready',{page:'pilula',info:liTheme+', '+pill.querySelectorAll('.cell').length+' indicadores'}));
}).catch(e=>notice(T('error.page')+' ('+e.message+')'));
setInterval(()=>{if(!menuOpen)redraw()},30_000);  // o prazo e a idade da leitura mudam sozinhos
