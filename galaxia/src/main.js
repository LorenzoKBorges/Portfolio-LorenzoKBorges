import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { Galaxia, BRACOS, RAIO } from './galaxia.js';
// Mesmo modelo de arte da animação do Big Bang (pasta bigbang/src)
import { criarTexturas } from '../../bigbang/src/texturas.js';
import { globais } from '../../bigbang/src/materiais.js';
import { Ceu } from '../../bigbang/src/universo.js';

// ==================================================================
// Galáxia das favoritas: as 10 atividades preferidas, 2 de cada área.
// Cada atividade é um braço da galáxia (com um aglomerado de estrelas); os dois braços de uma
// área ficam um de frente para o outro e têm a cor dela. Dados: data/favoritas.js.
// ==================================================================

const reduzirMovimento = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fraco = matchMedia('(pointer: coarse)').matches || Math.min(innerWidth, innerHeight) < 600;
const COR = { escurecer: 1.35, saturacao: 1.4, roxo: 1 }; // cor final, igual à do Big Bang

const AREAS = window.FAVORITAS_AREAS || [];
const FAVORITAS = window.FAVORITAS || [];
const areaDe = (k) => AREAS.find((a) => a.id === (FAVORITAS[k] || {}).area) || AREAS[k % AREAS.length];

// ------------------------------------------------------------------ cena (como nos sistemas solares)

const palco = document.getElementById('palco');
const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, fraco ? 1.5 : 2));
renderer.setSize(innerWidth, innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.setClearColor('#050009');
palco.appendChild(renderer.domElement);

const cena = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, innerWidth / innerHeight, 0.5, 9000);

const alvoRender = new THREE.WebGLRenderTarget(innerWidth * renderer.getPixelRatio(), innerHeight * renderer.getPixelRatio(), {
  type: THREE.HalfFloatType,
  samples: 4,
});
const composer = new EffectComposer(renderer, alvoRender);
composer.addPass(new RenderPass(cena, camera));
const VERT_TELA = 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';
// limita o brilho antes do bloom: pontos muito estourados viram "quadrados" no desfoque
composer.addPass(
  new ShaderPass({
    uniforms: { tDiffuse: { value: null }, uMax: { value: 2.4 } },
    vertexShader: VERT_TELA,
    fragmentShader: `
      uniform sampler2D tDiffuse; uniform float uMax; varying vec2 vUv;
      void main() {
        vec3 c = texture2D(tDiffuse, vUv).rgb;
        float m = max(max(c.r, c.g), c.b);
        if (m > uMax) c *= uMax / m;
        gl_FragColor = vec4(c, 1.0);
      }`,
  })
);
const bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.75, 0.5, 0.42);
composer.addPass(bloom);
composer.addPass(new OutputPass());
composer.addPass(
  new ShaderPass({
    uniforms: { tDiffuse: { value: null }, uGama: { value: COR.escurecer }, uSat: { value: COR.saturacao }, uRoxo: { value: COR.roxo } },
    vertexShader: VERT_TELA,
    fragmentShader: `
      uniform sampler2D tDiffuse; uniform float uGama; uniform float uSat; uniform float uRoxo; varying vec2 vUv;
      void main() {
        vec3 c = texture2D(tDiffuse, vUv).rgb;
        float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
        c = max(mix(vec3(l), c, uSat), 0.0);
        c *= mix(vec3(1.0 + 0.04 * uRoxo, 1.0 - 0.2 * uRoxo, 1.0 + 0.08 * uRoxo), vec3(1.0), smoothstep(0.6, 1.0, l));
        c = pow(c, vec3(uGama));
        gl_FragColor = vec4(c, 1.0);
      }`,
  })
);

const controles = new OrbitControls(camera, renderer.domElement);
controles.enableDamping = true;
controles.dampingFactor = 0.06;
controles.enablePan = false;
controles.rotateSpeed = 0.55;
controles.zoomSpeed = 0.7;
const POLAR = [0.02, 2.3];
[controles.minPolarAngle, controles.maxPolarAngle] = POLAR;
let girarSozinho = !reduzirMovimento; // botão "Girar sozinho": a câmera gira devagar em volta
controles.autoRotate = girarSozinho;
controles.autoRotateSpeed = 0.22;

