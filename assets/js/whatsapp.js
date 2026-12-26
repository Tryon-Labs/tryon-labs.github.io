// Só compartilha a mensagem após o clique. O rascunho não fica em um href da página.
function abrirWhatsApp(mensagem) {
  const texto = mensagem.trim();
  if (!texto) return;
  const destino = new URL(document.querySelector('#contato .whatsapp').href);
  if (destino.origin !== 'https://wa.me' || !/^\/\d+$/.test(destino.pathname)) return;
  destino.searchParams.set('text', texto);
  window.open(destino.href, '_blank', 'noopener,noreferrer');
}
