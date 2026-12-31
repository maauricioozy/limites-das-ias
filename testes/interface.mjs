// As duas páginas do painel no Edge ou no Chrome, sem janela, com os dados da demonstração.
//     node --test testes/interface.mjs
import assert from 'node:assert/strict';
import {after,before,test} from 'node:test';
import {bridgeScript,clockScript,demoData,openBrowser} from '../ferramentas/navegador.mjs';

const data=demoData();
let browser;
before(async()=>{browser=await openBrowser()});
after(()=>browser?.close());

async function open(name,config={},view={}){
  const across=['top','bottom'].includes(config.edge);
  const size=name==='ajustes'?{width:600,height:700}:across?{width:760,height:560}:{};
  const page=await browser.openPage({...size,...view,scripts:[clockScript(),bridgeScript(data,config)]});
  await page.open('/ui/'+name+'.html');
  await page.until("palco.calls.some(c=>c[0]==='get_"+(name==='ajustes'?'settings':'pill')+"')");
  await page.js('new Promise(done=>queueMicrotask(done)).then(()=>relogio.avancar(50))');
  await page.until("palco.calls.some(c=>c[0]==='page_ready')||(relogio.avancar(50),false)");
  Object.assign(page,{
    // O tempo do teste é o do relógio na mão: nada depende da velocidade do computador.
    wait:ms=>page.js('for(let i=0;i<'+Math.ceil(ms/16)+';i++)relogio.avancar(16)'),
    calls:async cmd=>(await page.js('palco.calls')).filter(c=>c[0]===cmd).map(c=>c[1]),
    // Só o que aparece na tela, numa linha
    text:async selector=>(await page.js('document.querySelector('+JSON.stringify(selector)+")?.innerText??''")).replace(/\s+/g,' ').trim(),
    async at(selector){
      const spot=await page.js('(()=>{const r=document.querySelector('+JSON.stringify(selector)+').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]})()');
      return spot;
    },
    async over(selector){await page.mouse('mouseMoved',...await page.at(selector));await page.wait(400)},
    async click(selector,button='left'){
      const spot=await page.at(selector);
      await page.mouse('mouseMoved',...spot);
      await page.mouse('mousePressed',...spot,button);
      await page.mouse('mouseReleased',...spot,button);
      await page.wait(400);
    }
  });
  return page;
}
async function finish(page){
  assert.deepEqual(page.problems,[]);
  await page.close();
}
const CLAUDE='#pill [data-p=claude]';

test('nos 63 visuais e nas quatro bordas, a pílula e o cartão aparecem inteiros',async()=>{
  for(const edge of ['right','left','top','bottom']){
    const page=await open('pilula',{edge});
    const view=await page.js('[innerWidth,innerHeight]');
    for(const theme of data.themes){
      await page.js('palco.options.theme='+JSON.stringify(theme)+";palco.emit('options',palco.options)");
      await page.mouse('mouseMoved',view[0]-5,view[1]/2);
      await page.over(CLAUDE);
      const [pill,card]=await page.js("['#pill','#card.show'].map(s=>{const r=document.querySelector(s).getBoundingClientRect();return [r.left,r.top,r.right,r.bottom]})");
      const where=theme+', '+edge+': ';
      for(const [l,t,r,b] of [pill,card])assert.ok(l>=0&&t>=0&&r<=view[0]&&b<=view[1],where+'fora da janela');
      const wall={right:view[0]-pill[2],left:pill[0],top:pill[1],bottom:view[1]-pill[3]};
      assert.equal(Math.min(...Object.values(wall)),wall[edge],where+'longe da borda');
      assert.ok(card[2]<=pill[0]||card[0]>=pill[2]||card[3]<=pill[1]||card[1]>=pill[3],where+'o cartão cobre a pílula');
    }
    await finish(page);
  }
});

