const About = () => {
  const highlights = [
    {
      title: "Full Stack Development",
      description:
        "Building modern web applications with React, Next.js, TypeScript, APIs, and databases.",
    },
    {
      title: "Real-World Projects",
      description:
        "Turning practical ideas and real-world problems into useful, responsive, and deployed web applications.",
    },
    {
      title: "User-Focused Development",
      description:
        "Creating clean, responsive, accessible, and intuitive experiences with thoughtful design and functionality.",
    },
  ];

  return (
    <section id="about" className="bg-gray-50 py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-gradient-to-r from-violet-600 to-pink-500" />

              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-600">
                About Me
              </p>
            </div>

            <h2 className="max-w-xl text-4xl font-bold leading-tight tracking-tight text-gray-950 sm:text-5xl">
              Building with
              <span className="block bg-gradient-to-r from-violet-600 via-fuchsia-500 to-pink-500 bg-clip-text text-transparent">
                purpose & curiosity.
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
              I&apos;m Nadia Akter, a Full Stack Web Developer in training
              focused on building modern, responsive, and user-friendly web
              applications.
            </p>

            <p className="mt-5 max-w-xl leading-7 text-gray-500">
              I enjoy turning ideas and real-world problems into practical
              digital experiences using React, Next.js, TypeScript, and modern
              web technologies. I&apos;m continuously learning and improving
              through hands-on projects.
            </p>
          </div>

          <div className="space-y-4">
            {highlights.map((highlight, index) => (
              <div
                key={highlight.title}
                className="group rounded-3xl border border-gray-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-xl"
              >
                <div className="flex gap-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-violet-50 text-sm font-bold text-violet-600 transition duration-300 group-hover:bg-violet-600 group-hover:text-white">
                    0{index + 1}
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-gray-950">
                      {highlight.title}
                    </h3>

                    <p className="mt-2 max-w-xl text-sm leading-7 text-gray-500">
                      {highlight.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 rounded-3xl border border-gray-200 bg-white px-6 py-7 shadow-sm sm:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-violet-600">
                Current Focus
              </p>

              <p className="mt-2 text-lg font-semibold text-gray-950">
                Full Stack Web Development
              </p>
            </div>

            <a
              href="#projects"
              className="w-fit rounded-full bg-gray-950 px-6 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-violet-600"
            >
              Explore My Work
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
