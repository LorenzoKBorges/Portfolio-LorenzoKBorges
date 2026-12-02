/* Portfólio · 3° ano
   Monta as trilhas (básicas / técnicas), as páginas de cada matéria e as
   interações. Os dados ficam em data/3ano.js (objeto PORTFOLIO). */

const TRILHAS = {
  basicas: { nome: 'Matérias básicas', curto: 'Básica', cor: 'var(--bas)' },
  tecnicas: { nome: 'Matérias técnicas', curto: 'Técnico', cor: 'var(--tec)', corTexto: 'var(--tec-ink)', corSobre: 'var(--tec-on)' }
};

const $ = (sel, root = document) => root.querySelector(sel);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = (n) => String(n).padStart(2, '0');
const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;

// ---------------------------------------------------------------- início

function renderHome() {
  const todas = [...PORTFOLIO.basicas, ...PORTFOLIO.tecnicas];
  const unicas = new Set(todas.flatMap((m) => m.atividades));

  $('#hero-stats').innerHTML = [
    [unicas.size, 'atividades e projetos'],
    [PORTFOLIO.basicas.length, 'matérias básicas'],
    [PORTFOLIO.tecnicas.length, 'matérias técnicas']
  ].map(([n, l]) => `<div><dt>${pad(n)}</dt><dd>${l}</dd></div>`).join('');

  for (const trilha of Object.keys(TRILHAS)) {
    const lista = PORTFOLIO[trilha];
    const total = lista.reduce((s, m) => s + m.atividades.length, 0);
    $(`#count-${trilha}`).textContent = `${pad(lista.length)} matérias · ${pad(total)} trabalhos`;
    $(`#grid-${trilha}`).innerHTML = lista.map((m, i) => {
      const areas = [...new Set(m.atividades.map((a) => a.area).filter(Boolean))];
      const n = m.atividades.length;
      return `
        <a class="subject-card${n ? '' : ' is-empty'}" href="#/${trilha}/${m.id}">
          <span class="sc-index">${pad(i + 1)}</span>
          <span class="sc-count">${n ? plural(n, 'trabalho', 'trabalhos') : 'em breve'}</span>
          <h4 class="sc-title">${esc(m.nome)}</h4>
          <p class="sc-desc">${esc(m.desc)}</p>
          ${areas.length > 1 ? `<span class="sc-areas">${areas.map(esc).join(' · ')}</span>` : ''}
          <span class="sc-arrow" aria-hidden="true">→</span>
        </a>`;
    }).join('');
  }

  // Faixa "Ver sistemas solares": um planeta por matéria e uma lua por trabalho (como em sistemas.html)
  const luas = todas.reduce((s, m) => s + m.atividades.length, 0);
  $('#vs-meta').textContent = `2 sistemas · ${plural(todas.length, 'planeta', 'planetas')} · ${plural(luas, 'lua', 'luas')}`;

  // Destaques: projetos que aparecem em mais de uma matéria
  const destaques = [
    { a: GRAND_PRIX, rota: '#/tecnicas/iot', n: '01' },
    { a: PROJETO_BP, rota: '#/tecnicas/desenvolvimento', n: '02' },
    { a: HACKATHON_NSC, rota: '#/tecnicas/implantacao', n: '03' }
  ];
  $('#feature-row').innerHTML = destaques.map(({ a, rota, n }) => {
    const onde = todas.filter((m) => m.atividades.includes(a)).map((m) => m.nome);
    const img = a.midia.find((m) => m.tipo === 'img');
    return `
      <a class="feature" href="${rota}">
        <div class="feature-media">${img ? `<img src="${esc(img.src)}" alt="" loading="lazy">` : `<div class="feature-placeholder"><span${a.titulo.split(' ')[0].length > 6 ? ' class="longo"' : ''}>${esc(a.titulo.split(' ')[0])}</span></div>`}</div>
        <div class="feature-body">
          <span class="feature-n">${n}</span>
          <h4>${esc(a.titulo)}</h4>
          <p>${esc(a.tag)}</p>
          <span class="feature-where">${onde.map(esc).join(' / ')}</span>
        </div>
      </a>`;
  }).join('');
}

// ---------------------------------------------------------------- contato

// Ícones das redes (desenhados aqui, no traço dos outros ícones do site; o do GitHub é a marca dele)
const ICONES = {
  email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 7 8.5 6 8.5-6"/></svg>',
  whatsapp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3.6 20.4l1.2-4.1A8.4 8.4 0 1 1 8 19.3z"/><path d="M9.1 8.4c.2-.3.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c-.1.1-.1.3 0 .5.6 1.1 1.5 2 2.6 2.6.2.1.4.1.5 0l.6-.5c.2-.1.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.5c0 .3-.1.5-.4.7-.6.4-1.4.6-2.1.3-2.6-.8-4.6-2.8-5.4-5.4-.2-.7-.1-1.5.2-2.1z" fill="currentColor" stroke="none"/></svg>',
  contato: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="10" cy="8" r="3.6"/><path d="M3.5 19.5c.8-3.4 3.4-5.5 6.5-5.5s5.7 2.1 6.5 5.5M19.5 7.5v6M16.5 10.5h6"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10.5V17M8 7.3v.2M11.5 17v-6.5M11.5 13.6c0-1.9 1.1-3.1 2.7-3.1 1.5 0 2.3 1 2.3 3V17"/></svg>',
  github: '<svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>',
  copiar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg>',
};

function renderContato() {
  const c = window.CONTATO;
  if (!c) return;
  const tel = String(c.telefone || '').replace(/\D/g, '');
  const assunto = encodeURIComponent('Contato pelo portfólio');
  const oi = encodeURIComponent('Olá, Lorenzo! Vi o seu portfólio.');
  // ações principais: e-mail, WhatsApp e salvar o contato (os dois últimos só com o telefone preenchido)
  const acoes = [
    `<a class="btn btn-solid" href="mailto:${esc(c.email)}?subject=${assunto}">${ICONES.email}Mandar um e-mail</a>`,
    tel && `<a class="btn" href="https://wa.me/${tel}?text=${oi}" target="_blank" rel="noopener">${ICONES.whatsapp}Conversar no WhatsApp</a>`,
    tel && `<a class="btn" href="contato.vcf" download="${esc(c.nome)}.vcf">${ICONES.contato}Salvar meu contato</a>`,
    // o endereço também aparece escrito, com um botão de copiar (para quem não tem um programa de e-mail)
    `<span class="email-linha"><span class="email-txt">${esc(c.email)}</span><button class="email-copiar" type="button" aria-label="Copiar o e-mail">${ICONES.copiar}<span>Copiar</span></button></span>`,
  ].filter(Boolean);
  $('#contato-acoes').innerHTML = acoes.join('');

  const redes = [
    c.instagram && { nome: 'Instagram', icone: 'instagram', texto: `@${c.instagram}`, href: `https://www.instagram.com/${encodeURIComponent(c.instagram)}/` },
    c.linkedin && { nome: 'LinkedIn', icone: 'linkedin', texto: c.nome, href: c.linkedin },
    c.github && { nome: 'GitHub', icone: 'github', texto: c.github, href: `https://github.com/${encodeURIComponent(c.github)}` },
  ].filter(Boolean);
  $('#redes').innerHTML = redes.map((r) => `
    <li class="rede">
      <a href="${esc(r.href)}" target="_blank" rel="noopener" aria-label="${esc(r.nome)}: ${esc(r.texto)}">
        <span class="rede-icone" aria-hidden="true">${ICONES[r.icone]}</span>
        <span class="rede-txt"><span class="rede-nome">${esc(r.nome)}</span><span class="rede-user">${esc(r.texto)}</span></span>
        <span class="rede-seta" aria-hidden="true">↗</span>
      </a>
    </li>`).join('');

  const anterior = $('#portfolio-anterior');
  if (c.portfolioAnterior) anterior.href = c.portfolioAnterior;
  else anterior.remove();

  const copiar = $('.email-copiar');
  copiar.addEventListener('click', async () => {
    const rotulo = copiar.querySelector('span');
    try {
      await navigator.clipboard.writeText(c.email);
      rotulo.textContent = 'Copiado!';
    } catch {
      // sem acesso à área de transferência: seleciona o endereço para a pessoa copiar
      const sel = getSelection();
      const r = document.createRange();
      r.selectNodeContents($('.email-txt'));
      sel.removeAllRanges();
      sel.addRange(r);
      rotulo.textContent = 'Selecionado';
    }
    setTimeout(() => { rotulo.textContent = 'Copiar'; }, 1800);
  });
}

// ---------------------------------------------------------------- certificados

function renderCertificados() {
  const total = CERTIFICADOS.length;
  const conta = (f) => CERTIFICADOS.filter(f).length;
  const medalhas = conta((c) => ['ouro', 'prata', 'bronze'].includes(c.medalha));
  $('#cert-stats').innerHTML = [
    [total, 'certificados'],
    [medalhas, 'medalhas em olimpíadas'],
    [conta((c) => c.medalha === 'mencao'), 'menções honrosas'],
    [conta((c) => c.cat === 'xadrez'), 'torneios de xadrez']
  ].map(([n, l]) => `<div><dt>${pad(n)}</dt><dd>${l}</dd></div>`).join('');

  $('#cert-filters').innerHTML =
    '<span class="filters-label">Categorias</span>' +
    `<button class="chip active" data-cat="">Todos <i>${total}</i></button>` +
    Object.entries(CERT_CATEGORIAS).map(([id, nome]) =>
      `<button class="chip" data-cat="${id}">${esc(nome)} <i>${conta((c) => c.cat === id)}</i></button>`).join('');

  $('#cert-grid').innerHTML = CERTIFICADOS.map((c) => {
    const base = `imagens/certificados/${c.arquivo}`;
    const medalha = c.medalha ? CERT_MEDALHAS[c.medalha] : '';
    const legenda = [c.titulo, medalha, c.org, c.ano].filter(Boolean).join(' · ');
    return `
      <button class="cert-card" data-cat="${c.cat}" data-zoom="${base}.webp" data-caption="${esc(legenda)}" aria-label="Ampliar: ${esc(c.titulo)}">
        <span class="cert-thumb"><img src="${base}-p.webp" alt="Certificado: ${esc(c.titulo)}" loading="lazy"></span>
        <span class="cert-body">
          <span class="cert-meta">
            <span>${esc(CERT_CATEGORIAS[c.cat])}${c.ano ? ' · ' + c.ano : ''}</span>
            ${medalha ? `<span class="cert-medal m-${c.medalha}">${esc(medalha)}</span>` : ''}
          </span>
          <span class="cert-title">${esc(c.titulo)}</span>
          <span class="cert-org">${esc(c.org)}</span>
        </span>
      </button>`;
  }).join('');
}

// ---------------------------------------------------------------- matéria

function midiaHTML(m) {
  if (m.tipo === 'img') {
    // largura: para imagens pequenas, que esticadas ficariam borradas
    const largura = m.largura ? ` style="width:min(100%, ${Number(m.largura)}px)"` : '';
    return `<button class="media media-img${m.largura ? ' media-img-pequena' : ''}" data-zoom="${esc(m.src)}" aria-label="Ampliar imagem"><img src="${esc(m.src)}" alt="${esc(m.alt || '')}" loading="lazy"${largura}></button>`;
  }
  const ratio = m.ratio || (m.tipo === 'doc' ? '3/4' : '16/9');
  return `<div class="media media-embed" style="aspect-ratio:${ratio}"><iframe loading="lazy" src="${esc(m.src)}" allowfullscreen allow="fullscreen; autoplay; encrypted-media; picture-in-picture" title="Material da atividade"></iframe></div>`;
}

function linkHTML(l) {
  const icone = { video: '▶', github: '⌥' }[l.estilo] || '↗';
  return `<a class="pill-link ${l.estilo ? 'pl-' + l.estilo : ''}" href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)} <span>${icone}</span></a>`;
}

// Etiqueta da camada de "planta" acima da mídia: tipo · origem · proporção
function rotuloMidia(m) {
  if (!m) return '';
  const origem = /canva/.test(m.src) ? 'Canva' : /youtu/.test(m.src) ? 'YouTube' : /docs\.google/.test(m.src) ? 'Google Docs' : 'Imagem';
  const tipo = m.tipo === 'img' ? 'img' : 'iframe';
  const ratio = m.tipo === 'img' ? '' : ` · ${m.ratio || (m.tipo === 'doc' ? '3/4' : '16/9')}`;
  return `<span class="bp bp-tag bp-media" aria-hidden="true">&lt;${tipo}&gt; · ${origem}${ratio}</span>`;
}

function atividadeHTML(a, i) {
  return `
    <article class="activity" data-area="${esc(a.area || '')}" style="--i:${i}">
      <div class="activity-media">${rotuloMidia(a.midia[0])}${a.midia.map(midiaHTML).join('')}</div>
      <div class="activity-info">
        <div class="activity-meta">
          <span class="activity-n">${pad(i + 1)}</span>
          ${a.area ? `<span class="chip chip-area">${esc(a.area)}</span>` : ''}
          ${a.tag ? `<span class="activity-tag">${esc(a.tag)}</span>` : ''}
        </div>
        <h3 class="activity-title">${esc(a.titulo)}</h3>
        ${a.texto.map((p) => `<p class="activity-text">${esc(p)}</p>`).join('')}
        ${a.links?.length ? `<div class="activity-links">${a.links.map(linkHTML).join('')}</div>` : ''}
        ${a.codigo ? `
          <details class="drawer">
            <summary>Ver o código <span class="drawer-icon">+</span></summary>
            <pre class="code"><code>${esc(a.codigo)}</code></pre>
          </details>` : ''}
        ${a.habilidades?.length ? `
          <details class="drawer">
            <summary>Conceitos e habilidades <span class="drawer-n">${a.habilidades.length}</span><span class="drawer-icon">+</span></summary>
            <ul class="skills">${a.habilidades.map(([c, t]) => `<li><b>${esc(c)}</b><span>${esc(t)}</span></li>`).join('')}</ul>
          </details>` : ''}
        ${a.hashtags?.length ? `<div class="hashtags">${a.hashtags.map((h) => `<span>#${esc(h)}</span>`).join('')}</div>` : ''}
      </div>
    </article>`;
}

