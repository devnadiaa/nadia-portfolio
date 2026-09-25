const Projects = () => {
  const projects = [
    {
      title: "FitLog",
      description:
        "A modern workout planning and tracking platform designed to help users discover workouts, save exercises, and organize their fitness plans.",
      technologies: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "React Toastify",
      ],
      type: "Full Stack Web Application",
      gradient: "from-violet-600 via-fuchsia-500 to-pink-500",
      liveLink: "https://fit-log-inky.vercel.app/",
      githubLink: "https://github.com/devnadiaa/fit-log",
    },
    {
      title: "DevStack",
      description:
        "A modern technology discovery platform where developers can explore useful technologies, build their own stack, and manage selected tools.",
      technologies: [
        "React",
        "TypeScript",
        "Tailwind CSS",
        "React Toastify",
      ],
      type: "Frontend Web Application",
      gradient: "from-blue-600 via-violet-500 to-fuchsia-500",
      liveLink: "https://keen-seahorse-77bc45.netlify.app/",
      githubLink: "https://github.com/devnadiaa/dev-stack",
    },
  ];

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
            A selection of web applications I&apos;ve built while exploring
            modern technologies and solving real-world problems.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div
                className={`flex h-56 items-center justify-center bg-gradient-to-br ${project.gradient}`}
              >
                <div className="text-center">
                  <p className="text-5xl font-bold text-white">
                    {project.title}
                  </p>

                  <p className="mt-2 text-sm font-medium text-white/80">
                    {project.type}
                  </p>
                </div>
              </div>

              <div className="p-8">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-2xl font-bold text-gray-950">
                    {project.title}
                  </h3>

                  <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-600">
                    {project.type}
                  </span>
                </div>

                <p className="mt-5 leading-7 text-gray-600">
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
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;