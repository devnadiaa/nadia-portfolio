const Experience = () => {
  const experiences = [
    {
      number: "01",
      title: "Full Stack Web Development",
      type: "Hands-on Project Experience",
      description:
        "Developing web applications using Next.js, React, TypeScript, and Tailwind CSS while learning to structure components and build responsive user interfaces.",
      technologies: ["Next.js", "React", "TypeScript"],
    },
    {
      number: "02",
      title: "Bazar Dor",
      type: "Full Stack Project",
      description:
        "Building a Bangla product price tracking platform that helps users explore essential product prices across different markets.",
      technologies: ["Next.js", "MongoDB", "Better Auth"],
    },
    {
      number: "03",
      title: "FitLog",
      type: "Web Application Project",
      description:
        "Developing a fitness-focused web application as part of my practical experience with modern React and Next.js development.",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    },
    {
      number: "04",
      title: "DevStack",
      type: "Frontend Project",
      description:
        "Creating a developer resource platform using reusable React components and a responsive interface.",
      technologies: ["React", "TypeScript", "Tailwind CSS"],
    },
  ];

  return (
    <section id="experience" className="bg-gray-950 py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-violet-400">
              Experience
            </p>

            <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Learning by building,
              <span className="block bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
                growing through projects.
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-base leading-8 text-gray-400">
              I am developing my skills through hands-on projects and
              continuous learning. Each project helps me improve my
              problem-solving, coding, and modern web development skills.
            </p>

            <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-6">
              <p className="text-sm font-semibold text-violet-400">
                Current Role
              </p>

              <h3 className="mt-2 text-lg font-bold text-white">
                Full Stack Web Developer in Training
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-400">
                Focused on practical development, building portfolio
                projects, and strengthening my technical foundation.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {experiences.map((experience) => (
              <div
                key={experience.number}
                className="rounded-3xl border border-white/10 bg-white/5 p-7 transition duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:bg-white/10 sm:p-8"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <span className="text-sm font-semibold text-violet-400">
                      {experience.number}
                    </span>

                    <h3 className="mt-3 text-xl font-bold text-white">
                      {experience.title}
                    </h3>
                  </div>

                  <span className="w-fit rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-gray-300">
                    {experience.type}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-7 text-gray-400">
                  {experience.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {experience.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-white/10 bg-gray-900 px-3 py-1.5 text-xs font-medium text-gray-300"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
