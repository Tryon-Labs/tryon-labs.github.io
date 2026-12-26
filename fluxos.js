(() => {
  const cenarios = {
    pedidos: {
      titulo: 'Do pagamento à expedição',
      alternativa: 'Simular falta de estoque',
      inicio: ['cartao', 'Pedido pago'],
      antes: [['mensagem', 'Cobrar confirmação'], ['tabela', 'Copiar para a planilha'], ['caixa', 'Separar o pedido']],
      depois: [['sincronia', 'Atualizar vendas'], ['estoque', 'Conferir estoque'], ['caixa', 'Iniciar separação']],
      final: 'O pagamento inicia a separação sem esperar que alguém copie os dados do pedido.',
      excecao: {
        antes: [['mensagem', 'Cobrar confirmação'], ['tabela', 'Copiar para a planilha'], ['alerta', 'Descobrir a falta na separação']],
        depois: [['sincronia', 'Atualizar vendas'], ['estoque', 'Detectar item em falta'], ['pessoa', 'Avisar o responsável']],
        final: 'O sistema identifica a falta antes da separação e encaminha apenas a pendência para a equipe.'
      }
    },
    atendimento: {
      titulo: 'Da solicitação de troca à resposta',
      alternativa: 'Simular troca fora do prazo',
      inicio: ['mensagem', 'Cliente pede troca'],
      antes: [['pessoa', 'Repassar entre filas'], ['busca', 'Procurar a política'], ['envio', 'Escrever a resposta']],
      depois: [['ia', 'IA resume o pedido'], ['documento', 'Sugerir resposta com a fonte'], ['pessoa', 'Atendente revisa e envia']],
      final: 'A IA reúne o contexto e sugere uma resposta. O atendente confere a regra antes de enviar.',
      excecao: {
        antes: [['pessoa', 'Repassar entre filas'], ['busca', 'Verificar datas à mão'], ['mensagem', 'Pedir análise por mensagem']],
        depois: [['ia', 'IA identifica a troca'], ['alerta', 'Detectar prazo vencido'], ['pessoa', 'Encaminhar para análise']],
        final: 'O responsável recebe a exceção com o histórico e as datas. A decisão continua com uma pessoa.'
      }
    },
    engenharia: {
      titulo: 'Da mudança na API à publicação',
      alternativa: 'Simular mudança incompatível',
      inicio: ['codigo', 'API alterada'],
      antes: [['pessoa', 'Pedir revisão manual'], ['busca', 'Conferir campos à mão'], ['nuvem', 'Publicar a versão']],
      depois: [['teste', 'Iniciar testes'], ['documento', 'Validar compatibilidade'], ['nuvem', 'Liberar a publicação']],
      final: 'O time troca conferências repetidas por testes que verificam a integração a cada mudança.',
      excecao: {
        antes: [['nuvem', 'Publicar sem testar'], ['alerta', 'Pedidos param de entrar'], ['busca', 'Investigar em produção']],
        depois: [['teste', 'Iniciar testes'], ['busca', 'Identificar o campo alterado'], ['bloqueio', 'Bloquear a publicação']],
        final: 'O teste mostra o campo incompatível e impede que a alteração interrompa os pedidos em produção.'
      }
    }
  };

  const desenhos = {
    cartao: 'M2 5h20v14H2zM2 10h20M6 15h4',
    mensagem: 'M3 4h18v13H9l-6 4V4Zm4 5h10M7 13h6',
    tabela: 'M3 3h18v18H3zM3 9h18M3 15h18M10 9v12',
    caixa: 'm12 2 9 5v10l-9 5-9-5V7l9-5Zm0 10 9-5M3 7l9 5v10M7.5 4.5l9 5V14',
    sincronia: 'M21 4v6h-6M3 20v-6h6M21 10a9 9 0 0 0-16-4M3 14a9 9 0 0 0 16 4',
    estoque: 'M3 3h18v18H3zM3 12h18M8 7h8M8 16h8',
    alerta: 'M12 2 1 21h22ZM12 9v5m0 3v.2',
    pessoa: 'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21a8 7 0 0 1 16 0',
    busca: 'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6',
    envio: 'm2 10 20-8-8 20-3-9-9-3Zm9 3L22 2',
    ia: 'M10 3c0 6-3 9-8 9 5 0 8 3 8 9 0-6 3-9 8-9-5 0-8-3-8-9Zm9-1v6m-3-3h6m-3 11v5m-2.5-2.5h5',
    documento: 'M5 2h10l4 4v16H5ZM14 2v5h5M8 12h8m-8 4h6',
    codigo: 'm7 6-6 6 6 6m10-12 6 6-6 6M14 3l-4 18',
    nuvem: 'M6 18a5 5 0 0 1 0-10 7 7 0 0 1 13 2 4 4 0 0 1-1 8M12 21V11m-4 4 4-4 4 4',
    teste: 'M9 2h6M10 2v7l-7 12h18L14 9V2M7 15h10',
    bloqueio: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM6 6l12 12',
    pausa: 'M8 5v14M16 5v14',
    tocar: 'M6 4v16l13-8Z'
  };
  function icone(nome) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + desenhos[nome] + '"/></svg>';
  }

  const painel = document.querySelector('#simulacao');
  const escolhas = document.querySelector('.cenarios');
  const trilhas = painel.querySelector('.trilhas');
  const alternar = painel.querySelector('#reproduzir');
  const excecao = painel.querySelector('#excecao');
  const resultado = painel.querySelector('#resultado');
  const reduzir = matchMedia('(prefers-reduced-motion: reduce)');
  const duracao = 11200;
  let tempo = 0, ultimo = 0, quadro = 0, visivel = false, pausado = false;
  let pistas = [];

  function criarPista(tipo, etapas, marcos, fim) {
    const pista = document.createElement('div');
    pista.className = 'pista ' + tipo;
    const titulo = tipo === 'antes' ? 'Antes' : 'Depois';
    pista.innerHTML = '<div class="legenda"><b>' + titulo + '</b><span></span></div>' +
      '<ol aria-label="' + titulo + '">' + etapas.map(([desenho, nome]) =>
        '<li><span class="no">' + icone(desenho) + '</span><span>' + nome + '</span></li>'
      ).join('') + '</ol>';
    trilhas.append(pista);
    return { nos: [...pista.querySelectorAll('li')], estado: pista.querySelector('.legenda span'), marcos, fim };
  }

  function desenhar() {
    for (const {nos, estado, marcos, fim} of pistas) {
      const concluido = tempo >= fim;
      const indice = marcos.findLastIndex(inicio => tempo >= inicio);
      const legenda = concluido ? 'Concluído' : 'Etapa ' + (indice + 1) + ' de 4';
      if (estado.textContent !== legenda) estado.textContent = legenda;
      nos.forEach((no, i) => {
        const classe = concluido || i < indice ? 'feito' : i === indice ? 'ativo' : '';
        if (no.className !== classe) no.className = classe;
        if (i === indice && i < nos.length - 1) {
          const fracao = (tempo - marcos[i]) / (marcos[i + 1] - marcos[i]);
          no.style.setProperty('--fracao', Math.max(0, (fracao - .25) / .75));
        }
      });
    }
  }

  function animar(agora) {
    if (ultimo) tempo = Math.min(duracao, tempo + agora - ultimo);
    ultimo = agora;
    desenhar();
    if (tempo === duracao) sincronizar();
    else quadro = requestAnimationFrame(animar);
  }

  function sincronizar() {
    cancelAnimationFrame(quadro);
    ultimo = 0;
    const fim = tempo >= duracao;
    const rodando = !fim && !pausado;
    painel.classList.toggle('rodando', rodando && visivel && !document.hidden);
    alternar.innerHTML = rodando ? icone('pausa') + 'Pausar' :
      icone('tocar') + (fim ? 'Rever' : 'Continuar');
    desenhar();
    if (rodando && visivel && !document.hidden) quadro = requestAnimationFrame(animar);
  }

  function montar() {
    const exemplo = cenarios[escolhas.querySelector(':checked').id];
    const fluxo = excecao.checked ? exemplo.excecao : exemplo;
    painel.querySelector('#processo').textContent = exemplo.titulo;
    painel.querySelector('.variacao label span').textContent = exemplo.alternativa;
    resultado.textContent = fluxo.final;
    trilhas.replaceChildren();
    // Tempos de ilustração, sem representar prazos reais nem estimativas comerciais.
    pistas = [
      criarPista('antes', [exemplo.inicio, ...fluxo.antes], [0, 2400, 6400, 9600], duracao),
      criarPista('depois', [exemplo.inicio, ...fluxo.depois], [0, 1400, 3000, 4600], 6000)
    ];
    tempo = reduzir.matches ? duracao : 0;
    sincronizar();
  }

  function reiniciar() {
    tempo = 0;
    pausado = false;
    sincronizar();
  }
  alternar.addEventListener('click', () => {
    if (tempo >= duracao) return reiniciar();
    pausado = !pausado;
    sincronizar();
  });
  painel.querySelector('#reiniciar').addEventListener('click', reiniciar);
  escolhas.addEventListener('change', () => { excecao.checked = false; montar(); });
  excecao.addEventListener('change', montar);
  reduzir.addEventListener('change', montar);
  document.addEventListener('visibilitychange', sincronizar);
  escolhas.hidden = painel.hidden = false;
  montar();
  new IntersectionObserver(([entrada]) => {
    visivel = entrada.isIntersecting;
    sincronizar();
  }, {threshold: 0}).observe(trilhas);
})();
