// Diagnóstico guiado. As respostas ficam na página até o visitante abrir o WhatsApp.
(() => {
  const painel = document.querySelector('#discovery');
  if (!painel.showModal) return;
  const elemento = nome => painel.querySelector('#discovery-' + nome);
  const opcoes = elemento('opcoes');
  const pergunta = elemento('pergunta');
  const previa = elemento('mensagem');
  const enviar = elemento('enviar');
  const whatsapp = document.querySelector('#contato .whatsapp').href;
  elemento('direto').href = whatsapp;
  const prazos = [
    ['Nas próximas semanas', 'Leve um exemplo real para a conversa e defina o que precisa estar pronto primeiro.'],
    ['Neste trimestre', 'Combine com sua equipe como avaliar o primeiro teste antes de ampliar o projeto.'],
    ['Ainda estou pesquisando', 'Registre o cenário atual para comparar alternativas antes de decidir.']
  ];

  const caminhos = [
    {
      "objetivo": "Atrair novos clientes",
      "icone": "M3 17l6-6 4 4 8-10m-7 0h7v7",
      "pergunta": "Onde seus clientes encontram você hoje?",
      "cenarios": [
        {
          "resposta": "Só nas redes sociais",
          "titulo": "Uma página para sua oferta",
          "dica": "Escolha o serviço mais procurado, mostre um exemplo e leve o visitante ao WhatsApp com o pedido já identificado."
        },
        {
          "resposta": "Já tenho um site",
          "titulo": "Revisão da jornada de contato",
          "dica": "Percorra o site no celular como um cliente. Identifique onde ele desiste entre conhecer o serviço e pedir um orçamento."
        },
        {
          "resposta": "Por indicação",
          "titulo": "Um site para quem recebe indicações",
          "dica": "Reúna serviços, exemplos de trabalho e uma forma direta de pedir orçamento em um endereço fácil de compartilhar."
        }
      ]
    },
    {
      "objetivo": "Reduzir trabalho manual",
      "icone": "M5 5h14v14H5zM8 2v6m8-6v6M9 14l2 2 4-5",
      "pergunta": "O que mais toma tempo?",
      "cenarios": [
        {
          "resposta": "Copiar informações",
          "titulo": "Integração entre ferramentas",
          "dica": "Escolha um dado que a equipe digita duas vezes. Defina onde ele nasce e teste o envio automático para o destino."
        },
        {
          "resposta": "Cobrar aprovações",
          "titulo": "Um fluxo de aprovação",
          "dica": "Mapeie quem decide cada pedido e teste uma fila com responsável, prazo e aviso de pendência."
        },
        {
          "resposta": "Ler e separar documentos",
          "titulo": "Triagem com revisão humana",
          "dica": "Separe exemplos sem dados sensíveis. Compare uma regra simples com uma classificação por IA antes de escolher."
        }
      ]
    },
    {
      "objetivo": "Criar um app ou SaaS",
      "icone": "M3 5h18v14H3zM3 9h18M7 13l2 2-2 2m5 0h4",
      "pergunta": "Em que ponto está o produto?",
      "cenarios": [
        {
          "resposta": "Tenho uma ideia",
          "titulo": "Protótipo para validar a ideia",
          "dica": "Escolha uma tarefa central e observe futuros usuários tentando concluí-la em um protótipo."
        },
        {
          "resposta": "Já validei com usuários",
          "titulo": "Primeira versão do produto",
          "dica": "Escolha uma jornada completa que entregue valor. Adie as demais funções até observar o primeiro uso."
        },
        {
          "resposta": "Já tenho usuários",
          "titulo": "Evolução do produto",
          "dica": "Observe onde os usuários pedem ajuda com mais frequência e teste uma mudança nesse ponto."
        }
      ]
    },
    {
      "objetivo": "Conectar sistemas",
      "icone": "M2 3h7v7H2zM15 14h7v7h-7zM9 6h7q3 0 3 3v2M15 18H8q-3 0-3-3v-2",
      "pergunta": "Onde a informação se perde?",
      "cenarios": [
        {
          "resposta": "Entre duas ferramentas",
          "titulo": "Uma integração piloto",
          "dica": "Escolha o evento que inicia a transferência e confira como tratar falhas e registros duplicados."
        },
        {
          "resposta": "Entre várias equipes",
          "titulo": "Mapa das responsabilidades",
          "dica": "Desenhe a passagem de uma tarefa entre duas equipes e defina quem atualiza cada informação."
        },
        {
          "resposta": "Nos relatórios",
          "titulo": "Dados consistentes",
          "dica": "Escolha um indicador que diverge entre relatórios e identifique a origem de cada valor."
        }
      ]
    },
    {
      "objetivo": "Apoiar meu time técnico",
      "icone": "M7 7l-5 5 5 5m10-10 5 5-5 5M14 4l-4 16",
      "pergunta": "Qual é a prioridade do time?",
      "cenarios": [
        {
          "resposta": "Arquitetura",
          "titulo": "Revisão de arquitetura",
          "dica": "Escolha uma decisão técnica pendente e compare as opções com o time em termos de custo, risco e manutenção."
        },
        {
          "resposta": "Entregas mais rápidas",
          "titulo": "Mapeamento da entrega",
          "dica": "Acompanhe uma alteração até a publicação e identifique a espera mais longa. Teste uma mudança e meça novamente."
        },
        {
          "resposta": "Adotar IA",
          "titulo": "Piloto com a equipe",
          "dica": "Escolha uma tarefa recorrente e compare tempo, qualidade e esforço de revisão com e sem IA."
        }
      ]
    },
    {
      "objetivo": "Descobrir por onde começar",
      "icone": "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM16 8l-2.5 5.5L8 16l2.5-5.5Z",
      "pergunta": "O que você mais escuta na empresa?",
      "cenarios": [
        {
          "resposta": "“Ninguém sabe em que pé está”",
          "titulo": "Visibilidade do processo",
          "dica": "Mapeie um caso real. Marque em que etapa o responsável e o próximo passo deixam de ficar claros."
        },
        {
          "resposta": "“Temos que refazer tudo”",
          "titulo": "Mapeamento do retrabalho",
          "dica": "Compare duas tarefas refeitas e identifique qual informação faltou no início. Teste uma checagem nesse ponto."
        },
        {
          "resposta": "“Temos ideias demais”",
          "titulo": "Inception com a equipe",
          "dica": "Escolham um resultado prioritário e comparem duas ideias pelo esforço de testar e pelo impacto esperado."
        }
      ]
    }
  ];

  let etapa = 0;
  let caminho, cenario, prazo;
  const revisao = 4;
  const resultado = 3;

  function atualizarBotao() {
    enviar.hidden = !previa.value.trim();
  }
  enviar.addEventListener('click', () => abrirWhatsApp(previa.value));

  function opcao(texto, icone, escolher) {
    const botao = document.createElement('button');
    botao.type = 'button';
    if (icone) {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      const linha = document.createElementNS(svg.namespaceURI, 'path');
      linha.setAttribute('d', icone);
      svg.setAttribute('viewBox', '0 0 24 24');
      svg.setAttribute('aria-hidden', 'true');
      svg.append(linha);
      botao.append(svg);
    }
    botao.append(texto);
    botao.addEventListener('click', () => {
      escolher();
      previa.value = '';
      mostrar(etapa + 1);
    });
    opcoes.append(botao);
  }

  function mostrar(passagem) {
    etapa = passagem;
    opcoes.replaceChildren();
    elemento('voltar').hidden = etapa === 0;
    elemento('recomecar').hidden = etapa < resultado;
    elemento('direto').hidden = etapa >= resultado;
    elemento('resultado').hidden = etapa !== resultado;
    elemento('previa').hidden = etapa !== revisao;
    elemento('etapa').textContent = etapa === revisao ? 'Resumo do projeto' :
      etapa === resultado ? 'Primeiro passo sugerido' : 'Diagnóstico rápido · ' + (etapa + 1) + ' de 3';
    painel.querySelector('.progresso div').style.width = Math.min(100, (etapa + 1) * 100 / 3) + '%';
    const dica = elemento('dica');
    if (etapa === 0) {
      pergunta.textContent = 'O que você quer melhorar?';
      dica.textContent = 'Responda a três perguntas e veja por onde começar, sem cadastro.';
      caminhos.forEach(item => opcao(item.objetivo, item.icone, () => { caminho = item; }));
    } else if (etapa === 1) {
      pergunta.textContent = caminho.pergunta;
      dica.textContent = caminho.objetivo;
      caminho.cenarios.forEach(item => opcao(item.resposta, null, () => { cenario = item; }));
    } else if (etapa === 2) {
      pergunta.textContent = 'Quando pretende começar?';
      dica.textContent = caminho.objetivo + ' · ' + cenario.resposta;
      prazos.forEach(item => opcao(item[0], null, () => { prazo = item; }));
    } else if (etapa === resultado) {
      pergunta.textContent = cenario.titulo;
      dica.textContent = cenario.dica;
      elemento('prazo').textContent = prazo[1];
    } else {
      pergunta.textContent = 'Vamos conversar?';
      dica.textContent = 'Revise o resumo antes de compartilhá-lo com o WhatsApp. Evite dados confidenciais.';
      if (!previa.value.trim()) {
        previa.value = [
          'Olá, TryonFlow! Fiz o Tryon Discovery e quero conversar sobre meu projeto.',
          '', 'Objetivo: ' + caminho.objetivo,
          caminho.pergunta + ' ' + cenario.resposta,
          'Prazo: ' + prazo[0],
          'Primeiro passo sugerido: ' + cenario.titulo
        ].join('\n');
      }
      atualizarBotao();
    }
    painel.scrollTop = 0;
    pergunta.focus({preventScroll:true});
  }

  function abrir() {
    if (document.querySelector('dialog[open]')) return;
    painel.showModal();
    mostrar(etapa);
  }
  for (const gatilho of document.querySelectorAll('.abrir-discovery')) {
    gatilho.hidden = false;
    gatilho.addEventListener('click', abrir);
  }
  elemento('voltar').addEventListener('click', () => mostrar(etapa - 1));
  function limparResumo() {
    caminho = cenario = prazo = undefined;
    previa.value = '';
    etapa = 0;
    enviar.hidden = true;
    elemento('dica').textContent = '';
    elemento('prazo').textContent = '';
  }
  window.addEventListener('pagehide', limparResumo);
  elemento('recomecar').addEventListener('click', () => {
    limparResumo();
    mostrar(0);
  });
  elemento('revisar').addEventListener('click', () => mostrar(revisao));
  previa.addEventListener('input', atualizarBotao);
  elemento('fechar').addEventListener('click', () => painel.close());
  painel.addEventListener('click', e => { if (e.target === painel) painel.close(); });
  painel.addEventListener('close', () => {
    limparResumo();
    if (location.hash === '#discovery') history.replaceState(history.state, '', location.pathname + location.search);
  });
  function verificarLink() {
    if (location.hash === '#discovery') abrir();
  }
  window.addEventListener('hashchange', verificarLink);
  verificarLink();
})();
