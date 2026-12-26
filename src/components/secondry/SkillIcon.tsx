import {
  CSS3,
  Cloudinary,
  ExpressJsDark,
  ExpressJsLight,
  Git,
  GitHubDark,
  GitHubLight,
  HTML5,
  JavaScript,
  MongoDB,
  MySQL,
  NPM,
  Netlify,
  NodeJs,
  PostgreSQL,
  Postman,
  React as ReactIcon,
  ReactQuery,
  Redux,
  TailwindCSS,
  TypeScript,
  VercelDark,
  VercelLight,
} from "developer-icons";
import type { ComponentProps, ComponentType } from "react";
import { LuCode } from "react-icons/lu";
import { SiSocketdotio } from "react-icons/si";
import { useTheme } from "../../hooks/useTheme";

type DevIconComponent = ComponentType<ComponentProps<typeof JavaScript>>;

const SKILL_ICON_MAP: Record<string, DevIconComponent> = {
  javascript: JavaScript,
  typescript: TypeScript,
  html: HTML5,
  html5: HTML5,
  css: CSS3,
  css3: CSS3,
  "react.js": ReactIcon,
  react: ReactIcon,
  "redux toolkit": Redux,
  redux: Redux,
  "tanstack query": ReactQuery,
  "react query": ReactQuery,
  "tailwind css": TailwindCSS,
  tailwindcss: TailwindCSS,
  "node.js": NodeJs,
  node: NodeJs,
  mongodb: MongoDB,
  postgresql: PostgreSQL,
  mysql: MySQL,
  cloudinary: Cloudinary,
  git: Git,
  npm: NPM,
  postman: Postman,
  netlify: Netlify,
  "socket.io":SiSocketdotio
};

const THEMED_SKILL_ICON_MAP: Record<
  string,
  {dark: DevIconComponent; light: DevIconComponent}
> = {
  "express.js": {dark: ExpressJsLight, light: ExpressJsDark},
  express: {dark: ExpressJsLight, light: ExpressJsDark},
  github: {dark: GitHubLight, light: GitHubDark},
  vercel: {dark: VercelLight, light: VercelDark},
};

export const SkillIcon = ({
  name,
  size = 14,
}: {
  name: string;
  size?: number;
}) => {
  const {theme} = useTheme();
  const key = name.trim().toLowerCase();
  
  const themed = THEMED_SKILL_ICON_MAP[key];
  if (themed) {
    const ThemedIcon = theme === "dark" ? themed.dark : themed.light;
    return <ThemedIcon size={size} className="shrink-0" aria-hidden="true" />;
  }

  const Icon = SKILL_ICON_MAP[key];
  if (Icon) {
    return <Icon size={size} className="shrink-0" aria-hidden="true" />;
  }

  return (
    <LuCode
      size={size}
      className="shrink-0 text-(--muted)"
      aria-hidden="true"
    />
  );
};
