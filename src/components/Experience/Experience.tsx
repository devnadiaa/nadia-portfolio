const Experience = () => {
  const services = [
    {
      number: "01",
      title: "Full Stack Web Applications",
      description:
        "Building complete web applications with modern frontend, backend, database, and API technologies.",
    },
    {
      number: "02",
      title: "AI-Powered Solutions",
      description:
        "Exploring AI-driven features that make web applications smarter, more useful, and more efficient.",
    },
    {
      number: "03",
      title: "Responsive User Interfaces",
      description:
        "Creating clean, accessible, and responsive interfaces that work smoothly across different devices.",
    },
    {
      number: "04",
      title: "Modern Web Experiences",
      description:
        "Turning ideas into practical digital products with a focus on performance, usability, and modern design.",
    },
  ];

  return (
    <section id="experience" className="bg-gray-950 py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-violet-400">
              What I Build
            </p>

            <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Building with purpose,
              <span className="block bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
                technology & creativity.
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-base leading-8 text-gray-400">
              I focus on building modern digital products that combine clean
              interfaces, reliable technology, and thoughtful user experiences.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {services.map((service) => (
              <div
                key={service.number}
                className="rounded-3xl border border-white/10 bg-white/5 p-7 transition duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:bg-white/10"
              >
                <span className="text-sm font-semibold text-violet-400">
                  {service.number}
                </span>

                <h3 className="mt-5 text-xl font-bold text-white">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-400">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;