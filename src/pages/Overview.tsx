import {Fragment} from "react";
import {GitHubCalendar} from "react-github-calendar";
import {LuExternalLink, LuGithub} from "react-icons/lu";
import {ProjectCard} from "../components/project/ProjectCard";
import Divider from "../components/secondry/Divider";
import Section from "../components/secondry/Section";
import {Tag} from "../components/secondry/Tag";
import {achievements} from "../data/achieviements";
import {currentProject} from "../data/currentProject";
import {projects} from "../data/projects";
import {techStack} from "../data/skills";
import {useTheme} from "../hooks/useTheme";

const overviewSkillGroups = [
  ...techStack.filter(
    (group) => group.heading === "Languages" || group.heading === "Frontend",
  ),
  {
    heading: "Backend & Tools",
    items: techStack
      .filter((group) => group.heading === "Backend" || group.heading === "Tools")
      .flatMap((group) => group.items),
  },
];

const Overview = () => {
  const {theme} = useTheme();

  const openSource = achievements.find(
    (group) => group.heading.toLowerCase() === "open source contributions",
  );

  const otherAchievements = achievements.filter(
    (group) => group.heading.toLowerCase() !== "open source contributions",
  );

  return (
    <div className="w-full">
      <Section className="px-5 py-6 lg:px-6">
        <h2 className="mb-2 text-lg font-semibold text-(--text)">Summary</h2>
        <p className="text-sm leading-6 text-(--muted)">
          Final-year ECE student building full-stack apps with React, Node.js,
          and MongoDB.
        </p>
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-(--text)">
          <li>Building full-stack apps</li>
          <li>Creating developer tools</li>
          <li>ECE &amp; embedded systems</li>
        </ul>
      </Section>

      <Divider />

      <Section className="px-5 py-6 lg:px-6">
        <h2 className="mb-3 text-lg font-semibold text-(--text)">
          Featured Projects
        </h2>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {projects
            .filter((project) =>
              ["watchly", "express-jetstart"].includes(project.id),
            )
            .map((project) => (
              <ProjectCard project={project} key={project.id} />
            ))}
        </div>
      </Section>

      {openSource && (
        <>
          <Divider />
          <Section id="open-source" className="px-5 py-6 lg:px-6">
            <h2 className="mb-3 text-lg font-semibold text-(--text)">
              Open Source &amp; Contributions
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {openSource.items.map((item) => (
                <a
                  key={item.id}
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-md border border-(--border) bg-(--card) p-3 transition-colors hover:border-(--muted)"
                >
                  <span className="grid size-8 shrink-0 place-items-center rounded-md border border-(--border) bg-(--accent-soft) text-(--text)">
                    <LuGithub className="size-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold text-(--text)">
                      {item.title}
                    </span>
                    <span className="block truncate text-xs text-(--muted)">
                      {item.description}
                    </span>
                  </span>
                  <LuExternalLink className="ml-auto size-4 shrink-0 text-(--muted)" />
                </a>
              ))}
            </div>
          </Section>
        </>
      )}

      <Divider />

      <Section className="px-5 py-6 lg:px-6">
        <h2 className="mb-3 text-lg font-semibold text-(--text)">Stack</h2>
        <div className="divide-y divide-(--border) border-y border-(--border)">
          {overviewSkillGroups.map((group, index) => (
            <div
              key={group.heading}
              className="flex flex-col py-3.5 sm:grid sm:grid-cols-[190px_minmax(0,1fr)] sm:items-start"
            >
              <div className="flex items-center gap-2.5 border-b border-dashed border-(--border) pb-2.5 sm:border-r sm:border-b-0 sm:py-0.5 sm:pr-4 sm:pb-0">
                <span className="font-mono text-xs text-(--muted)">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="text-sm font-medium text-(--text)">
                  {group.heading}
                </h3>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-2.5 sm:pt-0 sm:pl-4">
                {group.items.map((item) => (
                  <Tag key={item} text={item} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Divider />

      <Section className="px-5 py-6 lg:px-6">
        <h2 className="mb-3 text-lg font-semibold text-(--text)">
          Currently Building
        </h2>
        <h3 className="mb-1 font-medium text-(--text)">
          {currentProject.title}
        </h3>
        <p className="mb-3 text-sm leading-6 text-(--muted)">
          {currentProject.description}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {currentProject.tech.map((tech) => (
            <Tag key={tech} text={tech} />
          ))}
        </div>
      </Section>

      {otherAchievements.map((group) => (
        <Fragment key={group.heading}>
          <Divider />
          <Section className="px-5 py-6 lg:px-6">
            <h2 className="mb-3 text-lg font-semibold text-(--text)">
              {group.heading}
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {group.items.map((item) => (
                <div
                  key={item.id}
                  className="rounded-md border border-(--border) bg-(--card) p-3 transition-colors hover:border-(--muted)"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-semibold text-(--text)">
                      {item.title}
                    </h3>
                    {item.link && (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open ${item.title}`}
                        className="shrink-0 text-(--muted) transition-colors hover:text-(--text)"
                      >
                        <LuExternalLink className="size-4" />
                      </a>
                    )}
                  </div>
                  {item.date && (
                    <span className="font-mono text-xs text-(--muted)">
                      {item.date}
                    </span>
                  )}
                  <p className="mt-1 text-sm text-(--muted)">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </Section>
        </Fragment>
      ))}

      <Divider />

      <Section className="px-5 py-6 lg:px-6">
        <h2 className="mb-3 text-lg font-semibold text-(--text)">
          Coding Stats
        </h2>
        <div className="flex flex-col gap-4">
          <div className="w-full overflow-x-auto rounded-md border border-(--border) bg-(--card) p-3">
            <GitHubCalendar username="AvusalaChetan" colorScheme={theme} />
          </div>
          <img
            src={`https://streak-stats.demolab.com/?user=AvusalaChetan&theme=${theme}`}
            alt="GitHub streak"
            loading="lazy"
            className="w-full max-w-md"
          />
        </div>
      </Section>
    </div>
  );
};

export default Overview;
