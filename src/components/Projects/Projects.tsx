import Link from "next/link";
import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";

const Projects = () => {
  const featuredProjects = projects.slice(0, 3);

  return (
    <section id="projects" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-violet-600">
            Selected Work
          </p>

          <h2 className="text-4xl font-bold tracking-tight text-gray-950 sm:text-5xl">
            Projects I&apos;ve built
          </h2>

          <p className="mt-5 text-lg leading-8 text-gray-600">
            A selection of practical web applications demonstrating my skills
            in modern frontend development, APIs, and authentication.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>

        <div className="mt-14 text-center">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-full bg-gray-950 px-8 py-3.5 text-sm font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-violet-600 hover:shadow-violet-200"
          >
            View All Projects
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Projects;