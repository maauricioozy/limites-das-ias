<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/capa-escuro.png">
    <img src="docs/capa-claro.png" alt="Limites das IAs. Quanto ainda resta no Claude, no Codex e no Antigravity.">
  </picture>
</p>

Um painel pequeno, na borda da tela do Windows, que mostra quanto ainda resta no Claude, no Codex e no Antigravity. É para quem trabalha com essas ferramentas todo dia e quer saber se dá para começar mais uma tarefa antes que o limite acabe.

<p>
  <a href="LICENSE"><img src="https://img.shields.io/badge/licen%C3%A7a-MIT-0f7b6c?style=flat-square" alt="Licença MIT"></a>
  <img src="https://img.shields.io/badge/Windows%2011-141416?style=flat-square" alt="Windows 11">
  <a href="https://github.com/maauricioozy/limites-das-ias/releases/latest"><img src="https://img.shields.io/github/v/release/maauricioozy/limites-das-ias?style=flat-square&label=vers%C3%A3o&color=0f7b6c" alt="Versão mais recente"></a>
  <a href="https://github.com/maauricioozy/limites-das-ias/actions/workflows/testes.yml"><img src="https://img.shields.io/github/actions/workflow/status/maauricioozy/limites-das-ias/testes.yml?branch=main&style=flat-square&label=testes&color=0f7b6c" alt="Situação dos testes"></a>
</p>

