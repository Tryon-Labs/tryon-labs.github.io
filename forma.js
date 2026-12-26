// Uma fita fechada em três dimensões, traçada com filamentos de luz.
const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
const {sin,cos,PI} = Math;
const volta = 2*PI;
ctx.translate(720,720);
ctx.globalCompositeOperation = 'lighter';
ctx.lineWidth = 1.5;
for (let i=0; i<230; i++) {
  const v = i/229;
  const cor = Math.round(114+113*v);
  ctx.strokeStyle = 'rgba('+Math.round(24+84*v)+','+cor+','+(177-18*v)+','+(0.41+0.18*cos(8*PI*v))+')';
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
