import type { AchievementGroup } from "../types";

export const achievements: AchievementGroup[] = [
  {
    heading: "Open source contributions",
    items: [
      {
        id: "mx-icons-pr-59",
        title: "mx-icons: JavaScript icon | (PR #59, merged)",
        description:
          "Added the JavaScript icon in 6 style variants as React components and registered them in the icon index and metadata. Shipped in release v1.1.2.",
        link: "https://github.com/ig-imanish/mx-icons/pull/59",
        techStack:['React','SVG']
      },
      {
        id: "integra-ai-pr-245",
        title:
          "Integra.AI: Validate summarizer output before saving | (PR #245, merged)",
        description:
          "Added validation for the AI summarizer output before the meeting summary is saved. Contributed during Winter of Code Social 2026.",
        link: "https://github.com/srnsksyp/integra-ai/pull/245",
        techStack:['TypeScript','Inngest']
      },
      {
        id: "raven-pr-2",
        title: "Raven: Refactor auth module | (PR #2, merged)",
        description:
        "Refactored the authentication code into separate token utility and input validation modules, and added an Express Request type declaration.",
        link: "https://github.com/SuperCoderPrij/Raven/pull/2",
        techStack:["TypeScript", "Express.js"]
      },
    ],
  },

  {
    heading: "Certifications",
    items: [
      {
        id: "mern-sheryians",
        title: "Full Stack Development (MERN)",
        description: "Sheryians Coding School, in progress.",
        date: "2026",
      },
      {
        id: "react-hackerrank",
        title: "React (Basic)",
        description: "HackerRank.",
        date: "May 2025",
      },
    ],
  },
];