**[Baixar](https://github.com/maauricioozy/limites-das-ias/releases/latest/download/limites-das-ias.zip)** · **[Instalar](#instalar)** · **[Como usar](#como-usar)** · **[English](README.en.md)**

<p align="center">
  <img src="docs/demo.gif" alt="O menu abre em Natureza. Em Filmes e séries, o ponteiro passa por Lumina e Dobra e escolhe Dobra.">
</p>

Feito a partir do [Codenotch](https://github.com/vinzdg/codenotch), de Vinz, para Mac, e do [codenotch-windows](https://github.com/Im-Midi/codenotch-windows), de Im-Midi. Veja os [créditos](#licença-e-créditos).

## O que ele faz

### Mostra o saldo sem abrir nada

O número grande é quanto **resta**. Ao lado do símbolo aparece o tempo até renovar. Passe o mouse, e o cartão conta o resto: a janela de 5 horas, o dia da renovação e, se você quiser, quais conversas do Claude Code esperam você.

![Tela do Windows com a pílula na borda direita. O ponteiro está sobre o Claude, com 72%, e o cartão ao lado mostra o limite semanal, a janela de 5 horas e três conversas em andamento.](docs/telas/cartao.png)

### Tem 63 visuais

Em cada um, a figura acompanha o número: a água do Maré baixa, o anel do Vinil encurta, o foguete fica mais perto da base. Todos reagem ao mouse, menos o Luar, que só cresce um pouco.

Os 37 últimos se movem mesmo com o mouse parado. Experimente os cinco novos. Em Teia, um fio segue o ponteiro. Em Vigília, os morcegos se espalham sobre a cidade. Passe o mouse sobre Forja para acelerar os reatores, sobre Tridente para levantar a pérola ou sobre Arcano para abrir o portal.

A animação pausa enquanto um jogo ou vídeo ocupa a tela inteira e respeita os efeitos de animação do Windows.

![Galeria dos 63 visuais. Na última fileira estão Teia, Vigília, Forja, Tridente e Arcano.](docs/telas/galeria.webp)

### Avisa antes de acabar

Quando sobram 20% ou menos, na semana ou na janela de 5 horas, a ferramenta ganha um sinal de atenção. Quando não há número, o painel diz por quê e o que fazer: entrar na conta, instalar o programa ou só esperar.

![À esquerda, o Claude com 12% e o aviso Acabando. À direita, o Claude pede para entrar na conta, o Codex está em pausa e o Antigravity está sem internet.](docs/telas/avisos.png)

### Experimente antes de escolher

Clique com o botão direito na pílula. O menu abre na categoria do seu visual. Clique em outra, como **Animes**, **Jogos**, **Filmes e séries** ou **Super-heróis**, para ver as miniaturas. O ponto ao lado do nome indica em qual categoria está o visual salvo.

Passe o mouse sobre uma miniatura para ver a prévia com seus números. Ao sair, a pílula volta ao visual marcado com ✓. **Clique na miniatura para salvar.** Para percorrer os 63 visuais de uma vez, clique em **Ver todos**. Volte pelo botão **Categorias**.

O controle abaixo das miniaturas ajusta o tamanho. Para mudar a pílula de lugar, arraste-a até a borda de qualquer monitor.

<p align="center">
  <img src="docs/telas/menu.png" width="420" alt="Prévia de Lumina em Filmes e séries. O ponto em Super-heróis indica onde está o visual salvo.">
</p>

### Aparece também perto do relógio

O ícone mostra os números, as barras ou só o símbolo. Dá para esconder a pílula e ficar apenas com ele.

![Os três desenhos do ícone na barra de tarefas: números, barras e símbolo.](docs/telas/bandeja.png)

### Reúne os ajustes em uma janela

Escolha quais ferramentas aparecem, qual limite do Antigravity vira o número da pílula, o idioma (português ou inglês) e se o painel abre com o Windows.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/telas/ajustes-escuro.png">
    <img src="docs/telas/ajustes-claro.png" width="584" alt="Janela de ajustes na aba Painel, com as três ferramentas ligadas e as opções do Antigravity.">
  </picture>
</p>

## Instalar

Você precisa do Windows 11 de 64 bits. O painel pergunta o saldo aos programas oficiais, então instale o de cada ferramenta que você usa, abra uma vez e entre na sua conta:

| Para ver o saldo do | Instale |
|---|---|
| Claude | [Claude Code](https://code.claude.com/docs/pt/setup), que vem nos planos pagos do Claude. Quem só tem o aplicativo do Claude no computador precisa instalar este também |
| Codex | [Codex de terminal](https://learn.chatgpt.com/docs/codex/cli) |
| Antigravity | [Antigravity CLI](https://antigravity.google/docs), o programa `agy` |

Depois, instale o painel. Não precisa de senha de administrador.

1. Baixe o [limites-das-ias.zip](https://github.com/maauricioozy/limites-das-ias/releases/latest/download/limites-das-ias.zip).
2. Clique com o botão direito no arquivo, abra **Propriedades**, marque **Desbloquear** e clique em **OK**. O Windows costuma barrar instalador que vem da internet sem assinatura digital paga, e este passo avisa que você confia no arquivo.
3. Clique com o botão direito de novo, escolha **Extrair Tudo** e abra a pasta que aparecer.
4. Dê dois cliques em **Instalar**.
5. A janela preta mostra o que vai fazer e pergunta se pode continuar. Aperte **Enter**.
6. No final, responda se o painel deve abrir junto com o Windows e se deve abrir agora.

Pronto. A pílula aparece na borda direita da tela, o ícone fica perto do relógio e o **Limites das IAs** entra no Menu Iniciar. O primeiro número leva alguns segundos.

> **Quer só conhecer?** Abra **Limites das IAs (demonstração)** no Menu Iniciar. Ela usa números inventados e não lê conta nenhuma.

> **E se faltar o Python?** É a linguagem em que o painel foi escrito. O instalador avisa e pergunta se pode instalar pelo winget, o instalador de programas da Microsoft. Sem o seu sim, ele só mostra onde baixar.

### Atualizar e desinstalar

- **Atualizar:** baixe a versão nova e repita os passos. O painel aberto fecha sozinho, e as suas escolhas continuam.
- **Desinstalar:** em **Configurações > Aplicativos > Aplicativos instalados**, procure **Limites das IAs** e clique em **Desinstalar**. O arquivo **Desinstalar** da pasta que você baixou faz o mesmo. Ele pergunta antes de apagar as suas escolhas.

### O que muda no seu computador

Tudo fica no seu usuário do Windows. `%APPDATA%` e `%LOCALAPPDATA%` são pastas dele: cole o caminho no Explorador de Arquivos para abrir.

| Onde | O que entra | Ao desinstalar |
|---|---|---|
| `%LOCALAPPDATA%\Programs\limites-das-ias` | O programa, com cerca de 1,4 MB | Sai |
| `%LOCALAPPDATA%\limites-das-ias` | Arquivos temporários do WebView2, a peça da Microsoft que desenha a janela | Sai |
| `%APPDATA%\limites-das-ias` | Suas escolhas, a última leitura e um registro de erros | Sai, se você quiser |
| Menu Iniciar | Dois atalhos, o do painel e o da demonstração | Saem |
| Registro do Windows | O nome em Aplicativos instalados e, se você quiser, a abertura junto com o Windows | Saem |
| `settings.json` do Claude Code | Só se você ligar os **Avisos na hora do Claude Code**: os ganchos, que são os comandos que avisam o painel, e uma cópia do arquivo feita antes | Os ganchos saem e a cópia fica |
| Python 3.13 e WebView2 | Só se faltarem e você disser sim | Ficam |

> **Use sempre o desinstalador.** Se você apagar a pasta na mão com os avisos ligados, o Claude Code continua chamando um programa que não existe mais.

## Como usar

| Você quer | Faça assim |
|---|---|
| Ver os detalhes | Passe o mouse sobre a ferramenta |
| Abrir a página de uso no site | Clique na ferramenta |
| Trocar o visual ou o tamanho | Botão direito na pílula |
| Mudar de lugar | Arraste a pílula até outra borda |
| Atualizar agora | Clique no ícone perto do relógio e escolha **Atualizar agora** |
| Esconder a pílula | **Ajustes > Painel > Mostrar o painel na borda da tela** |
| Ver as conversas em andamento | **Ajustes > Painel > Mostrar as conversas em andamento** |
| Trocar o desenho do ícone | **Ajustes > Ícone** |
| Fechar | Clique no ícone perto do relógio e escolha **Fechar** |

O painel pergunta o saldo quando abre e, depois, em geral a cada 5 ou 10 minutos. O número da pílula é o do limite semanal. Se um modelo do Claude tem uma semana só dele, vale a que está mais perto de acabar.

## Privacidade

- **O painel não lê sua senha nem a sua sessão.** Ele pergunta o saldo ao próprio Claude Code, ao Codex e ao Antigravity, que já estão com a sua conta, e não faz nenhuma conexão por conta própria. Esses programas falam com os serviços deles, como em qualquer uso.
- **Claude:** o pedido é `get_usage`, feito ao `claude -p`. Ele traz só os limites, os mesmos do comando `/usage`. Se o seu Claude Code não conhecer esse pedido, vale o relatório inteiro do `/usage`. Nas medições, nenhum dos dois gastou nada do limite.
- **Codex:** o pedido é `account/rateLimits/read`, feito ao `codex app-server`. Se o programa não responder, vale o último limite que ele mesmo anotou em `.codex\sessions`.
- **Antigravity:** o pedido é `agy usage --json`.
- **Conversas:** só se você ligar. O painel lê o fim dos arquivos de conversa que o Claude Code guarda no computador, para saber o nome da pasta e se ela espera você. Nada disso é gravado nem enviado.
- **O que fica gravado:** suas escolhas, os últimos percentuais e horários e um registro de erros. Para separar os créditos de cada conta do Codex, o painel guarda um resumo criptográfico, um código que não mostra qual é a conta.
- **WebView2:** a peça da Microsoft que desenha a janela costuma procurar atualizações sozinha. O painel a abre sem acesso a nenhum endereço da internet. Em 7 minutos de medição, nenhum processo do painel abriu conexão.

Nada vai para o autor. Não há conta, anúncio nem contagem de uso.

## Limites

- Este não é um produto oficial da Anthropic, da OpenAI nem do Google.
- O painel depende dos programas de cada empresa. Testado com Claude Code 2.1.357, Codex 0.177.1 e Antigravity CLI 1.6.1. O pedido de limites do Claude Code ainda é experimental, e uma mudança pode deixar o painel sem número até sair uma correção.
- Sem internet, o Claude Code repete o último saldo que guardou. O painel confere quando esse número foi contado e deixa de mostrá-lo depois de 15 minutos. Se o Claude Code não informar essa hora, o painel não tem como perceber.
- A pílula fica por cima de tudo, inclusive de um vídeo em tela cheia. Quando atrapalhar, esconda pelos ajustes.
- Os visuais que se movem o tempo todo gastam mais processador. Medimos de 0,6% a 1,7% de um Ryzen 5 7600X na Órbita, na Tempestade e no Dragão, com outros programas trabalhando. Em computador mais simples, a fatia é maior. A Maré, que só reage ao mouse, ficou perto de zero. Em notebook fora da tomada, prefira um visual como ela.
- Não foi testado no Windows 10 nem em computador com processador ARM. O instalador só aceita Python de 64 bits para Intel e AMD.
- O instalador foi testado pela linha de comando, com o arquivo marcado como vindo da internet. Não foram testados o duplo clique no Explorador de Arquivos nem a instalação de verdade do Python e do WebView2 pelo winget.
- Nos avisos na hora do Claude Code, o começo da conversa, o envio da pergunta e o fim foram testados em uma conversa de verdade. O aviso de que ela espera você passou só por teste simulado.

## Perguntas comuns

<details>
<summary><b>Perguntar o saldo gasta o meu limite?</b></summary>

Não. São os mesmos números que aparecem quando você digita `/usage` no Claude Code. Nas medições, o pedido não usou nenhum token, que é a unidade em que o uso é contado.

</details>

<details>
<summary><b>Uso só o aplicativo do Claude. Funciona?</b></summary>

Funciona depois que você instalar o Claude Code, que vem no mesmo plano pago. Abra uma vez, entre na sua conta e feche. Dali em diante o painel pergunta sozinho, com a janela escondida.

</details>

<details>
<summary><b>O número está diferente do que aparece no site. Por quê?</b></summary>

O site costuma mostrar quanto você **usou**, e o painel mostra quanto **resta**: 28% usados são 72% restantes. A leitura também pode ter alguns minutos. Escolha **Atualizar agora** e confira a hora da **Última leitura** no cartão.

</details>

<details>
<summary><b>Por que não existe um arquivo .exe?</b></summary>

O Controle Inteligente de Aplicativos do Windows 11 costuma barrar programas sem assinatura digital paga. O painel abre com o `pythonw.exe`, que vem no Python e já é assinado pela Python Software Foundation.

</details>

<details>
<summary><b>O painel parou de abrir depois que mexi no Python. E agora?</b></summary>

Abra o **Instalar** de novo. Ele procura o Python, refaz a ligação e mantém as suas escolhas.

</details>

<details>
<summary><b>Já uso o Codenotch. Os dois convivem?</b></summary>

Sim. Nome, pasta de dados e ganchos são outros. Se você usa Mac, vá direto ao [Codenotch](https://github.com/vinzdg/codenotch).

</details>

## Para quem programa

O painel é Python puro com WebView2, chamado direto pelo `ctypes`. Não há pacote para instalar nem etapa de montagem.

```text
limites.pyw       abre o painel
limites/          o programa
  app.py          janelas, ícone perto do relógio e ligação entre as partes
  providers.py    pergunta o saldo aos três programas
  ui/             as duas páginas, os 63 visuais e os textos
instalador/       instalar e desinstalar
testes/           testes do programa, das telas e do instalador
ferramentas/      fotos, GIF e ícone
```

```powershell
pythonw limites.pyw --demo               # números inventados
python limites.pyw --help                # todas as opções
python -m unittest discover -s testes    # o programa
node --test testes/interface.mjs         # as telas, no Edge sem janela (Node.js 22 ou mais novo)
```

A variável de ambiente `LIMITES_DADOS` muda a pasta de dados. O teste do instalador só roda com `LIMITES_TESTE_INSTALADOR=1`, porque escreve no registro do seu usuário e limpa no fim.

Quer melhorar alguma coisa? Comece pelo [CONTRIBUTING.md](.github/CONTRIBUTING.md). Achou uma falha de segurança? Veja o [SECURITY.md](.github/SECURITY.md).

## Licença e créditos

O código tem licença [MIT](LICENSE): você pode usar, mudar e distribuir, desde que mantenha os avisos de autoria.

Este projeto é derivado de dois outros, também com licença MIT:

- **[Codenotch](https://github.com/vinzdg/codenotch)**, de Vinz: a ideia e o painel original, para Mac.
- **[codenotch-windows](https://github.com/Im-Midi/codenotch-windows)**, de Im-Midi e colaboradores: a versão para Windows.

O nome e o desenho do Codenotch pertencem a Vinz. Por isso o Limites das IAs tem nome e ícone próprios, e nada aqui fala em nome dos dois projetos.

Claude, Codex e Antigravity são marcas da Anthropic, da OpenAI e do Google. Este projeto não tem ligação com essas empresas. Os símbolos vêm do [Lobe Icons](https://github.com/lobehub/lobe-icons), e as licenças inteiras estão em [LICENCAS-DE-TERCEIROS.md](docs/LICENCAS-DE-TERCEIROS.md).

Feito por Maurício Ribeiro.

<!-- outros-projetos -->
## Outros projetos

Todos de graça, em português e com o código aberto.

<table>
<tr>
<td width="50%"><a href="https://github.com/maauricioozy/caneta-de-tela"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/maauricioozy/caneta-de-tela/main/docs/capa-escuro.png"><img src="https://raw.githubusercontent.com/maauricioozy/caneta-de-tela/main/docs/capa-claro.png" alt="Caneta de tela: Risque, explique e copie qualquer coisa da tela."></picture></a></td>
<td width="50%"><a href="https://github.com/maauricioozy/voz-local"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/maauricioozy/voz-local/main/docs/capa-escuro.png"><img src="https://raw.githubusercontent.com/maauricioozy/voz-local/main/docs/capa-claro.png" alt="Voz Local: Fale. O texto aparece onde o cursor está."></picture></a></td>
</tr>
<tr>
<td width="50%"><a href="https://github.com/maauricioozy/pagina-inteira"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/maauricioozy/pagina-inteira/main/docs/capa-escuro.png"><img src="https://raw.githubusercontent.com/maauricioozy/pagina-inteira/main/docs/capa-claro.png" alt="Página Inteira: A página toda em uma imagem só."></picture></a></td>
<td width="50%"><a href="https://github.com/maauricioozy/dublador-ao-vivo"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/maauricioozy/dublador-ao-vivo/main/docs/capa-escuro.png"><img src="https://raw.githubusercontent.com/maauricioozy/dublador-ao-vivo/main/docs/capa-claro.png" alt="Dublador ao Vivo: O vídeo fala inglês. Você ouve em português."></picture></a></td>
</tr>
<tr>
<td width="50%"><a href="https://github.com/maauricioozy/vigia-de-sites"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/maauricioozy/vigia-de-sites/main/docs/capa-escuro.png"><img src="https://raw.githubusercontent.com/maauricioozy/vigia-de-sites/main/docs/capa-claro.png" alt="Vigia de Sites: Seu site caiu? Você fica sabendo antes do cliente."></picture></a></td>
<td width="50%"><a href="https://github.com/maauricioozy/kanban-atividades"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/maauricioozy/kanban-atividades/main/docs/capa-escuro.png"><img src="https://raw.githubusercontent.com/maauricioozy/kanban-atividades/main/docs/capa-claro.png" alt="Kanban de atividades: Tudo o que você precisa fazer, em um quadro só."></picture></a></td>
</tr>
<tr>
<td width="50%"><a href="https://github.com/maauricioozy/invictus-prospect-template"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/maauricioozy/invictus-prospect-template/main/docs/capa-escuro.png"><img src="https://raw.githubusercontent.com/maauricioozy/invictus-prospect-template/main/docs/capa-claro.png" alt="Prospecção B2B (Invictus): Uma lista de empresas da cidade pronta para ligar."></picture></a></td>
<td width="50%"><a href="https://github.com/maauricioozy/negativacao-ia"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/maauricioozy/negativacao-ia/main/docs/capa-escuro.png"><img src="https://raw.githubusercontent.com/maauricioozy/negativacao-ia/main/docs/capa-claro.png" alt="Negativação IA: O termo que só gasta sai da campanha com o seu ok."></picture></a></td>
</tr>
<tr>
<td width="50%"><a href="https://github.com/maauricioozy/agent-skills-ptbr"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/maauricioozy/agent-skills-ptbr/main/docs/capa-escuro.png"><img src="https://raw.githubusercontent.com/maauricioozy/agent-skills-ptbr/main/docs/capa-claro.png" alt="Skills em português: Métodos prontos para o seu agente trabalhar melhor."></picture></a></td>
</tr>
</table>
<!-- fim-outros-projetos -->
