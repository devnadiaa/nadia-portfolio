const Education = () => {
  return (
    <section id="education" className="bg-gray-50 py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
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
              Continuously developing my skills through hands-on learning,
              real-world projects, and modern web development technologies.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -left-3 top-8 h-20 w-1 rounded-full bg-gradient-to-b from-violet-600 via-fuchsia-500 to-pink-500" />

            <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-10">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wider text-violet-600">
                    Professional Development
                  </p>

                  <h3 className="mt-3 text-2xl font-bold text-gray-950">
                    AI-Driven Full Stack Web Engineer
                  </h3>

                  <p className="mt-2 text-base font-medium text-gray-500">
                    Programming Hero
                  </p>
                </div>

                <span className="w-fit rounded-full bg-violet-50 px-4 py-2 text-xs font-semibold text-violet-600">
                  Current Learning
                </span>
              </div>

              <div className="my-7 h-px bg-gray-100" />

              <p className="leading-7 text-gray-600">
                Focused on modern frontend and backend development, TypeScript,
                Next.js, databases, APIs, and AI-driven web application
                development.
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {[
                  "React",
                  "Next.js",
                  "TypeScript",
                  "Node.js",
                  "MongoDB",
                  "AI",
                ].map((technology) => (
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
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-3">
          <div className="group rounded-3xl border border-gray-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-xl">
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-violet-50 text-sm font-bold text-violet-600 transition duration-300 group-hover:bg-violet-600 group-hover:text-white">
                01
              </span>

              <span className="h-2 w-2 rounded-full bg-gradient-to-r from-violet-600 to-pink-500" />
            </div>

            <h3 className="mt-6 text-xl font-bold text-gray-950">
              Learn
            </h3>

            <p className="mt-3 text-sm leading-7 text-gray-500">
              Building strong foundations in modern web technologies through
              continuous learning.
            </p>
          </div>

          <div className="group rounded-3xl border border-gray-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-fuchsia-200 hover:shadow-xl">
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-fuchsia-50 text-sm font-bold text-fuchsia-600 transition duration-300 group-hover:bg-fuchsia-600 group-hover:text-white">
                02
              </span>

              <span className="h-2 w-2 rounded-full bg-gradient-to-r from-fuchsia-500 to-pink-500" />
            </div>

            <h3 className="mt-6 text-xl font-bold text-gray-950">
              Build
            </h3>

            <p className="mt-3 text-sm leading-7 text-gray-500">
              Turning knowledge into practical projects and meaningful digital
              experiences.
            </p>
          </div>

          <div className="group rounded-3xl border border-gray-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-pink-200 hover:shadow-xl">
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-pink-50 text-sm font-bold text-pink-600 transition duration-300 group-hover:bg-pink-500 group-hover:text-white">
                03
              </span>

              <span className="h-2 w-2 rounded-full bg-gradient-to-r from-pink-500 to-violet-500" />
            </div>

            <h3 className="mt-6 text-xl font-bold text-gray-950">
              Grow
            </h3>

            <p className="mt-3 text-sm leading-7 text-gray-500">
              Exploring better technologies, development practices, and
              AI-driven solutions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;