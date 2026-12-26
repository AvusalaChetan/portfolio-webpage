import type { JSX } from "react/jsx-runtime";
import { SkillIcon } from "./SkillIcon";

type PropType = { text: string; className?: string; icon?: JSX.Element };

export const Tag = ({ text, className = "", icon }: PropType) => (
  <span
    className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-sm border border-solid 
      border-(--tag-border) bg-(--card) px-2 py-1 font-mono text-xs leading-none text-(--text) ${className}`}
  >
    {icon ?? <SkillIcon name={text} size={13} />}
    <span>{text}</span>
  </span>
);
