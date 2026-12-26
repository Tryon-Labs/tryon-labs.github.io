// Uma fita fechada em três dimensões, traçada com filamentos de luz.
const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
const {sin,cos,PI} = Math;
const volta = 2*PI;
ctx.translate(720,650);
ctx.globalCompositeOperation = 'multiply';
ctx.lineWidth = 2.2;
const linhas = 146;
const tons = ctx.createLinearGradient(-480,380,500,-450);
tons.addColorStop(0,'#2f4bde');
tons.addColorStop(.32,'#5864ff');
tons.addColorStop(.53,'#448eff');
tons.addColorStop(.72,'#6760fc');
tons.addColorStop(1,'#8e63f9');
ctx.strokeStyle = tons;
for (let i=0; i<linhas; i++) {
  const v = i/(linhas-1);
  ctx.globalAlpha = .62+.18*cos(6*PI*v);
  ctx.beginPath();
  for (let j=0; j<=900; j++) {
    const u = j*volta/900;
    const fase = 3*u + 2.9*v;
    const raio = 379 + 178*cos(fase) + 37*cos(2*fase);
    const x = raio*cos(2*u);
    const y = raio*sin(2*u);
    const z = 255*sin(fase) + 78*cos(2*u+volta*v);
    const a = y*.8-z*.6;
    const k = 1450/(1450-y*.6-z*.8);
    ctx.lineTo((x*.94+a*.342)*k, (a*.94-x*.342)*k);
  }
  ctx.stroke();
}
