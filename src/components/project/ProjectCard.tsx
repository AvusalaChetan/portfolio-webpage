import {useState} from "react";
import {LuExternalLink, LuGithub} from "react-icons/lu";
import type {ProjectCardData} from "../../types";
import {Tag} from "../secondry/Tag";
import {Terminal} from "../../shared/ui/components/Icons";

export const ProjectCard = ({project}: {project: ProjectCardData}) => {
  const {title, description, image, tech, liveUrl, githubUrl} = project;
  const [imgError, setImgError] = useState(false);

  return (
    <article className="flex h-full flex-col gap-3 rounded-md border border-(--border) bg-(--card) p-4 transition-colors hover:border-(--muted)">
      <div className="flex items-center gap-3">
        {image && !imgError ? (
          <img
            src={image}
            alt=""
            loading="lazy"
            onError={() => setImgError(true)}
            className="size-10 shrink-0 rounded-md border border-(--border) object-cover"
          />
        ) : (
          <Terminal />
        )}
        <div className="min-w-0">
          <h3 className="truncate text-base font-semibold text-(--text)">
            {title}
          </h3>
        </div>
      </div>
      <p className="text-sm leading-5 text-(--muted)">{description}</p>

      <div className="flex flex-wrap gap-1.5">
        {tech?.slice(0, 5).map((t) => (
          <Tag key={t} text={t} />
        ))}
      </div>

      {(liveUrl || githubUrl) && (
        <div className="mt-auto flex items-center gap-4 border-t border-(--border) pt-3 text-sm">
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-(--muted) transition-colors hover:text-(--text)"
            >
              {liveUrl.includes("npmjs.com") ? "npm package" : "Live demo"}
              <LuExternalLink className="size-3.5" />
            </a>
          )}
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${title} GitHub repository`}
              className="inline-flex items-center gap-1.5 text-(--muted) transition-colors hover:text-(--text)"
            >
              <LuGithub className="size-4" />
              GitHub
            </a>
          )}
        </div>
      )}
    </article>
  );
};
