export const PORTFOLIO_DATA = {
  profile: {
    name: "Juan Alvarenga",
    tagline: {
      es: "Desarrollador full-stack, trading algorítmico e IA",
      en: "Full-stack developer, algorithmic trading & AI"
    }
  },
  ui: {
    projects: { es: "Proyectos", en: "Projects" },
    consulting: { es: "Consultoría", en: "Consulting" },
    skills: { es: "Habilidades", en: "Skills" },
    contact: { es: "Contacto", en: "Contact" }
  },
  contact: {
    emails: ["jaagsolutions@gmail.com", "inverjaag@gmail.com"],
    linkedin: "https://www.linkedin.com/in/juan-antonio-alvarenga-galindo-b609b4163",
    github: "https://github.com/JAAG2021"
  },
  projects: [
    {
      name: "JAAGSOLUTIONS",
      repo: "https://github.com/JAAG2021/jaagsolutions-paperclip",
      stack: ["Paperclip", "AI Agents", "Node.js", "Express", "PostgreSQL", "better-auth", "React", "Vite", "TypeScript", "Vercel"],
      description: {
        es: "Agencia de automatización B2B construida sobre el orquestador de agentes de IA Paperclip. Modela la empresa completa —organigrama de agentes de IA, objetivos, proyectos y gobernanza— y ofrece dos líneas de servicio para PYMEs: automatización de flujos de trabajo y desarrollo SaaS, con una web de marketing one-page (React + Vite) para captación de clientes.",
        en: "B2B automation agency built on the Paperclip AI-agent orchestrator. It models the whole company —AI-agent org chart, goals, projects and governance— and offers two service lines for SMBs: workflow automation and SaaS development, plus a one-page marketing site (React + Vite) for lead generation."
      }
    },
    {
      name: "INVERJAAG",
      repo: "https://github.com/JAAG2021/webinverjaag",
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Prisma", "PostgreSQL", "n8n", "Docker", "Caddy", "Meta Conversions API"],
      description: {
        es: "Sitio web y automatización de INVERJAAG: catálogo de Expert Advisors de trading con demos descargables, captación de leads y panel de administración, desplegado con Docker + Nginx y flujos de n8n.",
        en: "INVERJAAG website and automation: a catalog of trading Expert Advisors with downloadable demos, lead capture and an admin panel, deployed with Docker + Nginx and n8n workflows."
      }
    },
    {
      name: "pixel-n8n-showcase",
      repo: "https://github.com/JAAG2021/pixel-n8n-showcase",
      stack: ["React", "Vite", "TypeScript", "Zustand", "React Flow", "Lottie", "Turbo"],
      description: {
        es: "Showcase web interactivo de flujos de automatización estilo n8n: un lienzo fiel al editor y un \"Modo Cliente\" que narra la venta en 3 actos con animaciones. Monorepo con su propio motor de simulación de workflows.",
        en: "Interactive web showcase of n8n-style automation flows: an editor-faithful canvas plus a \"Client Mode\" that tells the sales story in three animated acts. Monorepo with its own workflow-simulation engine."
      }
    },
    {
      name: "KronosJaag",
      repo: "https://github.com/JAAG2021/KronosJaag",
      stack: ["Python", "FastAPI", "PyTorch", "CUDA", "MQL5", "Streamlit", "WebSockets", "Telegram Bot API", "VPS/Cloud"],
      description: {
        es: "Ecosistema de trading algorítmico con IA para MetaTrader 5: modelo de predicción de precios, servidor FastAPI, Expert Advisor MQL5 y dashboard de monitoreo en tiempo real.",
        en: "AI-driven algorithmic trading ecosystem for MetaTrader 5: price prediction model, FastAPI server, MQL5 Expert Advisor, and a real-time monitoring dashboard."
      }
    },
    {
      name: "lawyers-seguros-web",
      repo: "https://github.com/JAAG2021/lawyers-seguros-web",
      stack: ["React", "TanStack Start/Router", "Vite", "Tailwind CSS", "Radix UI"],
      description: {
        es: "Sitio web de marketing para un despacho de abogados/corredores de seguros, diseñado en Lovable y personalizado a nivel de código.",
        en: "Marketing website for a law firm / insurance brokerage, designed in Lovable and customized at the code level."
      }
    },
    {
      name: "Electro_Dramas",
      repo: "https://github.com/JAAG2021/electro-dramas",
      stack: ["n8n", "Node.js", "AI Agents", "OpenAI", "ElevenLabs", "Runway", "Prompt Engineering"],
      description: {
        es: "Framework de automatización de contenido: agentes de IA y un pipeline de n8n que generan microdramas y contenido social (guiones + prompts visuales para Runway/Kling), con lógica anti-repetición y monetización.",
        en: "Content-automation framework: AI agents and an n8n pipeline that generate microdramas and social content (scripts + visual prompts for Runway/Kling), with anti-repetition and monetization logic."
      }
    },
    {
      name: "CLC Studio Design",
      repo: "https://github.com/JAAG2021/clc-studio-design",
      stack: ["HTML", "CSS", "JavaScript"],
      description: {
        es: "Sitio web multipágina para el estudio de diseño CLC: landing, proyectos, noticias y páginas legales, con animaciones y contenido multimedia.",
        en: "Multi-page website for the CLC design studio: landing, projects, news and legal pages, with animations and multimedia content."
      }
    },
    {
      name: "TRANSFORMER",
      repo: "https://github.com/JAAG2021/TRANSFORMER",
      stack: ["MQL5"],
      description: {
        es: "Bot de trading algorítmico para MetaTrader, desarrollado en su lenguaje nativo MQL5.",
        en: "Algorithmic trading bot for MetaTrader, built in its native MQL5 language."
      }
    }
  ],
  consulting: [
    {
      name: "CQ Corredores de Seguros",
      sector: { es: "Correduría de seguros", en: "Insurance brokerage" },
      services: ["Meta Ads", "Google Ads", "WhatsApp", "Email Marketing", "HubSpot CRM", "LinkedIn B2B", "n8n", "Contenido con IA"],
      description: {
        es: "Sistema Comercial 360°: estrategia de marketing multicanal y automatización comercial. Landing pages, anuncios en Meta y Google, secuencias de WhatsApp y email, captación y clasificación automática de prospectos en HubSpot, presencia B2B en LinkedIn y generación de contenido con IA.",
        en: "360° Commercial System: multichannel marketing strategy and sales automation. Landing pages, Meta & Google ads, WhatsApp and email sequences, automatic lead capture and classification in HubSpot, B2B LinkedIn presence and AI-assisted content generation."
      },
      link: null
    },
    {
      name: "GW Seguros",
      sector: { es: "Correduría de seguros", en: "Insurance brokerage" },
      services: ["Meta Ads", "Google Ads", "WhatsApp", "Email Marketing", "HubSpot CRM", "LinkedIn B2B", "Contenido con IA"],
      description: {
        es: "Propuesta e implementación de marketing automatizado (Plan Base Orgánico): paquete completo de campaña con landing pages, anuncios, secuencias de WhatsApp y email, CRM en HubSpot, contenido B2B en LinkedIn, presentación ejecutiva y generación de contenido visual.",
        en: "Automated-marketing proposal and rollout (organic base plan): a full campaign package with landing pages, ads, WhatsApp and email sequences, HubSpot CRM, B2B LinkedIn content, an executive presentation and automated visual-content generation."
      },
      link: null
    },
    {
      name: "Óptica Lumina",
      sector: { es: "E-commerce · sector óptico", en: "E-commerce · optics" },
      services: ["Auditoría E-commerce", "PrestaShop", "Prototipo web", "Estrategia por fases"],
      description: {
        es: "Consultoría e-commerce para el sector óptico: auditoría del sitio actual, prototipo de tienda online y propuesta por fases para modernizar sobre PrestaShop. Marca anonimizada.",
        en: "E-commerce consulting for the optics sector: audit of the current site, an online-store prototype and a phased proposal to modernize on PrestaShop. Brand anonymized."
      },
      link: "https://github.com/JAAG2021/optica-lumina-ecommerce"
    }
  ],
  skills: [
    {
      category: { es: "Frontend", en: "Frontend" },
      items: [
        { es: "React", en: "React" },
        { es: "Next.js", en: "Next.js" },
        { es: "TypeScript", en: "TypeScript" },
        { es: "JavaScript", en: "JavaScript" },
        { es: "HTML", en: "HTML" },
        { es: "CSS", en: "CSS" },
        { es: "Vite", en: "Vite" },
        { es: "Tailwind CSS", en: "Tailwind CSS" },
        { es: "shadcn/ui", en: "shadcn/ui" },
        { es: "Radix UI", en: "Radix UI" },
        { es: "TanStack Start/Router", en: "TanStack Start/Router" },
        { es: "Zustand", en: "Zustand" },
        { es: "React Flow", en: "React Flow" },
        { es: "Lottie", en: "Lottie" }
      ]
    },
    {
      category: { es: "Backend & Datos", en: "Backend & Data" },
      items: [
        { es: "Node.js", en: "Node.js" },
        { es: "Express", en: "Express" },
        { es: "Python", en: "Python" },
        { es: "FastAPI", en: "FastAPI" },
        { es: "PostgreSQL", en: "PostgreSQL" },
        { es: "Prisma", en: "Prisma" },
        { es: "better-auth", en: "better-auth" },
        { es: "WebSockets", en: "WebSockets" },
        { es: "Streamlit", en: "Streamlit" },
        { es: "PyTorch", en: "PyTorch" },
        { es: "CUDA / GPU", en: "CUDA / GPU" },
        { es: "MQL5", en: "MQL5" }
      ]
    },
    {
      category: { es: "Automatización e IA", en: "Automation & AI" },
      items: [
        { es: "n8n", en: "n8n" },
        { es: "Agentes de IA", en: "AI Agents" },
        { es: "Paperclip", en: "Paperclip" },
        { es: "OpenAI API", en: "OpenAI API" },
        { es: "ElevenLabs", en: "ElevenLabs" },
        { es: "Runway", en: "Runway" },
        { es: "Prompt Engineering", en: "Prompt Engineering" },
        { es: "Claude Code", en: "Claude Code" }
      ]
    },
    {
      category: { es: "DevOps & Infraestructura", en: "DevOps & Infrastructure" },
      items: [
        { es: "Git/GitHub", en: "Git/GitHub" },
        { es: "Docker", en: "Docker" },
        { es: "Nginx", en: "Nginx" },
        { es: "Caddy", en: "Caddy" },
        { es: "Despliegue en VPS / Cloud", en: "VPS / Cloud deployment" },
        { es: "Vercel", en: "Vercel" },
        { es: "Turbo (monorepo)", en: "Turbo (monorepo)" },
        { es: "MetaTrader 5", en: "MetaTrader 5" },
        { es: "Telegram Bot API", en: "Telegram Bot API" },
        { es: "Lovable.dev", en: "Lovable.dev" }
      ]
    },
    {
      category: { es: "Marketing & Consultoría", en: "Marketing & Consulting" },
      items: [
        { es: "Meta Ads (Facebook/Instagram)", en: "Meta Ads (Facebook/Instagram)" },
        { es: "Meta Conversions API", en: "Meta Conversions API" },
        { es: "Automatización de campañas", en: "Campaign automation" },
        { es: "Consultoría E-commerce", en: "E-commerce consulting" }
      ]
    }
  ]
};