const tex = criarTexturas();
const ceu = new Ceu(cena, tex, fraco ? 0.45 : 1);
function ajustarEscalaPixel() {
  const h = renderer.getDrawingBufferSize(new THREE.Vector2()).y;
  globais.uEscalaPixel.value = h / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2));
}
ajustarEscalaPixel();

// ------------------------------------------------------------------ a galáxia

const galaxia = new Galaxia(cena, tex, fraco ? 0.5 : 1, Array.from({ length: BRACOS }, (_, k) => areaDe(k)));
const aglomerados = galaxia.aglomerados;

// ------------------------------------------------------------------ rótulos (HTML sobre o canvas)

const pad = (n) => String(n).padStart(2, '0');
const camadaRotulos = document.getElementById('rotulos');
const rotulos = aglomerados.map((g, k) => {
  const fav = FAVORITAS[k] || {};
  const area = areaDe(k);
  const el = document.createElement('button');
  el.type = 'button';
  el.className = `rotulo ${fav.titulo ? '' : 'vazio'}`;
  el.style.setProperty('--cor', area.cor);
  el.innerHTML =
    `<span class="r-linha"></span>` +
    `<span class="r-caixa"><span class="r-n">${pad(k + 1)}</span>` +
    `<span class="r-nome">${fav.titulo || 'Em breve'}</span>` +
    `<span class="r-area">${area.nome}${fav.ano ? ` · ${fav.ano}` : ''}</span></span>`;
  el.addEventListener('click', (e) => { e.stopPropagation(); focar(k); });
  el.addEventListener('pointerenter', () => { sobreRotulo = k; });
  el.addEventListener('pointerleave', () => { if (sobreRotulo === k) sobreRotulo = null; });
  camadaRotulos.append(el);
  return el;
});

// legenda das áreas (passar o mouse acende os dois braços da área)
const legenda = document.getElementById('legenda');
for (const a of AREAS) {
  const li = document.createElement('li');
  li.innerHTML = `<button type="button" class="leg-area" style="--cor:${a.cor}"><i></i>${a.nome}</button>`;
  const b = li.firstChild;
  b.addEventListener('pointerenter', () => { sobreArea = a.id; });
  b.addEventListener('pointerleave', () => { if (sobreArea === a.id) sobreArea = null; });
  b.addEventListener('focus', () => { sobreArea = a.id; });
  b.addEventListener('blur', () => { if (sobreArea === a.id) sobreArea = null; });
  legenda.append(li);
}

// ------------------------------------------------------------------ câmera

const VISTAS = {
  inclinada: () => (camera.aspect < 1 ? 1.15 : 0.62),
  cima: () => 1.52,
  rasante: () => 0.14,
};
let vistaAtual = 'inclinada';
// distância para a galáxia caber inteira, com margem para a interface de cima e de baixo
function distanciaVisao(elev = VISTAS[vistaAtual]()) {
  const tanV = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  const tanH = tanV * camera.aspect;
  const R = RAIO * 1.16; // (as pontas dos braços mais compridos passam do RAIO)
  return Math.max(R * 1.5, (R * 1.1) / tanH, (R * (Math.abs(Math.sin(elev)) + 0.46)) / tanV);
}
const CENTRO = new THREE.Vector3();
function posicaoVisao(out, azimute = 0.5, elev = VISTAS[vistaAtual]()) {
  return out.set(Math.sin(azimute) * Math.cos(elev), Math.sin(elev), Math.cos(azimute) * Math.cos(elev)).multiplyScalar(distanciaVisao(elev));
}

