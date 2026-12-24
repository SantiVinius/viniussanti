/* =====================================================================
   Comportamento do site: tema, relógio, animações, listas e contato.
   Você não precisa editar este arquivo — o conteúdo fica em content.js.
   ===================================================================== */
(function () {
  const S = window.SITE;
  const P = S.profile;
  const root = document.documentElement;
  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];
  const t = (path) => path.split('.').reduce((o, k) => (o ? o[k] : undefined), S.text);

  /* ---------------------------- Animações ---------------------------- */
  const io = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries) => {
        entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 })
    : null;
  const observe = (scope = document) =>
    $$('.reveal:not(.in)', scope).forEach((el) => (io ? io.observe(el) : el.classList.add('in')));

  /* ------------------------------ Textos ------------------------------ */
  function applyText() {
    $$('[data-i18n]').forEach((el) => {
      const v = t(el.dataset.i18n);
      if (typeof v === 'string') el.innerHTML = v;
    });
    $('#status-text').textContent = P.available ? t('hero.statusOn') : t('hero.statusOff');
    $('#menu-btn').setAttribute('aria-label', t('nav.menu'));
    $$('[data-theme-btn]').forEach((b) => {
      const label = t('ui.theme.' + b.dataset.themeBtn);
      b.setAttribute('aria-label', label);
      b.title = label;
    });
    $('#wa-float').setAttribute('aria-label', t('contact.float'));
  }

  /* --------------------------- Perfil e links --------------------------- */
  function applyProfile() {
    $$('[data-profile]').forEach((el) => (el.textContent = P[el.dataset.profile] || ''));

    // O número do WhatsApp só é montado aqui, no navegador — não fica escrito no HTML.
    const wa = (P.whatsapp || '').replace(/\D/g, '');
    const whatsapp = wa ? `https://wa.me/${wa}?text=${encodeURIComponent(t('contact.message'))}` : '';
    const email = P.email ? `mailto:${P.email}?subject=${encodeURIComponent(t('contact.subject'))}` : '';
    const links = {
      whatsapp,
      email,
      quote: whatsapp || email, // "Solicitar orçamento": WhatsApp se houver, senão e-mail
      linkedin: P.linkedin
    };
    $$('[data-link]').forEach((a) => {
      const href = links[a.dataset.link];
      if (!href) { a.hidden = true; return; }
      a.href = href;
      if (!href.startsWith('mailto:')) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
    });

    // Sem WhatsApp, o e-mail vira o botão principal do contato
    if (!whatsapp) $('#contact [data-link="email"]').className =
      'inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-6 py-3.5 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200';

    const avatar = $('#avatar');
    avatar.innerHTML = P.photo
      ? `<img src="${P.photo}" alt="${P.name}" class="h-full w-full object-cover" />`
      : P.initials;

    $('#status-dot').className = P.available
      ? 'pulse-dot relative h-2 w-2 rounded-full bg-emerald-500'
      : 'relative h-2 w-2 rounded-full bg-amber-500';

    $('#year').textContent = new Date().getFullYear();
  }

  /* --------------------------- Listas (render) --------------------------- */
  const check = `<svg class="mt-0.5 h-5 w-5 shrink-0 text-indigo-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`;

  function renderLists() {
    // Faixa animada (duplicada para o loop ficar contínuo)
    const items = S.marquee.map((x) => `<span class="flex items-center gap-10 pr-10">${x}<span class="text-indigo-400/60">✦</span></span>`).join('');
    $('#marquee-track').innerHTML = items + items;

    // Serviços
    const services = t('services.items');
    $('#services-list').innerHTML = services.map((s, i) => `
      <li class="reveal ${i === services.length - 1 && services.length % 2 ? 'sm:col-span-2' : ''} bg-[#fafaf9] p-6 transition-colors hover:bg-white dark:bg-[#0a0a0b] dark:hover:bg-zinc-900/60">
        <span class="font-mono text-xs text-zinc-400">0${i + 1}</span>
        <h3 class="mt-3 text-lg font-medium">${s.title}</h3>
        <p class="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">${s.desc}</p>
      </li>`).join('');

    // Projetos: formato Objetivo → Entrega — ou aviso "em construção" se a lista estiver vazia
    const projects = t('projects.items') || [];
    if (!projects.length) {
      const cmd = t('projects.soonCmd');
      $('#projects').innerHTML = `
        <div class="reveal rounded-2xl border border-dashed border-zinc-300 p-6 dark:border-white/15 sm:p-8">
          <p class="flex items-center gap-2 font-mono text-sm">
            <span class="relative h-2 w-2 shrink-0 rounded-full bg-amber-500 pulse-dot"></span>
            <span class="text-zinc-400">~/${t('projects.label').toLowerCase()} $</span>
            <span><span class="typing" style="--n:${cmd.length}">${cmd}</span><span class="cursor text-indigo-500"></span></span>
          </p>
        </div>`;
    } else $('#projects').innerHTML = `<div class="grid gap-4">${projects.map((p) => `
      <a ${p.link ? `href="${p.link}" target="_blank" rel="noopener noreferrer"` : ''}
         class="reveal group block rounded-2xl border border-zinc-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-indigo-400/60 dark:border-white/10 dark:bg-white/[.03]">
        <div class="flex items-start justify-between gap-4">
          <div>
            <h3 class="text-xl font-medium tracking-tight">${p.title}</h3>
            <p class="mt-1 text-sm text-zinc-500">${p.segment || ''}</p>
          </div>
          ${p.link ? `<svg class="h-5 w-5 shrink-0 text-zinc-400 transition group-hover:text-indigo-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h10v10M7 17 17 7"/></svg>` : ''}
        </div>
        <dl class="mt-5 grid gap-4 text-sm sm:grid-cols-2">
          <div><dt class="font-mono text-xs uppercase tracking-widest text-zinc-400">Objetivo</dt><dd class="mt-1.5 leading-relaxed text-zinc-600 dark:text-zinc-400">${p.goal}</dd></div>
          <div><dt class="font-mono text-xs uppercase tracking-widest text-zinc-400">Entrega</dt><dd class="mt-1.5 leading-relaxed text-zinc-600 dark:text-zinc-400">${p.delivery}</dd></div>
        </dl>
      </a>`).join('')}</div>`;

    // O que você recebe
    $('#deliverables').innerHTML = t('deliverables.items').map((x) => `
      <li class="reveal flex gap-3 text-lg">${check}<span>${x}</span></li>`).join('');

    // Como funciona
    $('#process-list').innerHTML = t('process.steps').map((s, i) => `
      <li class="reveal">
        <div class="flex items-center gap-3">
          <span class="grid h-8 w-8 place-items-center rounded-full border border-zinc-300 font-mono text-xs dark:border-white/15">${i + 1}</span>
          <span class="h-px flex-1 bg-gradient-to-r from-zinc-300 to-transparent dark:from-white/15"></span>
        </div>
        <h3 class="mt-4 font-medium">${s.title}</h3>
        <p class="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">${s.desc}</p>
      </li>`).join('');

    // Dúvidas (abre e fecha ao clicar)
    $('#faq-list').innerHTML = t('faq.items').map((f) => `
      <details class="reveal group border-t border-zinc-200 dark:border-white/10">
        <summary class="flex items-center justify-between gap-4 py-5 text-lg font-medium transition hover:text-indigo-500">
          ${f.q}
          <svg class="faq-icon h-5 w-5 shrink-0 text-zinc-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>
        </summary>
        <p class="-mt-1 max-w-2xl pb-6 leading-relaxed text-zinc-600 dark:text-zinc-400">${f.a}</p>
      </details>`).join('');

    observe();
  }

  /* ------------------------------- Tema ------------------------------- */
  const mq = matchMedia('(prefers-color-scheme: dark)');
  let theme = localStorage.getItem('theme') || 'system';

  function applyTheme(next) {
    theme = next;
    localStorage.setItem('theme', theme);
    root.classList.toggle('dark', theme === 'dark' || (theme === 'system' && mq.matches));
    $$('[data-theme-btn]').forEach((b) => {
      const on = b.dataset.themeBtn === theme;
      b.setAttribute('aria-pressed', on);
      b.classList.toggle('bg-zinc-900', on);
      b.classList.toggle('text-white', on);
      b.classList.toggle('dark:bg-white', on);
      b.classList.toggle('dark:text-zinc-900', on);
      b.classList.toggle('hover:text-zinc-900', !on);
      b.classList.toggle('dark:hover:text-white', !on);
    });
  }
  $$('[data-theme-btn]').forEach((b) => b.addEventListener('click', () => applyTheme(b.dataset.themeBtn)));
  mq.addEventListener('change', () => theme === 'system' && applyTheme('system'));

  /* ---------------------------- Hora local ---------------------------- */
  function updateClock() {
    try {
      $('#local-time').textContent = new Intl.DateTimeFormat('pt-BR', {
        hour: '2-digit', minute: '2-digit', timeZone: P.timezone
      }).format(new Date());
    } catch (_) { /* fuso inválido: mantém --:-- */ }
  }
  setInterval(updateClock, 15000);

  /* ------------------- WhatsApp flutuante (celular) ------------------- */
  // Aparece depois do topo (onde já há o botão de orçamento) e some na seção de contato.
  const waFloat = $('#wa-float');
  const contact = $('#contact');
  function updateFloat() {
    const pastHero = window.scrollY > window.innerHeight * 0.6;
    const atContact = contact.getBoundingClientRect().top < window.innerHeight * 0.85;
    waFloat.classList.toggle('off', !pastHero || atContact);
  }
  window.addEventListener('scroll', updateFloat, { passive: true });
  window.addEventListener('resize', updateFloat);

  /* -------------------- Links internos sem "#" na URL -------------------- */
  // Rola até a seção sem deixar "#services", "#top" etc. na barra de endereço.
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const cleanUrl = () => history.replaceState(null, '', location.pathname + location.search);
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const id = a.getAttribute('href').slice(1);
    const target = id === 'top' || !id ? null : document.getElementById(id);
    if (id && id !== 'top' && !target) return;
    e.preventDefault();
    const behavior = reduceMotion.matches ? 'auto' : 'smooth';
    if (target) target.scrollIntoView({ behavior, block: 'start' });
    else window.scrollTo({ top: 0, behavior });
    cleanUrl();
  });
  // Quem chegar por um link antigo com "#" ainda vai para a seção; depois o endereço é limpo.
  if (location.hash) setTimeout(cleanUrl, 0);

  /* ---------------------------- Menu mobile ---------------------------- */
  const menu = $('#mobile-menu');
  const menuBtn = $('#menu-btn');
  const setMenu = (open) => { menu.classList.toggle('hidden', !open); menuBtn.setAttribute('aria-expanded', open); };
  menuBtn.addEventListener('click', () => setMenu(menu.classList.contains('hidden')));
  $$('a', menu).forEach((a) => a.addEventListener('click', () => setMenu(false)));

  /* ------------------------------ Início ------------------------------ */
  applyText();
  applyProfile();
  applyTheme(theme);
  renderLists();
  updateClock();
  updateFloat();
})();