test('as páginas abrem sem erro nos dois idiomas e nos dois temas do Windows',async()=>{
  for(const lang of ['pt','en']){
    const page=await open('pilula',{options:{lang}});
    await page.over(CLAUDE);
    assert.match(await page.text('#card'),lang==='pt'?/Limite semanal.*Renova em/:/Weekly limit.*Renews/);
    await finish(page);
  }
  for(const lang of ['pt','en'])for(const dark of [false,true]){
    const page=await open('ajustes',{options:{lang}},{dark});
    assert.equal(await page.js("document.querySelectorAll('nav [role=tab]').length"),5);
    const nameless=await page.js("[...document.querySelectorAll('button,input,select')].filter(e=>!(e.textContent.trim()||e.labels?.[0]?.textContent.trim()||e.getAttribute('aria-label'))).length");
    assert.equal(nameless,0);
    assert.deepEqual(await page.js("[...document.querySelectorAll('#theme-modes .mode')].filter(m=>m.scrollWidth>m.clientWidth).map(m=>m.textContent)"),[],'legenda maior que o botão');
    await finish(page);
  }
});

test('categorias organizam os 63 visuais sem mudar a escolha',async()=>{
  for(const lang of ['pt','en']){
    const page=await open('pilula',{options:{theme:'vigilia',lang,scale:1}});
    await page.click(CLAUDE,'right');
    const opened=()=>page.js("document.querySelector('details[open]')?.dataset.category");
    const group=id=>'[data-category='+id+'] summary';
    assert.equal(await opened(),'heroes');
    assert.equal(await page.text(group('screen')+' span'),lang==='pt'?'Filmes e séries':'Movies & TV');
    const expected={anime:3,games:6,screen:8,heroes:5,nature:12,space:5,art:10,tech:7,objects:7};
    const seen=[];
    for(const [id,size] of Object.entries(expected)){
      await page.click(group(id));
      assert.equal(await opened(),id);
      const result=await page.js(`(()=>{
        const list=[...document.querySelectorAll('details[open] button')];
        const ok=[...list,...document.querySelectorAll('summary')].every(el=>{
          const r=el.getBoundingClientRect();
          return r.width>25&&el.scrollWidth<=el.clientWidth+1&&el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
        });
        return [ok,list.map(b=>b.dataset.theme),document.querySelectorAll('details[open]').length];
      })()`);
      assert.ok(result[0],id);
      assert.equal(result[1].length,size,id);
      assert.equal(result[2],1);
      seen.push(...result[1]);
    }
    assert.deepEqual(seen.sort(),[...data.themes].sort());
    assert.deepEqual(await page.calls('set_option'),[]);
    await page.click(group('screen'));
    await page.over('[data-theme=lumina]');
    assert.equal(await page.js('liTheme'),'lumina');
    await page.over(group('anime'));
    assert.equal(await page.js('liTheme'),'vigilia');
    await page.click('.li-toggle');
    assert.deepEqual(await page.js("[...document.querySelectorAll('.li-all button')].map(b=>b.dataset.theme)"),data.themes);
    await page.click('.li-toggle');
    assert.equal(await opened(),'heroes');
    await page.click(group('games'));
    await page.click('.li-themes [data-theme=clutch]');
    assert.deepEqual(await page.calls('set_option'),[{name:'theme',value:'clutch'}]);
    await page.js("palco.emit('pointer_left')");
    await page.click(CLAUDE,'right');
    assert.equal(await opened(),'games');
    await finish(page);
  }
});

test('cada um dos 63 visuais mostra o número e responde ao menu',async()=>{
  const page=await open('pilula');
  await page.click(CLAUDE,'right');
  await page.click('.li-toggle');
  assert.equal(await page.js("document.querySelectorAll('.li-themes button').length"),data.themes.length);
  for(const theme of [...data.themes.slice(1),data.themes[0]]){
    await page.js("document.querySelector('.li-themes [data-theme="+theme+"]').click()");
    await page.wait(50);
    const seen=await page.js("[...document.querySelectorAll('#pill .cell')].map(c=>c.querySelector('.li-value').textContent)");
    assert.deepEqual(seen,['72%','46%','88%'],theme);
    assert.equal(await page.js("document.querySelector('.li-themes [aria-pressed=true]').dataset.theme"),theme);
  }
  assert.deepEqual((await page.calls('set_option')).map(c=>c.value),[...data.themes.slice(1),data.themes[0]]);
  await finish(page);
});

