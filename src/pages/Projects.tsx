import {ProjectCard} from "../components/project/ProjectCard";
import {projects} from "../data/projects";
import type {Project} from "../types";

const Projects = () => {
  return (
    <div className="px-5 py-6 lg:px-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((p: Project) => {
          return <ProjectCard project={p} key={p.title} />;
        })}
      </div>
    </div>
  );
};

export default Projects;
