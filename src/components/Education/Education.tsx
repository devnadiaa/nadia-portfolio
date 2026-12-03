const Education = () => {
  const education = [
    {
      degree: "Bachelor of Social Science (BSS)",
      subject: "Political Science",
      institution: "Chandina Redwan Ahmed College",
      affiliation: "National University",
      year: "2022",
      result: "GPA 3.03",
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      subject: "Science",
      institution: "Cumilla Cantonment College",
      affiliation: "",
      year: "2017",
      result: "GPA 3.58",
    },
    {
      degree: "Secondary School Certificate (SSC)",
      subject: "Science",
      institution: "Haiderabad Hazi EAB High School",
      affiliation: "",
      year: "2015",
      result: "GPA 5.00",
    },
  ];

  const technologies = [
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Node.js",
    "Express.js",
    "MongoDB",
    "REST APIs",
    "Git & GitHub",
    "Gemini AI",
  ];

  return (
    <section id="education" className="bg-gray-50 py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-gradient-to-r from-violet-600 to-pink-500" />

              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-600">
                Education
              </p>
            </div>

            <h2 className="max-w-lg text-4xl font-bold leading-tight tracking-tight text-gray-950 sm:text-5xl">
              Learning today,
              <span className="block bg-gradient-to-r from-violet-600 via-fuchsia-500 to-pink-500 bg-clip-text text-transparent">
                building tomorrow.
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-lg leading-8 text-gray-600">
              My academic background and ongoing web development training
              help me build a strong foundation for a career in software
              development.
            </p>

            <div className="mt-8 rounded-3xl border border-violet-100 bg-white p-7 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-wider text-violet-600">
                Current Learning
              </p>

              <h3 className="mt-3 text-xl font-bold text-gray-950">
                Full Stack Web Development
              </h3>

              <p className="mt-2 text-base font-medium text-gray-500">
                Programming Hero
              </p>

              <p className="mt-4 text-sm leading-7 text-gray-600">
                Building practical full-stack applications while strengthening
                my skills in frontend development, backend engineering,
                database management, authentication, and AI integration.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs font-medium text-gray-600"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-5">
            {education.map((item, index) => (
              <div
                key={item.degree}
                className="group rounded-3xl border border-gray-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-xl sm:p-8"
              >
                <div className="flex items-start gap-5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-violet-50 text-sm font-bold text-violet-600 transition duration-300 group-hover:bg-violet-600 group-hover:text-white">
                    0{index + 1}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-600">
                        {item.year}
                      </span>

                      <span className="text-sm font-semibold text-gray-500">
                        {item.result}
                      </span>
                    </div>

                    <h3 className="mt-4 text-xl font-bold leading-snug text-gray-950">
                      {item.degree}
                    </h3>

                    <p className="mt-2 text-sm font-semibold text-violet-600">
                      {item.subject}
                    </p>

                    <p className="mt-3 text-base font-medium text-gray-700">
                      {item.institution}
                    </p>

                    {item.affiliation && (
                      <p className="mt-1 text-sm text-gray-500">
                        {item.affiliation}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;