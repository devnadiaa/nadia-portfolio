import Image from "next/image";
import type { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
};

const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <article className="group overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
      <div
        className={`relative h-56 overflow-hidden bg-gradient-to-br sm:h-64 ${project.gradient}`}
      >
        <Image
          src={project.image}
          alt={`${project.title} application screenshot`}
          fill
          sizes="(max-width: 768px) 100vw, 600px"
          className="object-cover object-top transition duration-500 group-hover:scale-[1.03]"
        />
      </div>

      <div className="p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-2xl font-bold text-gray-950">
            {project.title}
          </h3>

          <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-600">
            {project.type}
          </span>
        </div>

        <p className="mt-4 leading-7 text-gray-600">
          {project.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs font-medium text-gray-600"
            >
              {technology}
            </span>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={project.liveLink}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-gray-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-600"
          >
            Live Demo
          </a>

          <a
            href={project.githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-800 transition hover:border-violet-600 hover:text-violet-600"
          >
            Client GitHub
          </a>

          {project.serverGithubLink && (
            <a
              href={project.serverGithubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-800 transition hover:border-violet-600 hover:text-violet-600"
            >
              Server GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;