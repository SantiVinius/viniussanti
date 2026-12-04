/* =====================================================================
   CONTEÚDO DO SITE — edite só este arquivo.
   ---------------------------------------------------------------------
   • "profile": seus dados e links (valem para os dois idiomas).
   • "stack" / "marquee": tecnologias (nomes não são traduzidos).
   • "i18n.pt" e "i18n.en": todos os textos, um bloco por idioma.
     Mantenha as mesmas chaves nos dois blocos.
   • Pode usar HTML simples nos textos (<br>, <strong>, <span class="grad">).
   ===================================================================== */

window.SITE = {
  profile: {
    name: "Vínius Santi",
    initials: "VS",               // aparece no logo e no avatar (se não houver foto)
    photo: "assets/foto.jpg",                  // ex: "assets/foto.jpg" — deixe vazio para usar as iniciais
    email: "vinius96@gmail.com",
    linkedin: "https://www.linkedin.com/in/viniussanti/",
    instagram: "",                 // vazio = link escondido (Instagram ainda é pessoal)
    github: "https://github.com/SantiVinius",
    timezone: "America/Sao_Paulo", // usado no relógio "hora local"
    available: true               // true = "Disponível para projetos" | false = "Agenda cheia"
  },

  // Faixa animada logo abaixo do hero
  marquee: [
    "Java", "Grails", "AWS", "Claude Code", "Datadog", "TypeScript", "Node.js", "NestJS", "React", "Next.js",
    "MySQL", "Redis", "Docker", "Tailwind CSS", "Jest", "Firebase"
  ],

  // Stack principal (os títulos dos grupos ficam em i18n -> skills.groups)
  stack: [
    { key: "languages", items: ["Java", "Groovy", "TypeScript", "JavaScript", "SQL"] },
    { key: "frontend",  items: ["React", "Next.js", "Tailwind CSS", "Material UI"] },
    { key: "backend",   items: ["Grails", "Node.js", "NestJS", "MySQL", "SQL Server", "Redis", "Firebase"] },
    { key: "cloud",     items: ["AWS (EC2, S3, RDS, CloudWatch)", "Datadog", "Docker", "Git", "Claude Code", "Jest", "Cypress"] }
  ],

  i18n: {
    /* ============================ PORTUGUÊS ============================ */
    pt: {
      meta: {
        title: "Vínius Santi — Engenheiro de Software",
        description: "Engenheiro de Software. Construo produtos digitais confiáveis, escaláveis e bem pensados."
      },
      nav: { about: "Sobre", skills: "Stack", experience: "Experiência", work: "Projetos", contact: "Contato", menu: "Menu" },
      ui: {
        theme: { system: "Tema do sistema", light: "Tema claro", dark: "Tema escuro" },
        langSwitch: "Switch to English",
        localTime: "em São Paulo"
      },
      hero: {
        statusOn: "Disponível para novos projetos",
        statusOff: "Agenda cheia no momento",
        greeting: "Olá, eu sou o Vínius 👋",
        title: "Engenheiro de <span class=\"grad\">Software</span>.",
        tagline: "Código, a IA escreve. Saber o que construir é comigo.",
        ctaPrimary: "Fale comigo",
        ctaSecondary: "Ver experiência",
        note: "esse aqui sou eu<br>(em 2025)"
      },
      about: {
        label: "Sobre",
        body:
          "<p>Atuo como engenheiro de software há mais de 7 anos — hoje, no time de engenharia do Asaas. Nesse tempo, aprendi que a parte mais importante do trabalho acontece antes do código: entender o que realmente está travando o negócio, a operação ou a ideia de alguém.</p>" +
          "<p>Às vezes a resposta é um sistema completo. Às vezes, uma automação de 50 linhas. Meu papel é escolher o caminho mais simples que resolve de verdade — e então construir isso bem feito.</p>",
        facts: [
          { value: "7+",  label: "anos de experiência" },
          { value: "7",   label: "empresas" },
          { value: "∞",   label: "xícaras de café" }
        ]
      },
      skills: {
        label: "O que faço",
        services: [
          { title: "Back-end & APIs",      desc: "APIs, integrações entre sistemas (e até com hardware) e modelagem de dados pensadas para escalar." },
          { title: "Front-end",            desc: "Interfaces rápidas, acessíveis e responsivas com React e Next.js." },
          { title: "Automações & Agentes de IA", desc: "Fluxos que eliminam trabalho manual e agentes de IA integrados aos seus sistemas e dados." },
          { title: "Cloud & Observabilidade", desc: "Aplicações na AWS, containers com Docker e monitoramento para agir antes do problema virar incidente." },
          { title: "Qualidade & Performance", desc: "Refatoração de código legado, testes automatizados, code review e otimização de trechos críticos." }
        ],
        stackTitle: "Stack principal",
        groups: { languages: "Linguagens", frontend: "Front-end", backend: "Back-end & Dados", cloud: "Cloud & Ferramentas" }
      },
      experience: {
        label: "Experiência",
        items: [
          {
            period: "Ago 2025 — Atual",
            role: "Software Engineer Pleno",
            company: "Asaas",
            desc: "Atuando no time de engenharia, na área de transações de cartão, com foco em melhoria de processos, resolução de problemas e implementação de soluções técnicas que garantem operações financeiras ágeis e seguras.",
            tags: ["Java", "Grails", "AWS", "Claude Code", "Datadog"]
          },
          {
            period: "Abr 2024 — Ago 2025",
            role: "Backend Developer",
            company: "PROMOexp",
            desc: "Refatorei módulos legados com testes automatizados como rede de segurança e otimizei trechos críticos, reduzindo o tempo de resposta da aplicação.",
            tags: ["Node.js", "MySQL", "Redis", "AWS", "Docker"]
          },
          {
            period: "Jul 2023 — Ago 2025",
            role: "Software Engineer",
            company: "Green Acesso",
            desc: "Participei ativamente, junto ao diretor de TI, do planejamento e da implementação da versão online do serviço de controle de acesso. A mudança eliminou a necessidade de servidores locais e removeu as barreiras geográficas para a contratação do software, antes limitada às proximidades da empresa. Também integrei dispositivos biométricos (digital, facial e placas) de fabricantes como Control iD, Hikvision e Intelbras.",
            tags: ["Node.js", "TypeScript", "MySQL", "AWS", "Jest"]
          },
          {
            period: "Nov 2023 — Jan 2024",
            role: "Frontend Developer",
            company: "XGrow",
            desc: "Participei do desenvolvimento de um produto que gera landing pages com IA (GPT-4), construindo componentes dinâmicos e responsivos.",
            tags: ["React", "Next.js", "TypeScript", "Tailwind"]
          },
          {
            period: "Jul 2022 — Jun 2023",
            role: "Fullstack Developer",
            company: "Grupo New Space",
            desc: "Projeto de financiamento de veículos para o Bradesco.",
            tags: ["React", "NestJS", "SQL Server"]
          },
          {
            period: "Nov 2021 — Jul 2022",
            role: "Fullstack Developer (Estágio)",
            company: "Cadmus Soluções em TI",
            desc: "Desenvolvimento de funcionalidades e integrações em um projeto da área de crédito.",
            tags: ["React", "Node.js", "MySQL"]
          },
          {
            period: "2020 — 2022",
            role: "Assessor, Diretor e Conselheiro Comercial",
            company: "Aurea Soluções e Projetos (Empresa Júnior)",
            desc: "Experiência voluntária em empresa júnior, sempre na área comercial: do diagnóstico com o cliente à proposta, trabalhando lado a lado com o time de projetos no desenvolvimento de sites e sistemas sob medida.",
            tags: ["React", "Node.js", "Firebase"]
          }
        ]
      },
      projects: {
        label: "Projetos",
        title: "Trabalhos selecionados.",
        // Enquanto a lista estiver vazia, a seção mostra o aviso "em construção" abaixo.
        // Para adicionar um projeto, use este formato:
        // { year: "2026", title: "Nome do Projeto", desc: "O problema que ele resolve e o resultado.", tags: ["Java", "AWS"], link: "https://..." },
        items: [],
        soonCmd: "em construção",
        viewAll: "Ver mais no GitHub"
      },
      process: {
        label: "Como trabalho",
        steps: [
          { title: "Entender", desc: "Conversamos sobre o problema, objetivos e restrições." },
          { title: "Planejar", desc: "Defino escopo, arquitetura e prazos realistas." },
          { title: "Construir", desc: "Entregas curtas e frequentes, com você acompanhando." },
          { title: "Entregar", desc: "Deploy, documentação e suporte depois do lançamento." }
        ]
      },
      contact: {
        kicker: "Chegou até aqui? Bom sinal.",
        title: "Tem um problema<br>para resolver?",
        body: "Seja uma vaga no seu time ou um projeto freelance, vamos conversar.",
        email: "Enviar e-mail",
        subject: "Contato pelo site",            // assunto já preenchido no e-mail
        copy: "Copiar e-mail",
        copied: "E-mail copiado!",
        or: "ou me encontre em"
      },
      footer: {
        built: "Feito com código, Claude e café.",
        top: "Voltar ao topo"
      }
    },

    /* ============================= ENGLISH ============================= */
    en: {
      meta: {
        title: "Vínius Santi — Software Engineer",
        description: "Software Engineer. I build reliable, scalable and thoughtfully designed digital products."
      },
      nav: { about: "About", skills: "Stack", experience: "Experience", work: "Work", contact: "Contact", menu: "Menu" },
      ui: {
        theme: { system: "System theme", light: "Light theme", dark: "Dark theme" },
        langSwitch: "Mudar para português",
        localTime: "in São Paulo"
      },
      hero: {
        statusOn: "Available for new projects",
        statusOff: "Fully booked right now",
        greeting: "Hi, I'm Vínius 👋",
        title: "Software <span class=\"grad\">Engineer</span>.",
        tagline: "AI writes the code. Knowing what to build is on me.",
        ctaPrimary: "Get in touch",
        ctaSecondary: "See experience",
        note: "this is me<br>(back in 2025)"
      },
      about: {
        label: "About",
        body:
          "<p>I've been working as a software engineer for over 7 years — currently on the engineering team at Asaas. Along the way, I learned that the most important part of the job happens before the code: understanding what's really holding back a business, an operation or someone's idea.</p>" +
          "<p>Sometimes the answer is a full system. Sometimes, a 50-line automation. My job is to pick the simplest path that truly solves it — and then build it right.</p>",
        facts: [
          { value: "7+",  label: "years of experience" },
          { value: "7",   label: "companies" },
          { value: "∞",   label: "cups of coffee" }
        ]
      },
      skills: {
        label: "What I do",
        services: [
          { title: "Back-end & APIs",          desc: "APIs, system-to-system integrations (even with hardware) and data modeling built to scale." },
          { title: "Front-end",                desc: "Fast, accessible and responsive interfaces with React and Next.js." },
          { title: "Automation & AI Agents",   desc: "Workflows that remove manual work and AI agents wired into your systems and data." },
          { title: "Cloud & Observability",    desc: "Apps on AWS, Docker containers and monitoring that catches problems before they become incidents." },
          { title: "Quality & Performance",    desc: "Legacy refactoring, automated tests, code review and optimization of critical paths." }
        ],
        stackTitle: "Core stack",
        groups: { languages: "Languages", frontend: "Front-end", backend: "Back-end & Data", cloud: "Cloud & Tools" }
      },
      experience: {
        label: "Experience",
        items: [
          {
            period: "Aug 2025 — Present",
            role: "Mid-level Software Engineer",
            company: "Asaas",
            desc: "Working on the engineering team in the card transactions area, focused on process improvement, problem solving and implementing technical solutions that keep financial operations fast and secure.",
            tags: ["Java", "Grails", "AWS", "Claude Code", "Datadog"]
          },
          {
            period: "Apr 2024 — Aug 2025",
            role: "Backend Developer",
            company: "PROMOexp",
            desc: "Refactored legacy modules with automated tests as a safety net and optimized critical paths, reducing the application's response time.",
            tags: ["Node.js", "MySQL", "Redis", "AWS", "Docker"]
          },
          {
            period: "Jul 2023 — Aug 2025",
            role: "Software Engineer",
            company: "Green Acesso",
            desc: "Played an active role, alongside the IT director, in planning and implementing the online version of the access control service. It removed the need for on-premise servers and the geographic barriers to adopting the software, which used to be limited to customers near the company. I also integrated biometric devices (fingerprint, face and license plate) from vendors like Control iD, Hikvision and Intelbras.",
            tags: ["Node.js", "TypeScript", "MySQL", "AWS", "Jest"]
          },
          {
            period: "Nov 2023 — Jan 2024",
            role: "Frontend Developer",
            company: "XGrow",
            desc: "Helped build a product that generates landing pages with AI (GPT-4), creating dynamic and responsive components.",
            tags: ["React", "Next.js", "TypeScript", "Tailwind"]
          },
          {
            period: "Jul 2022 — Jun 2023",
            role: "Fullstack Developer",
            company: "Grupo New Space",
            desc: "Vehicle financing project for Bradesco.",
            tags: ["React", "NestJS", "SQL Server"]
          },
          {
            period: "Nov 2021 — Jul 2022",
            role: "Fullstack Developer (Intern)",
            company: "Cadmus Soluções em TI",
            desc: "Built features and integrations for a credit-sector project.",
            tags: ["React", "Node.js", "MySQL"]
          },
          {
            period: "2020 — 2022",
            role: "Sales Advisor, Director & Board Advisor",
            company: "Aurea Soluções e Projetos (Junior Enterprise)",
            desc: "Volunteer experience at a student-run junior enterprise, always on the business side: from client discovery to proposal, working side by side with the projects team building custom websites and systems.",
            tags: ["React", "Node.js", "Firebase"]
          }
        ]
      },
      projects: {
        label: "Work",
        title: "Selected work.",
        items: [],
        soonCmd: "under construction",
        viewAll: "See more on GitHub"
      },
      process: {
        label: "How I work",
        steps: [
          { title: "Understand", desc: "We talk about the problem, goals and constraints." },
          { title: "Plan",       desc: "I define scope, architecture and realistic timelines." },
          { title: "Build",      desc: "Short, frequent deliveries with you in the loop." },
          { title: "Ship",       desc: "Deploy, documentation and post-launch support." }
        ]
      },
      contact: {
        kicker: "Made it this far? Good sign.",
        title: "Got a problem<br>to solve?",
        body: "Whether it's a role on your team or a freelance project, let's talk.",
        email: "Send an email",
        subject: "Contact from your website",
        copy: "Copy email",
        copied: "Email copied!",
        or: "or find me on"
      },
      footer: {
        built: "Built with code, Claude and coffee.",
        top: "Back to top"
      }
    }
  }
};
