# Como contribuir

Toda ajuda vale: contar o que não funcionou, sugerir uma ideia, corrigir um texto ou escrever código.

## Contar um problema ou dar uma ideia

Abra uma [issue](https://github.com/maauricioozy/limites-das-ias/issues/new/choose) e escolha o formulário. Escreva com as suas palavras. Um print ajuda, desde que você cubra nomes e dados pessoais. Falha de segurança tem um caminho próprio, em [SECURITY.md](SECURITY.md).

## Mudar o código

Você precisa do Windows, do Python 3.11 ou mais novo e, para os testes de tela, do Node.js 22 ou mais novo. Não há pacote para instalar.

1. Faça um fork e crie um ramo.
2. Abra a demonstração com `pythonw limites.pyw --demo`. Ela usa números inventados e guarda as escolhas em uma pasta separada.
3. Faça a mudança e olhe o resultado na borda da tela e na janela de ajustes, no claro e no escuro.
4. Rode `python -m unittest discover -s testes`. Se mexeu em uma tela, rode também `node --test testes/interface.mjs`.
5. Abra o pull request contando o que muda para quem usa.

Para o painel continuar pequeno e confiável:

- O painel pergunta o saldo ao programa oficial, pelo caminho que ele documenta. Ele nunca abre arquivo de login e nunca faz conexão própria. Há um teste que falha se isso mudar.
- O código usa só o que vem com o Python e com o Windows. As telas são JavaScript puro, sem etapa de montagem.
- Um visual novo entra em `limites/ui/temas.js` e no fim da lista `THEMES`, em `limites/config_store.py`. Ele precisa ser legível com 100%, com 5% e com 0%, e ser desenhado por você ou ter licença que permita o uso.
- Todo texto existe em português e em inglês, em `limites/ui/textos.js` ou `instalador/comum.ps1`.
- Arquivos `.ps1` ficam em UTF-8 com BOM. Sem isso, o PowerShell do Windows troca os acentos.
- Dados de exemplo são inventados.

As fotos e o GIF do README saem de `node ferramentas/fotos.mjs`.

Ao participar, você concorda com o [código de conduta](CODE_OF_CONDUCT.md).