test('o menu mostra o nome do visual em uso e do que está sob o ponteiro, sem cobrir o botão dos ajustes',async()=>{
  for(const lang of ['pt','en'])for(const edge of ['right','left','top','bottom']){
    const page=await open('pilula',{edge,options:{lang,theme:'orbita'}});
    await page.click(CLAUDE,'right');
    await page.click('.li-toggle');
    const bounds=await page.js(`(()=>{
      const menu=document.querySelector('#card.show').getBoundingClientRect(), pill=document.querySelector('#pill').getBoundingClientRect();
      const buttons=[...document.querySelectorAll('.li-themes button')];
      return [menu.left>=0&&menu.top>=0&&menu.right<=innerWidth&&menu.bottom<=innerHeight,
        menu.right<=pill.left||menu.left>=pill.right||menu.bottom<=pill.top||menu.top>=pill.bottom,
        buttons.filter(b=>{const r=b.getBoundingClientRect();return b.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2))}).length];
    })()`);
    assert.deepEqual(bounds,[true,true,data.themes.length],lang+' '+edge+': menu cortado, sobre a pílula ou com botões inacessíveis');
    const shown="[...document.querySelectorAll('.li-name')].filter(n=>getComputedStyle(n).opacity==='1').map(n=>n.textContent)";
    assert.deepEqual(await page.js(shown),[lang==='pt'?'Órbita':'Orbit']);
    await page.over('.li-themes [data-theme=vitral]');
    assert.deepEqual(await page.js(shown),[lang==='pt'?'Vitral':'Stained glass']);
    const fits=await page.js(`(()=>{
      const [name,title,link]=['.li-name','.c-title','.c-link'].map(s=>document.querySelector(s).getBoundingClientRect());
      return name.right+4<=title.left&&title.right+4<=link.left&&document.querySelector('#card').scrollHeight<=document.querySelector('#card').clientHeight+1;
    })()`);
    assert.equal(fits,true,lang+' '+edge+' espaço para nome, prévia e ajustes');
    assert.equal(await page.js("liTheme"),'vitral');
    assert.equal(await page.js("document.querySelector('.li-themes [aria-pressed=true]').dataset.theme"),'orbita');
    assert.equal(await page.text('.c-title'),lang==='pt'?'Prévia':'Preview');
    assert.deepEqual(await page.calls('set_option'),[]);
    await page.over('#size');
    assert.equal(await page.js("liTheme"),'orbita');
    assert.deepEqual(await page.js(shown),[lang==='pt'?'Órbita':'Orbit']);
    await finish(page);
  }
});

test('prévia não grava nem desloca a grade, inclusive entre leituras e ao sair',async()=>{
  for(const lang of ['pt','en']){
    const page=await open('pilula',{edge:'top',options:{lang,theme:'lumina',scale:1}});
    await page.click(CLAUDE,'right');
    await page.click('.li-toggle');
    const tile=id=>'.li-themes [data-theme='+id+']';
    const anchor=await page.at(tile('voo'));
    for(const id of data.themes){
      await page.over(tile(id));
      const state=await page.js(`(()=>{
        palco.emit('state',palco.state());
        const [name,title,link,hint]=['.li-name','.c-title','.c-link','.li-hint'].map(s=>document.querySelector(s));
        return [liTheme,name.textContent===liThemes.nameOf(liTheme,liLang),document.querySelector('[aria-pressed=true]').dataset.theme,
          name.getBoundingClientRect().right+4<=title.getBoundingClientRect().left&&title.getBoundingClientRect().right+4<=link.getBoundingClientRect().left,
          hint.scrollWidth<=hint.clientWidth+1,document.querySelector('#card').scrollHeight<=document.querySelector('#card').clientHeight+1];
      })()`);
      assert.deepEqual(state,[id,true,'lumina',true,true,true],lang+' '+id);
      assert.deepEqual(await page.at(tile('voo')),anchor);
    }
    await page.js("dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}))");
    assert.equal(await page.js('liTheme'),'lumina');
    await page.over(tile('voo'));
    await page.js("palco.emit('pointer_left')");
    assert.equal(await page.js('liTheme'),'lumina');
    assert.deepEqual(await page.calls('set_option'),[]);
    await page.click(CLAUDE,'right');
    await page.click('.li-toggle');
    await page.over(tile('luar'));
    await page.click(tile('luar'));
    await page.over(tile('arcano'));
    await page.over('#size');
    assert.equal(await page.js('liTheme'),'luar');
    assert.deepEqual(await page.calls('set_option'),[{name:'theme',value:'luar'}]);
    await finish(page);
  }
});

