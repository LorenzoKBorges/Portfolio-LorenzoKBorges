import * as THREE from 'three';
// Mesmo modelo de arte da animação do Big Bang (pasta bigbang/src)
import { materialPontos, geometria, pontos, sprite, longeDaCamera } from '../../bigbang/src/materiais.js';
import { criarRng, gauss, smoothstep } from '../../bigbang/src/utils.js';

// ==================================================================
// A galáxia das favoritas: dez braços em espiral, dois de cada área (com a cor dela),
// um núcleo com buraco negro e, em cada braço, um aglomerado de estrelas: a atividade.
// ==================================================================

export const BRACOS = 10;
export const RAIO = 150;
const TAU = Math.PI * 2;

/** Ângulo (rad) do centro do braço `k` a uma distância `r` do núcleo (espiral logarítmica). */
export function anguloDoBraco(k, r) {
  return (k * TAU) / BRACOS + Math.log(Math.max(r, 1) / 8) * 1.25;
}
/** Distância do núcleo onde fica a atividade de cada braço (alternando, para os nomes não se encostarem). */
export const raioAtividade = (k) => RAIO * (k % 2 ? 0.8 : 0.62);

/** Buraco negro no núcleo, com o disco de acreção girando (o mesmo do Big Bang, menor). */
class BuracoNegro {
  constructor(pai, tex, q) {
    this.grupo = new THREE.Group();
    this.grupo.rotation.set(0.5, 0, 0.18); // disco inclinado em relação ao da galáxia
    pai.add(this.grupo);
    this.grupo.add(new THREE.Mesh(new THREE.SphereGeometry(3.2, 40, 28), new THREE.MeshBasicMaterial({ color: '#000000' })));
    const rand = criarRng(616);
    const n = Math.round(9000 * q);
    const aR = new Float32Array(n);
    const aAng = new Float32Array(n);
    const aY = new Float32Array(n);
    const aTam = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      aR[i] = 4.5 + 15 * Math.pow(rand(), 1.6);
      aAng[i] = rand() * TAU;
      aY[i] = gauss(rand) * 0.12 * (aR[i] / 8);
      aTam[i] = 0.1 + rand() * 0.2;
    }
    this.u = { uOpac: { value: 0 }, uT: { value: 0 } };
    this.grupo.add(
      pontos(
        geometria({ aR: [aR, 1], aAng: [aAng, 1], aY: [aY, 1], aTam: [aTam, 1] }, n),
        materialPontos({
          uniforms: this.u,
          perto: 4,
          cabecalho: 'attribute float aR; attribute float aAng; attribute float aY; attribute float aTam; uniform float uOpac; uniform float uT;',
          corpo: /* glsl */ `
            float ang = aAng + uT * 9.0 / pow(aR, 1.5);
            pos = vec3(cos(ang) * aR, aY, sin(ang) * aR);
            float quente = 1.0 - smoothstep(4.5, 19.5, aR);
            cor = mix(vec3(0.42, 0.16, 0.85), vec3(0.95, 0.35, 0.85), smoothstep(0.2, 0.6, quente));
            cor = mix(cor, vec3(1.0, 0.94, 1.0), smoothstep(0.75, 1.0, quente));
            cor *= 0.6 + 1.6 * quente;
            tam = aTam;
            alfa = uOpac;
          `,
        })
      )
    );
    this.anel = sprite(tex.anel, '#f5d0fe', 7.5, 0);
    this.grupo.add(this.anel);
  }

  atualizar(t, opac) {
    this.u.uOpac.value = opac;
    this.u.uT.value = t;
    this.anel.material.opacity = 0.6 * opac;
  }
}

