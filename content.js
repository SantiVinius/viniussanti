/* =====================================================================
   CONTEÚDO DO SITE — edite aqui. O resto (layout, animações) é automático.
   Textos podem ter HTML simples: <span class="grad">…</span> e <br>.
   ===================================================================== */
window.SITE = {
  profile: {
    name: "Vínius Santi",
    initials: "VS",
    photo: "assets/foto.jpg",
    email: "vinius96@gmail.com",
    // WhatsApp: só números, com 55 + DDD. Ex.: "5511912345678".
    // O número não aparece escrito no site, só nos botões.
    // Enquanto estiver vazio, os botões de orçamento abrem o e-mail.
    whatsapp: "5521968211070",
    linkedin: "https://www.linkedin.com/in/viniussanti/",
    timezone: "America/Sao_Paulo",
    available: true
  },

  // Faixa animada logo abaixo do topo
  marquee: ["Sites profissionais", "Landing pages", "Automações", "Assistentes com IA", "Sistemas sob medida"],

  text: {
    meta: {
      title: "Vínius Santi — Sites e automações sob medida",
      description: "Sites e automações sob medida para o seu negócio. Você fala direto com quem faz, do primeiro contato à entrega."
    },
    nav: {
      services: "Serviços",
      work: "Projetos",
      process: "Como funciona",
      about: "Quem faz",
      faq: "Dúvidas",
      cta: "Orçamento",
      menu: "Abrir menu"
    },
    ui: {
      localTime: "em São Paulo",
      theme: { system: "Tema do sistema", light: "Tema claro", dark: "Tema escuro" }
    },
    hero: {
      statusOn: "Agenda aberta para novos projetos",
      statusOff: "Agenda cheia no momento",
      title: "Sites e automações <span class=\"grad\">sob medida</span> para o seu negócio.",
      tagline: "Do site que coloca sua empresa no Google às automações que economizam horas do seu dia. E você fala direto com quem faz.",
      ctaPrimary: "Solicitar orçamento",
      ctaSecondary: "Ver serviços"
    },
    services: {
      label: "Serviços",
      items: [
        { title: "Sites profissionais", desc: "Uma presença online com a cara da sua empresa, pronta para ser encontrada no Google." },
        { title: "Landing pages", desc: "Uma página focada em uma oferta, que leva o visitante direto ao contato." },
        { title: "Automações", desc: "Orçamentos, agendamentos e planilhas que se resolvem sozinhos, sem trabalho manual." },
        { title: "Assistentes com IA", desc: "Atendimento que responde as dúvidas mais comuns a qualquer hora, no site ou no WhatsApp." }
      ],
      more: "Precisa de algo diferente? Também desenvolvo <strong class=\"font-medium text-zinc-900 dark:text-zinc-100\">sistemas sob medida</strong>."
    },
    projects: {
      label: "Projetos",
      // Quando houver projetos, adicione aqui. Enquanto a lista estiver vazia,
      // aparece o aviso animado "em construção".
      // { title: "Oficina X", segment: "Lanternagem e pintura", goal: "…", delivery: "…", link: "https://…" },
      items: [],
      soonCmd: "em construção"
    },
    deliverables: {
      label: "O que você recebe",
      items: [
        "Design com a identidade da sua marca",
        "Funciona bem no celular",
        "Preparado para aparecer no Google",
        "Botão de WhatsApp e formas de contato",
        "Domínio e publicação configurados",
        "Suporte depois da entrega"
      ]
    },
    process: {
      label: "Como funciona",
      steps: [
        { title: "Entender", desc: "Conversamos sobre o seu negócio e o que precisa melhorar." },
        { title: "Planejar", desc: "Defino o que será feito, a estrutura e o visual, e você aprova antes de começar." },
        { title: "Construir", desc: "Desenvolvo e te mostro o andamento ao longo do caminho." },
        { title: "Entregar", desc: "Você revisa, fazemos os ajustes combinados e publicamos." }
      ]
    },
    about: {
      label: "Quem faz",
      body: "<p>Sou Vínius, engenheiro de software há mais de 7 anos. Já desenvolvi sistemas para bancos, fintechs e startups — e hoje coloco essa experiência a serviço de negócios de todos os tamanhos.</p><p>Aqui não tem intermediário: você fala direto comigo, do primeiro contato à entrega.</p>",
      note: "esse aqui sou eu",
      linkedin: "Minha trajetória no LinkedIn"
    },
    faq: {
      label: "Dúvidas",
      items: [
        { q: "Quanto custa?", a: "Depende do que o seu negócio precisa. Depois de uma conversa, envio uma proposta com escopo e investimento." },
        { q: "Quanto tempo leva?", a: "Cada projeto é único. O prazo é definido na proposta, antes de começar." },
        { q: "Preciso ter domínio e hospedagem?", a: "Não. Eu te oriento e configuro tudo. Os custos de domínio e hospedagem, quando houver, são à parte." },
        { q: "O site vai aparecer no Google?", a: "Ele sai preparado tecnicamente para isso. O posicionamento também depende do conteúdo e do tempo." },
        { q: "E depois da entrega?", a: "Combinamos o suporte na proposta, para ajustes e dúvidas." },
        { q: "Você atende fora da minha cidade?", a: "Sim. Todo o processo funciona online." }
      ]
    },
    contact: {
      kicker: "Chegou até aqui? Bom sinal.",
      title: "Vamos conversar sobre<br class=\"hidden sm:block\"> o seu negócio?",
      body: "Me conta o que você precisa. Eu respondo com as possibilidades e uma proposta sem compromisso.",
      whatsapp: "Chamar no WhatsApp",
      email: "Enviar e-mail",
      // Mensagem que já vem escrita ao abrir o WhatsApp / assunto do e-mail
      message: "Olá, Vínius! Vim pelo seu site e gostaria de um orçamento.",
      subject: "Orçamento pelo site",
      float: "Fale comigo no WhatsApp"
    },
    footer: {
      built: "Feito com código, Claude e café.",
      top: "Voltar ao topo"
    }
  }
};