let viagem = null;
const suave = (x) => x * x * x * (x * (x * 6 - 15) + 10);
function viajar({ destinoPos, destinoAlvo, duracao, limites, aoChegar }) {
  controles.minDistance = 0;
  controles.maxDistance = Infinity;
  viagem = { t: 0, duracao: reduzirMovimento ? Math.min(duracao, 0.8) : duracao, deP: camera.position.clone(), deA: controles.target.clone(), destinoPos, destinoAlvo, limites, aoChegar };
  controles.enabled = false;
}
const vP = new THREE.Vector3();
const vA = new THREE.Vector3();
function passoViagem(dt) {
  if (!viagem) return;
  viagem.t += dt;
  const k = Math.min(1, viagem.t / viagem.duracao);
  const e = suave(k);
  viagem.destinoPos(vP);
  viagem.destinoAlvo(vA);
  camera.position.lerpVectors(viagem.deP, vP, e);
  controles.target.lerpVectors(viagem.deA, vA, e);
  if (k >= 1) {
    const fim = viagem.aoChegar;
    if (viagem.limites) [controles.minDistance, controles.maxDistance] = viagem.limites;
    viagem = null;
    controles.enabled = true;
    if (fim) fim();
  }
}
const limitesVisao = () => [RAIO * 0.35, distanciaVisao() * 1.8];
function verGalaxia(duracao = 1.6) {
  vRel.copy(camera.position).sub(controles.target);
  const azimute = Math.atan2(vRel.x, vRel.z);
  viajar({ destinoPos: (out) => posicaoVisao(out, azimute), destinoAlvo: (out) => out.copy(CENTRO), duracao, limites: limitesVisao() });
}

// ------------------------------------------------------------------ foco numa atividade

const cartao = {
  el: document.getElementById('cartao'),
  n: document.getElementById('cartao-n'),
  area: document.getElementById('cartao-area'),
  titulo: document.getElementById('cartao-titulo'),
  corpo: document.getElementById('cartao-corpo'),
};
let focado = null; // índice do braço aberto
let sobre = null; // braço com o mouse em cima (no canvas)
let sobreRotulo = null;
let sobreArea = null; // área com o mouse em cima (na legenda)
const vRel = new THREE.Vector3();
const vFoco = new THREE.Vector3();
const posFocoAnterior = new THREE.Vector3();

const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);
// texto, links e habilidades da atividade (a gaveta das habilidades começa fechada)
function conteudoCartao(fav) {
  if (!fav.titulo) return '<p class="ca-vazio">Aqui entra uma das duas atividades favoritas desta área.</p>';
  // (o material só carrega quando o cartão abre: o cartão é montado nessa hora)
  const midias = (fav.midia || [])
    .map((m) => {
      if (m.tipo === 'embed' || m.tipo === 'doc') return `<div class="ca-embed" style="aspect-ratio:${esc(m.ratio || (m.tipo === 'doc' ? '3/4' : '16/9'))}"><iframe loading="lazy" src="${esc(m.src)}" title="${esc(fav.titulo)}" allowfullscreen allow="fullscreen"></iframe></div>`;
      if (m.tipo === 'img') return `<a class="ca-img" href="${esc(m.src)}" target="_blank" rel="noopener" aria-label="Abrir a foto inteira"><img src="${esc(m.src)}" alt="${esc(m.alt || '')}"></a>`;
      return '';
    })
    .join('');
  const textos = (fav.texto || []).map((t) => `<p class="ca-texto">${esc(t)}</p>`).join('');
  const links = (fav.links || []).length
    ? `<div class="ca-links">${fav.links.map((l) => `<a class="ca-link" href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)} <span aria-hidden="true">↗</span></a>`).join('')}</div>`
    : '';
  const hab = fav.habilidades || [];
  const gaveta = hab.length
    ? `<details class="ca-gaveta"><summary>Habilidades <span class="ca-g-n">${hab.length}</span><span class="ca-g-icone" aria-hidden="true">+</span></summary>` +
      `<ul class="ca-skills">${hab.map(([c, d]) => `<li class="${/^C/.test(c) ? 'ca-comp' : ''}"><b>${esc(c)}</b><span>${esc(d)}</span></li>`).join('')}</ul></details>`
    : '';
  return midias + textos + links + gaveta;
}