const pixels=page=>page.js("[...document.querySelectorAll('#pill canvas.li-water')].map(c=>c.toDataURL()).join()");
const MOVING=['nanquim','voo','perola','marmore','seda','cromo','orbita','tempestade','nevoa','calibre','dragao','eclipse','hanami','pulso','gota','farol','shinobi','esferas','corsario','nitro','salto','lumina','clutch','bioma','aereo','poente','nordico','dobra','avesso','ambar','dalgona','escolha','teia','vigilia','forja','tridente','arcano'];
test('os 37 visuais vivos se movem sem o ponteiro, e os outros ficam parados',async()=>{
  const page=await open('pilula');
  await page.mouse('mouseMoved',5,5);
  const moved=[];
  for(const theme of data.themes.slice(2)){
    await page.js('palco.options.theme='+JSON.stringify(theme)+";palco.emit('options',palco.options)");
    await page.wait(200);
    const before=await pixels(page);
    await page.wait(600);
    if(before!==await pixels(page))moved.push(theme);
  }
  assert.deepEqual(moved,MOVING);
  await finish(page);
});

test('trocar um visual vivo por um parado com o cartão aberto não deixa a figura antiga',async()=>{
  const page=await open('pilula',{options:{theme:'dragao'}}), all="[...document.querySelectorAll('canvas.li-water')].map(c=>c.toDataURL()).join()";
  await page.over(CLAUDE);
  await page.wait(2600);
  for(const theme of ['mare','emblema','aquario']){
    await page.js("palco.options.theme='dragao';palco.emit('options',palco.options)");
    await page.wait(400);
    await page.js('palco.options.theme='+JSON.stringify(theme)+";palco.emit('options',palco.options)");
    const fresh=await page.js(all);
    await page.wait(600);
    assert.ok(await page.js(all)===fresh,theme);
  }
  await finish(page);
});

test('o movimento para com jogo em tela cheia, continua de onde parou e respeita o Windows sem animações',async()=>{
  const page=await open('pilula',{options:{theme:'orbita'}});
  await page.wait(300);
  await page.js("palco.emit('pausa',true)");
  await page.wait(100);
  const still=await pixels(page);
  await page.wait(3000);
  assert.equal(await pixels(page),still);
  await page.js("palco.emit('pausa',false)");
  await page.wait(600);
  assert.notEqual(await pixels(page),still);
  await finish(page);
  const calm=await open('pilula',{options:{theme:'orbita'}},{reduced:true});
  await calm.wait(300);
  const quiet=await pixels(calm);
  await calm.wait(1000);
  assert.equal(await pixels(calm),quiet);
  await finish(calm);
});

test('o número da pílula é o mesmo que o programa calcula para a bandeja',async()=>{
  const page=await open('pilula');
  for(const scene of ['normal','baixo','avisos']){
    await page.js('palco.show('+JSON.stringify(scene)+')');
    const seen=await page.js("Object.fromEntries([...document.querySelectorAll('#pill .cell')].map(c=>[c.dataset.p,c.classList.contains('warn')||c.querySelector('.li-cr-face')?null:parseInt(c.querySelector('.li-value').textContent)]))");
    const expected={...data.scenes[scene].left};
    if(scene==='baixo')expected.codex=null;  // com o plano esgotado, a pílula mostra os créditos no lugar do zero
    assert.deepEqual(seen,expected,scene);
  }
  await finish(page);
});

test('o cartão abre com o ponteiro, troca de ferramenta e fecha ao sair',async()=>{
  const page=await open('pilula');
  await page.over(CLAUDE);
  assert.match(await page.text('#card.show'),/^Claude Disponível 72 ?% Limite semanal.*Janela de 5 h renova em 2 h 58%.*espera você/);
  assert.deepEqual((await page.calls('set_hot')).at(-1).rects.length,2);
  await page.over('#pill [data-p=antigravity]');
  assert.match(await page.text('#card.show'),/^Antigravity Disponível 88 ?% Semana do Gemini/);
  await page.over('#card');
  assert.ok(await page.text('#card.show'));
  await page.mouse('mouseMoved',5,5);
  await page.wait(400);
  assert.equal(await page.text('#card.show'),'');
  const last=(await page.calls('set_hot')).at(-1);
  assert.deepEqual([last.rects.length,last.expanded],[1,false]);
  await finish(page);
});