function renderSubject(trilha, id) {
  const lista = PORTFOLIO[trilha];
  const idx = lista ? lista.findIndex((m) => m.id === id) : -1;
  if (idx < 0) return false;
  const m = lista[idx];
  const t = TRILHAS[trilha];
  const areas = [...new Set(m.atividades.map((a) => a.area).filter(Boolean))];
  const prev = lista[(idx - 1 + lista.length) % lista.length];
  const next = lista[(idx + 1) % lista.length];

  const view = $('#view-subject');
  view.style.setProperty('--track', t.cor);
  view.style.setProperty('--track-ink', t.corTexto || t.cor);
  view.style.setProperty('--on-track', t.corSobre || 'var(--ink)');
  view.innerHTML = `
    <section class="subject-hero">
      <div class="crumbs">
        <a href="#/" data-scroll="atividades">Atividades</a><span>/</span>
        <a href="#/" data-scroll="${trilha}">${t.nome}</a><span>/</span>
        <b>${esc(m.nome)}</b>
      </div>
      <div class="subject-switch" role="tablist" aria-label="${t.nome}">
        ${lista.map((s) => `<a href="#/${trilha}/${s.id}" class="${s.id === id ? 'active' : ''}">${esc(s.nome)}</a>`).join('')}
      </div>
      <p class="eyebrow"><span class="eyebrow-line"></span>${t.curto} · 3° ano · ${pad(idx + 1)}/${pad(lista.length)}</p>
      <h1 class="subject-title">${esc(m.nome)}</h1>
      <div class="subject-sub">
        <p>${esc(m.desc)}</p>
        <span class="subject-count">${m.atividades.length ? plural(m.atividades.length, 'trabalho', 'trabalhos') : 'nenhum trabalho ainda'}</span>
      </div>
      ${areas.length > 1 ? `
        <div class="filters" id="filters">
          <span class="filters-label">Submatérias</span>
          <button class="chip active" data-area="">Todas <i>${m.atividades.length}</i></button>
          ${areas.map((a) => `<button class="chip" data-area="${esc(a)}">${esc(a)} <i>${m.atividades.filter((x) => x.area === a).length}</i></button>`).join('')}
        </div>` : ''}
    </section>

    <section class="activities" id="activities">
      ${m.atividades.length ? m.atividades.map(atividadeHTML).join('') : `
        <div class="empty">
          <div class="empty-icon">✦</div>
          <p>Nenhum trabalho adicionado ainda para ${esc(m.nome)}.</p>
          <small>Em breve</small>
        </div>`}
    </section>

    <nav class="pager">
      <a href="#/${trilha}/${prev.id}"><small>← Anterior</small><span>${esc(prev.nome)}</span></a>
      <a href="#/${trilha}/${next.id}" class="pager-next"><small>Próxima →</small><span>${esc(next.nome)}</span></a>
    </nav>`;

  document.title = `${m.nome} · Lorenzo Kurrle Borges`;
  return true;
}

// ---------------------------------------------------------------- rotas

let primeiraRota = true;

function route() {
  // Sobre mim em 3D (portal do buraco negro): #/buraco-negro abre; sair desse endereço fecha
  if (location.hash === '#/buraco-negro') {
    if (primeiraRota) history.replaceState(null, '', '#/');
    else { PORTAL.entrar && PORTAL.entrar(); return; }
  } else if (PORTAL.estado && PORTAL.estado !== 'fechado') {
    PORTAL.sair();
    return;
  }
  const [, trilha, id] = (location.hash.replace(/^#\/?/, '/')).split('/');
  const home = $('#view-home');
  const subject = $('#view-subject');
  const abrirMateria = trilha && id && renderSubject(trilha, id);

  home.hidden = !!abrirMateria;
  subject.hidden = !abrirMateria;
  if (!abrirMateria) document.title = 'Lorenzo Kurrle Borges · Portfólio';
  // No celular, deixa a aba da matéria atual visível na barra de matérias
  if (abrirMateria) { medirPlanta(); ajustarMidiaFixa(); }
  const ativa = abrirMateria && subject.querySelector('.subject-switch .active');
  if (ativa) ativa.parentElement.scrollLeft = ativa.offsetLeft - 16;

  if (!primeiraRota) {
    window.scrollTo({ top: 0, behavior: 'instant' });
    const alvo = pendingScroll;
    pendingScroll = null;
    if (alvo && !abrirMateria) requestAnimationFrame(() => scrollToId(alvo, 'instant'));
    // Os cursores constroem cada nova página de matéria
    if (abrirMateria) {
      document.querySelectorAll('.nav, .footer').forEach((el) => el.setAttribute('data-banna-skip', ''));
      construir();
    }
  }
  primeiraRota = false;
}

let pendingScroll = null;

// A mídia de uma atividade acompanha a rolagem enquanto o texto ao lado é mais comprido.
// Assim, ao abrir "Conceitos e habilidades" ou o código, não sobra um vazio ao lado.
// Se a mídia for mais alta que a tela, ela prende pela base em vez do topo.
function ajustarMidiaFixa() {
  document.querySelectorAll('#view-subject .activity-media').forEach((m) => {
    const ultimo = m.lastElementChild;
    if (!ultimo || !m.offsetHeight) return;
    m.classList.add('is-sticky');
    const altura = ultimo.getBoundingClientRect().bottom - m.getBoundingClientRect().top;
    m.style.top = `${Math.round(Math.min(104, innerHeight - altura - 24))}px`;
  });
}
addEventListener('resize', ajustarMidiaFixa, { passive: true });
// imagens carregam depois: mede de novo quando cada uma chega
$('#view-subject').addEventListener('load', ajustarMidiaFixa, true);

function scrollToId(id, behavior = 'smooth') {
  const el = document.getElementById(id);
  if (!el) return;
  const y = id === 'topo' ? 0 : el.getBoundingClientRect().top + scrollY - 90;
  window.scrollTo({ top: y, behavior });
}

// Links com data-scroll: rolam até a seção (voltando ao início se precisar)
document.addEventListener('click', (e) => {
  const link = e.target.closest('[data-scroll]');
  if (link) {
    e.preventDefault();
    closeMenu();
    const alvo = link.dataset.scroll;
    if ($('#view-home').hidden) {
      pendingScroll = alvo;
      location.hash = '#/';
    } else {
      scrollToId(alvo);
    }
    return;
  }

  const certChip = e.target.closest('#cert-filters .chip');
  if (certChip) {
    document.querySelectorAll('#cert-filters .chip').forEach((c) => c.classList.toggle('active', c === certChip));
    const cat = certChip.dataset.cat;
    document.querySelectorAll('#cert-grid .cert-card').forEach((c) => { c.hidden = !!cat && c.dataset.cat !== cat; });
    return;
  }

  const chip = e.target.closest('#filters .chip');
  if (chip) {
    document.querySelectorAll('#filters .chip').forEach((c) => c.classList.toggle('active', c === chip));
    const area = chip.dataset.area;
    let n = 0;
    document.querySelectorAll('#activities .activity').forEach((a) => {
      const show = !area || a.dataset.area === area;
      a.hidden = !show;
      if (show) a.querySelector('.activity-n').textContent = pad(++n);
    });
    return;
  }

  const zoom = e.target.closest('[data-zoom]');
  if (zoom) {
    const box = $('#lightbox');
    box.querySelector('img').src = zoom.dataset.zoom;
    $('#lightbox-cap').textContent = zoom.dataset.caption || '';
    box.hidden = false;
    requestAnimationFrame(() => box.classList.add('open'));
    return;
  }

  if (e.target.closest('#lightbox')) closeLightbox();
});

function closeLightbox() {
  const box = $('#lightbox');
  box.classList.remove('open');
  setTimeout(() => { box.hidden = true; }, 250);
}
addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeLightbox(); closeMenu(); } });

// ---------------------------------------------------------------- menu (celular)

const menuBtn = $('#nav-menu');
function closeMenu() {
  document.body.classList.remove('menu-open');
  menuBtn.setAttribute('aria-expanded', 'false');
}
menuBtn.addEventListener('click', () => {
  const open = document.body.classList.toggle('menu-open');
  menuBtn.setAttribute('aria-expanded', String(open));
});

// ---------------------------------------------------------------- efeitos

// Holofote que segue o mouse nos cartões
document.addEventListener('pointermove', (e) => {
  const card = e.target.closest?.('.subject-card, .feature, .activity');
  if (!card) return;
  const r = card.getBoundingClientRect();
  card.style.setProperty('--mx', `${e.clientX - r.left}px`);
  card.style.setProperty('--my', `${e.clientY - r.top}px`);
}, { passive: true });

