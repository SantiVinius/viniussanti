/* =====================================================================
   Seus dados de contato ficam aqui. Os textos ficam no HTML de cada página.
   Este arquivo serve a todas as páginas: cada bloco só roda se existir nela.
   ===================================================================== */
const CONTATO = {
  // Só números, com 55 + DDD. Vazio: os botões de orçamento abrem o e-mail.
  whatsapp: '5521968211070',
  email: 'vinius96@gmail.com',
  assunto: 'Orçamento pelo site',
  mensagem: 'Olá, Vínius! Vim pelo seu site e gostaria de um orçamento.'
};

(function () {
  const root = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const isStill = () => root.classList.contains('still');

  /* ------------------------------ Contato ------------------------------ */
  // Cada página pode ter a própria mensagem em <body data-mensagem="...">
  const mensagem = document.body.dataset.mensagem || CONTATO.mensagem;
  const quoteLink = (msg) => (CONTATO.whatsapp
    ? `https://wa.me/${CONTATO.whatsapp}?text=${encodeURIComponent(msg)}`
    : `mailto:${CONTATO.email}?subject=${encodeURIComponent(CONTATO.assunto)}&body=${encodeURIComponent(msg)}`);
  $$('[data-link="quote"]').forEach((a) => (a.href = quoteLink(mensagem)));
  $$('[data-link="email"]').forEach((a) => (a.href = `mailto:${CONTATO.email}?subject=${encodeURIComponent(CONTATO.assunto)}`));
  $$('[data-link]').forEach((a) => { if (a.href.startsWith('http')) { a.target = '_blank'; a.rel = 'noopener noreferrer'; } });
  $('#year').textContent = new Date().getFullYear();

  // Monta a mensagem conforme o que a pessoa marca
  const needs = $$('#needs button');
  const intro = $('#needs')?.dataset.intro || 'Olá, Vínius! Vim pelo seu site e gostaria de um orçamento para';
  const draft = $('#draft');
  let draftTimer;
  needs.forEach((b) => b.addEventListener('click', () => {
    b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
    const picked = needs.filter((x) => x.getAttribute('aria-pressed') === 'true').map((x) => x.dataset.need);
    const list = picked.length > 1 ? picked.slice(0, -1).join(', ') + ' e ' + picked.at(-1) : picked[0];
    const msg = list ? `${intro} ${list}.` : mensagem;
    $$('#send, [data-follow]').forEach((a) => (a.href = quoteLink(msg)));
    draft.classList.add('swap');
    clearTimeout(draftTimer);
    draftTimer = setTimeout(() => { draft.textContent = msg; draft.classList.remove('swap'); }, 200);
  }));

  /* ------------------------ Entrada do título ------------------------ */
  const title = $('#title');
  const words = title.textContent.trim().split(/\s+/);
  title.setAttribute('aria-label', words.join(' '));
  title.innerHTML = words.map((w, i) => `<span class="word" aria-hidden="true"><span style="--n:${i}">${w}</span></span>`).join(' ');

  /* ------------------- Aparecer conforme a rolagem ------------------- */
  const seen = new IntersectionObserver((list) => list.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); }
  }), { rootMargin: '0px 0px -10% 0px', threshold: 0.06 });
  $$('[data-reveal]').forEach((el) => seen.observe(el));
  $$('.plan path[pathLength]').forEach((p, i) => p.style.setProperty('--n', i));

  // Movimentos contínuos só rodam enquanto estão na tela
  const visible = new WeakMap();
  const live = new IntersectionObserver((list) => list.forEach((e) => {
    visible.set(e.target, e.isIntersecting);
    e.target.classList.toggle('rest', !e.isIntersecting);
  }), { rootMargin: '80px' });
  const ticker = $('#ticker');
  if (ticker) ticker.innerHTML = ticker.innerHTML.repeat(4);
  [$('.aura'), $('#stage'), $('.ticker'), $('.lp'), $('.flow'), $('.plan'), $('.typing'), $('.final'), $('#scenes'), $('#duo'), $('#cases'), $('#trip'), $('#vs'), $('#day'), $('#talkie')].filter(Boolean).forEach((el) => live.observe(el));
  const ready = async (el) => { while (!visible.get(el) || document.hidden || isStill()) await wait(300); };

  /* ----- Cena do topo: pedido do cliente, ajuste no design, site no ar ----- */
  (async function scene() {
    const stage = $('#stage');
    if (!stage) return;
    const steps = ['s1', 's2', 's3', 's4', 's5', 's6', 's7'];
    const pause = [1000, 1300, 1100, 1000, 1700, 1000, 6500];
    if (isStill()) stage.classList.add(...steps);
    await wait(2000);
    for (;;) {
      await ready(stage);
      if (stage.classList.contains('s1')) { stage.classList.remove(...steps); await wait(1100); }
      for (const [i, s] of steps.entries()) { stage.classList.add(s); await wait(pause[i]); }
    }
  })();

  // Profundidade: as camadas do topo acompanham o cursor com atraso suave
  if (matchMedia('(hover: hover)').matches) {
    const hero = $('.hero');
    const layers = $$('[data-depth]');
    let tx = 0, ty = 0, x = 0, y = 0, running = false;
    const tick = () => {
      x += (tx - x) * 0.07; y += (ty - y) * 0.07;
      layers.forEach((l) => { l.style.setProperty('--px', (x * l.dataset.depth).toFixed(2)); l.style.setProperty('--py', (y * l.dataset.depth).toFixed(2)); });
      running = Math.abs(tx - x) + Math.abs(ty - y) > 0.002;
      if (running) requestAnimationFrame(tick);
    };
    const go = (nx, ny) => { tx = nx; ty = ny; if (!running) { running = true; requestAnimationFrame(tick); } };
    hero.addEventListener('pointermove', (e) => !isStill() && go(e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1));
    hero.addEventListener('pointerleave', () => go(0, 0));

    // Luz dos cards
    $$('.card').forEach((c) => c.addEventListener('pointermove', (e) => {
      const r = c.getBoundingClientRect();
      c.style.setProperty('--mx', e.clientX - r.left + 'px');
      c.style.setProperty('--my', e.clientY - r.top + 'px');
    }));
  }

  /* ------------------- Comparador: rascunho x pronto ------------------- */
  const compare = $('#compare'), split = $('#split');
  if (compare) {
    let cur = 8, goal = 8, sliding = false;
    const slide = () => {
      cur += (goal - cur) * (isStill() ? 1 : 0.13);
      if (Math.abs(goal - cur) < 0.05) cur = goal;
      compare.style.setProperty('--split', cur + '%');
      sliding = cur !== goal;
      if (sliding) requestAnimationFrame(slide);
    };
    const slideTo = (v) => { goal = v; if (!sliding) { sliding = true; requestAnimationFrame(slide); } };
    compare.style.setProperty('--split', '8%');
    split.addEventListener('input', () => slideTo(+split.value));
    const once = new IntersectionObserver((l) => l.forEach((e) => {
      if (e.isIntersecting) { once.disconnect(); setTimeout(() => slideTo(+split.value), 700); }
    }), { threshold: 0.5 });
    once.observe(compare);
  }

  /* ----------------------- Assistente de exemplo ----------------------- */
  const answer = $('#ask-answer');
  const chips = $$('#ask-chips button');
  let turn = 0;
  chips.forEach((b) => b.addEventListener('click', async () => {
    const me = ++turn;
    chips.forEach((c) => c.setAttribute('aria-pressed', c === b));
    if (isStill()) { answer.textContent = b.dataset.a; return; }
    if (!answer.firstElementChild) answer.innerHTML = `<span>${answer.textContent}</span>`;
    $$('span', answer).forEach((s) => s.classList.add('hid'));
    await wait(350);
    if (me !== turn) return;
    answer.innerHTML = b.dataset.a.split(' ').map((w) => `<span class="hid">${w}</span>`).join(' ');
    for (const s of $$('span', answer)) {
      await wait(38);
      if (me !== turn) return;
      s.classList.remove('hid');
    }
  }));

  /* ------------------------ Conversa de exemplo ------------------------ */
  const log = $('#log');
  if (log) {
    const got = $('#got');
    let talk = 0, finish = null;
    const say = (cls, text) => {
      const p = document.createElement('p');
      p.className = 'msg ' + cls;
      p.textContent = text;
      log.append(p);
      log.scrollTop = log.scrollHeight;
      return p;
    };
    $$('#asks button').forEach((b) => b.addEventListener('click', async () => {
      if (finish) finish(); // completa a resposta anterior antes de começar outra
      const me = ++talk, { a, t, d, n } = b.dataset;
      say('out', b.textContent);
      const p = say('in', '');
      log.setAttribute('aria-busy', 'true'); // leitores de tela leem só a resposta completa
      const result = () => {
        got.classList.remove('wait');
        $('b', got).textContent = t; $('p', got).textContent = d; $('small', got).textContent = n;
        got.classList.remove('pop'); void got.offsetWidth; got.classList.add('pop');
      };
      finish = () => { p.classList.remove('dots'); p.textContent = a; log.setAttribute('aria-busy', 'false'); log.scrollTop = log.scrollHeight; result(); finish = null; };
      if (isStill()) return finish();
      p.classList.add('dots');
      p.innerHTML = '<i></i><i></i><i></i>';
      log.scrollTop = log.scrollHeight;
      await wait(900);
      if (me !== talk || !finish) return;
      p.classList.remove('dots');
      p.textContent = '';
      for (const w of a.split(' ')) {
        p.textContent += (p.textContent ? ' ' : '') + w;
        log.scrollTop = log.scrollHeight;
        await wait(45);
        if (me !== talk || !finish) return;
      }
      finish();
    }));
  }

  /* ------------------ "em construção" sendo digitado ------------------ */
  (async function type() {
    const el = $('#typed');
    if (!el) return;
    const text = el.textContent;
    for (;;) {
      await ready($('.typing'));
      for (let i = 0; i <= text.length && !isStill(); i++) { el.textContent = text.slice(0, i); await wait(95); }
      el.textContent = text;
      await wait(4200);
      for (let i = text.length; i >= 0 && !isStill(); i--) { el.textContent = text.slice(0, i); await wait(40); }
      if (isStill()) el.textContent = text;
    }
  })();

  /* ------------------------- O que você recebe ------------------------- */
  const tabs = $$('#get-tabs button'), scenes = $$('.scene'), tabBox = $('#get-tabs');
  if (tabBox) {
    let active = 0, auto = true;
    const show = (i) => {
      active = i;
      tabs.forEach((b, k) => { b.classList.toggle('on', k === i); b.setAttribute('aria-pressed', k === i); });
      scenes.forEach((s, k) => s.classList.toggle('on', k === i));
    };
    const pick = (i) => { auto = false; tabBox.classList.remove('auto'); if (i !== active) show(i); };
    tabs.forEach((b, i) => {
      b.addEventListener('click', () => pick(i));
      b.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && pick(i));
    });
    show(0);
    (async function rotate() {
      await ready($('#scenes'));
      while (auto) {
        tabBox.classList.add('auto');
        await wait(4500);
        await ready($('#scenes'));
        if (auto) show((active + 1) % tabs.length);
      }
    })();
  }

  /* ---------------------------- Calculadora ---------------------------- */
  if ($('#calc')) {
    const times = $('#c-times'), mins = $('#c-min');
    const count = () => {
      const total = times.value * mins.value * 22; // minutos em 22 dias úteis
      const h = Math.floor(total / 60), m = total % 60;
      const days = (total / 480).toLocaleString('pt-BR', { maximumFractionDigits: 1 });
      $('#o-times').textContent = times.value;
      $('#o-min').textContent = mins.value;
      $('#c-hours').textContent = h ? `${h}h${m ? String(m).padStart(2, '0') : ''}` : `${m} min`;
      $('#c-days').textContent = total < 480 ? 'Menos de um dia de trabalho de 8 horas.' : `Cerca de ${days} ${total < 960 ? 'dia' : 'dias'} de trabalho de 8 horas.`;
      [times, mins].forEach((r) => r.style.setProperty('--v', (r.value - r.min) / (r.max - r.min) * 100 + '%'));
    };
    [times, mins].forEach((r) => r.addEventListener('input', count));
    count();
  }

  /* ------------------------------- Partes ------------------------------- */
  // A página de exemplo se completa conforme cada explicação chega ao meio da tela
  const parts = $('#parts');
  if (parts) {
    const items = $$('li', parts), blocks = $$('.pt', parts);
    const build = () => {
      const line = innerHeight * (innerWidth > 940 ? 0.62 : 0.82);
      let now = -1;
      items.forEach((li, i) => { if (li.getBoundingClientRect().top < line) now = i; });
      blocks.forEach((b, i) => { b.classList.toggle('made', i <= now); b.classList.toggle('now', i === now); });
      items.forEach((li, i) => li.classList.toggle('now', i === now));
    };
    addEventListener('scroll', () => requestAnimationFrame(build), { passive: true });
    addEventListener('resize', build);
    build();
  }

  /* ------------------------------ Dúvidas ------------------------------ */
  const qas = $$('.qa');
  qas.forEach((q) => $('button', q).addEventListener('click', () => {
    const open = !q.classList.contains('open');
    qas.forEach((o) => {
      const on = o === q && open;
      o.classList.toggle('open', on);
      $('button', o).setAttribute('aria-expanded', on);
    });
  }));

  /* ---------------------------- Menu mobile ---------------------------- */
  const head = $('#head'), menu = $('#menu'), burger = $('#burger');
  if (menu) {
    $$('a', menu).forEach((a, i) => a.style.setProperty('--n', i));
    const setMenu = (open) => {
      head.classList.toggle('open', open);
      menu.classList.toggle('open', open);
      menu.inert = !open;
      burger.setAttribute('aria-expanded', open);
      burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
      root.style.overflow = open ? 'hidden' : '';
    };
    burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
    menu.addEventListener('click', (e) => e.target.closest('a') && setMenu(false));
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); burger.focus(); } });
    matchMedia('(min-width: 941px)').addEventListener('change', (e) => e.matches && setMenu(false));
  }

  /* --------------------------- Rolagem suave --------------------------- */
  // Feita aqui porque alguns sistemas desligam a rolagem suave do navegador.
  let ride = 0;
  const stop = () => cancelAnimationFrame(ride);
  ['wheel', 'touchstart', 'keydown'].forEach((ev) => addEventListener(ev, stop, { passive: true }));
  function glide(to) {
    stop();
    const from = scrollY;
    const dist = Math.min(Math.max(0, to), root.scrollHeight - innerHeight) - from;
    if (isStill() || Math.abs(dist) < 2) return scrollTo(0, from + dist);
    const time = Math.min(1100, 550 + Math.abs(dist) * 0.12);
    const t0 = performance.now();
    const step = (now) => {
      const p = Math.min(1, Math.max(0, (now - t0) / time));
      const e = p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2;
      scrollTo(0, from + dist * e);
      if (p < 1) ride = requestAnimationFrame(step);
    };
    ride = requestAnimationFrame(step);
  }
  const cleanUrl = () => history.replaceState(null, '', location.pathname + location.search);
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.classList.contains('skip') || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const target = a.hash === '#top' ? document.body : $(a.hash);
    if (!target) return;
    e.preventDefault();
    const pad = parseFloat(getComputedStyle(target).paddingTop) || 0;
    glide(a.hash === '#top' ? 0 : target.getBoundingClientRect().top + scrollY - 72 + Math.max(0, pad - 56));
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
    cleanUrl();
  });
  // Link vindo de outra página (ex.: /#services): vai até a seção e limpa o endereço
  if (location.hash) {
    const target = document.getElementById(location.hash.slice(1));
    const arrive = () => {
      if (target) scrollTo(0, target.getBoundingClientRect().top + scrollY - 40);
      cleanUrl();
    };
    if (document.readyState === 'complete') arrive(); else addEventListener('load', arrive);
  }

  /* ------------------- Efeitos ligados à rolagem ------------------- */
  const steps = $$('#steps li');
  const float = $('#wa-float');
  const links = $$('.nav a').map((a) => [a, $(a.hash)]);
  let queued = false;
  function onScroll() {
    queued = false;
    const vh = innerHeight;
    head.classList.toggle('solid', scrollY > 24);

    const box = $('#steps').getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (vh * 0.82 - box.top) / (box.height * 0.6 + vh * 0.2)));
    steps.forEach((li, i) => {
      const own = Math.min(1, Math.max(0, p * steps.length - i));
      li.style.setProperty('--p', own.toFixed(3));
      li.classList.toggle('lit', own > 0.02);
    });

    let here = null;
    links.forEach(([a, s]) => { const r = s.getBoundingClientRect(); if (r.top < vh * 0.4 && r.bottom > vh * 0.3) here = a; });
    if ($('#contact').getBoundingClientRect().top < vh * 0.4) here = null;
    links.forEach(([a]) => a.classList.toggle('on', a === here));

    float.classList.toggle('off', scrollY < vh * 0.7 || $('#contact').getBoundingClientRect().top < vh * 0.85);
  }
  const ask = () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } };
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', ask);
  onScroll();

  /* ------------------------- Pausar animações ------------------------- */
  const motion = $('#motion');
  const label = () => (motion.textContent = isStill() ? 'Ativar animações' : 'Pausar animações');
  motion.addEventListener('click', () => {
    root.classList.toggle('still');
    try { localStorage.setItem('motion', isStill() ? 'off' : 'on'); } catch (e) {}
    label();
  });
  label();
})();
