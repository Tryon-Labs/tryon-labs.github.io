# TryonFlow

Página institucional, [blog](https://tryonflow.com/blog/) e Tryon Discovery em [tryonflow.com](https://tryonflow.com/). O site usa HTML, CSS e JavaScript sem dependências em tempo de execução. Consulte os [princípios de serviço e conteúdo](./CORE.md).

## Desenvolvimento

- `index.html` contém o conteúdo, a navegação e os diálogos.
- `assets/css` reúne os estilos da página, do fluxo e do Discovery.
- `assets/js` separa a ilustração, a interação com o mapa, os diálogos e a abertura do WhatsApp.
- `assets/img` e `assets/fontes` contêm as imagens, as fontes locais e as respectivas licenças.
- `_headers` define as políticas HTTP aplicadas pelo Cloudflare Pages.

Execute `node scripts/build.mjs` com Node.js 22 ou posterior. O processo valida os links e prepara `dist/` com uma lista explícita de arquivos. Para navegar pelo blog localmente, sirva apenas `dist/` na raiz de um servidor HTTP com suporte a `index.html` por diretório. Um servidor estático comum não aplica as regras de `_headers`.

## Publicar um artigo

1. Registre os dados e as fontes em `conteudo/artigos.mjs`. O primeiro artigo aparece em destaque. Use uma data ISO e um endereço curto e estável.
2. Escreva o corpo em `conteudo/<slug>.html`. Use parágrafos e subtítulos `<h2 id="identificador">Título</h2>` para compor o sumário. Revise fontes novas antes de autorizar seus domínios no build.
3. Escolha uma ilustração de `scripts/capas.mjs`. O arquivo `scripts/blog.mjs` monta o índice, os artigos e o sitemap. Para trocar as três chamadas da página inicial, edite `#leituras` em `index.html`.
4. Execute o build e teste o menu, a leitura, as referências, o contato e o Discovery. Em caso de mudança de endereço, cuide também dos links antigos e dos arquivos gerados anteriormente. Não edite `dist/` à mão.

## Publicação

O Cloudflare Pages publica a branch `main` automaticamente. Configure o comando `node scripts/build.mjs` e a saída `dist`. Ao adicionar recursos, atualize a lista do build. Se houver arquivos inesperados na saída, confira a pasta antes de tentar novamente.

Antes de enviar uma alteração, confira o diff e teste o layout no celular e no desktop, o mapa interativo, os diálogos e os links com âncora. Use dados fictícios e interrompa o teste antes de enviar qualquer mensagem.

## Privacidade

Este repositório é público. Não inclua arquivos de ambiente, dados de clientes nem credenciais, mesmo fora de `dist/`. A página monta a mensagem no navegador e só a compartilha com o WhatsApp ao clicar em continuar. O texto pode aparecer no histórico do navegador e passa a seguir as políticas do WhatsApp. Fechar o diálogo limpa o rascunho da página.