// Barra de navegação fica sólida ao rolar
const nav = $('#nav');
const onScroll = () => nav.classList.toggle('scrolled', scrollY > 24);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Fundo reage levemente ao mouse
if (matchMedia('(pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const fx = $('.bg-fx');
  addEventListener('pointermove', (e) => {
    if (MODO.atual === 'leve') return;
    const x = (e.clientX / innerWidth - 0.5) * 30;
    const y = (e.clientY / innerHeight - 0.5) * 30;
    fx.style.setProperty('--px', `${x}px`);
    fx.style.setProperty('--py', `${y}px`);
  }, { passive: true });
}

// ---------------------------------------------------------------- modo (completo / leve)

// Sem animação para quem pediu menos movimento no sistema ou usa ?nobanna
const SEM_ANIMACAO = matchMedia('(prefers-reduced-motion: reduce)').matches || /[?&]nobanna/.test(location.search);
const CONSTRUIR = !SEM_ANIMACAO;
const HTML = document.documentElement;

const MODO = {
  atual: HTML.classList.contains('lite') ? 'leve' : 'completo',
  salvo() {
    try { return localStorage.getItem('lkb-modo'); } catch { return null; }
  },
  definir(m) {
    this.atual = m;
    HTML.classList.toggle('lite', m === 'leve');
    try { localStorage.setItem('lkb-modo', m); } catch { /* sem armazenamento: só vale nesta visita */ }
    $('#nav-mode-label').textContent = m === 'leve' ? 'Modo leve' : 'Modo completo';
    if (m === 'leve') {
      pararRolagem();
      if (window.Banna) window.Banna.skip();
    }
    atualizarEspaco();
  }
};

// Sugestão de modo: aparelho com poucos recursos, economia de dados ou animação engasgando
function sugerirModo(fps) {
  const nav = navigator;
  const poucosRecursos = nav.hardwareConcurrency && nav.hardwareConcurrency <= 4 && nav.deviceMemory && nav.deviceMemory <= 4;
  const economia = nav.connection && nav.connection.saveData;
  return poucosRecursos || economia || (fps && fps < 40) ? 'leve' : 'completo';
}

function opcoesBanna() {
  return MODO.atual === 'leve'
    ? { agents: 3, speed: 1.8, maxWait: 3 }
    : { agents: 9, speed: 1, maxWait: 10 };
}

// Os cursores constroem a página. No modo leve: só a primeira tela, rápido, e o resto aparece pronto.
function construir() {
  if (!window.Banna || !CONSTRUIR) return;
  window.Banna.start(opcoesBanna());
  if (MODO.atual === 'leve') {
    const eventos = ['wheel', 'touchmove', 'keydown'];
    const fim = () => {
      clearTimeout(timer);
      eventos.forEach((ev) => removeEventListener(ev, fim));
      window.Banna.skip();
    };
    const timer = setTimeout(fim, 3500);
    eventos.forEach((ev) => addEventListener(ev, fim, { passive: true }));
  }
}

$('#nav-mode').addEventListener('click', () => {
  MODO.definir(MODO.atual === 'leve' ? 'completo' : 'leve');
  closeMenu();
});
$('#nav-mode-label').textContent = MODO.atual === 'leve' ? 'Modo leve' : 'Modo completo';

// ---------------------------------------------------------------- camada de "planta"

// Etiquetas e cotas no estilo de ferramenta de design: mais peças para os cursores
// construírem e reforço do tema "obra". Somem no modo leve.
function decorarPlanta() {
  document.querySelectorAll('#view-home .section').forEach((sec) => {
    const head = sec.querySelector('.section-head');
    if (!head || head.querySelector('.bp')) return;
    head.insertAdjacentHTML('beforeend',
      `<span class="bp bp-tag bp-head" aria-hidden="true">&lt;section id="${sec.id}"&gt;</span>` +
      '<span class="bp bp-dim" aria-hidden="true"><span class="bp-dim-n"></span></span>');
  });
  document.querySelectorAll('.track').forEach((tr) => {
    const n = tr.querySelectorAll('.subject-card').length;
    tr.insertAdjacentHTML('beforeend', `<span class="bp bp-tag bp-track" aria-hidden="true">div.trilha · ${pad(n)} itens</span>`);
  });
  document.querySelectorAll('.feature-body').forEach((f, i) => {
    f.insertAdjacentHTML('beforeend', `<span class="bp bp-tag bp-feat" aria-hidden="true">a.projeto · ${pad(i + 1)}</span>`);
  });
  const palco = $('.hero-stage');
  palco.insertAdjacentHTML('beforeend',
    '<span class="bp bp-tag bp-hole" aria-hidden="true">&lt;canvas&gt; · buraco negro · WebGL</span>' +
    '<span class="bp bp-tag bp-photo" aria-hidden="true">&lt;img&gt; · 1202 × 1309</span>');
}

function medirPlanta() {
  document.querySelectorAll('.bp-dim').forEach((d) => {
    const w = d.getBoundingClientRect().width;
    if (w) d.firstElementChild.textContent = `${Math.round(w)} px`;
  });
}
addEventListener('resize', medirPlanta, { passive: true });

// ---------------------------------------------------------------- espaço (estrelas e buraco negro)

// Campo de estrelas: desenhado uma vez num canvas (custa quase nada), mais algumas
// estrelas piscando e uma estrela cadente de vez em quando no modo completo.
function desenharEstrelas() {
  const c = $('#stars');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = c.clientWidth;
  const h = c.clientHeight;
  c.width = w * dpr;
  c.height = h * dpr;
  const g = c.getContext('2d');
  g.scale(dpr, dpr);
  // gerador com semente fixa: o céu é o mesmo a cada visita e a cada redimensionamento
  let seed = 20260;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const n = Math.round((w * h) / 2600);
  for (let i = 0; i < n; i++) {
    const r = rnd();
    g.globalAlpha = 0.2 + rnd() * 0.7;
    g.fillStyle = r < 0.09 ? '#CC90D5' : r < 0.14 ? '#E2C9AB' : '#FFFFFF';
    const tam = rnd() < 0.92 ? 0.4 + rnd() * 0.7 : 1.1 + rnd() * 0.6;
    g.beginPath();
    g.arc(rnd() * w, rnd() * h, tam, 0, Math.PI * 2);
    g.fill();
  }
}

function criarPiscantes() {
  const box = $('#twinkles');
  const n = innerWidth < 700 ? 14 : 34;
  let html = '';
  for (let i = 0; i < n; i++) {
    const cor = Math.random() < 0.25 ? '#CC90D5' : Math.random() < 0.15 ? '#E2C9AB' : '#fff';
    html += `<i class="tw" style="left:${(Math.random() * 100).toFixed(2)}%;top:${(Math.random() * 100).toFixed(2)}%;--s:${(1 + Math.random() * 1.6).toFixed(1)}px;--d:${(2.4 + Math.random() * 3.6).toFixed(1)}s;--o:-${(Math.random() * 5).toFixed(1)}s;--c:${cor}"></i>`;
  }
  box.innerHTML = html;
}

let cadenteTimer = 0;
function estrelaCadente() {
  clearTimeout(cadenteTimer);
  if (MODO.atual === 'leve' || SEM_ANIMACAO) return;
  cadenteTimer = setTimeout(() => {
    if (!document.hidden && MODO.atual !== 'leve') {
      const el = document.createElement('i');
      el.className = 'shoot';
      el.style.cssText = `--x:${(5 + Math.random() * 70).toFixed(1)}%;--y:${(Math.random() * 45).toFixed(1)}%;--a:${(18 + Math.random() * 22).toFixed(0)}deg;` +
        `--len:${(90 + Math.random() * 110).toFixed(0)}px;--dist:${(260 + Math.random() * 260).toFixed(0)}px;--d:${(0.8 + Math.random() * 0.6).toFixed(2)}s`;
      $('.bg-fx').append(el);
      el.addEventListener('animationend', () => el.remove());
    }
    estrelaCadente();
  }, 4500 + Math.random() * 6000);
}

// Buraco negro: nasce na tela de abertura e depois fica atrás da foto no topo
const BH = (() => {
  const canvas = $('#bh');
  const bh = window.BlackHole ? window.BlackHole.create(canvas) : { ok: false };
  if (!bh.ok) HTML.classList.add('no-webgl');
  bh.canvas = canvas;
  return bh;
})();

// Pulsar no rodapé: some se o navegador não tiver WebGL
const PULSAR = (() => {
  const p = window.Pulsar ? window.Pulsar.create($('#pulsar')) : { ok: false };
  if (!p.ok) $('#pulsar-slot').hidden = true;
  return p;
})();

// ---------------------------------------------------------------- "Ver mais sobre mim" (Sobre mim em 3D)

// Embaixo do texto do Sobre mim fica o botão "Ver mais sobre mim". Clicar quebra a página: o botão
// racha primeiro, a quebra se espalha pelo que está na tela, os pedaços caem e se amontoam embaixo,
// depois são puxados em espiral para o centro, encolhendo, e dali surge o buraco negro em 3D
// (buraconegro.html, num iframe por cima do site), com a câmera chegando de longe. Voltar faz o
// contrário: os pedaços saem do buraco e voltam ao lugar. O endereço vira #/buraco-negro, então o
// voltar do navegador também fecha.
const PORTAL = (() => {
  const botao = $('.bn-botao');
  const P = { estado: 'fechado', parte: null, impacto: null, empurrou: false, querSair: false, api: null, carregando: null };
  if (!botao) return P;
  const veu = $('#bn-veu');
  const nucleo = $('#bn-nucleo');
  const camada = $('#bn-camada');
  const iframe = $('#bn-iframe');
  const leve = () => MODO.atual === 'leve' || SEM_ANIMACAO;
  const espera = (ms) => new Promise((ok) => setTimeout(ok, ms));
  const limitar = (v, a, b) => Math.min(b, Math.max(a, v));
  const quadro = () => new Promise((ok) => requestAnimationFrame(ok));

  // o buraco negro 3D é carregado quando o botão chega perto da tela, para a transição não esperar
  function carregar() {
    if (P.carregando) return P.carregando;
    P.carregando = new Promise((ok) => {
      const inicio = performance.now();
      iframe.addEventListener('load', function procurar() {
        const api = iframe.contentWindow && iframe.contentWindow.buracoNegro;
        if (api && api.entrar) { P.api = api; ok(api); }
        else if (performance.now() - inicio < 8000) setTimeout(procurar, 60);
        else ok(null); // sem WebGL lá dentro
      }, { once: true });
      iframe.src = 'buraconegro.html?embutido';
    });
    return P.carregando;
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((es, obs) => {
      if (es.some((e) => e.isIntersecting)) { carregar(); obs.disconnect(); }
    }, { rootMargin: '900px 0px' }).observe(botao);
  }

  // entrar e sair passam pelo endereço (o router chama entrar() e sair())
  function pedirEntrada(parte, impacto) {
    if (P.estado !== 'fechado') return;
    P.parte = parte || null;
    P.impacto = impacto;
    P.empurrou = true;
    location.hash = '#/buraco-negro';
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-bn-entrar]');
    if (!b) return;
    const r = b.getBoundingClientRect();
    const x = e.clientX || r.left + r.width / 2;
    const y = e.clientY || r.top + r.height / 2;
    pedirEntrada(b.dataset.bnEntrar, { x, y, el: b });
  });
  // o "voltar" de dentro do buraco negro (iframe) pede para sair
  addEventListener('message', (e) => {
    if (e.origin !== location.origin || !e.data || e.data.tipo !== 'bn-sair') return;
    if (location.hash !== '#/buraco-negro') return;
    if (P.empurrou) history.back(); else location.hash = '#/';
  });
  // durante a quebra, a página não rola (os pedaços estão presos na tela)
  const travar = (e) => { if (P.estado === 'entrando' || P.estado === 'saindo') e.preventDefault(); };
  addEventListener('wheel', travar, { passive: false });
  addEventListener('touchmove', travar, { passive: false });

  // ---------------------------------------------------------- a quebra
  // o que quebra: os blocos de conteúdo que estão na tela
  const QUEBRAVEIS = [
    '.section-head > *', '.about-text > :not(.about-tags)', '.about-tags li', '.about-doc',
    '.track', '.feature', '.cert-intro > *', '.cert-filters', '.cert-card', '.footer-big', '.contato-cab', '.contato-acoes > *', '.rede', '.footer-row',
    '.ver-sistemas', '.hero-foot', '.hero-stats',
  ].join(', ');
  let pecas = [];
  let escondidos = [];
  let soltos = []; // elementos que estavam deslocados (ex.: botão levantado pelo mouse) e foram endireitados
  let tela = { w: 0, h: 0 };

  // Pedaços parecidos com vidro quebrado: células de Voronoi (cada pedaço é a região mais perto
  // de um ponto), com mais pontos perto de onde quebrou
  function cortar(poly, a, b) {
    const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, nx = b[0] - a[0], ny = b[1] - a[1];
    const lado = (q) => (q[0] - mx) * nx + (q[1] - my) * ny;
    const fora = [];
    for (let k = 0; k < poly.length; k++) {
      const p1 = poly[k], p2 = poly[(k + 1) % poly.length];
      const d1 = lado(p1), d2 = lado(p2);
      if (d1 <= 0) fora.push(p1);
      if ((d1 < 0 && d2 > 0) || (d1 > 0 && d2 < 0)) {
        const t = d1 / (d1 - d2);
        fora.push([p1[0] + (p2[0] - p1[0]) * t, p1[1] + (p2[1] - p1[1]) * t]);
      }
    }
    return fora;
  }
  function celulas(w, h, n, foco) {
    const pts = [];
    for (let i = 0; i < n; i++) {
      let x, y;
      if (foco && i < n * 0.6) {
        const a = Math.random() * Math.PI * 2, r = Math.pow(Math.random(), 1.6) * Math.max(w, h) * 0.45;
        x = foco.x + Math.cos(a) * r; y = foco.y + Math.sin(a) * r;
      } else { x = Math.random() * w; y = Math.random() * h; }
      pts.push([limitar(x, 1, w - 1), limitar(y, 1, h - 1)]);
    }
    return pts.map((p, i) => {
      let poly = [[0, 0], [w, 0], [w, h], [0, h]];
      for (let j = 0; j < pts.length && poly.length >= 3; j++) if (j !== i) poly = cortar(poly, p, pts[j]);
      return poly;
    }).filter((poly) => poly.length >= 3);
  }

  // cópia do elemento para virar pedaços (sem ids repetidos e sem recarregar documentos)
  function copiaDe(el) {
    const c = el.cloneNode(true);
    c.removeAttribute('id');
    c.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id'));
    c.querySelectorAll('iframe').forEach((f) => {
      const d = document.createElement('div');
      // no lugar do documento, uma folha com linhas (o documento de verdade não pode ser copiado)
      d.style.cssText = 'position:absolute;inset:0;background:#fbfaff repeating-linear-gradient(180deg,transparent 0 22px,#d9d4e6 22px 25px) 32px 70px/calc(100% - 64px) calc(100% - 110px) no-repeat';
      f.replaceWith(d);
    });
    return c;
  }

  function quebrarElemento(el, impacto, quando) {
    const r = el.getBoundingClientRect();
    const n = Math.round(limitar((r.width * r.height) / 9000, 5, 16));
    const dentro = impacto && (el === impacto.el || el.contains(impacto.el));
    const foco = dentro ? { x: impacto.x - r.left, y: impacto.y - r.top } : null;
    const base = copiaDe(el);
    celulas(r.width, r.height, dentro ? n + 4 : n, foco).forEach((poly) => {
      let cx = 0, cy = 0, area = 0;
      poly.forEach((q, k) => {
        const q2 = poly[(k + 1) % poly.length];
        const cr = q[0] * q2[1] - q2[0] * q[1];
        area += cr; cx += (q[0] + q2[0]) * cr; cy += (q[1] + q2[1]) * cr;
      });
      area /= 2;
      if (Math.abs(area) < 4) return;
      cx /= 6 * area; cy /= 6 * area;
      const peca = base.cloneNode(true);
      peca.classList.add('bn-peca');
      peca.style.cssText += `;position:fixed;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;` +
        `margin:0;box-sizing:border-box;z-index:230;pointer-events:none;transition:none;animation:none;visibility:visible;opacity:1;` +
        `transform-origin:${cx.toFixed(1)}px ${cy.toFixed(1)}px;` +
        `clip-path:polygon(${poly.map((q) => `${q[0].toFixed(1)}px ${q[1].toFixed(1)}px`).join(',')})`;
      el.after(peca);
      pecas.push({ el: peca, cx: r.left + cx, cy: r.top + cy, raio: Math.sqrt(Math.abs(area)) / 2, quando, x: 0, y: 0, vx: 0, vy: 0, rot: 0, vr: 0, parada: false });
    });
    el.style.visibility = 'hidden';
    escondidos.push(el);
  }

  function quebrarTela(impacto) {
    tela = { w: innerWidth, h: innerHeight };
    const todos = [...document.querySelectorAll(QUEBRAVEIS)].filter((el) => {
      if (el.offsetParent === null) return false;
      // elementos só deslocados (como o botão levantado pelo mouse) são endireitados antes de quebrar;
      // os girados ou inclinados (como a faixa dos sistemas) só somem
      const tr = getComputedStyle(el).transform;
      if (tr !== 'none' && window.DOMMatrix) {
        const m = new DOMMatrix(tr);
        if (!m.isIdentity) {
          if (m.a !== 1 || m.b !== 0 || m.c !== 0 || m.d !== 1 || !m.is2D) return false;
          el.style.transition = 'none';
          el.style.transform = 'none';
          soltos.push(el);
        }
      }
      const r = el.getBoundingClientRect();
      return r.width && r.height && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth;
    });
    // não quebra um elemento que está dentro de outro que já vai quebrar
    const lista = todos.filter((el) => !todos.some((o) => o !== el && o.contains(el)));
    lista.forEach((el) => {
      const r = el.getBoundingClientRect();
      const d = Math.hypot(r.left + r.width / 2 - impacto.x, r.top + r.height / 2 - impacto.y);
      const dentro = el === impacto.el || el.contains(impacto.el);
      quebrarElemento(el, impacto, dentro ? 0 : 0.18 + Math.min(0.7, d / 1500));
    });
  }

  // os pedaços caem (gravidade) e se amontoam embaixo da tela
  function cair(impacto) {
    return new Promise((ok) => {
      const W = innerWidth, H = innerHeight;
      pecas.forEach((p) => {
        const dx = p.cx - impacto.x, dy = p.cy - impacto.y, d = Math.hypot(dx, dy) || 1;
        const f = (p.quando === 0 ? 520 : 260) / (1 + d / 320);
        p.vx = (dx / d) * f + (Math.random() - 0.5) * 140;
        p.vy = (dy / d) * f - 60 - Math.random() * 140;
        p.vr = (Math.random() - 0.5) * 7;
        p.chao = H - Math.min(p.raio * 0.55, 60) - Math.random() * Math.min(70, H * 0.1);
      });
      const fim = Math.max(...pecas.map((p) => p.quando), 0) + 1.6;
      const t0 = performance.now();
      let antes = t0;
      (function passo(agora) {
        const t = (agora - t0) / 1000;
        const dt = Math.min(0.033, (agora - antes) / 1000);
        antes = agora;
        for (const p of pecas) {
          if (t < p.quando) continue; // ainda não quebrou
          if (!p.parada) {
            p.vy += 2600 * dt;
            p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
            if (p.cy + p.y > p.chao) {
              p.y = p.chao - p.cy;
              if (Math.abs(p.vy) < 160) { p.vy = 0; p.parada = true; }
              else { p.vy *= -0.3; p.vx *= 0.6; p.vr *= 0.5; }
            }
            const xc = p.cx + p.x;
            if (xc < 10) { p.x = 10 - p.cx; p.vx = Math.abs(p.vx) * 0.4; }
            if (xc > W - 10) { p.x = W - 10 - p.cx; p.vx = -Math.abs(p.vx) * 0.4; }
          } else {
            p.x += p.vx * dt; p.vx *= Math.pow(0.02, dt);
            p.rot += p.vr * dt; p.vr *= Math.pow(0.03, dt);
          }
          p.el.style.transform = `translate3d(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px,0) rotate(${p.rot.toFixed(3)}rad)`;
        }
        if (t >= fim) ok(); else requestAnimationFrame(passo);
      })(t0);
    });
  }

  // os pedaços são puxados em espiral para o centro, encolhendo (como gás caindo no buraco)
  function engolir(ms) {
    return new Promise((ok) => {
      const C = { x: innerWidth / 2, y: innerHeight / 2 };
      pecas.forEach((p) => {
        const x = p.cx + p.x - C.x, y = p.cy + p.y - C.y;
        p.r0 = Math.hypot(x, y); p.a0 = Math.atan2(y, x); p.rot0 = p.rot;
        p.atraso = Math.random() * 0.3;
      });
      nucleo.style.setProperty('--x', C.x + 'px');
      nucleo.style.setProperty('--y', C.y + 'px');
      const t0 = performance.now();
      (function passo(agora) {
        const t = (agora - t0) / ms;
        let fim = true;
        for (const p of pecas) {
          const u = limitar((t - p.atraso) / 0.7, 0, 1);
          if (u < 1) fim = false;
          const e = u * u;
          const r = p.r0 * (1 - e);
          const a = p.a0 + 6 * e * e;
          const s = Math.pow(1 - e, 1.15);
          p.el.style.transform = `translate3d(${(C.x + Math.cos(a) * r - p.cx).toFixed(1)}px,${(C.y + Math.sin(a) * r - p.cy).toFixed(1)}px,0) rotate(${(p.rot0 + e * 9).toFixed(3)}rad) scale(${s.toFixed(3)})`;
          p.el.style.opacity = u > 0.75 ? ((1 - u) / 0.25).toFixed(2) : '1';
        }
        nucleo.style.setProperty('--k', Math.min(1, t * 1.1).toFixed(3));
        if (fim) ok(); else requestAnimationFrame(passo);
      })(t0);
    });
  }

  // a volta: os pedaços saem do centro em espiral e voltam cada um para o seu lugar
  function remontar(ms) {
    return new Promise((ok) => {
      const C = { x: innerWidth / 2, y: innerHeight / 2 };
      pecas.forEach((p) => {
        p.rT = Math.hypot(p.cx - C.x, p.cy - C.y); p.aT = Math.atan2(p.cy - C.y, p.cx - C.x);
        p.rotT = (Math.random() - 0.5) * 6; p.atraso = Math.random() * 0.25;
        p.el.style.visibility = 'visible';
      });
      const t0 = performance.now();
      (function passo(agora) {
        const t = (agora - t0) / ms;
        let fim = true;
        for (const p of pecas) {
          const u = limitar((t - p.atraso) / 0.75, 0, 1);
          if (u < 1) fim = false;
          const e = 1 - Math.pow(1 - u, 3);
          const r = p.rT * e;
          const a = p.aT - 6 * (1 - e) * (1 - e);
          p.el.style.transform = `translate3d(${(C.x + Math.cos(a) * r - p.cx).toFixed(1)}px,${(C.y + Math.sin(a) * r - p.cy).toFixed(1)}px,0) rotate(${(p.rotT * (1 - e)).toFixed(3)}rad) scale(${e.toFixed(3)})`;
          p.el.style.opacity = u < 0.15 ? (u / 0.15).toFixed(2) : '1';
        }
        nucleo.style.setProperty('--k', Math.max(0, 1 - t * 1.6).toFixed(3));
        if (fim) ok(); else requestAnimationFrame(passo);
      })(t0);
    });
  }

  function desfazerQuebra() {
    pecas.forEach((p) => p.el.remove());
    pecas = [];
    escondidos.forEach((el) => { el.style.visibility = ''; });
    escondidos = [];
    soltos.forEach((el) => { el.style.transform = ''; el.style.transition = ''; });
    soltos = [];
  }

  function veuEm(ligado, semTransicao) {
    veu.style.setProperty('--cx', innerWidth / 2 + 'px');
    veu.style.setProperty('--cy', innerHeight / 2 + 'px');
    if (semTransicao) veu.style.transition = 'none';
    veu.classList.toggle('on', ligado);
    if (semTransicao) { veu.getBoundingClientRect(); veu.style.transition = ''; }
  }

  // ---------------------------------------------------------- entrar e sair
  P.entrar = async function () {
    if (P.estado !== 'fechado') return;
    P.estado = 'entrando';
    HTML.classList.add('bn-entrando');
    pararRolagem();
    const apiPronta = carregar();
    const animar = !leve();
    if (animar) {
      const r = botao.getBoundingClientRect();
      const impacto = P.impacto || { x: r.left + r.width / 2, y: r.top + r.height / 2, el: botao };
      quebrarTela(impacto);
      await quadro();
      await cair(impacto);          // tudo quebra e cai
      veuEm(true);
      nucleo.classList.add('on');
      await engolir(1700);          // os pedaços são puxados para o centro
      pecas.forEach((p) => { p.el.style.visibility = 'hidden'; });
      nucleo.classList.add('cheio'); // tudo foi engolido: o brilho pulsa um pouco antes do buraco aparecer
      await espera(1200);
    } else {
      veuEm(true);
      await espera(500);
    }
    const api = await apiPronta;
    if (!api) { location.href = 'buraconegro.html'; return; }
    camada.hidden = false;
    await api.entrar({ parte: P.parte, inicio: 'longe' }); // o buraco negro chega de longe
    camada.classList.add('on');
    await espera(480);
    nucleo.classList.remove('on', 'cheio');
    HTML.classList.remove('bn-entrando');
    HTML.classList.add('bn-aberto');
    P.estado = 'aberto';
    try { iframe.focus(); iframe.contentWindow.focus(); } catch { /* nada */ }
    if (P.querSair) { P.querSair = false; P.sair(); }
  };

  P.sair = async function () {
    if (P.estado === 'entrando') { P.querSair = true; return; }
    if (P.estado !== 'aberto') return;
    P.estado = 'saindo';
    // se a tela mudou de tamanho lá dentro, os pedaços não sabem mais onde ficavam: só volta
    const remonta = pecas.length && innerWidth === tela.w && innerHeight === tela.h && !leve();
    if (!remonta) desfazerQuebra();
    veuEm(true, true);
    if (P.api) await P.api.sair({ fim: remonta ? 'longe' : 'perto' }); // a câmera se afasta até o buraco virar um ponto
    if (remonta) { nucleo.style.setProperty('--k', '1'); nucleo.classList.add('on'); }
    camada.classList.remove('on');
    HTML.classList.remove('bn-aberto');
    HTML.classList.add('bn-saindo');
    await espera(470);
    camada.hidden = true;
    veuEm(false);
    if (remonta) {
      await remontar(1500);
      nucleo.classList.remove('on');
      desfazerQuebra();
    } else {
      await espera(500);
    }
    HTML.classList.remove('bn-saindo');
    P.estado = 'fechado';
    botao.focus({ preventScroll: true });
  };

  return P;
})();

