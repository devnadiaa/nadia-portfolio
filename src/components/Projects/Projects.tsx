import Image from "next/image";

const Projects = () => {
  const projects = [
    {
      title: "FixMate",
      description:
        "A full-stack repair service platform that connects customers with professional technicians. Customers can explore services, request bookings, track repair progress, and make secure online payments. Technicians can manage services and bookings, while administrators oversee platform activities. Includes an AI-powered assistant for user support.",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Better Auth",
        "JWT",
        "Stripe",
        "Google Gemini AI",
      ],
      type: "Full Stack Web Application",
      image: "/assets/fixmate.png",
      gradient: "from-blue-600 via-violet-500 to-indigo-500",
      liveLink: "https://fixmate-client-wheat.vercel.app/",
      githubLink: "https://github.com/devnadiaa/fixmate-client",
    },
    {
      title: "StudioSpace",
      description:
        "A creative studio booking platform that helps users explore studio spaces, discover available facilities, and manage studio bookings through an organized online experience.",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Node.js",
        "Express.js",
        "MongoDB",
      ],
      type: "Full Stack Web Application",
      image: "/assets/studio-space.png",
      gradient: "from-purple-600 via-fuchsia-500 to-pink-500",
      liveLink: "https://studiospace-client-chi.vercel.app/",
      githubLink: "https://github.com/devnadiaa/studiospace-client",
    },
    {
      title: "Bazar Dor",
      description:
        "A Bangla product price tracking platform that helps users explore daily prices of essential goods across different markets.",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Better Auth",
      ],
      type: "Full Stack Web Application",
      image: "/assets/bazar-dor.png",
      gradient: "from-emerald-600 via-green-500 to-teal-500",
      liveLink: "https://bazar-dor-ten-kappa.vercel.app/",
      githubLink: "https://github.com/devnadiaa/bazar-dor",
    },
    {
      title: "FitLog",
      description:
        "A workout planning and tracking platform designed to help users explore workouts, save exercises, and organize their fitness plans.",
      technologies: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "React Toastify",
      ],
      type: "Web Application",
      image: "/assets/fit-log.png",
      gradient: "from-violet-600 via-fuchsia-500 to-pink-500",
      liveLink: "https://fit-log-inky.vercel.app/",
      githubLink: "https://github.com/devnadiaa/fit-log",
    },
    {
      title: "DevStack",
      description:
        "A technology discovery platform where developers can explore useful technologies, build their own stack, and manage selected tools.",
      technologies: [
        "React",
        "TypeScript",
        "Tailwind CSS",
        "React Toastify",
      ],
      type: "Frontend Web Application",
      image: "/assets/dev-stack.png",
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
            A selection of practical web applications demonstrating my skills
            in modern frontend development, APIs, and authentication.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className={`group overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-2xl ${
                index === 0 ? "md:col-span-2" : ""
              }`}
            >
              <div
                className={`relative h-56 overflow-hidden bg-gradient-to-br sm:h-64 ${project.gradient}`}
              >
                <Image
                  src={project.image}
                  alt={`${project.title} application screenshot`}
                  fill
                  sizes={
                    index === 0
                      ? "(max-width: 768px) 100vw, 1200px"
                      : "(max-width: 768px) 100vw, 600px"
                  }
                  className="object-cover object-top transition duration-500 group-hover:scale-[1.02]"
                />
              </div>

              <div className="p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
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
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;