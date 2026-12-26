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
      'Olá, Tryon Labs! Meu nome é ' + nome + '.',
      empresa && 'Empresa: ' + empresa,
      'Assunto: ' + dados.get('assunto'),
      '\n' + desafio
    ].filter(Boolean).join('\n');
    const destino = new URL(document.querySelector('#contato .whatsapp').href);
    destino.searchParams.set('text', texto);
    // O link só é montado no dispositivo do visitante, ao confirmar o formulário.
    const link = document.createElement('a');
    link.href = destino.href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = 'Abrir a conversa novamente';
    aviso.replaceChildren('Para concluir, toque em Enviar no WhatsApp. ', link);
    link.click();
  });
})();
