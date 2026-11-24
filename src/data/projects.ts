import { Project } from "../types/portfolio";

import TotalPizzaImage from "../images/TOTALPIZZAIMG.png";
import MapTreino from "../images/MapTreino.png";
import Forkify from "../images/FORKIFY.png";
import MyRecipes from "../images/MyRecipe.png";
import Culturarte from "../images/culturarte.png";
import Workspress from "../images/Workspress.png";
import Lencois from "../images/lencois.png";
import RoletaEqt from "../images/roleta-eqt.png";
import LencoisJazzBlues from "../images/lencoisjazzeblues.png";

export const projectsData: Project[] = [
  {
    id: 9,
    title: "Lençois Jazz e Blues Festival",
    subtitle: "Website Oficial da Edição 2025/2026",
    category: "Web App",
    img: LencoisJazzBlues,
    featured: true,
    inProduction: true,
    description:
      "Site da edição mais recente do Festival Lençóis Jazz e Blues, desenvolvido em formato single page. Construído com Next.js e TypeScript, com estilização em Tailwind CSS, apresentando a programação e informações do evento de forma direta, performática e 100% responsiva para milhares de visitantes.",
    linkSite: "https://lencoisjazzebluesfestival.vercel.app/",
    linkGit: "https://github.com/romuloromulo/festivaljazzeblues2025",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    metrics: "Em produção para milhares de visitantes",
    ProjectHeader: {
      title: "Lençois Jazz e Blues Festival",
      publishDate: "17 de julho de 2026",
      tags: "UI / Frontend / Web-design",
    },
  },
  {
    id: 8,
    title: "Roleta Sorteio Equatorial",
    subtitle: "Aplicação Interativa para Totem Físico",
    category: "Totem Interativo",
    img: RoletaEqt,
    featured: true,
    inProduction: true,
    description:
      "Roleta interativa desenvolvida especificamente para uma ação de eventos da Equatorial Energia. Criada para rodar em totem dedicado com sistema de sorteio dinâmico, física de rotação suave, efeitos sonoros sincronizados e animações comemorativas customizadas. Inclui painel administrativo protegido para adicionar, editar ou balancear os itens sorteáveis dinamicamente.",
    linkSite: "https://roleta-eqt.vercel.app/",
    linkGit: "https://github.com/romuloromulo/roleta-eqt",
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    metrics: "Totem de evento corporativo de grande escala",
    ProjectHeader: {
      title: "Roleta Sorteio Equatorial",
      publishDate: "17 de julho de 2026",
      tags: "UI / Frontend / Interativo",
    },
  },
  {
    id: 7,
    title: "Lençois Instrumental",
    subtitle: "Identidade Visual & Plataforma Cultural",
    category: "Web App",
    img: Lencois,
    featured: false,
    underMaintenance: true,
    maintenanceReason: "Serviços de apoio em manutenção de infraestrutura.",
    description:
      "Site desenvolvido sob encomenda para o Festival Lençóis Instrumental, abrangendo desde o design visual até a implementação do código. Construído com Next.js aproveitando técnicas avançadas de renderização e animações suaves.",
    linkSite: "https://lencoisinstrumental.vercel.app/",
    linkGit: "https://github.com/romuloromulo/lencoisjazzeblues",
    technologies: ["Next.js", "JavaScript", "Tailwind CSS"],
    ProjectHeader: {
      title: "Lençois Instrumental",
      publishDate: "30 de Agosto de 2023",
      tags: "UI / Frontend / Web-design",
    },
  },
  {
    id: 6,
    title: "Workspress",
    subtitle: "Plataforma Colaborativa em Tempo Real",
    category: "SaaS",
    img: Workspress,
    featured: true,
    underMaintenance: true,
    maintenanceReason: "Migração de instâncias do Supabase em andamento.",
    description:
      "SaaS para workspaces privados e compartilhados com edição colaborativa em tempo real inspirada no Notion. Integra WebSockets para Realtime Cursors, checkout com Stripe, Drizzle ORM e Supabase para gerenciamento seguro e distribuído de documentos.",
    linkSite: "https://workspress.vercel.app/",
    linkGit: "https://github.com/romuloromulo/workspress-app",
    technologies: ["Next.js", "TypeScript", "Supabase", "Stripe", "Tailwind CSS"],
    ProjectHeader: {
      title: "Workspress - SaaS Colaborativo",
      publishDate: "30 de Agosto de 2023",
      tags: "Full Stack / SaaS / Realtime",
    },
  },
  {
    id: 1,
    title: "TOTALPIZZA",
    subtitle: "E-commerce & Gestão de Delivery",
    category: "Web App",
    img: TotalPizzaImage,
    featured: false,
    underMaintenance: true,
    maintenanceReason: "Atualização de endpoints de pagamento e banco de dados.",
    description:
      "Plataforma completa de delivery com autenticação, catálogo dinâmico de pedidos, histórico de compras, pagamentos com Stripe e modelagem com Prisma ORM e Supabase.",
    linkSite: "https://totalpizza.vercel.app/",
    linkGit: "https://github.com/romuloromulo/TOTALPIZZA",
    technologies: ["Next.js", "Prisma", "Supabase", "Stripe", "Tailwind CSS", "JavaScript"],
    ProjectHeader: {
      title: "TOTALPIZZA - Restaurante e Delivery",
      publishDate: "30 de Agosto de 2023",
      tags: "Full Stack / E-commerce",
    },
  },
  {
    id: 5,
    title: "CULTURARTE MARANHÃO",
    subtitle: "Portal Cultural Regional",
    category: "Web App",
    img: Culturarte,
    featured: false,
    description:
      "Site personalizado para o projeto cultural Culturarte Maranhão. Responsabilidade total pelo design de interface e desenvolvimento integral em Next.js com testes em Jest.",
    linkSite: "https://culturartemaranhao-romuloromulo.vercel.app/",
    linkGit: "https://github.com/romuloromulo/culturarte",
    technologies: ["Next.js", "Supabase", "Tailwind CSS", "Jest"],
    ProjectHeader: {
      title: "CULTURARTE MARANHÃO - Festival de Cultura",
      publishDate: "20 de outubro de 2023",
      tags: "UI / Frontend / Web-design",
    },
  },
  {
    id: 2,
    title: "MapTreino",
    subtitle: "Mapeamento Geolocalizado de Atividades",
    category: "Web App",
    img: MapTreino,
    featured: false,
    description:
      "Aplicação interativa no mapa para catalogar treinos com cálculo de duração, distância, cadência e ganho de elevação. Desenvolvido com manipulação avançada de APIs de mapas no navegador.",
    linkSite: "https://maptreino.vercel.app/",
    linkGit: "https://github.com/romuloromulo/MapTreino",
    technologies: ["JavaScript", "HTML5", "CSS"],
    ProjectHeader: {
      title: "MAPTREINO - Mapeie seus treinos",
      publishDate: "30 de Agosto de 2023",
      tags: "Frontend / Geolocation",
    },
  },
  {
    id: 3,
    title: "Forkify",
    subtitle: "Buscador de Receitas & Consumo de API",
    category: "Web App",
    img: Forkify,
    featured: false,
    description:
      "Aplicativo de busca e paginação de receitas gastronômicas alimentado por API REST com cálculo automático de porções e bookmarking de pratos favoritos.",
    linkSite: "https://forkify-tau.vercel.app/",
    linkGit: "https://github.com/romuloromulo/forkify-course-project",
    technologies: ["JavaScript", "HTML5", "CSS"],
    ProjectHeader: {
      title: "Forkify - Ache sua receita favorita",
      publishDate: "30 de Agosto de 2023",
      tags: "JavaScript / API Integration",
    },
  },
  {
    id: 4,
    title: "MyRecipes",
    subtitle: "Aplicativo Mobile de Culinária",
    category: "Mobile App",
    img: MyRecipes,
    featured: false,
    description:
      "Aplicativo mobile para iOS e Android de catálogo de receitas culinárias divididas por categorias, com navegação fluida via React Navigation e gerenciamento de estado com Redux.",
    linkSite: null,
    linkGit: "https://github.com/romuloromulo/myrecipes-app",
    technologies: ["React Native", "Tailwind CSS", "Redux", "JavaScript"],
    ProjectHeader: {
      title: "MyRecipes - Mobile App",
      publishDate: "30 de Agosto de 2023",
      tags: "Mobile / React Native / Redux",
    },
  },
];

