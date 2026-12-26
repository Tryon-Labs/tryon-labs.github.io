(() => {
  const painel = document.querySelector('[data-calculo]');
  if (!painel) return;
  const campos = [...painel.querySelectorAll('input')];
  const saida = painel.querySelector('output');
  const formato = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 2 });

  function calcular() {
    if (campos.some(c => !c.validity.valid || !Number.isFinite(c.valueAsNumber))) {
      saida.textContent = 'Confira os quatro valores. Use um número inteiro de pedidos e tempos sem valores negativos.';
      return;
    }
    const [volume, antes, depois, manutencao] = campos.map(c => c.valueAsNumber);
    const saldo = volume * (antes - depois) / 60 - manutencao;
    const horas = Math.abs(saldo);
    const tempo = horas < 0.005 ? 'menos de 0,01 h' : formato.format(horas) + ' h';
    saida.textContent = horas < 1e-9 ? 'O tempo mensal fica igual.'
      : saldo > 0 ? 'Tempo liberado por mês · ' + tempo : 'Tempo a mais por mês · ' + tempo;
  }
  function restaurar() {
    campos.forEach(campo => { campo.value = campo.defaultValue; });
    calcular();
  }
  painel.addEventListener('input', calcular);
  painel.querySelector('button').addEventListener('click', restaurar);
  window.addEventListener('pagehide', restaurar);
  restaurar();
  painel.hidden = false;
})();
