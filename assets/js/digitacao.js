(() => {
  const grupo = document.querySelector('.frases');
  const botao = document.querySelector('#alternar-texto');
  const textos = Array.from(grupo.children, el => el.textContent);
  // As frases completas ocupam a mesma célula. A mais alta reserva o espaço dos botões.
  const atual = document.createElement('span');
  atual.className = 'atual';
  atual.setAttribute('aria-hidden', 'true');
  atual.innerHTML = '<span></span><span class="cursor"></span><span class="restante"></span>';
  grupo.append(atual);
  const reduzir = matchMedia('(prefers-reduced-motion: reduce)');
  let indice = 0, quantidade = 0, apagando = false, pausa = false, timer;

  function renderizar() {
    const frase = textos[indice];
    atual.firstChild.textContent = frase.slice(0, quantidade);
    atual.lastChild.textContent = frase.slice(quantidade);
    atual.classList.toggle('lendo', quantidade === frase.length);
    atual.classList.toggle('parada', pausa);
  }
  function programar(ms) {
    clearTimeout(timer);
    if (!pausa && !document.hidden && !reduzir.matches) timer = setTimeout(avancar, ms);
  }
  function avancar() {
    const frase = textos[indice];
    if (quantidade === frase.length) apagando = true;
    quantidade += apagando ? -1 : 1;
    if (quantidade === 0) {
      indice = (indice + 1) % textos.length;
      apagando = false;
    }
    renderizar();
    if (quantidade === frase.length) programar(3000);
    else if (!quantidade) programar(230);
    else programar(apagando ? 20 : (frase[quantidade-1] === ',' ? 175 : 47 + Math.random()*26));
  }
  function atualizar() {
    grupo.classList.toggle('ativa', !reduzir.matches);
    botao.hidden = reduzir.matches;
    botao.setAttribute('aria-label', pausa ? 'Retomar digitação' : 'Pausar digitação');
    botao.querySelector('path').setAttribute('d', pausa ? 'M5 3l11 7-11 7z' : 'M5 4h3v12H5zm7 0h3v12h-3z');
    renderizar();
    programar(quantidade === textos[indice].length ? 3000 : 150);
  }
  botao.addEventListener('click', () => {
    pausa = !pausa;
    if (pausa) quantidade = textos[indice].length;
    atualizar();
  });
  reduzir.addEventListener('change', atualizar);
  document.addEventListener('visibilitychange', atualizar);
  atualizar();
})();