function focar(k) {
  if (k === null || k === focado) return;
  focado = k;
  const fav = FAVORITAS[k] || {};
  const area = areaDe(k);
  document.body.classList.add('com-foco');
  document.documentElement.style.setProperty('--trilha', area.cor);
  cartao.n.textContent = `Braço ${pad(k + 1)}`;
  cartao.area.textContent = [area.nome, fav.ano].filter(Boolean).join(' · ');
  cartao.titulo.textContent = fav.titulo || 'Em breve';
  cartao.corpo.innerHTML = conteudoCartao(fav);
  cartao.el.hidden = false;
  cartao.el.scrollTop = 0;
  requestAnimationFrame(() => cartao.el.classList.add('on'));
  controles.autoRotate = false;
  // a câmera vai para perto do aglomerado, por fora da galáxia e um pouco acima,
  // olhando para ele com o núcleo ao fundo
  const g = aglomerados[k];
  const dist = camera.aspect < 1 ? 150 : 112;
  const destinoPos = (out) => {
    g.posicaoMundo(out);
    const fora = vFoco.copy(out).setY(0).normalize();
    return out.addScaledVector(fora, dist * 0.82).add(new THREE.Vector3(0, dist * 0.55, 0));
  };
  viajar({ destinoPos, destinoAlvo: (out) => g.posicaoMundo(out), duracao: 1.7, limites: [24, 320], aoChegar: () => g.posicaoMundo(posFocoAnterior) });
}
function desfocar() {
  if (focado === null) return;
  focado = null;
  document.body.classList.remove('com-foco');
  cartao.el.classList.remove('on');
  setTimeout(() => { if (focado === null) cartao.el.hidden = true; }, 350);
  controles.autoRotate = girarSozinho;
  verGalaxia();
}
document.getElementById('cartao-fechar').addEventListener('click', desfocar);

// ------------------------------------------------------------------ pontos de vista

function aplicarVista(nome) {
  if (!VISTAS[nome] || viagem) return;
  vistaAtual = nome;
  document.querySelectorAll('[data-vista]').forEach((b) => {
    const on = b.dataset.vista === nome;
    b.classList.toggle('ativo', on);
    b.setAttribute('aria-pressed', String(on));
  });
  if (focado !== null) {
    // em volta da atividade aberta, na mesma distância
    const g = aglomerados[focado];
    vRel.copy(camera.position).sub(controles.target);
    const d = vRel.length();
    const az = Math.atan2(vRel.x, vRel.z);
    const el = Math.min(VISTAS[nome](), 1.35);
    const dir = new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
    viajar({ destinoPos: (out) => g.posicaoMundo(out).addScaledVector(dir, d), destinoAlvo: (out) => g.posicaoMundo(out), duracao: 1.3, limites: [24, 320], aoChegar: () => g.posicaoMundo(posFocoAnterior) });
  } else verGalaxia(1.5);
}
document.querySelectorAll('[data-vista]').forEach((b) => b.addEventListener('click', () => aplicarVista(b.dataset.vista)));
const botaoGirar = document.getElementById('girar-sozinho');
botaoGirar.setAttribute('aria-pressed', String(girarSozinho));
botaoGirar.classList.toggle('ativo', girarSozinho);
botaoGirar.addEventListener('click', () => {
  girarSozinho = !girarSozinho;
  botaoGirar.setAttribute('aria-pressed', String(girarSozinho));
  botaoGirar.classList.toggle('ativo', girarSozinho);
  if (focado === null) controles.autoRotate = girarSozinho;
});

// ------------------------------------------------------------------ apresentação automática

