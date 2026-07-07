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
      name: "TRANSFORMER",
      repo: "https://github.com/JAAG2021/TRANSFORMER",
      stack: ["MQL5"],
      description: {
        es: "Bot de trading algorítmico para MetaTrader, desarrollado en su lenguaje nativo MQL5.",
        en: "Algorithmic trading bot for MetaTrader, built in its native MQL5 language."
      }
    },
    {
      name: "KronosJaag",
      repo: "https://github.com/JAAG2021/KronosJaag",
      stack: ["Python", "FastAPI", "PyTorch", "MQL5", "Streamlit", "WebSockets", "Telegram Bot API"],
      description: {
        es: "Ecosistema de trading algorítmico con IA para MetaTrader 5: modelo de predicción de precios, servidor FastAPI, Expert Advisor MQL5 y dashboard de monitoreo en tiempo real.",
        en: "AI-driven algorithmic trading ecosystem for MetaTrader 5: price prediction model, FastAPI server, MQL5 Expert Advisor, and a real-time monitoring dashboard."
      }
    },
    {
      name: "jaagsolutions-paperclip",
      repo: "https://github.com/JAAG2021/jaagsolutions-paperclip",
      stack: ["Node.js", "React", "TypeScript"],
      description: {
        es: "Personalización y despliegue del orquestador de agentes de IA open-source \"Paperclip\" para uso interno en JAAG Solutions.",
        en: "Customization and deployment of the open-source AI agent orchestrator \"Paperclip\" for internal use at JAAG Solutions."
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
    }
  ],
  skills: [
    {
      category: { es: "Frontend", en: "Frontend" },
      items: [
        { es: "React", en: "React" },
        { es: "Vite", en: "Vite" },
        { es: "Tailwind CSS", en: "Tailwind CSS" },
        { es: "TanStack Start/Router", en: "TanStack Start/Router" },
        { es: "Radix UI", en: "Radix UI" }
      ]
    },
    {
      category: { es: "Backend", en: "Backend" },
      items: [
        { es: "Python", en: "Python" },
        { es: "FastAPI", en: "FastAPI" },
        { es: "Node.js", en: "Node.js" },
        { es: "PyTorch", en: "PyTorch" },
        { es: "WebSockets", en: "WebSockets" },
        { es: "MQL5", en: "MQL5" }
      ]
    },
    {
      category: { es: "Marketing/Ads", en: "Marketing/Ads" },
      items: [
        { es: "Meta Ads (Facebook/Instagram)", en: "Meta Ads (Facebook/Instagram)" },
        { es: "Automatización de campañas", en: "Campaign automation" }
      ]
    },
    {
      category: { es: "Herramientas", en: "Tools" },
      items: [
        { es: "Git/GitHub", en: "Git/GitHub" },
        { es: "Streamlit", en: "Streamlit" },
        { es: "Telegram Bot API", en: "Telegram Bot API" },
        { es: "MetaTrader 5", en: "MetaTrader 5" },
        { es: "Lovable.dev", en: "Lovable.dev" },
        { es: "Claude Code", en: "Claude Code" }
      ]
    }
  ]
};
