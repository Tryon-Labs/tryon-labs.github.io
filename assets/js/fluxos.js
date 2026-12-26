(() => {
  const caminhosTryon = [["inception","discovery"],["discovery","mapping"],["mapping","design"],["design","site"],["design","app"],["design","eco"],["site","live"],["app","live"],["eco","live"],["design","discovery"]];
  const painel = document.querySelector('.mapa');
  const quadro = painel.querySelector('.desenho');
  const svg = quadro.querySelector('.conexoes');
  const botoes = Array.from(quadro.querySelectorAll('[data-no]'));
  const nos = new Map(botoes.map(el => [el.dataset.no, el]));
  const titulo = painel.querySelector('#foco');
  const texto = painel.querySelector('#explicacao');
  const abrir = painel.querySelector('#projeto');
  const alternar = painel.querySelector('#reproduzir');
  const reduzir = matchMedia('(prefers-reduced-motion: reduce)');
  const ns = 'http://www.w3.org/2000/svg';
  const sequencia = [...nos.keys()];
  const pausa = 'M8 5v14M16 5v14';
  const play = 'M6 4v16l13-8Z';
  let atual = 0, escolha = null, parado = reduzir.matches, fim = false, visivel = false, timer;

  // Usa as caixas reais das etapas para que as rotas acompanhem a tipografia e o dispositivo.
  function desenhar() {
    const area = quadro.getBoundingClientRect();
    const compacto = getComputedStyle(quadro).getPropertyValue('--compacto').trim() === '1';
    svg.setAttribute('viewBox', '0 0 '+area.width+' '+area.height);
    const caixa = id => {
      const r = nos.get(id).getBoundingClientRect();
      const l = r.left-area.left, t = r.top-area.top;
      return {l,t,r:l+r.width,b:t+r.height,x:l+r.width/2,y:t+r.height/2};
    };
    const linhas = document.createDocumentFragment();
    const ponta = document.createElementNS(ns,'marker');
    ponta.id = 'seta-mapa';
    ponta.setAttribute('viewBox','0 0 10 10');
    ponta.setAttribute('markerWidth','9');
    ponta.setAttribute('markerHeight','9');
    ponta.setAttribute('markerUnits','userSpaceOnUse');
    ponta.setAttribute('refX','10');
    ponta.setAttribute('refY','5');
    ponta.setAttribute('orient','auto');
    const triangulo = document.createElementNS(ns, 'polygon');
    triangulo.setAttribute('points', '0,0 10,5 0,10');
    triangulo.setAttribute('fill', '#7888e3');
    triangulo.setAttribute('stroke', 'none');
    ponta.append(triangulo);
    linhas.append(ponta);
    for (const [de,para] of caminhosTryon) {
      const a = caixa(de), b = caixa(para);
      const volta = de === 'design' && para === 'discovery';
      const saida = de === 'design' && !volta;
      const chegada = para === 'live';
      let d;
      if (compacto) {
        if (volta) d = `M${a.r} ${a.y} h7 q7 0 7 -7 V${b.y+7} q0 -7 -7 -7 H${b.r}`;
        else if (saida) d = `M${a.x} ${a.b} v9 q0 9 -9 9 H17 q-9 0 -9 9 V${b.y-7} q0 7 7 7 H${b.l}`;
        else if (chegada) d = `M${a.r} ${a.y} h5 q7 0 7 7 V${b.t-26} q0 9 -9 9 H${b.x+8} q-8 0 -8 8 V${b.t}`;
        else d = `M${a.x} ${a.b}V${b.t}`;
      } else if (volta) {
        d = `M${a.x} ${a.t} v-8 q0 -10 -10 -10 H${b.x+10} q-10 0 -10 10 V${b.t}`;
      } else if (saida || chegada) {
        const y = (a.b+b.t)/2, sinal = Math.sign(b.x-a.x);
        const curva = sinal*12;
        d = Math.abs(a.x-b.x)<25 ? `M${a.x} ${a.b} L${b.x} ${b.t}` :
          `M${a.x} ${a.b} V${y-12} q0 12 ${curva} 12 H${b.x-curva} q${curva} 0 ${curva} 12 V${b.t}`;
      } else d = `M${a.r} ${a.y}H${b.l}`;
      const path = document.createElementNS(ns,'path');
      path.setAttribute('d', d);
      path.dataset.de = de;
      path.dataset.para = para;
      path.setAttribute('marker-end','url(#seta-mapa)');
      if (volta) path.classList.add('retorno');
      linhas.append(path);
    }
    svg.replaceChildren(linhas);
    iluminar();
  }

  function iluminar() {
    const id = sequencia[atual];
    for (const linha of svg.querySelectorAll('path')) {
      const {de,para} = linha.dataset;
      const valida = (para === id && !linha.classList.contains('retorno') && (id !== 'live' || !escolha || de === escolha))
        || (id === 'design' && de === 'design') || (de === id && para === 'live')
        || (id === 'inception' && de === id);
      linha.classList.toggle('sinal', valida);
    }
  }

  function tocar() {
    clearTimeout(timer);
    const ativo = !parado && !fim;
    const avanca = ativo && visivel && !document.hidden;
    const icone = document.createElementNS(ns, 'svg');
    icone.setAttribute('viewBox', '0 0 24 24');
    icone.setAttribute('aria-hidden', 'true');
    const linha = document.createElementNS(ns, 'path');
    linha.setAttribute('d', ativo ? pausa : play);
    icone.append(linha);
    alternar.replaceChildren(icone, ativo ? 'Pausar' : fim ? 'Rever' : 'Reproduzir');
    quadro.classList.toggle('rodando', avanca);
    if (avanca) timer = setTimeout(() => {
      if (atual === sequencia.length-1) { fim = true; tocar(); }
      else mostrar(atual+1);
    }, 5300);
  }

  function mostrar(indice, manual = false) {
    atual = indice;
    const id = sequencia[atual], el = nos.get(id);
    escolha = manual && el.dataset.assunto ? id : null;
    abrir.firstChild.textContent = escolha === 'site' ? 'Quero um site ' :
      escolha === 'app' ? 'Quero uma aplicação ' : escolha === 'eco' ? 'Quero integrar sistemas ' : 'Falar do meu projeto ';
    titulo.textContent = el.querySelector('strong').textContent;
    texto.textContent = el.dataset.detalhe;
    botoes.forEach(no => {
      no.setAttribute('aria-pressed', String(no === el));
      no.classList.toggle('escolhido', no === el && manual);
    });
    iluminar();
    tocar();
  }

  botoes.forEach((el,i) => el.addEventListener('click', () => {
    parado = true; fim = false;
    mostrar(i, true);
  }));
  function reiniciar() {
    parado = false; fim = false; mostrar(0);
  }
  alternar.addEventListener('click', () => {
    if (fim) return reiniciar();
    parado = !parado;
    tocar();
  });
  painel.querySelector('#reiniciar').addEventListener('click', reiniciar);
  abrir.addEventListener('click', event => {
    const botao = document.querySelector('#abrir-contato');
    if (botao.hidden) return;
    event.preventDefault();
    parado = true; tocar();
    const form = document.querySelector('#form-contato');
    if (escolha && !form.elements.desafio.value) {
      form.elements.assunto.value = nos.get(escolha).dataset.assunto;
      form.elements.assunto.dispatchEvent(new Event('input',{bubbles:true}));
    }
    botao.click();
  });
  reduzir.addEventListener('change', () => { parado = reduzir.matches; tocar(); });
  document.addEventListener('visibilitychange',tocar);
  painel.querySelector('.controles').hidden = false;
  mostrar(0);
  const observador = new ResizeObserver(desenhar);
  [quadro,...botoes].forEach(el => observador.observe(el));
  new IntersectionObserver(([entrada]) => {
    visivel = entrada.isIntersecting && entrada.intersectionRatio >= .25;
    tocar();
  },{threshold:[0,.25]}).observe(quadro);
})();