// Ctrl+M (no portfólio ou aqui) liga a apresentação: a primeira atividade abre 5 s depois de a galáxia
// aparecer e, depois, a cada 17 s sem ninguém mexer em nada, abre a próxima atividade, na ordem dos braços (01, 02... 10 e volta para a 01).
// Qualquer movimento do mouse, toque, rolagem ou tecla recomeça a contagem.
const DESCANSO = 17; // segundos
const PRIMEIRA = 5; // a primeira atividade abre 5 s depois de a galáxia aparecer
const avisoApresentacao = document.getElementById('apresentacao');
const barraApresentacao = document.getElementById('apresentacao-barra');
const dicaApresentacao = document.getElementById('apresentacao-d');
const botaoAuto = document.getElementById('auto-btn');
// Dois jeitos de ligar: Ctrl+M (17 s entre as atividades, qualquer movimento recomeça a contagem) e o
// botão "Auto" do canto (5 s entre as atividades; mexer o mouse não atrapalha, só clique, rolagem ou tecla)
const MODOS = {
  ctrl: { primeira: PRIMEIRA, intervalo: DESCANSO, mouse: true, sair: ' · Ctrl+M para sair' },
  botao: { primeira: 5, intervalo: 5, mouse: false, sair: '' },
};
let apresentando = false;
let modo = MODOS.ctrl;
let parado = 0; // segundos sem mexer
function ligarApresentacao(sim, qual = 'ctrl') {
  apresentando = sim;
  modo = MODOS[qual];
  parado = 0;
  avisoApresentacao.hidden = !sim;
  botaoAuto.hidden = sim; // (ligado, o aviso faz o papel do botão: tem o "Parar")
  document.body.classList.toggle('apresentando', sim);
}
const mexeu = (e) => { if (e.type !== 'pointermove' || modo.mouse) parado = 0; };
for (const ev of ['pointermove', 'pointerdown', 'wheel', 'keydown', 'touchstart']) addEventListener(ev, mexeu, { passive: true, capture: true });
botaoAuto.addEventListener('click', () => ligarApresentacao(true, 'botao'));
document.getElementById('apresentacao-parar').addEventListener('click', () => ligarApresentacao(false));
function passoApresentacao(dt) {
  if (!apresentando) return;
  // (a contagem só anda com a galáxia pronta e a câmera parada)
  if (!viagem && entrada >= 1) parado += dt;
  // (antes da primeira atividade, a espera pode ser menor)
  const espera = focado === null ? modo.primeira : modo.intervalo;
  if (parado >= espera) {
    parado = 0;
    focar(focado === null ? 0 : (focado + 1) % BRACOS);
  }
  const dica = (focado === null ? `Primeira atividade em ${modo.primeira} s` : `Troca a cada ${modo.intervalo} s${modo.mouse ? ' parado' : ''}`) + modo.sair;
  if (dicaApresentacao.textContent !== dica) dicaApresentacao.textContent = dica;
  barraApresentacao.style.transform = `scaleX(${Math.min(1, parado / espera).toFixed(3)})`;
}
if (new URLSearchParams(location.search).has('apresentacao')) ligarApresentacao(true);

addEventListener('keydown', (e) => {
  if (e.ctrlKey && !e.altKey && e.key.toLowerCase() === 'm') {
    e.preventDefault();
    ligarApresentacao(!apresentando);
    return;
  }
  if (e.key === 'Escape') desfocar();
  if (focado !== null && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) focar((focado + (e.key === 'ArrowRight' ? 1 : BRACOS - 1)) % BRACOS);
});

// ------------------------------------------------------------------ mouse / toque

const raycaster = new THREE.Raycaster();
const ponteiro = new THREE.Vector2();
let ponteiroDentro = false;
let arrastou = false;
let inicioToque = null;
renderer.domElement.addEventListener('pointermove', (e) => {
  ponteiro.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
  ponteiroDentro = true;
  if (inicioToque && Math.hypot(e.clientX - inicioToque[0], e.clientY - inicioToque[1]) > 6) arrastou = true;
});
renderer.domElement.addEventListener('pointerleave', () => { ponteiroDentro = false; });
renderer.domElement.addEventListener('pointerdown', (e) => {
  inicioToque = [e.clientX, e.clientY];
  arrastou = false;
  ponteiro.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
});
renderer.domElement.addEventListener('pointerup', () => {
  inicioToque = null;
  if (arrastou) return;
  const k = bracoSobPonteiro();
  if (k !== null) focar(k);
});
function bracoSobPonteiro() {
  if (entrada < 0.9) return null;
  raycaster.setFromCamera(ponteiro, camera);
  const hit = raycaster.intersectObjects(aglomerados.map((g) => g.alvo), false)[0];
  return hit ? hit.object.userData.aglomerado.k : null;
}