/** O aglomerado de estrelas de uma atividade: uma estrela forte, um anel e estrelinhas em volta. */
class Aglomerado {
  constructor(pai, tex, q, k, cor) {
    this.k = k;
    this.r = raioAtividade(k);
    const a = anguloDoBraco(k, this.r);
    this.grupo = new THREE.Group();
    this.grupo.position.set(Math.cos(a) * this.r, 1.5, Math.sin(a) * this.r);
    pai.add(this.grupo);
    const c = new THREE.Color(cor);
    this.halo = sprite(tex.brilho, c, 34, 0);
    this.estrela = sprite(tex.brilho, new THREE.Color('#ffffff').lerp(c, 0.25), 9, 0);
    this.anel = sprite(tex.anel, c, 15, 0);
    this.grupo.add(this.halo, this.anel, this.estrela);

    const rand = criarRng(900 + k * 17);
    const n = Math.round(160 * Math.max(0.5, q));
    const pos = new Float32Array(n * 3);
    const sem = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const d = Math.abs(gauss(rand)) * 4.2;
      const ang = rand() * TAU;
      pos.set([Math.cos(ang) * d, gauss(rand) * 1.4, Math.sin(ang) * d], i * 3);
      sem[i] = rand();
    }
    this.u = { uOpac: { value: 0 }, uT: { value: 0 }, uDest: { value: 0 }, uCor: { value: c } };
    this.grupo.add(
      pontos(
        geometria({ position: [pos, 3], aSem: [sem, 1] }, n),
        materialPontos({
          uniforms: this.u,
          perto: 3,
          cabecalho: 'attribute float aSem; uniform float uOpac; uniform float uT; uniform float uDest; uniform vec3 uCor;',
          corpo: /* glsl */ `
            pos = position * (1.0 + uDest * 0.25);
            cor = mix(vec3(1.0, 0.97, 1.0), uCor, 0.35 + aSem * 0.5) * (1.2 + uDest * 1.0);
            tam = 0.28 + aSem * 0.4;
            alfa = uOpac * (0.6 + 0.4 * sin(uT * (1.5 + aSem * 3.0) + aSem * 40.0));
          `,
        })
      )
    );
    // alvo invisível para o clique e o hover (maior que o desenho, para ser fácil de acertar)
    this.alvo = new THREE.Mesh(new THREE.SphereGeometry(11, 12, 8), new THREE.MeshBasicMaterial({ visible: false }));
    this.alvo.userData.aglomerado = this;
    this.grupo.add(this.alvo);
    this.destaque = 0;
  }

  posicaoMundo(out) {
    return this.grupo.getWorldPosition(out);
  }

  atualizar(t, opac, outroEmDestaque) {
    const d = this.destaque;
    const apagar = 1 - 0.45 * outroEmDestaque * (1 - d);
    this.u.uOpac.value = opac * apagar;
    this.u.uT.value = t;
    this.u.uDest.value = d;
    const pulso = 0.85 + 0.15 * Math.sin(t * 2.1 + this.k);
    this.estrela.material.opacity = opac * (0.95 + d * 0.3) * apagar;
    this.estrela.scale.setScalar(9 * (1 + d * 0.35) * pulso);
    this.halo.material.opacity = opac * (0.22 + d * 0.3) * apagar * longeDaCamera(this.halo);
    this.anel.material.opacity = opac * (0.35 + d * 0.5) * apagar;
    this.anel.scale.setScalar(15 * (1 + d * 0.4));
    this.anel.material.rotation = t * 0.2 + this.k;
  }
}