test('avisa quando está acabando e nunca mostra número velho como atual',async()=>{
  const page=await open('pilula',{scene:'baixo'});
  assert.equal(await page.js("document.querySelectorAll('#low i').length"),2);
  await page.over(CLAUDE);
  assert.match(await page.text('#card .li-flag'),/Acabando/);
  assert.match(await page.js('document.querySelector('+JSON.stringify(CLAUDE)+").getAttribute('aria-label')"),/restam 12%, acabando/);
  await page.over('#pill [data-p=codex]');
  assert.match(await page.text('#card'),/Plano esgotado.*126.*1\.840 cr/);
  await page.over('#pill [data-p=antigravity]');
  assert.match(await page.text('#card .li-flag'),/Esgotado/);
  await page.js("palco.show('avisos')");
  assert.equal(await page.js("document.querySelectorAll('#low i').length"),0);
  assert.deepEqual(await page.js("[...document.querySelectorAll('#pill .li-action')].map(e=>e.textContent)"),['Entrar','Pausa','Offline']);
  assert.equal(await page.js("document.querySelectorAll('#pill .li-value').length"),0);
  await page.js("palco.show('normal')");
  await page.wait(14*60_000);  // uma leitura vale por 15 minutos
  assert.equal(await page.js("document.querySelectorAll('#pill .li-value').length"),3);
  await page.wait(2*60_000);
  assert.equal(await page.js("document.querySelectorAll('#pill .li-value').length"),0);
  assert.deepEqual(await page.js("[...document.querySelectorAll('#pill .li-action')].map(e=>e.textContent)"),['Aguarde','Aguarde','Aguarde']);
  await finish(page);
});

test('sem o programa ou sem o login, diz o que falta e o clique leva para onde se resolve',async()=>{
  const blank={windows:[],fetched_at:data.scenes.normal.readings.claude.fetched_at,backoff_until:0};
  const missing={claude:{...blank,status:'error',note:'install'},codex:{...blank,status:'error',note:'install'},antigravity:{...blank,status:'needsAuth',note:'missing'}};
  const page=await open('pilula');
  const show=async readings=>page.js('palco.readings='+JSON.stringify(readings)+";palco.show('normal')");
  const cases=[[missing,['Instalar','Instalar','Entrar'],{claude:/Falta o Claude Code.*mesmo plano do aplicativo do Claude.*entre na sua conta/,codex:/Falta o Codex de terminal/,antigravity:/Abra o Antigravity/},
    ['instalar-claude','instalar-codex','antigravity']],
    [{claude:{...missing.claude,status:'needsAuth',note:'missing'},codex:{...missing.codex,note:'update'},antigravity:missing.antigravity},['Entrar','Atualizar','Entrar'],
      {claude:/Abra o Claude Code e entre na sua conta/,codex:/Codex antigo/,antigravity:/Login necessário/},['instalar-claude','codex','antigravity']],
    [{claude:{...missing.claude,note:'no-plan'},codex:{...missing.codex,note:'timeout'},antigravity:{...missing.antigravity,status:'error',note:'cli'}},['Sem plano','Atraso','Falha'],
      {claude:/sem limite de plano/,codex:/demorou para responder/,antigravity:/não informou o saldo/},['claude','codex','antigravity']]];
  for(const [readings,short,texts,links] of cases){
    await show(readings);
    assert.deepEqual(await page.js("[...document.querySelectorAll('#pill .li-action')].map(e=>e.textContent)"),short);
    const before=(await page.calls('open_link')).length;
    for(const [id,text] of Object.entries(texts)){
      await page.over('#pill [data-p='+id+']');
      assert.match(await page.text('#card.show'),text,id);
      await page.click('#pill [data-p='+id+']');
    }
    assert.deepEqual((await page.calls('open_link')).slice(before).map(c=>c.id),links);
  }
  await finish(page);
  const settings=await open('ajustes',{readings:missing});
  assert.match(await settings.js("document.querySelector('#panel').textContent"),/falta instalar.*falta instalar.*falta entrar/s);
  await finish(settings);
});

