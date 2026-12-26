# TryonFlow

Página institucional e Tryon Discovery em [tryonflow.com](https://tryonflow.com/). O site usa HTML, CSS e JavaScript sem dependências em tempo de execução.

## Desenvolvimento

- `index.html` contém o conteúdo, a navegação e os diálogos.
- `assets/css` reúne os estilos da página, do fluxo e do Discovery.
- `assets/js` separa a ilustração, a interação com o mapa, os diálogos e a abertura do WhatsApp.
- `assets/img` e `assets/fontes` contêm as imagens, as fontes locais e as respectivas licenças.
- `_headers` define as políticas HTTP aplicadas pelo Cloudflare Pages.

Execute `node scripts/build.mjs` com Node.js 22 ou posterior. O processo valida as referências e prepara `dist/` com uma lista explícita de arquivos. Para testar localmente, abra `dist/index.html` ou sirva apenas o diretório `dist/`. Um servidor estático comum não aplica as regras de `_headers`.

## Publicação

O Cloudflare Pages publica a branch `main` automaticamente. Configure o comando `node scripts/build.mjs` e a saída `dist`. Ao adicionar recursos, atualize a lista do build. Se houver arquivos inesperados na saída, confira a pasta antes de tentar novamente.

Antes de enviar uma alteração, confira o diff e teste o layout no celular e no desktop, o mapa interativo, os diálogos e os links com âncora. Use dados fictícios e interrompa o teste antes de enviar qualquer mensagem.

## Privacidade

Este repositório é público. Não inclua arquivos de ambiente, dados de clientes nem credenciais, mesmo fora de `dist/`. A página monta a mensagem no navegador e só a compartilha com o WhatsApp ao clicar em continuar. O texto pode aparecer no histórico do navegador e passa a seguir as políticas do WhatsApp. Fechar o diálogo limpa o rascunho da página.
