import type {Project} from "../types/index";

export const projects: Project[] = [
  {
    id: "watchly",
    title: "Watchly",
    description:
      "Video streaming platform with JWT auth, refresh tokens, Cloudinary uploads and infinite-scroll video list.",
    image: "/img/watchly.png",
    tech: [
      "TypeScript",
      "React",
      "Redux Toolkit",
      "Redux Thunk",
      "TanStack Query",
      "Node",
      "Express",
      "MongoDB",
      "Cloudinary",
    ],
    githubUrl: "https://github.com/AvusalaChetan/watchly",
    liveUrl: "https://watchly-nine-beta.vercel.app/home",
    category: "fullstack",
    status: "in-progress",
    featured: false,
  },
  {
    id: "express-jetstart",
    title: "express-jetstart",
    description:
      "Open-source NPM CLI that scaffolds Express projects: TypeScript or JavaScript, ESM or CommonJS, database helpers, view engines and auto config.",
    image: "",
    tech: ["TypeScript", "Node.js", "NPM", ],
    githubUrl: "https://github.com/AvusalaChetan/express-jetstart-CLI",
    liveUrl: "https://www.npmjs.com/package/express-jetstart",
    category: "cli",
    status: "completed",
    featured: true,
  },

];