export class Galaxia {
  /**
   * @param areas lista de { cor } na ordem dos braços (o braço k usa areas[k % areas.length])
   */
  constructor(cena, tex, q, areas) {
    this.grupo = new THREE.Group();
    this.grupo.rotation.x = 0; // o disco fica no plano horizontal
    cena.add(this.grupo);
    this.disco = new THREE.Group(); // o que gira (o grupo de fora só posiciona)
    this.grupo.add(this.disco);
    const corArea = (k) => new THREE.Color(areas[k % areas.length].cor);

    // ---- estrelas do disco
    const rand = criarRng(303);
    const n = Math.round(110000 * q);
    const aR = new Float32Array(n);
    const aAng = new Float32Array(n);
    const aY = new Float32Array(n);
    const aCor = new Float32Array(n * 3);
    const aTam = new Float32Array(n);
    const aSem = new Float32Array(n);
    const aBraco = new Float32Array(n);
    const cNucleo = new THREE.Color('#fff1f8');
    const cDentro = new THREE.Color('#e9dcff');
    const cEntre = new THREE.Color('#8f78d8');
    const cJovem = new THREE.Color('#ffffff');
    const c = new THREE.Color();
    // A borda não é um círculo: cada braço tem um comprimento, as pontas se desfazem aos poucos, a
    // poeira entre os braços tem um contorno ondulado e alguns aglomerados fracos ficam soltos por fora
    const rb = criarRng(55);
    // (os braços ímpares têm a atividade mais longe do núcleo, então nunca ficam curtos demais)
    const comprimento = Array.from({ length: BRACOS }, (_, k) => (k % 2 ? 1.02 : 0.9) + rb() * 0.32);
    const ondas = [[2, 0.1], [3, 0.08], [5, 0.05], [8, 0.03]].map(([f, amp]) => [f, amp, rb() * TAU]);
    const borda = (ang) => 1 + ondas.reduce((soma, [f, amp, fase]) => soma + amp * Math.sin(f * ang + fase), 0);
    const satelites = Array.from({ length: 4 }, () => {
      const ang = rb() * TAU;
      const d = RAIO * (1.22 + rb() * 0.3) * borda(ang);
      return [Math.cos(ang) * d, Math.sin(ang) * d, 4 + rb() * 5];
    });
    for (let i = 0; i < n; i++) {
      let r;
      let a;
      let y;
      let braco = -1;
      let apagar = 1; // perto das bordas as estrelas ficam mais fracas
      let tam = 0.28 + rand() * 0.42;
      const sorteio = rand();
      if (sorteio < 0.12) {
        // bojo central (com um vazio no meio, onde fica o buraco negro)
        r = 5 + Math.abs(gauss(rand)) * 15;
        a = rand() * TAU;
        y = gauss(rand) * 7 * Math.exp(-r / 16);
        c.copy(cNucleo).lerp(cDentro, rand() * 0.5);
      } else if (sorteio < 0.9) {
        // braços: cada um fica com a cor da sua área, mais forte na ponta. Cada braço tem um miolo
        // (estreito e forte) e um envelope (largo e mais fraco), que preenche o espaço até o vizinho
        braco = Math.floor(rand() * BRACOS);
        const envelope = sorteio > 0.75;
        const L = RAIO * comprimento[braco];
        // da metade do braço para fora as estrelas ficam cada vez mais raras (sorteio com descarte)
        // e mais fracas, até sumirem: a ponta se desfaz, sem uma borda
        let x;
        do x = 0.07 + 1.38 * Math.pow(rand(), 0.85);
        while (rand() > 1 - smoothstep(0.45, 1.45, x));
        r = L * x;
        apagar = 1 - 0.8 * smoothstep(0.5, 1.4, x);
        tam *= 1 - 0.35 * smoothstep(0.6, 1.4, x);
        const largura = envelope ? 0.19 : 0.095 + 0.05 * (r / RAIO); // (rad) o braço abre para a ponta
        a = anguloDoBraco(braco, r) + gauss(rand) * largura;
        y = gauss(rand) * (envelope ? 2.4 : 1.7) * (1 - (r / RAIO) * 0.5);
        const fora = smoothstep(0.12, 0.75, r / RAIO + (rand() - 0.5) * 0.15);
        c.copy(cDentro).lerp(corArea(braco), fora);
        if (envelope) {
          c.multiplyScalar(0.5);
          tam *= 0.85;
        } else if (rand() < 0.05) {
          c.lerp(cJovem, 0.5);
          tam *= 1.9;
        }
      } else if (sorteio < 0.985) {
        // poeira de estrelas fracas entre os braços: rareia aos poucos para fora (perfil exponencial)
        // e o contorno é ondulado
        a = rand() * TAU;
        r = Math.max(6 + rand() * 10, RAIO * 0.34 * -Math.log(1 - rand() * 0.985) * borda(a));
        apagar = 1 - 0.6 * smoothstep(RAIO * 0.6, RAIO * 1.3, r);
        y = gauss(rand) * 2.6;
        c.copy(cEntre).multiplyScalar(0.6);
        tam *= 0.8;
      } else {
        // aglomerados fracos soltos do lado de fora
        const [sx, sz, raio] = satelites[Math.floor(rand() * satelites.length)];
        const px = sx + gauss(rand) * raio;
        const pz = sz + gauss(rand) * raio;
        r = Math.hypot(px, pz);
        a = Math.atan2(pz, px);
        y = gauss(rand) * raio * 0.5;
        c.copy(cEntre).lerp(cDentro, rand() * 0.5).multiplyScalar(0.75);
        tam *= 0.9;
      }
      aR[i] = r;
      aAng[i] = a;
      aY[i] = y;
      const b = (0.55 + rand() * 0.7) * apagar;
      aCor.set([c.r * b, c.g * b, c.b * b], i * 3);
      aTam[i] = tam;
      aSem[i] = rand();
      aBraco[i] = braco;
    }
    this.u = {
      uOpac: { value: 0 },
      uT: { value: 0 },
      uEntrada: { value: 0 }, // 0..1: a galáxia nasce do centro para fora
      uDest: { value: new Array(BRACOS).fill(0) }, // destaque de cada braço (0..1)
      uAlgum: { value: 0 }, // algum braço em destaque (os outros apagam)
    };
    this.estrelas = pontos(
      geometria({ aR: [aR, 1], aAng: [aAng, 1], aY: [aY, 1], aCor: [aCor, 3], aTam: [aTam, 1], aSem: [aSem, 1], aBraco: [aBraco, 1] }, n),
      materialPontos({
        uniforms: this.u,
        perto: 6,
        cabecalho: /* glsl */ `
          attribute float aR; attribute float aAng; attribute float aY; attribute vec3 aCor;
          attribute float aTam; attribute float aSem; attribute float aBraco;
          uniform float uOpac; uniform float uT; uniform float uEntrada; uniform float uDest[${BRACOS}]; uniform float uAlgum;
        `,
        corpo: /* glsl */ `
          pos = vec3(cos(aAng) * aR, aY, sin(aAng) * aR);
          float d = 0.0;
          if (aBraco > -0.5) d = uDest[int(aBraco + 0.5)];
          // o braço em destaque acende; os outros (e o que fica entre eles) apagam um pouco
          float luz = (1.0 + d * 1.1) * (1.0 - uAlgum * 0.55 * (1.0 - d));
          cor = aCor * luz;
          tam = aTam * (1.0 + d * 0.35);
          alfa = uOpac * (0.85 + 0.15 * sin(uT * 2.0 + aSem * 50.0));
          // nascendo: as estrelas aparecem do centro para fora
          alfa *= smoothstep(aR - 25.0, aR, uEntrada * ${(RAIO * 1.6).toFixed(1)});
        `,
      })
    );
    this.disco.add(this.estrelas);

    // ---- nuvens de gás coloridas ao longo de cada braço
    this.nuvens = [];
    const rn = criarRng(77);
    for (let k = 0; k < BRACOS; k++) {
      for (let j = 0; j < 12; j++) {
        const r = RAIO * comprimento[k] * (0.18 + 0.064 * j + (rn() - 0.5) * 0.04);
        const a = anguloDoBraco(k, r) + gauss(rn) * 0.06;
        const s = sprite(tex.nuvens[(k + j) % tex.nuvens.length], corArea(k), 24 + rn() * 22 + r * 0.16, 0);
        s.position.set(Math.cos(a) * r, (rn() - 0.5) * 2, Math.sin(a) * r);
        s.material.rotation = rn() * TAU;
        // (as nuvens também apagam perto da ponta)
        s.userData = { k, r, op: (0.06 + rn() * 0.05) * (1 - 0.75 * smoothstep(0.45, 1, j / 11)) };
        this.disco.add(s);
        this.nuvens.push(s);
      }
    }

    // ---- núcleo
    this.nucleo = sprite(tex.brilho, '#ffe4f6', 64, 0);
    this.halo = sprite(tex.brilho, '#8b4dff', 460, 0);
    this.grupo.add(this.halo, this.nucleo);
    this.buraco = new BuracoNegro(this.grupo, tex, q);

    // ---- as atividades (um aglomerado por braço)
    this.aglomerados = Array.from({ length: BRACOS }, (_, k) => new Aglomerado(this.disco, tex, q, k, corArea(k)));
  }

