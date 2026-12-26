// Vetores decorativos gerados no build. Nenhum desenho ou script externo.
const paletas = {
  escudo: ['#102858', '#5ee2d6', '#6484ff'],
  conversa: ['#e3e7ff', '#3b4def', '#8253ed'],
  mapa: ['#d3f5f0', '#057b84', '#10baa1'],
  tempo: ['#ffe8d9', '#d85135', '#ff934c'],
  sinal: ['#1a2753', '#86b4ff', '#9783ff'],
  camadas: ['#eee3ff', '#6f3cc2', '#b266de'],
};
const repetir = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join('');
const brilho = (x, y, r) => `<path transform="translate(${x} ${y}) scale(${r / 40})" d="M0-40Q4-4 40 0Q4 4 0 40Q-4 4-40 0Q-4-4 0-40" fill="url(#cor)"/>`;
const formas = {
  escudo: `<g filter="url(#sombra)">
    <path d="M320 42Q384 83 452 91V165Q452 271 320 340Q188 271 188 165V91Q256 83 320 42Z" fill="url(#cor)" stroke="#c7fcff" stroke-width="4"/>
    <path d="M320 69Q375 102 427 111V165Q427 252 320 311Q213 252 213 165V111Q265 102 320 69Z" fill="#162f69" stroke="white" stroke-opacity=".6" stroke-width="2"/>
    <path d="M320 69Q375 102 427 111V165Q427 252 320 311Z" fill="#4066ae" opacity=".4"/>
    <path d="M285 175V150a35 35 0 0 1 70 0v25" fill="none" stroke="white" stroke-width="14"/>
    <rect x="258" y="163" width="124" height="88" rx="17" fill="white"/>
    <path d="M320 204V223" stroke="#264483" stroke-width="12" stroke-linecap="round"/>
    <circle cx="320" cy="199" r="13" fill="#264483"/>
  </g>${brilho(499,105,38)}${brilho(537,151,16)}${brilho(143,257,26)}`,
  conversa: `<g filter="url(#sombra)">
    <g transform="rotate(-8 284 162)">
      <path d="M155 107Q155 72 190 72H366Q401 72 401 107V190Q401 225 366 225H245L190 262V225Q155 225 155 190Z" fill="white"/>
      <rect x="189" y="108" width="139" height="13" rx="6" fill="url(#cor)"/>
      <path d="M195 147H356M195 177H260" stroke="#c7cffd" stroke-width="12" stroke-linecap="round"/>
    </g>
    <g transform="rotate(7 388 235)">
      <path d="M282 204Q282 172 314 172H465Q497 172 497 204V260Q497 292 465 292V326L412 292H314Q282 292 282 260Z" fill="url(#cor)" stroke="white" stroke-width="4"/>
      ${repetir(3,i=>`<circle cx="${349+i*41}" cy="232" r="11" fill="white"/>`)}
    </g>
  </g>${brilho(466,91,42)}${brilho(514,124,17)}${brilho(123,257,18)}`,
  mapa: `<path d="M90 190H252M320 148V103Q320 82 341 82H484M320 232V277Q320 298 341 298H484" fill="none" stroke="currentColor" stroke-width="5"/>
    <g filter="url(#sombra)">
      <rect x="108" y="147" width="111" height="86" rx="18" fill="white"/>
      <path d="M139 180H188M139 201H172" stroke="currentColor" stroke-width="8" stroke-linecap="round"/>
      <rect x="262" y="132" width="116" height="116" transform="rotate(45 320 190)" rx="15" fill="url(#cor)" stroke="white" stroke-width="4"/>
      ${repetir(2,i=>`<circle cx="482" cy="${82+i*216}" r="47" fill="white"/>`)}
    </g>
    <path d="M461 82l14 14 27-30M467 283l30 30m0-30-30 30" stroke="currentColor" stroke-width="8" stroke-linecap="round" fill="none"/>`,
  tempo: `<g filter="url(#sombra)">
      <circle cx="320" cy="190" r="136" fill="white"/>
      <path d="M320 190V54A136 136 0 0 1 438 258Z" fill="url(#cor)"/>
      ${repetir(12,i=>`<path transform="rotate(${i*30} 320 190)" d="M320 70v14" stroke="#52283f" stroke-width="5" stroke-linecap="round"/>`)}
      <path d="M249 151l71 39 52-66" stroke="#52283f" stroke-width="12" fill="none" stroke-linecap="round"/>
      <circle cx="320" cy="190" r="13" fill="currentColor"/>
    </g>${brilho(474,80,23)}${brilho(151,273,34)}`,
  sinal: `<g fill="none" stroke="#cddfff" opacity=".4">
    ${repetir(3,i=>`<circle cx="320" cy="190" r="${83+i*41}"/>`)}</g>
    <path d="M80 190H232L262 147L299 260L340 85L383 222L409 190H560" fill="none" stroke="url(#cor)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
    ${repetir(2,i=>`<circle cx="${80+i*480}" cy="190" r="16" fill="currentColor" stroke="white" stroke-width="6"/>`)}`,
  camadas: `<g filter="url(#sombra)" stroke-linejoin="round">
    ${repetir(3,i=>`<path d="M150 123L320 45L490 123L320 201Z" transform="translate(0 ${(2-i)*67})" fill="${i===2?'white':'url(#cor)'}" stroke="white" stroke-width="5"/>`)}
    <path d="M207 97L377 175M263 71L433 149M207 149L377 71M263 175L433 97" stroke="currentColor" stroke-width="5" opacity=".6"/>
    <path d="M263 123L320 97L377 123L320 149Z" fill="url(#cor)"/>
    </g>${brilho(506,248,26)}${brilho(139,72,18)}`,
};

export function capa(nome) {
  const [fundo, inicio, fim] = paletas[nome];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 380" color="${inicio}">
    <defs>
      <linearGradient id="cor" x2="1" y2="1"><stop stop-color="${inicio}"/><stop offset="1" stop-color="${fim}"/></linearGradient>
      <pattern id="grade" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="8" cy="8" r="1.15" fill="currentColor" opacity=".2"/></pattern>
      <filter id="sombra" x="-35%" y="-35%" width="180%" height="190%"><feDropShadow dx="0" dy="16" stdDeviation="12" flood-color="${inicio}" flood-opacity=".24"/></filter>
    </defs>
    <rect width="640" height="380" fill="${fundo}"/><rect width="640" height="380" fill="url(#grade)"/>
    <g stroke="url(#cor)" opacity=".36" fill="none" stroke-width="1.2">
    ${repetir(32,i=>`<path d="M-10 ${149+4*i}C160 ${-170+12*i} 437 ${578-9*i} 650 ${106+4*i}"/>`)}
    </g>${formas[nome]}
  </svg>`;
}
