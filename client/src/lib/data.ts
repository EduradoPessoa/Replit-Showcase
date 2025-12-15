export interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  image: string;
  demoUrl: string; // The .replit.app URL (Live View)
  repoUrl: string; // The replit.com/@user/project URL (Source Code)
}

/**
 * HOW TO UPDATE YOUR PROJECTS:
 * 
 * 1. Find your project URL on Replit (e.g., https://replit.com/@username/project-name)
 *    -> Put this in 'repoUrl'
 * 
 * 2. Run your project and copy the webview URL (e.g., https://project-name.username.replit.app)
 *    -> Put this in 'demoUrl'
 * 
 * 3. Take a screenshot of your app and upload it, or place it in the public folder.
 *    For now, we use placeholder images mapped in ProjectCard.tsx.
 */

export const projects: Project[] = [
  {
    id: 1,
    title: "Nexus Dashboard",
    description: "Um dashboard de análise em tempo real para dispositivos IoT, com visualização de dados ao vivo e alertas.",
    tags: ["React", "TypeScript", "Recharts", "WebSocket"],
    image: "project1", 
    demoUrl: "#", // REPLACE WITH: https://your-project.replit.app
    repoUrl: "https://replit.com/@replit/Nexus-Dashboard" // REPLACE WITH: https://replit.com/@your-username/project
  },
  {
    id: 2,
    title: "Flow State Task Manager",
    description: "Uma aplicação de produtividade projetada para foco profundo, incorporando Pomodoro e Kanban com UI livre de distrações.",
    tags: ["React", "Zustand", "Framer Motion", "Tailwind"],
    image: "project2", 
    demoUrl: "#",
    repoUrl: "https://replit.com/@replit/Flow-State"
  },
  {
    id: 3,
    title: "CryptoVault",
    description: "Interface de carteira descentralizada segura para gestão de ativos digitais, com histórico de transações e dados de mercado.",
    tags: ["Web3.js", "React", "Tailwind", "Vite"],
    image: "project3", 
    demoUrl: "#",
    repoUrl: "https://replit.com/@replit/CryptoVault"
  },
  {
    id: 4,
    title: "Echo Chat",
    description: "Plataforma de mensagens criptografadas de ponta a ponta com suporte para compartilhamento de arquivos e canais de grupo.",
    tags: ["Socket.io", "Express", "React", "Redis"],
    image: "project1", 
    demoUrl: "#",
    repoUrl: "https://replit.com/@replit/Echo-Chat"
  }
];

export const skills = [
  "React", "TypeScript", "Node.js", "Tailwind CSS", 
  "Next.js", "PostgreSQL", "GraphQL", "Framer Motion",
  "Three.js", "UI/UX Design"
];
