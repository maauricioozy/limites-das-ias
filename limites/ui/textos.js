// Todos os textos das duas páginas, em português e em inglês. {nome} é trocado pelo valor na hora de mostrar.
const liTexts={
  pt:{
    // pílula e cartão
    'pill.preview':'Prévia', 'pill.hover':'Passe o mouse para ver', 'pill.all':'Ver todos', 'pill.categories':'Categorias', 'pill.choose':'Clique para usar',
    'pill.theme':'Em uso', 'pill.theme-group':'Visual do painel', 'pill.size':'Tamanho da pílula', 'pill.settings':'Ajustes',
    'flag.ok':'Disponível', 'flag.low':'Acabando', 'flag.empty':'Esgotado', 'flag.none':'Sem leitura',
    'flag.credits':'Créditos', 'flag.plan-empty':'Plano esgotado',
    'aria.left':'{app}, restam {n}%', 'aria.renews':', renova em {t}', 'aria.low':', acabando',
    'window.week':'Limite semanal', 'window.hours':'Janela de 5 h', 'window.renews':'renova em {t}', 'window.model':'Semana de um modelo', 'window.model-week':'Semana do {model}',
    'window.gemini-week':'Semana do Gemini', 'window.3p-week':'Semana do Claude e GPT',
    'row.renews':'Renova em', 'row.read':'Última leitura', 'row.balance':'Saldo da conta', 'row.plan-renews':'Plano renova em', 'row.resets':'Renovações extras',
    'time.unknown':'Sem previsão', 'time.never':'Sem registro', 'unit.day':'{n} d', 'unit.hour':'{n} h', 'unit.minute':'{n} m',
    'warn.late':['Atraso','Consulta demorada','O {app} demorou para responder. O painel tenta de novo sozinho.'],
    'warn.install-claude':['Instalar','Falta o Claude Code','O painel pergunta o saldo ao Claude Code, que vem no mesmo plano do aplicativo do Claude. Clique na pílula para ver como instalar. Depois, abra o Claude Code uma vez e entre na sua conta.'],
    'warn.install-codex':['Instalar','Falta o Codex de terminal','O painel pergunta o saldo ao programa codex. Clique na pílula para ver como instalar. Depois, abra o Codex uma vez e entre na sua conta.'],
    'warn.login':['Entrar','Login necessário','Abra o {app} e entre na sua conta. Depois, escolha Atualizar agora no ícone perto do relógio.'],
    'warn.update':['Atualizar','{app} antigo','Esta versão do {app} não informa o saldo. Atualize o programa e escolha Atualizar agora no ícone perto do relógio.'],
    'warn.no-plan':['Sem plano','Conta sem limite de plano','A conta que está no {app} não tem um plano com limite de uso, então não há saldo para mostrar.'],
    'warn.offline':['Offline','Sem conexão','O painel tenta de novo assim que a internet voltar.'],
    'warn.paused':['Pausa','Consultas em pausa','O serviço limitou as consultas. O painel tenta de novo sozinho.'],
    'warn.waiting':['Aguarde','Aguardando leitura','O saldo aparece aqui assim que chegar uma leitura nova.'],
    'warn.failed':['Falha','Leitura indisponível','O {app} não informou o saldo agora. O painel pergunta de novo sozinho.'],
    'credit.unlimited':'Ilimitado', 'credit.unavailable':'Indisponível', 'credit.none':'Sem leitura',
    'credit.used-short':'usados', 'credit.balance-short':'saldo', 'credit.none-short':'sem dado',
    'credit.used':'Consumo observado', 'credit.balance':'Saldo da conta', 'credit.since':'Desde {t}',
    'credit.no-limit':'Sem limite de créditos', 'credit.wait-date':'Aguardando a data de renovação',
    'credit.wait-balance':'Aguardando o saldo da conta', 'credit.no-plan':'Cota do plano indisponível',
    'credit.note':'Inclui outros usos do saldo da conta.',
    'credit.aria-used':'{app}, {n} créditos usados desde {t}, saldo da conta {b}', 'credit.aria':'{app}, saldo da conta {b}',
    'session.waiting':'espera você', 'session.more':'e mais {n}',
    'error.save':'Não foi possível salvar. Confira se há espaço no disco e tente de novo.',
    'error.page':'O painel perdeu o contato com o programa. Feche pelo ícone perto do relógio e abra de novo.',

    // ajustes
    'title':'Ajustes do Limites das IAs', 'tabs':'Partes dos ajustes',
    'tab.look':'Visual', 'tab.panel':'Painel', 'tab.tray':'Ícone', 'tab.privacy':'Privacidade', 'tab.about':'Sobre',
    'demo.title':'Demonstração', 'demo.text':'Os números são inventados e nenhuma conta é lida. As escolhas feitas aqui não mudam o painel de verdade.',
    'percent.left':'restam {n}%', 'state.none':'sem leitura', 'state.absent':'não encontrado', 'state.login':'falta entrar', 'state.install':'falta instalar',

    'look.lead':'São 63 visuais. A figura mostra quanto ainda resta e reage ao ponteiro. Os 37 últimos se movem mesmo sem o ponteiro.',
    'look.size':'Tamanho', 'look.size-why':'Só da pílula. O cartão não muda.',

    'panel.show':'Mostrar o painel na borda da tela', 'panel.show-why':'Desligado, fica só o ícone perto do relógio.',
    'panel.tools':'Ferramentas no painel', 'panel.tools-why':'Escolha quais aparecem. Se desligar todas, o painel volta a mostrar as que encontrar.',
    'panel.place':'Lugar na tela', 'panel.place-why':'Arraste a pílula para qualquer borda, em qualquer monitor.', 'panel.reset':'Voltar à direita',
    'panel.sessions':'Mostrar as conversas em andamento',
    'panel.sessions-why':'O cartão do Claude diz qual conversa do Claude Code está trabalhando e qual espera você. Para isso, o painel lê o fim das conversas salvas neste computador.',
    'panel.ag':'Número do Antigravity', 'panel.ag-why':'Ele tem mais de um limite. Escolha qual vira o número da pílula.',
    'panel.ag-limit':'Limite', 'panel.ag-model':'Modelos',
    'ag.automatic':'Automático', 'ag.weekly':'Semanal', 'ag.5h':'5 horas', 'ag.gemini':'Gemini', 'ag.3p':'Claude e GPT',
    'panel.start':'Abrir junto com o Windows', 'panel.start-why':'Aparece na lista de aplicativos de inicialização do Windows.',
    'panel.lang':'Idioma', 'panel.lang-why':'O automático segue o idioma do Windows.', 'lang.auto':'Automático',

    'tray.show':'Mostrar o ícone perto do relógio', 'tray.show-why':'Um clique nele abre o menu, com os ajustes e a opção de fechar.',
    'tray.draw':'O que desenhar', 'tray.draw-why':'Ampliado e, ao lado, no tamanho real.', 'tray.numbers':'Números', 'tray.numbers-why':'Quanto resta', 'tray.bars':'Barras', 'tray.bars-why':'Nível de cada uma',
    'tray.off':'Símbolo', 'tray.off-why':'Sem números', 'tray.tools':'Ferramentas no ícone', 'tray.tools-why':'Em números cabem duas, na ordem desta lista. Em barras, as três.',

    'privacy.lead':'O painel não lê sua senha nem o seu login e não faz nenhuma conexão por conta própria. Ele pergunta o saldo aos programas oficiais, que já estão com a sua conta.',
    'privacy.claude':'Pede ao Claude Code os limites que o comando /usage mostra. Isso não gasta nada deles.',
    'privacy.codex':'Pergunta ao Codex de terminal. Se ele não responder, vale o último saldo que o próprio Codex anotou neste computador.',
    'privacy.antigravity':'Pergunta ao programa agy, do próprio Antigravity.',
    'privacy.never':'Nada vai para o autor deste painel. Não há conta, anúncio nem contagem de uso.',
    'privacy.hooks':'Avisos na hora do Claude Code',
    'privacy.hooks-why':'Acrescenta ganchos ao settings.json do Claude Code, com cópia do arquivo antes. Quando uma conversa começa, trabalha ou para, um pequeno programa do painel abre por um instante e avisa. Nada sai deste computador. Precisa das conversas em andamento ligadas.',
    'hooks.outdated':'Os ganchos são de outra instalação. Desligue e ligue de novo.',
    'privacy.folder':'Escolhas e registro', 'privacy.folder-why':'Ficam nesta pasta. O registro guarda erros, sem senhas e sem conversas.', 'privacy.open':'Abrir a pasta',

    'about.what':'Mostra quanto ainda resta no Claude, no Codex e no Antigravity.', 'about.version':'Versão {n}',
    'about.project':'Página do projeto', 'about.based':'De onde veio',
    'about.credits':'Feito por Maurício Ribeiro a partir do Codenotch, criado por Vinz para Mac, e da versão para Windows de Im-Midi, os dois com licença MIT.',
    'about.marks':'Claude, Codex e Antigravity são marcas da Anthropic, da OpenAI e do Google. Este não é um produto oficial e não tem ligação com essas empresas.',

    'fail.demo':'Na demonstração esta opção não muda nada no computador.', 'fail.save':'Não foi possível salvar. Confira se há espaço no disco e tente de novo.',
    'fail.unreadable':'O settings.json do Claude Code tem um erro de escrita. Nada foi alterado.',
    'fail.write':'Não foi possível gravar o settings.json do Claude Code. Nada foi alterado.',
    'fail.old-claude':'O Claude Code precisa ser atualizado antes: os ganchos usam um recurso da versão 2.1.139.',
    'fail.other':'Não deu certo. O motivo está no registro, na pasta das escolhas.'
  },
  en:{
    'pill.preview':'Preview', 'pill.hover':'Hover to preview', 'pill.all':'View all', 'pill.categories':'Categories', 'pill.choose':'Click to apply',
    'pill.theme':'In use', 'pill.theme-group':'Panel look', 'pill.size':'Pill size', 'pill.settings':'Settings',
    'flag.ok':'Available', 'flag.low':'Running low', 'flag.empty':'Used up', 'flag.none':'No reading',
    'flag.credits':'Credits', 'flag.plan-empty':'Plan used up',
    'aria.left':'{app}, {n}% left', 'aria.renews':', renews {t}', 'aria.low':', running low',
    'window.week':'Weekly limit', 'window.hours':'5-hour window', 'window.renews':'renews in {t}', 'window.model':'One model this week', 'window.model-week':'{model} this week',
    'window.gemini-week':'Gemini this week', 'window.3p-week':'Claude and GPT this week',
    'row.renews':'Renews', 'row.read':'Last reading', 'row.balance':'Account balance', 'row.plan-renews':'Plan renews', 'row.resets':'Extra resets',
    'time.unknown':'Not informed', 'time.never':'None yet', 'unit.day':'{n} d', 'unit.hour':'{n} h', 'unit.minute':'{n} m',
    'warn.late':['Late','Slow answer','{app} took too long to answer. The panel tries again by itself.'],
    'warn.install-claude':['Install','Claude Code is missing','The panel asks Claude Code for this number. It comes with the same plan as the Claude app. Click the pill to see how to install it. Then open Claude Code once and sign in.'],
    'warn.install-codex':['Install','The Codex CLI is missing','The panel asks the codex program for this number. Click the pill to see how to install it. Then open Codex once and sign in.'],
    'warn.login':['Sign in','Sign-in needed','Open {app} and sign in. Then choose Refresh now on the icon by the clock.'],
    'warn.update':['Update','{app} is outdated','This version of {app} does not report the limit. Update it and choose Refresh now on the icon by the clock.'],
    'warn.no-plan':['No plan','Account without a plan limit','The account signed in to {app} has no plan with a usage limit, so there is nothing to show.'],
    'warn.offline':['Offline','No connection','The panel tries again as soon as you are back online.'],
    'warn.paused':['Paused','Requests paused','The service limited the requests. The panel tries again by itself.'],
    'warn.waiting':['Wait','Waiting for a reading','The number shows up here as soon as a new reading arrives.'],
    'warn.failed':['Failed','Reading unavailable','{app} did not report the limit this time. The panel asks again by itself.'],
    'credit.unlimited':'Unlimited', 'credit.unavailable':'Unavailable', 'credit.none':'No reading',
    'credit.used-short':'used', 'credit.balance-short':'balance', 'credit.none-short':'no data',
    'credit.used':'Usage seen', 'credit.balance':'Account balance', 'credit.since':'Since {t}',
    'credit.no-limit':'No credit limit', 'credit.wait-date':'Waiting for the renewal date',
    'credit.wait-balance':'Waiting for the account balance', 'credit.no-plan':'Plan quota unavailable',
    'credit.note':'Includes other uses of the account balance.',
    'credit.aria-used':'{app}, {n} credits used since {t}, account balance {b}', 'credit.aria':'{app}, account balance {b}',
    'session.waiting':'needs you', 'session.more':'{n} more',
    'error.save':'Could not save. Check that the disk has free space and try again.',
    'error.page':'The panel lost touch with the program. Quit from the icon by the clock and open it again.',

    'title':'Limites das IAs settings', 'tabs':'Settings sections',
    'tab.look':'Look', 'tab.panel':'Panel', 'tab.tray':'Icon', 'tab.privacy':'Privacy', 'tab.about':'About',
    'demo.title':'Demo', 'demo.text':'The numbers are made up and no account is read. Choices made here do not change the real panel.',
    'percent.left':'{n}% left', 'state.none':'no reading', 'state.absent':'not found', 'state.login':'sign-in needed', 'state.install':'not installed',

    'look.lead':'There are 63 looks. The picture shows how much is left and reacts to the pointer. The last 37 move even when the pointer is still.',
    'look.size':'Size', 'look.size-why':'Pill only. The card does not change.',

    'panel.show':'Show the panel on the screen edge', 'panel.show-why':'When off, only the icon by the clock stays.',
    'panel.tools':'Tools on the panel', 'panel.tools-why':'Pick which ones show up. If you turn all of them off, the panel goes back to showing the ones it finds.',
    'panel.place':'Place on the screen', 'panel.place-why':'Drag the pill to any edge, on any monitor.', 'panel.reset':'Back to the right',
    'panel.sessions':'Show running conversations',
    'panel.sessions-why':'The Claude card tells which Claude Code conversation is working and which one needs you. For that, the panel reads the end of the conversations saved on this computer.',
    'panel.ag':'Antigravity number', 'panel.ag-why':'It has more than one limit. Pick the one shown on the pill.',
    'panel.ag-limit':'Limit', 'panel.ag-model':'Models',
    'ag.automatic':'Automatic', 'ag.weekly':'Weekly', 'ag.5h':'5 hours', 'ag.gemini':'Gemini', 'ag.3p':'Claude and GPT',
    'panel.start':'Open with Windows', 'panel.start-why':'Shows up in the Windows list of startup apps.',
    'panel.lang':'Language', 'panel.lang-why':'Automatic follows the Windows language.', 'lang.auto':'Automatic',

    'tray.show':'Show the icon by the clock', 'tray.show-why':'One click on it opens the menu, with the settings and the way to quit.',
    'tray.draw':'What to draw', 'tray.draw-why':'Enlarged and, next to it, in real size.', 'tray.numbers':'Numbers', 'tray.numbers-why':'How much is left', 'tray.bars':'Bars', 'tray.bars-why':'Level of each one',
    'tray.off':'Symbol', 'tray.off-why':'No numbers', 'tray.tools':'Tools on the icon', 'tray.tools-why':'Numbers have room for two, in the order of this list. Bars show all three.',

    'privacy.lead':'The panel does not read your password or your sign-in, and makes no connection of its own. It asks the official programs, which already have your account.',
    'privacy.claude':'Asks Claude Code for the limits shown by the /usage command. This does not use them up.',
    'privacy.codex':'Asks the Codex CLI. If it does not answer, the panel uses the last number Codex itself noted on this computer.',
    'privacy.antigravity':'Asks the agy program, from Antigravity itself.',
    'privacy.never':'Nothing goes to the author of this panel. There is no account, no ads and no usage tracking.',
    'privacy.hooks':'Instant notices from Claude Code',
    'privacy.hooks-why':'Adds hooks to the Claude Code settings.json, keeping a copy of the file first. When a conversation starts, works or stops, a small program of the panel opens for a moment and passes the notice. Nothing leaves this computer. Needs running conversations turned on.',
    'hooks.outdated':'The hooks belong to another installation. Turn this off and on again.',
    'privacy.folder':'Choices and log', 'privacy.folder-why':'They stay in this folder. The log keeps errors, with no passwords and no conversations.', 'privacy.open':'Open the folder',

    'about.what':'Shows how much is left on Claude, Codex and Antigravity.', 'about.version':'Version {n}',
    'about.project':'Project page', 'about.based':'Where it came from',
    'about.credits':'Made by Maurício Ribeiro from Codenotch, created by Vinz for the Mac, and from the Windows version by Im-Midi, both under the MIT license.',
    'about.marks':'Claude, Codex and Antigravity are trademarks of Anthropic, OpenAI and Google. This is not an official product and is not affiliated with those companies.',

    'fail.demo':'In the demo this option changes nothing on the computer.', 'fail.save':'Could not save. Check that the disk has free space and try again.',
    'fail.unreadable':'The Claude Code settings.json has a syntax error. Nothing was changed.',
    'fail.write':'Could not write the Claude Code settings.json. Nothing was changed.',
    'fail.old-claude':'Claude Code needs an update first: the hooks use a feature from version 2.1.139.',
    'fail.other':'That did not work. The reason is in the log, in the choices folder.'
  }
};
let liLang='pt';
const liFill=(text,values)=>text.replace(/\{(\w+)\}/g,(_,name)=>values[name]??'');
function T(key,values={}){
  const text=liTexts[liLang][key];
  return Array.isArray(text)?text.map(part=>liFill(part,values)):liFill(text??key,values);
}
function setLang(lang){
  liLang=liTexts[lang]?lang:'en';
  document.documentElement.lang=liLang==='pt'?'pt-BR':'en';
}