test('a janela de 5 horas também dá o aviso, sem trocar o número da semana',async()=>{
  const page=await open('pilula');
  const readings=structuredClone(data.scenes.normal.readings);
  const hours={claude:readings.claude.windows.find(w=>w.id==='session'),codex:readings.codex.windows[0]};
  const show=()=>page.js('palco.readings='+JSON.stringify(readings)+";palco.show('normal')");
  const line=()=>page.js("(()=>{const e=document.querySelector('#card .li-line.low');return e&&getComputedStyle(e.querySelector('b')).color===getComputedStyle(document.querySelector('#card .li-flag')).color})()");
  await page.over(CLAUDE);
  assert.match(await page.text('#card'),/^Claude Disponível 72 % Limite semanal Janela de 5 h renova em 2 h 58%/);
  assert.equal(await line(),null);
  hours.claude.used=.85;
  hours.codex.used=1;
  await show();
  assert.equal(await page.js("document.querySelectorAll('#low i').length"),2);
  assert.match(await page.text('#card'),/^Claude Acabando 72 % Limite semanal Janela de 5 h renova em 2 h 15%/);
  assert.equal(await line(),true);
  await page.over('#pill [data-p=codex]');
  assert.match(await page.text('#card'),/^Codex Esgotado 46 % Limite semanal Janela de 5 h renova em 3 h 0%/);
  await finish(page);
});

test('o cartão diz de qual modelo é a semana e quantas renovações extras sobraram',async()=>{
  const page=await open('pilula');
  const readings=structuredClone(data.scenes.normal.readings);
  const model={...readings.claude.windows.find(w=>w.id==='weekly_all'),id:'weekly_scoped',model:'Fable'};
  readings.claude.windows.push(model);
  readings.codex.early_resets=2;
  const show=()=>page.js('palco.readings='+JSON.stringify(readings)+";palco.show('normal')");
  model.used=.1;
  await show();
  await page.over(CLAUDE);
  assert.match(await page.text('#card.show'),/^Claude Disponível 72 % Limite semanal.*Semana do Fable 90%/);
  model.used=.41;  // o número grande é o da semana que acaba primeiro
  await show();
  assert.match(await page.text('#card.show'),/^Claude Disponível 59 % Semana do Fable.*Limite semanal 72%/);
  assert.doesNotMatch(await page.text('#card.show'),/Renovações extras/);
  await page.over('#pill [data-p=codex]');
  assert.match(await page.text('#card.show'),/Renovações extras 2/);
  await finish(page);
});

test('clique abre a página do limite, e arrastar não conta como clique',async()=>{
  const page=await open('pilula');
  await page.click('#pill [data-p=codex]');
  assert.deepEqual(await page.calls('open_link'),[{id:'codex'}]);
  const [x,y]=await page.at(CLAUDE);
  await page.mouse('mousePressed',x,y,'left');
  await page.mouse('mouseMoved',x-30,y+10,'left');
  await page.mouse('mouseReleased',x-30,y+10,'left');
  assert.equal((await page.calls('drag_begin')).length,1);
  assert.equal((await page.calls('open_link')).length,1);
  await page.js("palco.emit('drag_end',true)");
  await page.click('#pill [data-p=claude]');
  assert.deepEqual((await page.calls('open_link')).at(-1),{id:'claude'});
  await finish(page);
});

test('o menu muda o tamanho, abre os ajustes e avisa quando não dá para salvar',async()=>{
  const page=await open('pilula');
  await page.click(CLAUDE,'right');
  await page.click('.li-toggle');
  const before=await page.js("document.querySelector('#pill').getBoundingClientRect().height");
  await page.js("(()=>{const s=document.querySelector('#size');s.value=60;s.dispatchEvent(new Event('input'))})()");
  assert.ok(await page.js("document.querySelector('#pill').getBoundingClientRect().height")<before*.65);
  await page.js("palco.fail.set_option='save'");
  await page.js("document.querySelector('.li-themes [data-theme=neon]').click()");
  await page.wait(50);
  assert.match(await page.text('#notice.show'),/Não foi possível salvar/);
  assert.equal(await page.js('liTheme===options.theme'),true);
  await page.click('.c-link');
  assert.equal((await page.calls('open_settings')).length,1);
  assert.equal(await page.text('#card.show'),'');
  await finish(page);
});

test('parado, o painel é uma imagem parada; com o ponteiro, ele se mexe, menos para quem pediu menos movimento',async()=>{
  // Os pontos da figura desenhada pelo próprio visual, sem o texto
  const picture="[...document.querySelectorAll('#pill canvas')].map(c=>c.toDataURL()).join()";
  for(const [reduced,theme] of [[false,'mare'],[false,'chip'],[false,'neve'],[true,'mare'],[true,'chip']]){
    const page=await open('pilula',{options:{theme}},{reduced});
    await page.wait(3000);
    const still=await page.js(picture);
    await page.wait(2000);
    assert.equal(await page.js(picture),still,theme+' parado');
    const [x,y]=await page.at(CLAUDE);
    for(let i=0;i<6;i++){await page.mouse('mouseMoved',x-12+i*4,y-8+i*3);await page.wait(48)}
    assert.equal(await page.js(picture)===still,reduced,theme+(reduced?' com movimento reduzido':' com o ponteiro'));
    await finish(page);
  }
});

