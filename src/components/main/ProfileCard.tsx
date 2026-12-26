import type { IconType } from "react-icons";
import {
  LuExternalLink,
  LuFileText,
  LuMessageCircle
} from "react-icons/lu";
import { Link } from "react-router";
import { profileLinks } from "../../data/Profile";
import ProfilePic from "../secondry/ProfilePic";

export type ProfileLink = {
  label: string;
  href?: string;
  icon: IconType;
};

const OpentoInterShip = () => (
  <div className="flex w-fit items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
    <span className="size-2 animate-pulse rounded-full bg-emerald-500 dark:bg-emerald-400" />
    <p>Open to internships</p>
  </div>
);

const SocialLinks = () => {
  return (
    <ul className="flex w-full flex-col gap-2 text-left text-sm mt-2">
      {profileLinks.map(({label, href, icon: Icon}) => (
        <li key={label} className="min-w-0">
          {href ? (
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-(--muted) transition-colors hover:text-(--accent)"
            >
              <Icon className="size-4 shrink-0" />
              <span className="truncate">{label}</span>
            </a>
          ) : (
            <span className="flex items-center gap-2 text-(--muted)">
              <Icon className="size-4 shrink-0" />
              <span className="truncate">{label}</span>
            </span>
          )}
        </li>
      ))}
    </ul>
  );
};

const ProfileCard = () => {
  return (
    <div className="flex h-full flex-col items-center gap-3 bg-(--sidebar) px-5 py-3.5 text-center lg:overflow-y-auto ">
      <ProfilePic />

      <div className="w-full flex flex-col gap-1.5 justify-center  items-center">
        <div className="space-y-1 w-full  ">
          <h1 className="text-xl font-bold capitalize tracking-tight text-(--text)">
            avusala chetan
          </h1>
          <p className="text-sm text-(--muted)">@ a.chetan</p>
        </div>

        <p className="text-xs leading-relaxed text-(--muted) ">
          Final-year ECE <span className="text-(--text)">/</span> Full-Stack
          Developer
        </p>

        <OpentoInterShip />
      </div>

      <p className="w-full text-left text-sm text-(--muted) mt-2 ">
        Building full-stack web apps and open-source developer tools with React,
        Node.js, Express, TypeScript, MongoDB and Socket.IO.
      </p>

      <SocialLinks />

      <div className="mt-auto flex w-full flex-col gap-2 pt-2">
        <a
          href="/pdfs/Avusala_Chetan_Resume.pdf"
          target="_blank"
          rel="noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-(--accent) px-4 py-2 text-sm font-medium text-(--accent-fg) transition-opacity hover:opacity-90"
        >
          <LuFileText className="size-4" />
          View Resume
          <LuExternalLink className="size-3.5" />
        </a>
        <Link
          to="/ai"
          className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-(--border) px-4 py-2 text-sm font-medium text-(--text) transition-colors hover:border-(--muted) hover:bg-(--accent-soft)"
        >
          <LuMessageCircle className="size-4" />
          Ask Me Anything
        </Link>
      </div>
    </div>
  );
};

export default ProfileCard;
