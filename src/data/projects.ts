export type Project = {
  title: string;
  description: string;
  technologies: string[];
  type: string;
  image: string;
  gradient: string;
  liveLink: string;
  githubLink: string;
  serverGithubLink?: string;
};

export const projects: Project[] = [
  {
    title: "FixMate",
    description:
      "A full-stack repair service platform that connects customers with professional technicians. Customers can explore services, request bookings, track repair progress, and make secure online payments. Technicians can manage services and bookings, while administrators oversee platform activities. Includes an AI-powered assistant for user support.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Better Auth",
      "JWT",
      "Stripe",
      "Google Gemini AI",
    ],
    type: "Full Stack Web Application",
    image: "/assets/fixmate.png",
    gradient: "from-blue-600 via-violet-500 to-indigo-500",
    liveLink: "https://fixmate-client-wheat.vercel.app/",
    githubLink: "https://github.com/devnadiaa/fixmate-client",
    serverGithubLink: "https://github.com/devnadiaa/fixmate-server",
  },
  {
    title: "StudioSpace",
    description:
      "A creative studio booking platform that helps users explore studio spaces, discover available facilities, and manage studio bookings through an organized online experience.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
    type: "Full Stack Web Application",
    image: "/assets/studio-space.png",
    gradient: "from-purple-600 via-fuchsia-500 to-pink-500",
    liveLink: "https://studiospace-client-chi.vercel.app/",
    githubLink: "https://github.com/devnadiaa/studiospace-client",
    serverGithubLink: "https://github.com/devnadiaa/studiospace-server",
  },
  {
    title: "Bazar Dor",
    description:
      "A Bangla product price tracking platform that helps users explore daily prices of essential goods across different markets.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Better Auth",
    ],
    type: "Full Stack Web Application",
    image: "/assets/bazar-dor.png",
    gradient: "from-emerald-600 via-green-500 to-teal-500",
    liveLink: "https://bazar-dor-ten-kappa.vercel.app/",
    githubLink: "https://github.com/devnadiaa/bazar-dor",
  },
  {
    title: "FitLog",
    description:
      "A workout planning and tracking platform designed to help users explore workouts, save exercises, and organize their fitness plans.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "React Toastify",
    ],
    type: "Web Application",
    image: "/assets/fit-log.png",
    gradient: "from-violet-600 via-fuchsia-500 to-pink-500",
    liveLink: "https://fit-log-inky.vercel.app/",
    githubLink: "https://github.com/devnadiaa/fit-log",
  },
  {
    title: "DevStack",
    description:
      "A technology discovery platform where developers can explore useful technologies, build their own stack, and manage selected tools.",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "React Toastify",
    ],
    type: "Frontend Web Application",
    image: "/assets/dev-stack.png",
    gradient: "from-blue-600 via-violet-500 to-fuchsia-500",
    liveLink: "https://keen-seahorse-77bc45.netlify.app/",
    githubLink: "https://github.com/devnadiaa/dev-stack",
  },
];