/*
 * Onda de nebulosas: a transição entre o portfólio e os sistemas solares.
 *
 * Ida (portfólio -> sistemas): uma onda de nebulosas atravessa a tela da esquerda para a direita,
 * com a borda ondulada; o que está na página é empurrado na frente dela, girando e sumindo. Quando
 * a nebulosa cobre tudo, abre sistemas.html — que começa coberta pela mesma nebulosa (mesma textura,
 * mesma posição) e a onda segue para a direita, revelando os sistemas.
 * Volta (sistemas -> portfólio): o mesmo, da direita para a esquerda.
 *
 * Sem bibliotecas: canvas 2D com uma textura de nebulosa feita uma vez (ruído fractal distorcido).
 * Para quem pediu menos movimento ou está no modo leve, não há onda (só troca de página).
 *
 * Uso:
 *   Nebulosa.ir(destino, seletores)   na página de partida (seletores: o que é empurrado)
 *   Nebulosa.voltar(destino)          volta, da direita para a esquerda
 *   Na chegada, a página precisa ter <canvas id="nebulosa" class="nebulosa"> logo no começo do
 *   <body> seguido deste script, e a classe nebulosa-chegando ou nebulosa-voltando no <html>
 *   (posta por um script no <head>, a partir de sessionStorage 'lkb-nebulosa').
 */
