export interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  image: string;
  demoUrl: string;
  repoUrl: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Nexus Dashboard",
    description: "A real-time analytics dashboard for IoT devices, featuring live data visualization, device management, and alert systems.",
    tags: ["React", "TypeScript", "Recharts", "WebSocket"],
    image: "project1", // Will map to import in component
    demoUrl: "#",
    repoUrl: "#"
  },
  {
    id: 2,
    title: "Flow State Task Manager",
    description: "A productivity application designed for deep work, incorporating Pomodoro timers and Kanban boards with a distraction-free UI.",
    tags: ["React", "Zustand", "Framer Motion", "Tailwind"],
    image: "project2", // Will map to import in component
    demoUrl: "#",
    repoUrl: "#"
  },
  {
    id: 3,
    title: "CryptoVault",
    description: "Secure decentralized wallet interface for managing digital assets, featuring transaction history and real-time market data.",
    tags: ["Web3.js", "React", "Tailwind", "Vite"],
    image: "project3", // Will map to import in component
    demoUrl: "#",
    repoUrl: "#"
  },
  {
    id: 4,
    title: "Echo Chat",
    description: "End-to-end encrypted messaging platform with support for file sharing, voice messages, and group channels.",
    tags: ["Socket.io", "Express", "React", "Redis"],
    image: "project1", // Reusing for mock
    demoUrl: "#",
    repoUrl: "#"
  }
];

export const skills = [
  "React", "TypeScript", "Node.js", "Tailwind CSS", 
  "Next.js", "PostgreSQL", "GraphQL", "Framer Motion",
  "Three.js", "UI/UX Design"
];
