const Skills = () => {
  const skills = [
    {
      category: "Frontend",
      description: "Building modern, responsive, and user-friendly interfaces.",
      technologies: [
        "html",
        "css",
        "js",
        "ts",
        "react",
        "nextjs",
        "tailwind",
      ],
    },
    {
      category: "Backend",
      description: "Building APIs and server-side functionality for web applications.",
      technologies: ["nodejs", "express"],
    },
    {
      category: "Database",
      description: "Working with databases to manage and organize application data.",
      technologies: ["mongodb"],
    },
    {
      category: "Authentication",
      description: "Implementing secure authentication and access control.",
      technologies: ["Better Auth", "JWT"],
    },
    {
      category: "Payments & AI",
      description: "Integrating online payments and AI-powered application features.",
      technologies: ["Stripe", "Google Gemini AI"],
    },
    {
      category: "Tools & Deployment",
      description: "Managing code, collaboration, and deploying web applications.",
      technologies: ["git", "github", "vercel", "netlify"],
    },
  ];

  const specialIcons = {
    Stripe: "https://cdn.simpleicons.org/stripe/635BFF",
    "Google Gemini AI": "https://cdn.simpleicons.org/googlegemini/8E75B2",
  };

  return (
    <section id="skills" className="bg-gray-50 py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-violet-600">
            Skills & Tech Stack
          </p>

          <h2 className="text-4xl font-bold tracking-tight text-gray-950 sm:text-5xl">
            My technical toolkit
          </h2>

          <p className="mt-5 text-lg leading-8 text-gray-600">
            Technologies and tools I use to build modern, responsive, and
            user-focused web applications.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {skills.map((skill) => (
            <div
              key={skill.category}
              className="rounded-3xl border border-gray-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-xl"
            >
              <h3 className="text-xl font-bold text-gray-950">
                {skill.category}
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                {skill.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                {skill.technologies.map((technology) => {
                  const iconUrl = specialIcons[technology];

                  const hasIcon = [
                    "Better Auth",
                    "JWT",
                  ].includes(technology) === false;

                  return (
                    <div
                      key={technology}
                      className="flex items-center gap-2 rounded-2xl border border-gray-200 bg-gray-50 p-3 transition duration-300 hover:-translate-y-1 hover:border-violet-300 hover:bg-white"
                    >
                      {hasIcon ? (
                        <img
                          src={
                            iconUrl ||
                            `https://skillicons.dev/icons?i=${technology}`
                          }
                          alt={technology}
                          className="h-10 w-10 object-contain"
                        />
                      ) : (
                        <span className="px-2 py-2 text-sm font-semibold text-violet-700">
                          {technology}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;