// Posição no topo: centro do buraco na cabeça da foto, anel um pouco maior que o cabelo
function verBuracoNoTopo() {
  const foto = $('#hero-photo');
  BH.setView(() => {
    const f = foto.getBoundingClientRect();
    const c = BH.canvas.getBoundingClientRect();
    return {
      cx: f.left + f.width * 0.53 - c.left,
      cy: f.top + f.height * 0.2 - c.top,
      ring: f.height * 0.29
    };
  });
}

function levarBuracoParaOTopo() {
  if (!BH.ok) return;
  $('#bh-slot').append(BH.canvas);
  BH.resetZoom();
  verBuracoNoTopo();
  atualizarEspaco();
  requestAnimationFrame(() => requestAnimationFrame(() => BH.canvas.classList.add('on')));
}

// Liga ou congela as animações do espaço conforme o modo
function atualizarEspaco() {
  const parado = MODO.atual === 'leve' || SEM_ANIMACAO;
  if (BH.ok) {
    if (parado) BH.renderOnce();
    else BH.start();
  }
  if (PULSAR.ok) {
    if (parado) PULSAR.renderOnce();
    else PULSAR.start();
  }
  estrelaCadente();
}

let estrelasTimer = 0;
addEventListener('resize', () => {
  clearTimeout(estrelasTimer);
  estrelasTimer = setTimeout(desenharEstrelas, 200);
}, { passive: true });
$('#hero-photo').addEventListener('load', () => { if (BH.ok) BH.refresh(); });

// ---------------------------------------------------------------- extracurriculares (constelações projetadas)

// Cada extracurricular é uma constelação. A parte de baixo da seção fica presa na tela: o telescópio
// do canto projeta uma mancha de luz suave no meio da tela preta, com a constelação. Rolando a
// página, as estrelas se desmancham e voam para formar a próxima constelação, e os textos se
// reorganizam. Textos e fotos: data/extras.js.