test('cada controle dos ajustes pede a mudança certa',async()=>{
  const page=await open('ajustes');
  const flip=async name=>{await page.js("document.querySelector('[data-switch=\""+name+"\"]').click()");await page.wait(50)};
  for(const name of ['pill_visible','tray_visible','show_sessions']){
    const value=await page.js('palco.options.'+name);
    await flip(name);
    assert.deepEqual((await page.calls('set_option')).at(-1),{name,value:!value});
  }
  assert.equal(await page.js("document.querySelectorAll('[data-tray][inert]').length"),2);
  await flip('tray_visible');
  await flip('pill_providers:codex');
  assert.deepEqual((await page.calls('set_option')).at(-1),{name:'pill_providers',value:['claude','antigravity']});
  await flip('tray_providers:antigravity');
  assert.deepEqual((await page.calls('set_option')).at(-1),{name:'tray_providers',value:['claude','codex','antigravity']});
  for(const [selector,name,value] of [['.mode[data-theme=prisma]','theme','prisma'],['[data-mode=bars]','tray_mode','bars'],
    ['[data-choice=antigravity_limit] [data-value="5h"]','antigravity_limit','5h'],['[data-choice=antigravity_model] [data-value="3p"]','antigravity_model','3p']]){
    await page.js('document.querySelector('+JSON.stringify(selector)+').click()');
    await page.wait(50);
    assert.deepEqual((await page.calls('set_option')).at(-1),{name,value});
  }
  await flip('autostart');
  await flip('hooks');
  assert.deepEqual([await page.calls('set_autostart'),await page.calls('set_hooks')],[[{on:true}],[{on:true}]]);
  for(const id of ['projeto','codenotch','codenotch-windows'])await page.js("document.querySelector('[data-link="+id+"]').click()");
  assert.deepEqual((await page.calls('open_link')).map(c=>c.id),['projeto','codenotch','codenotch-windows']);
  await page.js("(()=>{const s=document.querySelector('#lang');s.value='en';s.dispatchEvent(new Event('change',{bubbles:true}))})()");
  await page.wait(50);
  assert.equal(await page.js('document.title'),'Limites das IAs settings');
  await finish(page);
});

test('quando não dá certo, o controle volta e a janela diz por quê',async()=>{
  const page=await open('ajustes');
  for(const [command,name,code,message] of [['set_hooks','hooks','unreadable',/Nada foi alterado/],['set_hooks','hooks','old-claude',/2\.1\.139/],
    ['set_autostart','autostart','demo',/demonstração/],['set_option','show_sessions','save',/Não foi possível salvar/],
    ['set_hooks','hooks','algo inesperado',/registro/]]){
    const was=await page.js("document.querySelector('[data-switch="+name+"]').checked");
    await page.js('palco.fail.'+command+'='+JSON.stringify(code));
    await page.js("document.querySelector('[data-switch="+name+"]').click()");
    await page.wait(50);
    assert.match(await page.text('#toast.show'),message);
    assert.equal(await page.js("document.querySelector('[data-switch="+name+"]').checked"),was,name+' voltou');
    await page.js('palco.fail={}');
  }
  await finish(page);
});

test('as abas dos ajustes funcionam com as setas do teclado',async()=>{
  const page=await open('ajustes',{demo:true});
  await page.js("document.querySelector('#tab-look').focus()");
  for(const id of ['panel','tray','privacy','about','look']){
    await page.call('Input.dispatchKeyEvent',{type:'keyDown',key:'ArrowRight',code:'ArrowRight',windowsVirtualKeyCode:39});
    assert.deepEqual(await page.js("[document.activeElement.id,[...document.querySelectorAll('section')].filter(s=>!s.hidden).map(s=>s.id).join()]"),['tab-'+id,id]);
  }
  assert.match(await page.text('.banner:not([hidden])'),/Demonstração.*inventados/);
  await finish(page);
});