function redimensionar() {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
  composer.setSize(innerWidth, innerHeight);
  bloom.resolution.set(innerWidth, innerHeight);
  ajustarEscalaPixel();
  if (focado === null && !viagem) controles.maxDistance = distanciaVisao() * 1.8;
}
addEventListener('resize', redimensionar);

// ------------------------------------------------------------------ quadro a quadro

let relogio = 0;
let entrada = 0; // a galáxia nascendo (0..1)
let giro = 0; // rotação do disco
let ritmo = 1; // velocidade da rotação (diminui no hover e no foco)
const destaques = new Array(BRACOS).fill(0);
const vSegue = new THREE.Vector3();
const desloc = [0, 0];
let ultimo = performance.now();

function quadro(agora) {
  const dt = Math.min((agora - ultimo) / 1000, 0.05);
  ultimo = agora;
  relogio += dt;
  entrada = Math.min(1, entrada + dt / (reduzirMovimento ? 0.6 : 3.4));
  passoApresentacao(dt);

  sobre = sobreRotulo ?? (ponteiroDentro && !viagem && !inicioToque ? bracoSobPonteiro() : null);
  renderer.domElement.style.cursor = sobre !== null ? 'pointer' : '';
  for (let k = 0; k < BRACOS; k++) {
    const on = k === focado || k === sobre || (sobreArea !== null && areaDe(k).id === sobreArea);
    destaques[k] += ((on ? 1 : 0) - destaques[k]) * (1 - Math.exp(-dt * 6));
  }
  galaxia.definirDestaques(destaques);

  const ritmoAlvo = focado !== null ? 0.15 : sobre !== null || sobreArea !== null ? 0.3 : 1;
  ritmo += (ritmoAlvo - ritmo) * (1 - Math.exp(-dt * 4));
  // o disco gira devagar (inteiro, sem enrolar os braços)
  giro -= dt * ritmo * (reduzirMovimento ? 0.012 : 0.035);
  globais.camPos.copy(camera.position);
  galaxia.atualizar(relogio, giro, 1, 1 - Math.pow(1 - entrada, 2.2));

  passoViagem(dt);
  // no foco, a câmera acompanha o aglomerado enquanto o disco gira
  if (focado !== null && !viagem) {
    aglomerados[focado].posicaoMundo(vSegue);
    vSegue.sub(posFocoAnterior);
    camera.position.add(vSegue);
    controles.target.add(vSegue);
    aglomerados[focado].posicaoMundo(posFocoAnterior);
  }
  // com o cartão aberto, a cena anda para o lado (ou para cima, no celular): o braço não fica embaixo dele
  const alvoDx = focado !== null && innerWidth > 720 ? (Math.min(380, innerWidth - 32) + 44) / 2 : 0;
  const alvoDy = focado !== null && innerWidth <= 720 ? cartao.el.offsetHeight / 2 : 0;
  desloc[0] += (alvoDx - desloc[0]) * (1 - Math.exp(-dt * 4));
  desloc[1] += (alvoDy - desloc[1]) * (1 - Math.exp(-dt * 4));
  if (Math.abs(desloc[0]) < 0.5 && Math.abs(desloc[1]) < 0.5) {
    if (camera.view && camera.view.enabled) camera.clearViewOffset();
  } else camera.setViewOffset(innerWidth, innerHeight, desloc[0], desloc[1], innerWidth, innerHeight);
  controles.update();
  posicionarRotulos();
  ceu.atualizar(relogio, camera, 1);
  composer.render();
}

// ------------------------------------------------------------------ rótulos na tela