  /** Destaque (0..1) do braço k; os valores são suavizados por quem chama. */
  definirDestaques(lista) {
    let max = 0;
    lista.forEach((d, k) => {
      this.u.uDest.value[k] = d;
      this.aglomerados[k].destaque = d;
      if (d > max) max = d;
    });
    this.u.uAlgum.value = max;
  }

  atualizar(t, giro, opac, entrada) {
    this.disco.rotation.y = giro;
    this.u.uOpac.value = opac;
    this.u.uT.value = t;
    this.u.uEntrada.value = entrada;
    const algum = this.u.uAlgum.value;
    const nascer = (r) => smoothstep(r - 25, r, entrada * RAIO * 1.6);
    for (const s of this.nuvens) {
      const d = this.u.uDest.value[s.userData.k];
      s.material.opacity = s.userData.op * opac * nascer(s.userData.r) * (1 + d * 1.6) * (1 - algum * 0.5 * (1 - d)) * longeDaCamera(s);
    }
    this.nucleo.material.opacity = 0.55 * opac * smoothstep(0, 0.25, entrada) * longeDaCamera(this.nucleo);
    this.halo.material.opacity = 0.12 * opac * smoothstep(0.1, 0.8, entrada) * longeDaCamera(this.halo);
    this.buraco.atualizar(t, opac * smoothstep(0, 0.2, entrada));
    for (const g of this.aglomerados) g.atualizar(t, opac * nascer(g.r), algum);
  }
}
