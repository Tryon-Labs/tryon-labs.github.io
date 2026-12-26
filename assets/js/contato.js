(() => {
  const dialog = document.querySelector('#dialog-contato');
  const abrir = document.querySelector('#abrir-contato');
  const form = document.querySelector('#form-contato');
  const aviso = document.querySelector('#aviso-contato');
  if (!dialog.showModal) return;

  abrir.hidden = false;
  abrir.addEventListener('click', () => dialog.showModal());
  document.querySelector('#fechar-contato').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  function limparContato() {
    form.reset();
    form.elements.desafio.setCustomValidity('');
    aviso.textContent = '';
  }
  dialog.addEventListener('close', limparContato);
  window.addEventListener('pagehide', limparContato);
  form.addEventListener('input', () => {
    form.elements.desafio.setCustomValidity('');
    aviso.textContent = '';
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const dados = new FormData(form);
    const nome = dados.get('nome').trim();
    const empresa = dados.get('empresa').trim();
    const desafio = dados.get('desafio').trim();
    if (!desafio) {
      form.elements.desafio.setCustomValidity('Descreva o que você gostaria de melhorar.');
      form.elements.desafio.reportValidity();
      return;
    }
    const texto = [
      'Olá, TryonFlow! Meu nome é ' + nome + '.',
      empresa && 'Empresa: ' + empresa,
      'Assunto: ' + dados.get('assunto'),
      '\n' + desafio
    ].filter(Boolean).join('\n');
    abrirWhatsApp(texto);
    aviso.textContent = 'Revise a mensagem no WhatsApp. Se a janela não abriu, permita a abertura e tente de novo.';
  });
})();