// Cada rótulo fica ao lado do seu aglomerado (do lado de fora da galáxia, na tela);
// se dois se encostam, eles se afastam na vertical
const vTela = new THREE.Vector3();
const vCam = new THREE.Vector3();
const vCentroTela = new THREE.Vector3();
const caixas = [];
function posicionarRotulos() {
  caixas.length = 0;
  vCentroTela.copy(CENTRO).project(camera);
  const xCentro = (vCentroTela.x * 0.5 + 0.5) * innerWidth;
  const visivel = entrada > 0.92 && focado === null && !viagem;
  aglomerados.forEach((g, k) => {
    const el = rotulos[k];
    g.posicaoMundo(vTela);
    vCam.copy(vTela).project(camera);
    const naFrente = vCam.z < 1 && Math.abs(vCam.x) < 1.1 && Math.abs(vCam.y) < 1.1;
    const on = visivel && naFrente;
    el.classList.toggle('on', on);
    el.classList.toggle('destaque', destaques[k] > 0.5);
    if (!on) return;
    if (!el._tam || el._tamEm !== innerWidth) { el._tam = [el.offsetWidth, el.offsetHeight]; el._tamEm = innerWidth; }
    const [l, a] = el._tam;
    const x0 = (vCam.x * 0.5 + 0.5) * innerWidth;
    const y0 = (-vCam.y * 0.5 + 0.5) * innerHeight;
    const vao = innerWidth <= 720 ? 10 : 16; // largura da linha (igual ao CSS)
    // do lado de fora (em relação ao núcleo); se não couber, do outro lado
    let esq = x0 < xCentro;
    if (esq && x0 - vao - l < 8) esq = false;
    else if (!esq && x0 + vao + l > innerWidth - 8) esq = true;
    el.classList.toggle('esq', esq);
    let x = esq ? x0 - vao - l : x0 + vao;
    x = Math.min(Math.max(x, 8), innerWidth - 8 - l);
    caixas.push({ el, x, y: y0, y0, l, a, esq, fixo: destaques[k] > 0.5 });
  });
  for (let passo = 0; passo < 4; passo++) {
    caixas.sort((p, q) => p.y - q.y);
    for (let i = 0; i < caixas.length; i++) {
      for (let j = i + 1; j < caixas.length; j++) {
        const A = caixas[i];
        const B = caixas[j];
        if (A.x + A.l < B.x || B.x + B.l < A.x) continue;
        const sobra = (A.a + B.a) / 2 + 4 - (B.y - A.y);
        if (sobra <= 0) continue;
        if (A.fixo) B.y += sobra;
        else if (B.fixo) A.y -= sobra;
        else { A.y -= sobra / 2; B.y += sobra / 2; }
      }
    }
  }
  const vao = innerWidth <= 720 ? 10 : 16;
  for (const c of caixas) {
    const dy = c.y0 - c.y;
    c.el.style.setProperty('--dy', `${dy.toFixed(1)}px`);
    c.el.style.setProperty('--len', `${Math.hypot(vao, dy).toFixed(1)}px`);
    c.el.style.setProperty('--ang', `${(c.esq ? Math.atan2(dy, vao) : Math.atan2(-dy, vao)).toFixed(3)}rad`);
    c.el.style.transform = `translate(${c.x.toFixed(1)}px, ${c.y.toFixed(1)}px)`;
  }
}

// ------------------------------------------------------------------ começo

// chegada: a câmera começa longe e mergulha enquanto a galáxia nasce do centro
posicaoVisao(camera.position, 1.1, 1.0).multiplyScalar(2.6);
controles.target.copy(CENTRO);
viajar({ destinoPos: (out) => posicaoVisao(out, 0.5), destinoAlvo: (out) => out.copy(CENTRO), duracao: 3.6, limites: limitesVisao() });
renderer.setAnimationLoop(quadro);
document.body.classList.add('pronto');
// para testes: abre uma atividade, ou volta para a galáxia (null)
window.__galaxia = { focar: (k) => (k === null ? desfocar() : focar(k)), vista: aplicarVista, pular: () => { entrada = 1; if (viagem) viagem.t = viagem.duracao; }, esperar: (seg) => { parado += seg; } };