// Os desenhos, em coordenadas de 0 a 100: o contorno da figura (cada vértice vira uma estrela, ligada
// às vizinhas por uma linha fraca, e entre elas fica uma poeira de estrelas menores) e as estrelas
// principais (as mais brilhantes).
const CONSTELACOES = (() => {
  const elipse = (cx, cy, rx, ry, giro = 0, n = 10) => {
    const g = (giro * Math.PI) / 180, c = Math.cos(g), s = Math.sin(g), pts = [];
    for (let k = 0; k <= n; k++) {
      const a = (k / n) * Math.PI * 2, x = Math.cos(a) * rx, y = Math.sin(a) * ry;
      pts.push([cx + x * c - y * s, cy + x * s + y * c]);
    }
    return pts;
  };
  const espelho = (pts) => pts.map(([x, y]) => [100 - x, y]);
  const engrenagem = () => {
    const g = Math.PI / 180, pt = (a, r) => [50 + Math.cos(a * g) * r, 50 + Math.sin(a * g) * r];
    const dentes = [], principais = [];
    for (let i = 0; i < 8; i++) {
      const a = i * 45 - 90;
      dentes.push(pt(a - 14, 30), pt(a - 8, 39), pt(a + 8, 39), pt(a + 14, 30));
      principais.push(pt(a + (i % 2 ? 8 : -8), 39));
    }
    dentes.push(dentes[0]);
    principais.push([50, 50]);
    return { contorno: [dentes, elipse(50, 50, 11, 11)], principais };
  };
  // metade direita do rei (de cima para baixo); a esquerda é o espelho
  const reiDireita = [[50, 19], [58, 20], [64, 25], [60, 33], [64, 36], [64, 40], [57, 41], [57, 49], [60, 63], [64, 75], [69, 78], [69, 82], [75, 86], [75, 92]];
  return {
    // livro aberto e uma pena escrevendo
    livro: {
      contorno: [
        [[16, 44], [24, 38], [36, 37], [50, 44], [64, 37], [76, 38], [84, 44]],
        [[18, 66], [30, 61], [42, 62], [50, 68], [58, 62], [70, 61], [82, 66]],
        [[16, 44], [18, 66]], [[84, 44], [82, 66]], [[50, 44], [50, 68]],
        [[24, 47], [42, 47]], [[24, 53], [40, 53]], [[58, 47], [76, 47]], [[60, 53], [76, 53]],
        [[80, 10], [71, 21], [63, 33], [59, 41]], [[80, 10], [77, 20], [71, 21]],
      ],
      principais: [[16, 44], [36, 37], [50, 44], [64, 37], [84, 44], [82, 66], [50, 68], [18, 66], [80, 10], [59, 41]],
    },
    engrenagem: engrenagem(),
    // o rei do xadrez: coroa com a cruz, colar, corpo e base
    rei: {
      contorno: [
        [...reiDireita, ...espelho(reiDireita).reverse()],
        [[36, 36], [64, 36]], [[31, 82], [69, 82]],
        [[50, 19], [50, 4]], [[44, 9.5], [56, 9.5]],
      ],
      principais: [[50, 4], [44, 9.5], [56, 9.5], [64, 25], [36, 25], [60, 63], [40, 63], [75, 92], [25, 92]],
    },
    // um cérebro de lado: lobos, sulcos, cerebelo e tronco
    cerebro: {
      contorno: [
        [[24, 62], [16, 52], [15, 40], [20, 30], [28, 23], [38, 18], [48, 17], [57, 15], [67, 17], [76, 22], [83, 30], [86, 40], [85, 50], [80, 57], [72, 60], [78, 66], [74, 73], [64, 74], [58, 68], [48, 68], [38, 69], [30, 67], [24, 62]],
        [[58, 68], [60, 79], [62, 88]], [[64, 74], [65, 86]],
        [[53, 16], [50, 29], [54, 39], [50, 50]],
        [[24, 52], [37, 46], [51, 52], [64, 54]],
        [[35, 20], [37, 31], [30, 39]], [[71, 19], [68, 31], [74, 42]],
        [[62, 66], [76, 66]],
      ],
      principais: [[15, 40], [38, 18], [67, 17], [86, 40], [74, 73], [62, 88], [24, 62], [50, 29], [37, 46]],
    },
    // </>
    codigo: {
      contorno: [[[34, 30], [14, 50], [34, 70]], [[60, 22], [42, 78]], [[66, 30], [86, 50], [66, 70]]],
      principais: [[34, 30], [14, 50], [34, 70], [60, 22], [42, 78], [66, 30], [86, 50], [66, 70]],
    },
    // o púlpito: tampo, corpo com um brasão, base e o microfone
    pulpito: {
      contorno: [
        [[16, 30], [84, 30], [84, 37], [16, 37], [16, 30]],
        [[23, 37], [30, 84]], [[77, 37], [70, 84]],
        [[24, 84], [76, 84], [76, 91], [24, 91], [24, 84]],
        elipse(50, 58, 8, 8),
        [[60, 30], [61, 22], [57, 15], [52, 12]], elipse(49, 11, 3, 2.4, -20, 6),
      ],
      principais: [[16, 30], [84, 30], [24, 91], [76, 91], [30, 84], [70, 84], [52, 12], [50, 50]],
    },
    // Órion, a constelação de verdade: as posições vêm das coordenadas das estrelas no céu
    // (Betelgeuse em cima à esquerda, Rigel embaixo à direita), o brilho vem da magnitude
    orion: (() => {
      const E = {
        betelgeuse: [31.9, 43.8], bellatrix: [53.9, 46.9], meissa: [46.6, 36.4], mintaka: [48.9, 66.5], alnilam: [45.8, 69.1],
        alnitak: [42.4, 71.3], saiph: [37.4, 94], rigel: [61.6, 89.7], m42: [46.4, 81.4], iota: [46.4, 83.6],
        mu: [26.8, 37.2], nu: [23.5, 22.2], xi: [20.4, 23.8], chi1: [33.3, 6], chi2: [26.7, 6.4],
        pi1: [75.7, 35.8], pi2: [78.9, 39.4], pi3: [79.6, 45.1], pi4: [78.7, 49.1], pi5: [76.6, 58.4], pi6: [73.5, 60.6], o2: [74.2, 25.9],
      };
      const L = (...k) => k.map((n) => E[n]);
      const mag = { betelgeuse: 0.5, rigel: 0.13, bellatrix: 1.64, alnilam: 1.69, alnitak: 1.77, saiph: 2.09, mintaka: 2.23, iota: 2.77, pi3: 3.19, meissa: 3.39, pi4: 3.69, pi5: 3.72, m42: 4, o2: 4.07, mu: 4.12, pi2: 4.36, chi1: 4.39, nu: 4.42, pi6: 4.47, xi: 4.48, chi2: 4.63, pi1: 4.65 };
      const cores = { betelgeuse: '#ffc08f', rigel: '#d4e2ff', bellatrix: '#e0e8ff' };
      return {
        contorno: [
          L('bellatrix', 'meissa', 'betelgeuse', 'bellatrix'),
          L('betelgeuse', 'alnitak', 'alnilam', 'mintaka', 'bellatrix'),
          L('alnitak', 'saiph'), L('mintaka', 'rigel'),
          L('betelgeuse', 'mu', 'nu', 'chi1'), L('nu', 'xi', 'chi2'),
          L('bellatrix', 'pi3'), L('o2', 'pi1', 'pi2', 'pi3', 'pi4', 'pi5', 'pi6'),
        ],
        principais: L('betelgeuse', 'rigel', 'bellatrix', 'mintaka', 'alnilam', 'alnitak', 'saiph'),
        mag: Object.entries(mag).map(([n, m]) => [...E[n], m, cores[n]]),
        poeira: false,
        nebulosa: [46.4, 81.8, 5.5], // a nebulosa de Órion (M42), na espada
        nomes: [['Betelgeuse', 28.5, 45, 'right'], ['Rigel', 65, 91, 'left'], ['M42', 50.5, 82.6, 'left']],
      };
    })(),
    // duas colcheias ligadas e uma semínima
    notas: {
      contorno: [
        elipse(26, 72, 6, 4.2, -20), [[31.5, 70], [31.5, 32]],
        elipse(50, 66, 6, 4.2, -20), [[55.5, 64], [55.5, 26]],
        [[31.5, 32], [55.5, 26]], [[31.5, 38], [55.5, 32]],
        elipse(74, 76, 6, 4.2, -20), [[79.5, 74], [79.5, 38]],
      ],
      principais: [[26, 72], [50, 66], [74, 76], [31.5, 32], [55.5, 26], [79.5, 38]],
      cheias: [[26, 72, 5, 3.4], [50, 66, 5, 3.4], [74, 76, 5, 3.4]], // as cabeças das notas são preenchidas
    },
  };
})();

