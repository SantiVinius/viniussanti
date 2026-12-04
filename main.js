/* =====================================================================
   Comportamento do site: tema, idioma, relógio, animações e listas.
   Você não precisa editar este arquivo — o conteúdo fica em content.js.
   ===================================================================== */
(function () {
  const S = window.SITE;
  const P = S.profile;
  const root = document.documentElement;
  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];

  let lang = root.lang.startsWith('pt') ? 'pt' : 'en';
  const t = (path) => path.split('.').reduce((o, k) => (o ? o[k] : undefined), S.i18n[lang]);

  /* ---------------------------- Animações ---------------------------- */
  const io = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries) => {
        entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 })
    : null;
  const observe = (scope = document) =>
    $$('.reveal:not(.in)', scope).forEach((el) => (io ? io.observe(el) : el.classList.add('in')));

  /* ------------------------------ Perfil ----------------------------- */
  function applyProfile() {
    $$('[data-profile]').forEach((el) => (el.textContent = P[el.dataset.profile] || ''));

    const links = {
      email: P.email ? 'mailto:' + P.email : '', // o assunto é adicionado em applyLang (muda com o idioma)
      linkedin: P.linkedin,
      instagram: P.instagram,
      github: P.github
    };
    $$('[data-link]').forEach((a) => {
      const href = links[a.dataset.link];
      if (!href) { a.hidden = true; return; }
      a.href = href;
      if (a.dataset.link !== 'email') { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
    });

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
  const tag = (txt) =>
    `<span class="rounded-md border border-zinc-200 px-2 py-0.5 font-mono text-[11px] text-zinc-500 dark:border-white/10 dark:text-zinc-400">${txt}</span>`;

  function renderLists() {
    // Faixa animada (duplicada para o loop ficar contínuo)
    const items = S.marquee.map((x) => `<span class="flex items-center gap-10 pr-10">${x}<span class="text-indigo-400/60">✦</span></span>`).join('');
    $('#marquee-track').innerHTML = items + items;

    // Números do "Sobre"
    $('#facts').innerHTML = t('about.facts').map((f) => `
      <div class="reveal">
        <dt class="sr-only">${f.label}</dt>
        <dd class="text-3xl font-semibold tracking-tight sm:text-4xl">${f.value}</dd>
        <dd class="mt-1 text-sm text-zinc-500">${f.label}</dd>
      </div>`).join('');

    // Serviços numerados
    const services = t('skills.services');
    $('#services').innerHTML = services.map((s, i) => `
      <li class="reveal group ${i === services.length - 1 && services.length % 2 ? 'sm:col-span-2' : ''} bg-[#fafaf9] p-6 transition-colors hover:bg-white dark:bg-[#0a0a0b] dark:hover:bg-zinc-900/60">
        <span class="font-mono text-xs text-zinc-400">0${i + 1}</span>
        <h3 class="mt-3 text-lg font-medium">${s.title}</h3>
        <p class="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">${s.desc}</p>
      </li>`).join('');

    // Stack por grupo
    $('#stack').innerHTML = S.stack.map((g) => `
      <div class="reveal grid gap-3 sm:grid-cols-[160px_1fr] sm:items-baseline">
        <p class="text-sm font-medium text-zinc-500">${t('skills.groups.' + g.key) || g.key}</p>
        <div class="flex flex-wrap gap-2">
          ${g.items.map((x) => `<span class="rounded-full border border-zinc-200 bg-white px-3 py-1 text-sm transition hover:-translate-y-0.5 hover:border-indigo-400/60 dark:border-white/10 dark:bg-white/5">${x}</span>`).join('')}
        </div>
      </div>`).join('');

    // Experiência (linha do tempo)
    $('#experience-list').innerHTML = t('experience.items').map((e, i) => `
      <li class="reveal relative">
        <span class="absolute -left-[37px] top-1.5 h-2.5 w-2.5 rounded-full ring-4 ring-[#fafaf9] dark:ring-[#0a0a0b] ${i === 0 ? 'bg-gradient-to-br from-indigo-500 to-fuchsia-500' : 'bg-zinc-300 dark:bg-zinc-700'}"></span>
        <p class="font-mono text-xs text-zinc-500">${e.period}</p>
        <h3 class="mt-1 text-lg font-medium">${e.role} <span class="text-zinc-400">· ${e.company}</span></h3>
        <p class="mt-2 max-w-2xl leading-relaxed text-zinc-600 dark:text-zinc-400">${e.desc}</p>
        <div class="mt-3 flex flex-wrap gap-1.5">${(e.tags || []).map(tag).join('')}</div>
      </li>`).join('');

    // Projetos (lista com ano) — ou aviso "em construção" se a lista estiver vazia
    const projects = t('projects.items') || [];
    $('#projects').classList.toggle('border-b', projects.length > 0);
    $('#projects').classList.toggle('mt-10', projects.length > 0);
    $('[data-i18n="projects.title"]').hidden = !projects.length; // sem projetos, sem título
    $('#projects-more').hidden = !projects.length;                // ...e sem link "Ver mais no GitHub"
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
    } else $('#projects').innerHTML = projects.map((p) => `
      <a href="${p.link || '#'}" ${p.link && p.link !== '#' ? 'target="_blank" rel="noopener noreferrer"' : ''}
         class="reveal group -mx-4 flex flex-col gap-2 rounded-xl border-t border-zinc-200 px-4 py-6 transition-colors hover:bg-white dark:border-white/10 dark:hover:bg-white/[.03] sm:flex-row sm:items-start sm:gap-8">
        <span class="font-mono text-sm text-zinc-400 sm:w-14 sm:pt-1">${p.year}</span>
        <div class="flex-1">
          <h3 class="text-xl font-medium tracking-tight transition-transform duration-300 group-hover:translate-x-1">${p.title}</h3>
          <p class="mt-1.5 text-zinc-600 dark:text-zinc-400">${p.desc}</p>
          <div class="mt-3 flex flex-wrap gap-1.5">${(p.tags || []).map(tag).join('')}</div>
        </div>
        <svg class="hidden h-5 w-5 shrink-0 text-zinc-400 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-indigo-500 sm:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h10v10M7 17 17 7"/></svg>
      </a>`).join('');

    // Processo
    $('#process').innerHTML = t('process.steps').map((s, i) => `
      <li class="reveal">
        <div class="flex items-center gap-3">
          <span class="grid h-8 w-8 place-items-center rounded-full border border-zinc-300 font-mono text-xs dark:border-white/15">${i + 1}</span>
          <span class="h-px flex-1 bg-gradient-to-r from-zinc-300 to-transparent dark:from-white/15"></span>
        </div>
        <h3 class="mt-4 font-medium">${s.title}</h3>
        <p class="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">${s.desc}</p>
      </li>`).join('');

    observe();
  }

  /* ------------------------------ Idioma ------------------------------ */
  function applyLang(next) {
    lang = next;
    root.lang = lang === 'pt' ? 'pt-BR' : 'en';
    localStorage.setItem('lang', lang);

    $$('[data-i18n]').forEach((el) => {
      const v = t(el.dataset.i18n);
      if (typeof v === 'string') el.innerHTML = v;
    });

    document.title = t('meta.title');
    $('meta[name="description"]').setAttribute('content', t('meta.description'));
    $('#status-text').textContent = P.available ? t('hero.statusOn') : t('hero.statusOff');

    // Links de e-mail com assunto já preenchido, no idioma atual
    if (P.email) {
      const subject = t('contact.subject');
      $$('[data-link="email"]').forEach((a) => {
        a.href = 'mailto:' + P.email + (subject ? '?subject=' + encodeURIComponent(subject) : '');
      });
    }

    const btn = $('#lang-btn');
    btn.textContent = lang === 'pt' ? 'EN' : 'PT';
    btn.setAttribute('aria-label', t('ui.langSwitch'));
    btn.title = t('ui.langSwitch');
    $('#menu-btn').setAttribute('aria-label', t('nav.menu'));
    $$('[data-theme-btn]').forEach((b) => {
      const label = t('ui.theme.' + b.dataset.themeBtn);
      b.setAttribute('aria-label', label);
      b.title = label;
    });

    renderLists();
    updateClock();
  }
  $('#lang-btn').addEventListener('click', () => applyLang(lang === 'pt' ? 'en' : 'pt'));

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
      $('#local-time').textContent = new Intl.DateTimeFormat(lang === 'pt' ? 'pt-BR' : 'en-US', {
        hour: '2-digit', minute: '2-digit', timeZone: P.timezone
      }).format(new Date());
    } catch (_) { /* fuso inválido: mantém --:-- */ }
  }
  setInterval(updateClock, 15000);

  /* --------------------------- Copiar e-mail --------------------------- */
  $('#copy-email').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(P.email); } catch (_) { return; }
    const label = $('#copy-label');
    label.textContent = t('contact.copied');
    setTimeout(() => (label.textContent = t('contact.copy')), 2000);
  });

  /* -------------------- Links internos sem "#" na URL -------------------- */
  // Rola até a seção sem deixar "#sobre", "#top" etc. na barra de endereço.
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
  applyProfile();
  applyTheme(theme);
  applyLang(lang);
})();
