export interface Project {
  title: string;
  description: string;
  tags: string[];
  link: string;
  github?: string;
}

export const PROJECTS: Project[] = [
  {
    title: "Pothole Detection System",
    description: "Real-time infrastructure monitoring using YOLOv8 and FastAPI to detect and map road damage.",
    tags: ["Computer Vision", "Python", "FastAPI", "React"],
    link: "https://pothole-demo.com",
    github: "https://github.com/yourusername/pothole-detection",
  },
  {
    title: "Algo-Trading Engine",
    description: "A high-frequency trading bot focused on the Indian Stock Market using EMA/SMA strategies.",
    tags: ["FinTech", "Python", "Pandas", "WebSockets"],
    link: "#",
    github: "https://github.com/yourusername/trading-bot",
  },
];