// números pseudoaleatórios com semente (o mesmo céu em toda visita)
function semente(texto) {
  let a = 0;
  for (const c of texto) a = (a * 31 + c.charCodeAt(0)) | 0;
  return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

// Uma formação = posição, brilho e tamanho de cada uma das N estrelas para uma constelação: os
// vértices do contorno, a poeira entre eles e o resto espalhado pela luz. As estrelas ficam em
// ordem de ângulo em volta do centro, para que cada uma vá para um lugar perto na próxima
// constelação (assim a figura se transforma, em vez de explodir).
const EX_N = 160;
function formacao(chave) {
  const c = CONSTELACOES[chave] || CONSTELACOES.codigo;
  const r = semente(chave + '*');
  const estrelas = [], linhas = [];
  const vertice = (x, y) => {
    let k = estrelas.findIndex((e) => Math.hypot(e.x - x, e.y - y) < 0.6);
    if (k < 0) { k = estrelas.length; estrelas.push({ x, y, b: 0.5 + r() * 0.15, s: 1.15 + r() * 0.3 }); }
    return k;
  };
  let total = 0;
  const segs = [];
  c.contorno.forEach((linha) => {
    let ant = vertice(...linha[0]);
    for (let k = 1; k < linha.length; k++) {
      const atual = vertice(...linha[k]);
      if (atual !== ant) {
        linhas.push([ant, atual]);
        const [a, b] = [estrelas[ant], estrelas[atual]], d = Math.hypot(b.x - a.x, b.y - a.y);
        segs.push([a, b, d]);
        total += d;
      }
      ant = atual;
    }
  });
  // as principais: o vértice mais perto fica brilhante (ou entra uma estrela nova)
  c.principais.forEach(([x, y], i) => {
    let k = estrelas.findIndex((e) => Math.hypot(e.x - x, e.y - y) < 2.5);
    if (k < 0) { k = estrelas.length; estrelas.push({ x, y }); }
    Object.assign(estrelas[k], { b: 0.85 + r() * 0.15, s: 2 + r() * 1.2 - (i % 3) * 0.2, forte: true });
  });
  // constelação de verdade: brilho e tamanho pela magnitude (quanto menor, mais brilhante)
  (c.mag || []).forEach(([x, y, m, cor]) => {
    let k = estrelas.findIndex((e) => Math.hypot(e.x - x, e.y - y) < 0.6);
    if (k < 0) { k = estrelas.length; estrelas.push({ x, y }); }
    Object.assign(estrelas[k], { b: Math.min(1, 1.02 - m * 0.13), s: Math.max(0.8, 3.4 - m * 0.58), forte: m < 2.5 });
    if (cor) estrelas[k].cor = cor;
  });
  [...estrelas].filter((e) => e.forte).sort((a, b) => b.s - a.s).slice(0, 2).forEach((e) => { e.cruz = true; });
  // poeira: pontos espalhados por igual ao longo do contorno (e dentro das partes cheias)
  const cheias = c.cheias || [];
  const nPoeira = c.poeira === false ? 0 : Math.max(0, Math.min(Math.round(total * 0.27), EX_N - estrelas.length - 24 - cheias.length * 6));
  for (let k = 0; k < nPoeira; k++) {
    let d = ((k + r()) / nPoeira) * total;
    let g = segs[0];
    for (const sg of segs) { if (d <= sg[2]) { g = sg; break; } d -= sg[2]; }
    const u = g[2] ? d / g[2] : 0;
    estrelas.push({ x: g[0].x + (g[1].x - g[0].x) * u + (r() - 0.5) * 1.2, y: g[0].y + (g[1].y - g[0].y) * u + (r() - 0.5) * 1.2, b: 0.24 + r() * 0.2, s: 0.65 + r() * 0.45 });
  }
  cheias.forEach(([cx, cy, rx, ry]) => {
    for (let k = 0; k < 6; k++) {
      const a = r() * Math.PI * 2, d = Math.sqrt(r());
      estrelas.push({ x: cx + Math.cos(a) * rx * d, y: cy + Math.sin(a) * ry * d, b: 0.45 + r() * 0.2, s: 0.9 + r() * 0.4 });
    }
  });
  // o resto: estrelas fracas espalhadas pela mancha de luz
  while (estrelas.length < EX_N) {
    const a = r() * Math.PI * 2, d = 0.25 + Math.sqrt(r()) * 0.75;
    estrelas.push({ x: 50 + Math.cos(a) * d * 70, y: 50 + Math.sin(a) * d * 56, b: 0.07 + r() * 0.18, s: 0.45 + r() * 0.45 });
  }
  // ordem de ângulo (e as linhas acompanham a nova ordem)
  const ordem = estrelas.map((e, k) => k).sort((a, b) => Math.atan2(estrelas[a].y - 50, estrelas[a].x - 50) - Math.atan2(estrelas[b].y - 50, estrelas[b].x - 50));
  const novo = [];
  ordem.forEach((k, pos) => { novo[k] = pos; });
  return { estrelas: ordem.map((k) => estrelas[k]), linhas: linhas.map(([a, b]) => [novo[a], novo[b]]), principais: c.principais.length, nebulosa: c.nebulosa, nomes: c.nomes };
}

function iniciarExtras() {
  const rolagem = $('#ex-rolagem');
  const lista = window.EXTRAS || [];
  if (!rolagem || !lista.length) return;
  const palco = rolagem.querySelector('.ex-palco');
  const canvas = $('#ex-ceu');
  const ctx = canvas.getContext('2d');
  const luz = document.createElement('canvas'); // a luz é desenhada em poucos pixels e ampliada: fica borrada
  const lctx = luz.getContext('2d');
  const tele = $('#ex-telescopio');
  const tubo = $('#ex-tubo');
  const el = { k: $('#ex-k'), nome: $('#ex-nome'), area: $('#ex-area'), t1: $('#ex-texto1'), t2: $('#ex-texto2'), foto: $('#ex-foto'), legenda: $('#ex-legenda'), atual: $('#ex-atual'), barra: $('#ex-progresso') };
  $('#ex-total').textContent = pad(lista.length);
  const formacoes = lista.map((x) => formacao(x.constelacao));
  const parado = () => MODO.atual === 'leve' || SEM_ANIMACAO;

  // cada estrela tem um jeito próprio de voar e cintilar
  const rr = semente('voo');
  const voo = Array.from({ length: EX_N }, () => ({ amp: (rr() < 0.5 ? -1 : 1) * (3 + rr() * 9), fase: rr() * 6.28, om: 0.8 + rr() * 2.2, dx: rr() - 0.5, dy: rr() - 0.5 }));
  const poeira = Array.from({ length: 34 }, () => ({ u: rr(), v: rr() * 2 - 1, vel: 0.03 + rr() * 0.05, f: rr() * 6.28 }));

  // brilho de uma estrela (desenhado uma vez)
  const brilho = document.createElement('canvas');
  brilho.width = brilho.height = 64;
  const bctx = brilho.getContext('2d');
  const bg = bctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  bg.addColorStop(0, 'rgba(255,248,226,1)');
  bg.addColorStop(0.18, 'rgba(250,228,180,.55)');
  bg.addColorStop(0.5, 'rgba(214,190,255,.12)');
  bg.addColorStop(1, 'rgba(214,190,255,0)');
  bctx.fillStyle = bg;
  bctx.fillRect(0, 0, 64, 64);

  let W = 0, H = 0, dpr = 1, C = { x: 0, y: 0 }, S = 100, E = { x: 0, y: 0 }, ang = -30;
  const PASSO = 0.85; // telas de rolagem para cada constelação
  function medir() {
    W = palco.clientWidth; H = palco.clientHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    luz.width = Math.max(1, Math.round(W * 0.22)); luz.height = Math.max(1, Math.round(H * 0.22));
    const celular = W <= 860;
    C = celular ? { x: W / 2, y: H * 0.47 } : { x: W / 2, y: H * 0.5 };
    S = celular ? Math.min(W * 0.8, H * 0.4) : Math.min(H * 0.6, W * 0.34);
    rolagem.style.height = `${H + (lista.length - 1) * H * PASSO}px`;
    el.legenda.style.top = `${C.y + S * 0.6}px`;
    el.legenda.hidden = celular;
    // o telescópio mira o meio da projeção
    const t = tele.getBoundingClientRect(), caixa = palco.getBoundingClientRect(), esc = t.width / 200;
    const P = { x: t.left + 100 * esc - caixa.left, y: t.top + 110 * esc - caixa.top };
    ang = Math.min(-6, Math.max(-82, (Math.atan2(C.y - P.y, C.x - P.x) * 180) / Math.PI));
    tubo.setAttribute('transform', `rotate(${ang.toFixed(2)} 100 110)`);
    const a = (ang * Math.PI) / 180;
    E = { x: P.x + Math.cos(a) * 94 * esc, y: P.y + Math.sin(a) * 94 * esc };
    if (!celular && palco.classList.contains('ex-aberto')) abrir(false);
    conferirMais();
    if (textosAtuais.length) caber(true);
  }

  // ---- os textos se reorganizam
  const LETRAS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZÇÃÉ0123456789*+·<>/';
  let embaralhando = 0;
  function embaralhar(alvo) {
    const fim = alvo.toUpperCase();
    if (parado()) { el.nome.textContent = alvo; return; }
    const ini = performance.now(), meu = ++embaralhando, dur = 650;
    const ordem = [...fim].map((_, i) => i / Math.max(1, fim.length - 1));
    (function passo(agora) {
      if (meu !== embaralhando) return;
      const k = (agora - ini) / dur;
      el.nome.textContent = [...fim].map((ch, i) => (ch === ' ' || k > 0.25 + ordem[i] * 0.75 ? ch : LETRAS[(Math.random() * LETRAS.length) | 0])).join('');
      if (k < 1) requestAnimationFrame(passo); else el.nome.textContent = alvo;
    })(ini);
  }
  const palavrasHTML = (texto, ini = 0) => String(texto || '').split(/\s+/).filter(Boolean).map((p, i) => `<span class="ex-palavra" style="--i:${ini + i}">${esc(p)}</span>`).join(' ');
  // parágrafos com as palavras numeradas em sequência (entram uma depois da outra)
  const blocos = (lst) => { let n = 0; return lst.filter(Boolean).map((t) => { const h = `<p>${palavrasHTML(t, n)}</p>`; n += String(t).split(/\s+/).length; return h; }).join(''); };
  // textos compridos: as palavras entram mais rápido, para o texto todo aparecer em ~1,5 s
  const ritmo = (no) => no.style.setProperty('--passo', `${Math.min(22, 1500 / Math.max(1, no.querySelectorAll('.ex-palavra').length)).toFixed(1)}ms`);
  // computador: os primeiros `corte` parágrafos à esquerda da projeção, o resto à direita
  let textosAtuais = [], corteAtual = 0;
  function distribuir(corte) {
    corteAtual = corte;
    el.t1.innerHTML = blocos(textosAtuais.slice(0, corte));
    el.t2.innerHTML = blocos(textosAtuais.slice(corte));
    ritmo(el.t1);
    ritmo(el.t2);
  }

  // celular: os dois parágrafos juntos, cortados; "Ler tudo" abre uma caixa com o texto inteiro e a foto
  const esq = palco.querySelector('.ex-esq'), dir = palco.querySelector('.ex-dir');
  const cel = $('#ex-cel-texto'), mais = $('#ex-mais');
  function abrir(sim) {
    if (sim) palco.style.setProperty('--ex-topo', `${Math.round(esq.getBoundingClientRect().bottom - palco.getBoundingClientRect().top + 10)}px`);
    palco.classList.toggle('ex-aberto', sim);
    mais.setAttribute('aria-expanded', String(sim));
    mais.textContent = sim ? 'Fechar' : 'Ler tudo';
    dir.scrollTop = 0;
    if (!sim) conferirMais();
  }
  function conferirMais() {
    if (palco.classList.contains('ex-aberto')) return;
    const cabe = cel.scrollHeight <= cel.clientHeight + 8; // folga: as palavras entram de baixo
    mais.hidden = cabe;
    cel.classList.toggle('inteiro', cabe);
  }
  mais.addEventListener('click', () => abrir(!palco.classList.contains('ex-aberto')));

  // fotos em pé ganham um quadro em pé (descoberto quando a imagem carrega)
  const retrato = {};
  function olharFoto(x) {
    if (!x.foto || x.foto in retrato) return;
    retrato[x.foto] = null;
    const im = new Image();
    im.onload = () => {
      retrato[x.foto] = im.naturalHeight > im.naturalWidth * 1.05;
      if (lista[mostrado] === x) { el.foto.classList.toggle('retrato', retrato[x.foto]); caber(); }
    };
    im.src = x.foto;
  }

  // computador: se os textos não cabem entre o menu e o telescópio, a letra diminui e a foto encolhe
  const menu = $('#nav');
  // (cada lado por conta própria; o da esquerda acompanha de perto o da direita, para não destoar)
  const NIVEIS = ['ex-longo1', 'ex-longo2', 'ex-longo3'];
  function nivelar(col, livre, minimo = 0) {
    col.classList.remove(...NIVEIS);
    let k = 0;
    while (k < NIVEIS.length && (k < minimo || col.offsetHeight > livre)) {
      col.classList.remove(...NIVEIS);
      col.classList.add(NIVEIS[k++]);
    }
    return k;
  }
  // Os dois lados ocupam a faixa livre entre o menu e o telescópio (à esquerda) ou o pé da tela (à
  // direita): centrados na tela quando cabem, empurrados para dentro da faixa quando não. De todas as
  // divisões dos parágrafos, fica a que cabe com a letra maior. A escolha é guardada por atividade e
  // tamanho de tela, para o texto não mudar de arrumação a cada visita.
  const escolhas = {};
  function faixas() {
    const cx = palco.getBoundingClientRect(), t = tele.getBoundingClientRect();
    const topo = Math.max(84, (menu ? menu.offsetTop + menu.offsetHeight : 0) + 14);
    const teleTopo = t.top - cx.top + t.width * 0.28 - 16; // o tubo inclinado sobe até ~28% da caixa
    return { esq: [topo, teleTopo], dir: [topo, H - 16] };
  }
  function posicionar(col, [ini, fim]) {
    const h = col.offsetHeight;
    col.style.transform = 'none';
    col.style.top = `${Math.round(Math.max(ini, Math.min(H / 2 - h / 2, fim - h)))}px`;
  }
  function caber(redistribuir = false) {
    esq.classList.remove(...NIVEIS);
    dir.classList.remove(...NIVEIS);
    if (W <= 860) { // no celular os textos vão juntos em .ex-cel e a posição vem do CSS
      for (const col of [esq, dir]) { col.style.top = ''; col.style.transform = ''; }
      if (redistribuir) distribuir(1);
      return;
    }
    const f = faixas(), livreEsq = f.esq[1] - f.esq[0], livreDir = f.dir[1] - f.dir[0];
    const ajustar = () => {
      const kDir = nivelar(dir, livreDir);
      const kEsq = nivelar(esq, livreEsq, kDir - 1);
      return { sobra: Math.max(dir.offsetHeight - livreDir, esq.offsetHeight - livreEsq), nivel: Math.max(kDir, kEsq) };
    };
    const n = textosAtuais.filter(Boolean).length;
    const chave = `${mostrado}|${W}|${H}`;
    if (redistribuir) {
      if (escolhas[chave]) distribuir(escolhas[chave]);
      else {
        let melhor = null;
        for (let corte = 1; corte <= Math.max(1, n - 1); corte++) {
          distribuir(corte);
          const r = ajustar(), cabe = r.sobra <= 0;
          const ganha = !melhor || (cabe && (!melhor.cabe || r.nivel < melhor.nivel)) || (!cabe && !melhor.cabe && r.sobra < melhor.sobra);
          if (ganha) melhor = { corte, cabe, ...r };
          if (cabe && r.nivel === 0) break;
        }
        escolhas[chave] = melhor.corte;
        if (melhor.corte !== corteAtual) distribuir(melhor.corte);
      }
    }
    ajustar();
    posicionar(esq, f.esq);
    posicionar(dir, f.dir);
  }

  let mostrado = -1;
  function mostrar(i, animar) {
    if (i === mostrado) return;
    mostrado = i;
    if (palco.classList.contains('ex-aberto')) abrir(false);
    const x = lista[i], f = formacoes[i];
    el.k.textContent = `Extracurricular · ${pad(i + 1)}/${pad(lista.length)}`;
    el.area.textContent = x.area || '';
    el.atual.textContent = pad(i + 1);
    el.legenda.innerHTML = `<b>${esc(x.ceu || '')}</b> · ${f.principais} estrelas principais`;
    const textos = x.texto || [];
    const troca = () => {
      el.foto.innerHTML = x.foto ? `<img src="${esc(x.foto)}" alt="${esc(x.nome)}" loading="lazy">` : 'Foto em breve';
      el.foto.classList.toggle('sem-foto', !x.foto);
      dir.classList.toggle('sem-foto', !x.foto); // sem foto, o quadro some (não fica um espaço vazio)
      el.foto.classList.toggle('retrato', retrato[x.foto] === true);
      olharFoto(x);
      textosAtuais = textos;
      cel.innerHTML = blocos(textos);
      ritmo(cel);
      conferirMais();
      caber(true);
      el.t1.classList.remove('ex-saindo');
      el.t2.classList.remove('ex-saindo');
      cel.classList.remove('ex-saindo');
      el.foto.classList.remove('troca');
      void el.foto.offsetWidth;
      el.foto.classList.add('troca');
    };
    if (animar && !parado()) {
      el.t1.classList.add('ex-saindo');
      el.t2.classList.add('ex-saindo');
      cel.classList.add('ex-saindo');
      setTimeout(troca, 180);
      embaralhar(x.nome);
    } else {
      troca();
      el.nome.textContent = x.nome;
    }
  }

  // ---- desenho
  const liso = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  let prog = 0, progSuave = 0, tempo = 0;
  function desenhar(dt) {
    tempo += dt;
    const n = lista.length;
    const seg = Math.max(0, Math.min(Math.floor(progSuave), n - 2));
    const fr = progSuave - seg;
    // a troca acontece no meio do caminho entre uma constelação e a outra; antes e depois, ela fica parada
    let t = n > 1 ? liso(0.3, 0.7, fr) : 0;
    if (parado()) t = fr < 0.5 ? 0 : 1;
    const A = formacoes[seg], B = formacoes[Math.min(seg + 1, n - 1)];
    const foco = Math.sin(Math.PI * t); // no meio da troca a projeção "perde o foco"
    const tremor = parado() ? 1 : 0.94 + 0.06 * Math.sin(tempo * 7.1) * Math.sin(tempo * 2.3 + 1);

    // a luz: feixe do telescópio e a mancha projetada (em poucos pixels, ampliada: borrada)
    const e = luz.width / W;
    lctx.setTransform(1, 0, 0, 1, 0, 0);
    lctx.clearRect(0, 0, luz.width, luz.height);
    lctx.setTransform(e, 0, 0, e, 0, 0);
    const rx = S * 0.7, ry = S * 0.6;
    const d = { x: C.x - E.x, y: C.y - E.y }, dl = Math.hypot(d.x, d.y) || 1;
    const u = { x: d.x / dl, y: d.y / dl }, nn = { x: -u.y, y: u.x };
    const mancha = (x, y, sx, sy, a) => {
      lctx.save();
      lctx.translate(x, y);
      lctx.scale(sx, sy);
      const g = lctx.createRadialGradient(0, 0, 0, 0, 0, 1);
      g.addColorStop(0, `rgba(232,222,255,${a})`);
      g.addColorStop(0.45, `rgba(205,190,255,${a * 0.6})`);
      g.addColorStop(0.8, `rgba(170,150,240,${a * 0.2})`);
      g.addColorStop(1, 'rgba(170,150,240,0)');
      lctx.fillStyle = g;
      lctx.beginPath();
      lctx.arc(0, 0, 1, 0, Math.PI * 2);
      lctx.fill();
      lctx.restore();
    };
    // o feixe: uma fila de manchas redondas, cada vez maiores e mais fracas, da lente até a tela.
    // Elas se sobrepõem, então o feixe não tem borda: é um borrão que se abre
    const R0 = Math.max(3, S * 0.012), R1 = ry * 0.8;
    for (let v = 0; v < 0.92;) {
      const raio = R0 + (R1 - R0) * v;
      mancha(E.x + d.x * v, E.y + d.y * v, raio, raio, 0.012 + 0.05 * Math.pow(1 - v, 2.2));
      v += Math.max(0.004, (raio * 0.45) / dl);
    }
    mancha(C.x, C.y, rx, ry, 0.12 + foco * 0.04);
    // a mancha não é um círculo perfeito: manchas menores, andando devagar, deixam a borda irregular
    for (let k = 0; k < 5; k++) {
      const a = tempo * (0.13 + k * 0.03) + k * 1.27;
      mancha(C.x + Math.cos(a) * rx * 0.34, C.y + Math.sin(a * 1.3) * ry * 0.3, rx * (0.42 + 0.07 * k), ry * (0.4 + 0.06 * k), 0.04);
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = tremor;
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(luz, 0, 0, canvas.width, canvas.height);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // poeira flutuando no feixe
    if (!parado()) {
      ctx.fillStyle = '#fff4dc';
      for (const p of poeira) {
        p.u = (p.u + p.vel * dt) % 1;
        const larg = 4 + (ry * 0.9 - 4) * p.u;
        const x = E.x + d.x * p.u + nn.x * p.v * larg, y = E.y + d.y * p.u + nn.y * p.v * larg;
        ctx.globalAlpha = 0.28 * Math.sin(p.u * Math.PI) * (0.6 + 0.4 * Math.sin(tempo * 3 + p.f));
        ctx.fillRect(x, y, 1.2, 1.2);
      }
    }

    // as estrelas: de uma formação para a outra, cada uma num arco próprio
    const esc2 = S / 100;
    const pos = new Array(EX_N);
    for (let j = 0; j < EX_N; j++) {
      const a = A.estrelas[j], b = B.estrelas[j], v = voo[j];
      const ex = a.x + (b.x - a.x) * t, ey = a.y + (b.y - a.y) * t;
      const mx = b.x - a.x, my = b.y - a.y, ml = Math.hypot(mx, my);
      const px = ml > 0.5 ? -my / ml : v.dx, py = ml > 0.5 ? mx / ml : v.dy;
      const arco = Math.sin(Math.PI * t) * v.amp;
      const deriva = parado() ? 0 : 0.35;
      pos[j] = {
        x: C.x + (ex - 50 + px * arco + Math.sin(tempo * v.om * 0.4 + v.fase) * deriva) * esc2,
        y: C.y + (ey - 50 + py * arco + Math.cos(tempo * v.om * 0.37 + v.fase) * deriva) * esc2,
        b: a.b + (b.b - a.b) * t,
        s: a.s + (b.s - a.s) * t,
        cruz: (t < 0.5 ? a : b).cruz,
        cor: (t < 0.5 ? a : b).cor,
      };
    }
    // linhas (somem no começo da troca e voltam no fim)
    const linhas = (F, alfa) => {
      if (alfa <= 0.01) return;
      ctx.strokeStyle = 'rgba(243,217,164,1)';
      ctx.lineCap = 'round';
      ctx.beginPath();
      for (const [i1, i2] of F.linhas) { ctx.moveTo(pos[i1].x, pos[i1].y); ctx.lineTo(pos[i2].x, pos[i2].y); }
      // um traço largo e fraco por baixo (o borrado da projeção) e um fino por cima
      ctx.globalAlpha = alfa * 0.07 * tremor;
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.globalAlpha = alfa * 0.32 * tremor;
      ctx.lineWidth = 0.8;
      ctx.stroke();
    };
    // detalhes de algumas constelações: uma nebulosa e os nomes das estrelas
    const detalhes = (F, alfa) => {
      if (alfa <= 0.01) return;
      if (F.nebulosa) {
        const [nx, ny, nr] = F.nebulosa, x = C.x + (nx - 50) * esc2, y = C.y + (ny - 50) * esc2, r = nr * esc2;
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, 'rgba(255,176,206,.42)');
        g.addColorStop(0.45, 'rgba(196,140,255,.16)');
        g.addColorStop(1, 'rgba(150,120,255,0)');
        ctx.globalAlpha = alfa * tremor;
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (F.nomes) {
        ctx.font = `500 ${W <= 860 ? 9 : 10}px "JetBrains Mono", ui-monospace, monospace`;
        ctx.textBaseline = 'middle';
        ctx.fillStyle = 'rgb(226,201,171)';
        ctx.globalAlpha = alfa * 0.65;
        for (const [txt, x, y, lado] of F.nomes) {
          ctx.textAlign = lado;
          ctx.fillText(txt.toUpperCase(), C.x + (x - 50) * esc2, C.y + (y - 50) * esc2);
        }
      }
    };
    linhas(A, 1 - liso(0, 0.15, t));
    if (B !== A) linhas(B, liso(0.88, 1, t));
    detalhes(A, 1 - liso(0, 0.15, t));
    if (B !== A) detalhes(B, liso(0.88, 1, t));
    // estrelas: brilho borrado + núcleo
    for (let j = 0; j < EX_N; j++) {
      const p = pos[j], v = voo[j];
      const pisca = parado() ? 1 : 0.82 + 0.18 * Math.sin(tempo * v.om + v.fase);
      const br = p.b * pisca * tremor;
      const g = p.s * (5 + foco * 3.5) * esc2 * 0.42;
      ctx.globalAlpha = Math.min(1, br * (0.55 + foco * 0.25));
      ctx.drawImage(brilho, p.x - g, p.y - g, g * 2, g * 2);
      if (p.cruz && foco < 0.6) {
        const l = p.s * 7 * esc2 * 0.42 * (1 - foco);
        ctx.globalAlpha = br * 0.5 * (1 - foco);
        ctx.strokeStyle = 'rgba(255,244,220,1)';
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        ctx.moveTo(p.x - l, p.y); ctx.lineTo(p.x + l, p.y);
        ctx.moveTo(p.x, p.y - l); ctx.lineTo(p.x, p.y + l);
        ctx.stroke();
      }
      ctx.globalAlpha = Math.min(1, br * (1 - foco * 0.35));
      ctx.fillStyle = p.cor || '#fff7e3';
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(0.5, p.s * esc2 * 0.28), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  }

  // ---- rolagem
  let rodando = false, visivel = false, antes = performance.now();
  function quadro(agora) {
    if (!visivel || rolagem.offsetParent === null) { rodando = false; return; }
    requestAnimationFrame(quadro);
    const dt = Math.min(0.05, Math.max(0, (agora - antes) / 1000)); // o 1° quadro pode vir com hora anterior a "antes"
    antes = agora;
    const r = rolagem.getBoundingClientRect();
    const total = Math.max(1, rolagem.offsetHeight - H);
    prog = Math.min(1, Math.max(0, -r.top / total)) * (lista.length - 1);
    progSuave += (prog - progSuave) * (parado() ? 1 : 1 - Math.pow(0.0008, dt));
    if (Math.abs(prog - progSuave) < 0.0005) progSuave = prog;
    mostrar(Math.round(progSuave), true);
    el.barra.style.width = `${((progSuave / Math.max(1, lista.length - 1)) * 100).toFixed(1)}%`;
    desenhar(dt);
  }
  function ligar() { if (!rodando && visivel) { rodando = true; antes = performance.now(); requestAnimationFrame(quadro); } }
  medir();
  mostrar(0, false);
  addEventListener('resize', () => { medir(); desenhar(0); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { for (const k in escolhas) delete escolhas[k]; medir(); }); // as medidas antes da fonte chegar não valem
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((es) => {
      visivel = es[es.length - 1].isIntersecting;
      if (visivel) lista.forEach(olharFoto); // já baixa as fotos: a troca fica sem atraso
      ligar();
    }, { rootMargin: '200px 0px' }).observe(rolagem);
  } else { visivel = true; ligar(); }
  addEventListener('hashchange', () => requestAnimationFrame(() => { medir(); ligar(); }));
  // para testes: mostra uma posição exata (0 = primeira constelação, 1 = segunda...)
  window.__extras = { ir: (v) => { prog = progSuave = v; mostrar(Math.round(v), false); desenhar(0); } };
}

// ---------------------------------------------------------------- olhos

// Os olhos (olhos/olhos.js, ~510 KB com o three.js) só são baixados depois que o site aparece,
// para não pesar na abertura. Eles ficam na página inicial e nas matérias (não nos sistemas solares).
let olhosCarregados = false;
function carregarOlhos() {
  if (olhosCarregados) return;
  olhosCarregados = true;
  const s = document.createElement('script');
  s.src = 'olhos/olhos.js';
  s.async = true;
  document.head.append(s);
}

// ---------------------------------------------------------------- abertura

// O Big Bang (bigbang/bigbang.js, ~600 KB com o three.js) só é baixado por quem vai vê-lo
let bigBangCarregando = null;
function carregarBigBang() {
  if (!bigBangCarregando) {
    bigBangCarregando = new Promise((ok) => {
      if (window.BigBang) { ok(window.BigBang); return; }
      const s = document.createElement('script');
      s.src = 'bigbang/bigbang.js';
      s.onload = () => ok(window.BigBang || null);
      s.onerror = () => ok(null);
      document.head.append(s);
    });
  }
  return bigBangCarregando;
}

function initIntro() {
  const intro = $('#intro');
  if (!HTML.classList.contains('intro')) {
    // sem abertura (menos movimento / ?nobanna): o buraco vai direto para o topo, parado
    levarBuracoParaOTopo();
    intro.remove();
    return;
  }

  const cores = ['#762B82', '#E2C9AB', '#E5E5E5', '#9236A1', '#C9A27E', '#5E2269'];
  const N = 9; // mesmo número de cursores do modo completo
  const orbit = $('#intro-orbit');
  const anel = intro.querySelector('.intro-ring');
  const cursores = Array.from({ length: N }, (_, i) => {
    const el = document.createElement('span');
    el.className = 'intro-cursor';
    el.style.setProperty('--c', cores[i % cores.length]);
    el.innerHTML = '<svg viewBox="0 0 20 22"><path d="M2 2l15 8-6.5 2L8 19z"/></svg>';
    orbit.append(el);
    return el;
  });

  // ---- escolha do modo
  const botoes = [...intro.querySelectorAll('.mode-btn')];
  const salvo = MODO.salvo();
  let escolha = salvo || sugerirModo();
  let decidido = !!salvo; // a pessoa já escolheu antes ou mexeu nas opções agora
  const marcar = (m, foco) => {
    escolha = m;
    botoes.forEach((b) => {
      const on = b.dataset.modo === m;
      b.classList.toggle('selected', on);
      b.setAttribute('aria-checked', String(on));
      b.tabIndex = on ? 0 : -1;
      if (on && foco) b.focus({ preventScroll: true });
    });
  };
  const sugerir = (m) => botoes.forEach((b) => b.classList.toggle('suggested', b.dataset.modo === m));
  sugerir(sugerirModo());
  marcar(escolha, true);

  // ---- centro do espaço reservado (.intro-ring): é ali que o ponto pulsa e os cursores giram
  const centro = () => {
    const r = anel.getBoundingClientRect();
    return { cx: r.left + r.width / 2, cy: r.top + r.height / 2, h: r.height };
  };
  // a cena do Big Bang é desenhada com o ponto no meio da tela: desloca até o centro do anel
  const alinharPalco = () => {
    const dy = Math.round(centro().cy - innerHeight / 2);
    intro.style.setProperty('--bb-y', `${dy}px`);
    if (bbPronto && !intro.classList.contains('bb-rodando')) window.BigBang.deslocar(dy);
  };

  // ---- Big Bang ao fundo (quem escolheu o modo leve antes não baixa a animação)
  let bbPronto = false;
  const bbElementos = { palco: $('#bb-palco'), vinheta: $('#bb-vinheta'), clarao: $('#bb-clarao') };
  const prepararBigBang = () => carregarBigBang().then((BB) => {
    if (!BB || !BB.suportado || !BB.preparar(bbElementos)) {
      intro.classList.remove('bb-on');
      return false;
    }
    bbPronto = true;
    alinharPalco();
    intro.classList.add('bb-pronto');
    return true;
  });
  let medirDesde = 0.5; // s: começa a medir a fluidez depois que a cena carrega
  if (salvo !== 'leve') {
    intro.classList.add('bb-on');
    alinharPalco();
    prepararBigBang().then(() => { medirDesde = Math.max(medirDesde, (performance.now() - inicio) / 1000 + 0.4); });
  }
  addEventListener('resize', alinharPalco);

  // ---- órbita (e medição de fluidez para a sugestão)
  // Os cursores giram em volta do ponto, cada um numa distância; na experiência completa
  // eles são sugados por ele logo antes da explosão.
  const fases = cursores.map((_, i) => (i / N) * Math.PI * 2 + (i % 3) * 0.5);
  const raios = cursores.map((_, i) => 1 + (i % 4) * 0.16);
  let raf = 0;
  let saindo = false;
  let sugando = false;
  let raio = 70;
  let encolhe = 1;
  let quadros = 0;
  let medido = false;
  const inicio = performance.now();
  let anterior = inicio;
  const girar = (agora) => {
    const t = (agora - inicio) / 1000;
    const dt = Math.min((agora - anterior) / 1000, 0.1);
    anterior = agora;
    const { cx, cy, h } = centro();
    if (intro.classList.contains('bb-on')) {
      // sugados pelo ponto em ~0,6 s, qualquer que seja a velocidade do aparelho
      if (sugando) encolhe *= Math.exp(-dt * 5);
      const base = Math.min(Math.max(h * 0.36, 62), 120);
      cursores.forEach((el, i) => {
        const r = base * raios[i] * encolhe;
        const fi = fases[i] + t * (0.9 / Math.pow(raios[i], 1.5)) * (sugando ? 1 + (1 - encolhe) * 4 : 1);
        const x = cx + Math.cos(fi) * r;
        const y = cy + Math.sin(fi) * r * 0.82;
        el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${(0.6 + 0.4 * encolhe).toFixed(2)})`;
        el.style.opacity = sugando ? Math.min(1, Math.max(0, encolhe * 1.5 - 0.3)).toFixed(2) : '1';
      });
    } else {
      const alvo = saindo ? 40 : 70 + Math.sin(t) * 12;
      raio += (alvo - raio) * 0.12;
      cursores.forEach((el, i) => {
        const a = (i / N) * Math.PI * 2 + t * 0.6;
        const x = cx + Math.cos(a) * raio + Math.sin(t * 1.6 + i) * 3;
        const y = cy + Math.sin(a) * raio + Math.cos(t * 1.3 + i) * 3;
        el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      });
    }
    // Conta os quadros por 1,5 s (depois que a cena carrega: o começo é sempre mais lento)
    if (!medido && t > medirDesde && t <= medirDesde + 1.5) quadros++;
    if (!medido && t > medirDesde + 1.5) {
      medido = true;
      const s = sugerirModo(quadros / 1.5);
      sugerir(s);
      if (!decidido) marcar(s, true);
    }
    raf = requestAnimationFrame(girar);
  };
  raf = requestAnimationFrame(girar);

  const pular = $('#bb-pular');
  const abrirSite = (m, devagar) => {
    window.scrollTo(0, 0);
    MODO.definir(m);
    intro.classList.toggle('leaving-slow', !!devagar);
    intro.classList.add('leaving');
    // Mostrar o site e esconder as camadas acontece no mesmo quadro: nada pisca
    HTML.classList.remove('intro');
    removeEventListener('resize', alinharPalco);
    removeEventListener('keydown', onEsc);
    levarBuracoParaOTopo();
    medirPlanta();
    construir();
    setTimeout(carregarOlhos, 1500); // depois que a abertura sai da frente
    setTimeout(() => {
      cancelAnimationFrame(raf);
      if (window.BigBang) window.BigBang.descartar();
      intro.remove();
    }, devagar ? 1300 : 450);
  };

  // Experiência completa: os cursores são sugados, o ponto explode, e a tela branca vira o site
  const tocarBigBang = () => {
    intro.classList.add('diving', 'bb-rodando');
    sugando = true;
    addEventListener('bigbang:fim', () => abrirSite('completo', true), { once: true });
    window.BigBang.comecar();
    setTimeout(() => {
      intro.classList.add('bb-pulavel');
      pular.focus({ preventScroll: true });
    }, 1200);
  };
  const onEsc = (e) => { if (e.key === 'Escape' && window.BigBang) window.BigBang.pular(); };
  pular.addEventListener('click', () => { if (window.BigBang) window.BigBang.pular(); });

  const entrar = (m) => {
    if (saindo) return;
    saindo = true;
    removeEventListener('keydown', onKey);
    botoes.forEach((b) => b.classList.toggle('pressed', b.dataset.modo === m));
    intro.classList.add('pressing');

    setTimeout(() => {
      if (m !== 'completo') { abrirSite(m); return; }
      addEventListener('keydown', onEsc);
      if (bbPronto) { tocarBigBang(); return; }
      // ainda carregando (ou a pessoa tinha escolhido o modo leve antes): espera até 8 s
      intro.classList.add('bb-on', 'diving');
      alinharPalco();
      const desistir = setTimeout(() => abrirSite(m), 8000);
      prepararBigBang().then((ok) => {
        clearTimeout(desistir);
        if (ok && HTML.classList.contains('intro')) tocarBigBang();
        else if (HTML.classList.contains('intro')) abrirSite(m);
      });
    }, 280);
  };
  const onKey = (e) => {
    if (e.key === 'Enter' || e.key === ' ' || e.code === 'Space') { e.preventDefault(); entrar(escolha); }
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === '1') { e.preventDefault(); decidido = true; marcar('completo', true); }
    else if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === '2') { e.preventDefault(); decidido = true; marcar('leve', true); }
  };
  botoes.forEach((b) => {
    b.addEventListener('click', () => entrar(b.dataset.modo));
    b.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { decidido = true; marcar(b.dataset.modo, false); } });
  });
  addEventListener('keydown', onKey);
}

// ---------------------------------------------------------------- rolagem "câmera"

// Se o visitante ficar parado, a página vira uma apresentação: desce até o próximo
// bloco, espera os cursores terminarem de construir o que apareceu, e segue.
// Qualquer movimento (mouse, toque, roda, teclado) para e reinicia a contagem.
const AUTO = {
  espera: 5000,     // ms parado antes de começar
  leitura: 1600,    // ms parado em cada bloco depois de construído
  ativo: false,
  timer: 0,
  pausa: 0,
  raf: 0
};
const PARADAS = '.section-head, .track, .feature-row, .about, .cert-intro, .cert-filters, .activity, .pager, .footer';

function podeRolarSozinho() {
  return CONSTRUIR &&
    MODO.atual === 'completo' &&
    !HTML.classList.contains('intro') &&
    !HTML.classList.contains('de-volta') &&   // voltou dos sistemas solares: já viu o site
    !HTML.classList.contains('bn-aberto') && !HTML.classList.contains('bn-entrando') && // dentro do buraco negro
    !document.body.classList.contains('menu-open') &&
    $('#lightbox').hidden &&
    !document.hidden &&
    document.activeElement?.tagName !== 'IFRAME' &&   // vendo um Canva / vídeo
    scrollY < maxScroll() - 2;
}

const maxScroll = () => document.documentElement.scrollHeight - innerHeight;

function proximoAlvo() {
  const y = scrollY;
  const topos = [...document.querySelectorAll(PARADAS)]
    .filter((el) => el.offsetParent !== null)
    .map((el) => el.getBoundingClientRect().top + y - 136)  // folga para o menu e as etiquetas
    .filter((t) => t > y + innerHeight * 0.25)
    .sort((a, b) => a - b);
  // Nunca pula mais de 3/4 de tela, para nada passar sem ser construído
  const alvo = Math.min(topos.length ? topos[0] : maxScroll(), y + innerHeight * 0.75, maxScroll());
  return alvo > y + 2 ? alvo : null;
}

function encerrarRolagem() {
  AUTO.ativo = false;
  cancelAnimationFrame(AUTO.raf);
  clearTimeout(AUTO.pausa);
  $('#autoscroll-pill').classList.remove('on');
}

function pararRolagem() {
  if (AUTO.ativo) encerrarRolagem();
  clearTimeout(AUTO.timer);
  AUTO.timer = setTimeout(iniciarRolagem, AUTO.espera);
}

function iniciarRolagem() {
  if (!podeRolarSozinho()) { AUTO.timer = setTimeout(iniciarRolagem, AUTO.espera); return; }
  // espera os cursores terminarem o que já está na tela antes de começar a descer
  if (window.Banna && window.Banna.busy()) { AUTO.timer = setTimeout(iniciarRolagem, 1000); return; }
  AUTO.ativo = true;
  $('#autoscroll-pill').classList.add('on');
  moverCamera();
}

function moverCamera() {
  if (!AUTO.ativo) return;
  const alvo = podeRolarSozinho() ? proximoAlvo() : null;
  if (alvo === null) { encerrarRolagem(); return; }
  const de = scrollY;
  const dist = alvo - de;
  const dur = Math.min(2200, Math.max(900, Math.abs(dist) / 0.55));
  const t0 = performance.now();
  const ease = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
  const quadro = (agora) => {
    if (!AUTO.ativo) return;
    const k = Math.min(1, (agora - t0) / dur);
    window.scrollTo({ top: de + dist * ease(k), behavior: 'instant' });
    if (k < 1) AUTO.raf = requestAnimationFrame(quadro);
    else esperarConstrucao();
  };
  AUTO.raf = requestAnimationFrame(quadro);
}

// Espera os cursores ficarem livres por meio segundo (ou no máximo 12 s) antes de seguir
function esperarConstrucao() {
  const inicio = performance.now();
  let livreDesde = 0;
  const checar = (agora) => {
    if (!AUTO.ativo) return;
    const ocupado = window.Banna && window.Banna.busy();
    if (ocupado) livreDesde = 0;
    else if (!livreDesde) livreDesde = agora;
    if ((livreDesde && agora - livreDesde > 500) || agora - inicio > 12000) {
      AUTO.pausa = setTimeout(moverCamera, AUTO.leitura);
      return;
    }
    AUTO.raf = requestAnimationFrame(checar);
  };
  AUTO.raf = requestAnimationFrame(checar);
}

// Mexer o mouse de verdade (mais de 3 px) conta como movimento; a rolagem sozinha não
let ultimoPonteiro = null;
addEventListener('pointermove', (e) => {
  if (ultimoPonteiro && Math.abs(e.clientX - ultimoPonteiro[0]) + Math.abs(e.clientY - ultimoPonteiro[1]) < 4) return;
  ultimoPonteiro = [e.clientX, e.clientY];
  pararRolagem();
}, { passive: true });
['pointerdown', 'wheel', 'touchstart', 'keydown'].forEach((ev) => addEventListener(ev, pararRolagem, { passive: true }));
document.addEventListener('visibilitychange', pararRolagem);
addEventListener('hashchange', pararRolagem);

// ---------------------------------------------------------------- início

desenharEstrelas();
criarPiscantes();
renderHome();
renderCertificados();
renderContato();
iniciarExtras();
decorarPlanta();
route();
addEventListener('hashchange', route);
initIntro();
if (!HTML.classList.contains('intro')) {
  medirPlanta();
  addEventListener('load', carregarOlhos);
}

// Sistemas solares: ao voltar de sistemas.html, o site abre direto (sem a abertura) e na faixa de onde a pessoa saiu
// Clicar na faixa: uma onda de nebulosas atravessa a tela e empurra o que está nela (nebulosa.js);
// quando ela cobre tudo, abre sistemas.html (que começa coberta pela mesma nebulosa)
const EMPURRADOS_PELA_ONDA = [
  '.nav', '.hero-stage > *', '.hero-foot > *', '.hero-stats', '.ver-sistemas', '.section-head > *', '.track',
  '.feature-row > *', '.about-text > *', '.about-doc', '.cert-intro > *', '.cert-filters', '.cert-card', '.footer-big', '.contato', '.footer-row',
].join(', ');
$('#ver-sistemas').addEventListener('click', (e) => {
  try { sessionStorage.setItem('lkb-sistemas', '1'); sessionStorage.removeItem('lkb-faixa'); } catch { /* sem armazenamento: a abertura aparece de novo */ }
  if (!window.Nebulosa || !window.Nebulosa.ligada() || e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
  e.preventDefault();
  pararRolagem();
  // adianta o carregamento dos sistemas enquanto a onda passa
  const pre = document.createElement('link');
  pre.rel = 'prefetch';
  pre.href = 'sistemas/sistemas.js';
  document.head.append(pre);
  window.Nebulosa.ir('sistemas.html', EMPURRADOS_PELA_ONDA);
});
addEventListener('pageshow', (e) => {
  // voltou pelo botão do navegador com a página guardada na memória: não precisa da marca
  if (e.persisted) try { sessionStorage.removeItem('lkb-sistemas'); } catch { /* nada */ }
});
// Ctrl+M na página inicial: abre a galáxia em apresentação automática (troca de atividade sozinha)
addEventListener('keydown', (e) => {
  if (!e.ctrlKey || e.altKey || e.key.toLowerCase() !== 'm') return;
  if (location.hash.replace(/^#\/?/, '')) return; // só na página inicial (não numa matéria nem no buraco negro)
  e.preventDefault();
  try { sessionStorage.setItem('lkb-sistemas', '1'); sessionStorage.setItem('lkb-faixa', 'ver-galaxia'); } catch { /* nada */ }
  location.href = 'galaxia.html?apresentacao';
});

// Galáxia das favoritas: por enquanto a faixa é só um link; ao voltar, o site também abre direto nela
// (o item "Favoritas" do menu também leva à galáxia)
document.querySelectorAll('#ver-galaxia, [data-faixa="ver-galaxia"]').forEach((el) => el.addEventListener('click', () => {
  try { sessionStorage.setItem('lkb-sistemas', '1'); sessionStorage.setItem('lkb-faixa', 'ver-galaxia'); } catch { /* nada */ }
}));
let faixaDeVolta = 'ver-sistemas';
try { faixaDeVolta = sessionStorage.getItem('lkb-faixa') || faixaDeVolta; sessionStorage.removeItem('lkb-faixa'); } catch { /* nada */ }
if (HTML.classList.contains('de-volta') && !location.hash.replace(/^#\/?/, '')) {
  // a faixa fica um pouco acima do meio da tela, longe do menu fixo
  requestAnimationFrame(() => {
    const faixa = $(`#${faixaDeVolta}`) || $('#ver-sistemas');
    window.scrollTo({ top: faixa.getBoundingClientRect().top + scrollY - innerHeight * 0.38, behavior: 'instant' });
  });
}
pararRolagem(); // começa a contagem de inatividade
estrelaCadente();