(function () {
  'use strict';
  var html = document.documentElement;
  var reduzir = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function leve() { try { return localStorage.getItem('lkb-modo') === 'leve'; } catch (e) { return false; } }
  function ligada() { return !reduzir && !leve(); }
  function guardar(k, v) { try { sessionStorage.setItem(k, v); } catch (e) { /* sem armazenamento */ } }
  function ler(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }

  var sstep = function (a, b, x) { var t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  var mistura = function (a, b, t) { return a + (b - a) * t; };
  var suave = function (k) { return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; };
  var suaveSeno = function (k) { return 0.5 - Math.cos(Math.PI * k) / 2; };

  // números pseudoaleatórios com semente: a mesma nebulosa nas duas páginas
  function rng(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // ---------------------------------------------------------------- textura (feita uma vez)
  var texturaPronta = null;
  function textura() {
    if (texturaPronta) return texturaPronta;
    var W = 360, H = 200;
    var r = rng(20241);
    var N = 128, grade = new Float32Array(N * N);
    for (var i = 0; i < N * N; i++) grade[i] = r();
    // periódico em x (período px): a textura emenda sem costura quando é repetida lado a lado
    function ruido(x, y, px) {
      var xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
      var u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
      var x0 = ((xi % px) + px) % px, y0 = ((yi % N) + N) % N, x1 = (x0 + 1) % px, y1 = (y0 + 1) % N;
      var a = grade[y0 * N + x0], b = grade[y0 * N + x1], c = grade[y1 * N + x0], d = grade[y1 * N + x1];
      return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
    }
    var P = 5; // período em x, nas unidades do ruído (dobra a cada oitava)
    function fbm(x, y) {
      var s = 0, a = 0.5, px = P;
      for (var o = 0; o < 5; o++) { s += a * ruido(x, y, px); x *= 2; y *= 2; px *= 2; a *= 0.5; }
      return s / 0.97;
    }
    var c = document.createElement('canvas');
    c.width = W; c.height = H;
    var g = c.getContext('2d');
    var img = g.createImageData(W, H), p = img.data;
    for (var y = 0; y < H; y++) {
      for (var x = 0; x < W; x++) {
        var u = (x / W) * P, v = (y / H) * 2.9;
        var qx = fbm(u + 1.7, v + 9.2), qy = fbm(u + 3.3, v + 2.8);
        var n = fbm(u + 1.9 * qx, v + 1.9 * qy);
        var dens = sstep(0.36, 0.8, n);
        var miolo = sstep(0.58, 0.92, n);
        // cor: violeta <-> magenta, com regiões azuladas e o miolo lavanda
        var m = sstep(0.4, 0.68, qx), az = sstep(0.55, 0.8, qy) * 0.55;
        var R = mistura(124, 196, m), G = mistura(58, 40, m), B = mistura(237, 214, m);
        R = mistura(R, 84, az); G = mistura(G, 78, az); B = mistura(B, 236, az);
        var esc = 0.32 + 0.68 * dens;
        R = mistura(R * esc, 246, miolo * 0.65); G = mistura(G * esc, 218, miolo * 0.65); B = mistura(B * esc, 255, miolo * 0.65);
        var k = (y * W + x) * 4;
        p[k] = R; p[k + 1] = G; p[k + 2] = B; p[k + 3] = Math.pow(dens, 1.15) * 245;
      }
    }
    g.putImageData(img, 0, 0);
    texturaPronta = c;
    return c;
  }

  // ---------------------------------------------------------------- a onda
  function Onda(canvas) {
    var ctx = canvas.getContext('2d');
    var tex = textura();
    var r = rng(77);
    var estrelas = [];
    for (var i = 0; i < 150; i++) estrelas.push({ x: r(), y: r(), s: 0.6 + r() * 1.5, f: r() * 6.28, b: 0.4 + r() * 0.6 });
    var fiapos = [];
    for (var j = 0; j < 9; j++) fiapos.push({ y: (j + 0.5) / 9 + (r() - 0.5) * 0.08, d: 30 + r() * 140, raio: 70 + r() * 120, f: r() * 6.28, cor: r() < 0.5 ? '192,38,211' : '124,58,237' });
    var esc = 0.6; // menos pixels: a nebulosa é suave, e o navegador amplia
    var W = 0, H = 0;
    // a máscara (o lado coberto, com a borda ondulada) é montada num canvas à parte e aplicada de uma
    // vez: no canvas 2D, o modo "destination-in" apaga tudo o que fica fora do que se desenha
    // (em pouquíssimos pixels: ampliada, a borda fica lisa e esfumada, sem degraus)
    var mascara = document.createElement('canvas');
    var mctx = mascara.getContext('2d');
    var escM = 0.12;
    function tamanho() {
      W = innerWidth; H = innerHeight;
      canvas.width = Math.max(1, Math.round(W * esc));
      canvas.height = Math.max(1, Math.round(H * esc));
      mascara.width = Math.max(1, Math.ceil(W * escM));
      mascara.height = Math.max(1, Math.ceil(H * escM));
    }
    tamanho();
    addEventListener('resize', tamanho);

    // x da borda da onda na altura y (ondulada, e a ondulação anda)
    function borda(x0, y, t) {
      return x0 + Math.sin(y * 0.0062 + t * 2.0) * H * 0.075 + Math.sin(y * 0.018 - t * 3.1 + 1.3) * H * 0.03;
    }

    // lado +1: a nebulosa ocupa o lado esquerdo da borda; -1: o lado direito.
    // direcao: para onde a onda anda (+1 direita, -1 esquerda): as camadas e as estrelas vão junto
    function desenhar(x0, lado, t, deriva, direcao) {
      ctx.setTransform(esc, 0, 0, esc, 0, 0);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, W, H);
      // fundo escuro (esconde a página por baixo)
      var fundo = ctx.createLinearGradient(0, 0, W, H);
      fundo.addColorStop(0, '#0b0417');
      fundo.addColorStop(1, '#05020b');
      ctx.fillStyle = fundo;
      ctx.fillRect(0, 0, W, H);
      // três camadas da textura, cada uma andando num ritmo (dá profundidade)
      var camadas = [[2.1, 0.6, 30], [1.4, 0.75, 70], [0.95, 0.85, 130]];
      for (var c = 0; c < camadas.length; c++) {
        var sc = camadas[c][0], tw = W * sc, th = H * sc * 1.05;
        var ox = ((deriva * camadas[c][2] * direcao) % tw + tw) % tw;
        var oy = (H - th) / 2 + Math.sin(deriva * 0.35 + c * 2) * H * 0.03;
        ctx.globalAlpha = camadas[c][1];
        ctx.globalCompositeOperation = c ? 'lighter' : 'source-over';
        ctx.drawImage(tex, ox - tw, oy, tw, th);
        ctx.drawImage(tex, ox, oy, tw, th);
        if (ox - tw > 0) ctx.drawImage(tex, ox - 2 * tw, oy, tw, th);
      }
      // estrelas
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = '#efe7ff';
      for (var e = 0; e < estrelas.length; e++) {
        var s = estrelas[e];
        ctx.globalAlpha = s.b * (0.6 + 0.4 * Math.sin(t * 2.2 + s.f));
        var sx = (((s.x * W + deriva * 40 * direcao) % W) + W) % W;
        ctx.fillRect(sx, s.y * H, s.s, s.s);
      }
      // máscara: só fica a nebulosa do lado coberto, com a borda ondulada e esfumada
      // (uma linha de pixels da máscara por vez, em pixels inteiros: sem frestas entre as linhas)
      mctx.setTransform(1, 0, 0, 1, 0, 0);
      mctx.clearRect(0, 0, mascara.width, mascara.height);
      var F = Math.max(120, W * 0.16) * escM;
      for (var k = 0; k < mascara.height; k++) {
        var bx = borda(x0, (k + 0.5) / escM, t) * escM;
        var g = lado > 0
          ? mctx.createLinearGradient(bx - F, 0, bx + F * 0.12, 0)
          : mctx.createLinearGradient(bx + F, 0, bx - F * 0.12, 0);
        g.addColorStop(0, 'rgba(0,0,0,1)');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        mctx.fillStyle = g;
        mctx.fillRect(0, k, mascara.width, 1);
      }
      ctx.globalCompositeOperation = 'destination-in';
      ctx.globalAlpha = 1;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(mascara, 0, 0, canvas.width, canvas.height);
      ctx.setTransform(esc, 0, 0, esc, 0, 0);
      // fiapos de nebulosa na frente da onda
      ctx.globalCompositeOperation = 'lighter';
      for (var f = 0; f < fiapos.length; f++) {
        var q = fiapos[f], fy = q.y * H + Math.sin(t * 1.3 + q.f) * 20;
        var fx = borda(x0, fy, t) + direcao * (q.d * 0.6 + Math.sin(t * 2 + q.f) * 25);
        if (fx < -q.raio || fx > W + q.raio) continue;
        var rg = ctx.createRadialGradient(fx, fy, 0, fx, fy, q.raio);
        rg.addColorStop(0, 'rgba(' + q.cor + ',0.28)');
        rg.addColorStop(1, 'rgba(' + q.cor + ',0)');
        ctx.globalAlpha = 1;
        ctx.fillStyle = rg;
        ctx.fillRect(fx - q.raio, fy - q.raio, q.raio * 2, q.raio * 2);
      }
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
    }
    // onde a borda precisa estar para a tela ficar toda coberta ou toda livre (conta a ondulação e o esfumado)
    function limites(lado) {
      var F = Math.max(120, W * 0.16), A = H * 0.105;
      return lado > 0
        ? { livre: -0.12 * F - A, coberto: W + F + A }
        : { livre: W + 0.12 * F + A, coberto: -F - A };
    }
    return { desenhar: desenhar, borda: borda, limites: limites, largura: function () { return W; } };
  }

  // ---------------------------------------------------------------- o que é empurrado pela onda
  var empurrados = [];
  function coletar(seletores) {
    if (!seletores) return [];
    var todos = [].slice.call(document.querySelectorAll(seletores)).filter(function (el) {
      if (el.offsetParent === null && getComputedStyle(el).position !== 'fixed') return false;
      var r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth;
    });
    var lista = todos.filter(function (el) { return !todos.some(function (o) { return o !== el && o.contains(el); }); });
    var r = rng(5);
    return lista.map(function (el) {
      var b = el.getBoundingClientRect();
      var tr = getComputedStyle(el).transform;
      el.style.transition = 'none';
      return { el: el, x: b.left, xd: b.right, yc: b.top + b.height / 2, tr: tr === 'none' ? '' : tr, giro: (r() - 0.5) * 0.6, sobe: (r() - 0.5) * 60, hit: -1 };
    });
  }
  function empurrar(lista, onda, x0, t) {
    for (var i = 0; i < lista.length; i++) {
      var o = lista[i];
      var alcance = onda.borda(x0, o.yc, t) - (o.x + 20); // quanto a onda já passou do começo do elemento
      if (alcance <= 0) continue;
      if (o.hit < 0) o.hit = t;
      var dt = t - o.hit;
      var dx = alcance * 1.1 + 700 * dt * dt;           // empurrado na frente da onda, cada vez mais rápido
      var dy = o.sobe * Math.min(1, dt * 2);
      var rot = o.giro * (1 - Math.exp(-dt * 3));
      o.el.style.transform = 'translate(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px) rotate(' + rot.toFixed(3) + 'rad) ' + o.tr;
      o.el.style.opacity = Math.max(0, 1 - dt / 0.75).toFixed(2);
    }
  }
  // na volta a onda vem da direita: empurra para a esquerda
  function empurrarParaEsquerda(lista, onda, x0, t) {
    for (var i = 0; i < lista.length; i++) {
      var o = lista[i];
      var alcance = (o.xd - 20) - onda.borda(x0, o.yc, t);
      if (alcance <= 0) continue;
      if (o.hit < 0) o.hit = t;
      var dt = t - o.hit;
      var dx = -(alcance * 1.1 + 700 * dt * dt);
      var dy = o.sobe * Math.min(1, dt * 2);
      var rot = -o.giro * (1 - Math.exp(-dt * 3));
      o.el.style.transform = 'translate(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px) rotate(' + rot.toFixed(3) + 'rad) ' + o.tr;
      o.el.style.opacity = Math.max(0, 1 - dt / 0.75).toFixed(2);
    }
  }
  function soltarEmpurrados() {
    empurrados.forEach(function (o) { o.el.style.transform = ''; o.el.style.opacity = ''; o.el.style.transition = ''; });
    empurrados = [];
  }

  function canvasDaOnda() {
    var c = document.getElementById('nebulosa');
    if (!c) {
      c = document.createElement('canvas');
      c.id = 'nebulosa';
      c.className = 'nebulosa';
      c.setAttribute('aria-hidden', 'true');
      document.body.appendChild(c);
    }
    return c;
  }

  // ---------------------------------------------------------------- partir (ida ou volta)
  var partindo = false;
  function partir(destino, sentido, seletores, marca) {
    if (partindo) return;
    if (!ligada()) { location.href = destino; return; }
    partindo = true;
    var c = canvasDaOnda();
    html.classList.add('nebulosa-indo');
    var onda = Onda(c);
    empurrados = coletar(seletores);
    // a onda entra pelo lado de onde vem e cobre a tela (a borda está na tela o tempo todo)
    var lim = onda.limites(sentido);
    var de = lim.livre, para = lim.coberto;
    var dur = 2.1;
    // o tempo da onda anda no máximo 1/10 s por quadro: se a página engasgar, a onda não pula
    var t = 0, antes = performance.now();
    var foi = false;
    (function passo(agora) {
      if (!partindo) return;
      t += Math.min(0.1, Math.max(0, (agora - antes) / 1000));
      antes = agora;
      var k = Math.min(1, t / dur);
      var x0 = de + (para - de) * suaveSeno(k);
      onda.desenhar(x0, sentido, t, t, sentido);
      if (sentido > 0) empurrar(empurrados, onda, x0, t);
      else empurrarParaEsquerda(empurrados, onda, x0, t);
      if (k >= 1 && !foi) {
        foi = true;
        // a outra página começa exatamente nesta nebulosa (posição das camadas e lado da onda)
        guardar('lkb-nebulosa', marca);
        guardar('lkb-nebulosa-fase', String(t));
        location.href = destino;
      }
      requestAnimationFrame(passo); // continua mexendo enquanto a outra página carrega
    })(antes);
  }

  // ---------------------------------------------------------------- chegar (a nebulosa sai e revela a página)
  function chegar(sentido, pronta) {
    var c = document.getElementById('nebulosa');
    if (!c) return;
    var onda = Onda(c);
    var fase = parseFloat(ler('lkb-nebulosa-fase')) || 2;
    try { sessionStorage.removeItem('lkb-nebulosa-fase'); } catch (e) { /* nada */ }
    // a borda que sai: começa com a tela toda coberta, do lado de onde a onda veio, e atravessa
    var lado = -sentido; // o lado coberto é o da frente da borda que sai
    var lim = onda.limites(lado);
    var de = lim.coberto, para = lim.livre;
    var t0 = performance.now(), antes = t0;
    var t = fase, prog = -1, lisos = 0;
    onda.desenhar(de, lado, fase, fase, sentido);
    html.classList.add('nebulosa-pronta');
    (function passo(agora) {
      var dt = Math.max(0, (agora - antes) / 1000);
      antes = agora;
      // espera a página ficar pronta E rodando liso (montar o 3D trava a página por um instante;
      // se a nebulosa saísse antes, ela pularia quase até o fim)
      lisos = dt < 0.15 ? lisos + 1 : 0;
      var esperou = agora - t0;
      if (prog < 0 && ((esperou > 450 && pronta() && lisos >= 6) || esperou > 4000)) prog = 0;
      var passo1 = Math.min(0.1, dt); // e o tempo anda no máximo 1/10 s por quadro
      t += passo1;
      if (prog >= 0) prog = Math.min(1, prog + passo1 / 1.9);
      var k = Math.max(0, prog);
      onda.desenhar(de + (para - de) * suaveSeno(k), lado, t, t, sentido);
      if (k < 1) requestAnimationFrame(passo);
      else html.classList.remove('nebulosa-chegando', 'nebulosa-voltando', 'nebulosa-pronta');
    })(t0);
  }

  // ao chegar por uma onda, a página já começa coberta (antes de aparecer)
  if (html.classList.contains('nebulosa-chegando')) {
    chegar(1, function () { return document.body && document.body.classList.contains('pronto'); });
  } else if (html.classList.contains('nebulosa-voltando')) {
    chegar(-1, function () { return document.readyState !== 'loading'; });
  }

  // voltou pelo botão do navegador com a página guardada na memória: desfaz a partida
  addEventListener('pageshow', function (e) {
    if (!e.persisted) return;
    partindo = false;
    soltarEmpurrados();
    html.classList.remove('nebulosa-indo', 'nebulosa-chegando', 'nebulosa-voltando', 'nebulosa-pronta');
  });

  window.Nebulosa = {
    _teste: { Onda: Onda, coletar: coletar, empurrar: empurrar, empurrarParaEsquerda: empurrarParaEsquerda, suave: suaveSeno }, // (para testes)
    ligada: ligada,
    ir: function (destino, seletores) { partir(destino, 1, seletores, 'ida'); },
    voltar: function (destino, seletores) { partir(destino, -1, seletores, 'volta'); },
  };
})();
