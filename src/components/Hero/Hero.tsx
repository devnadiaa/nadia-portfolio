import Image from "next/image";

const Hero = () => {
  return (
    <section id="home" className="relative overflow-hidden bg-white">
      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-violet-100/60 blur-3xl" />

      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-pink-100/50 blur-3xl" />

      <div className="relative mx-auto grid min-h-[calc(100vh-73px)] max-w-7xl items-center gap-14 px-6 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
        <div>
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-violet-600">
            AI-Driven Full Stack Web Engineer
          </p>

          <h1 className="max-w-4xl text-5xl font-bold leading-[1.08] tracking-tight text-gray-950 sm:text-6xl lg:text-7xl">
            Building modern
            <span className="block bg-gradient-to-r from-violet-600 via-fuchsia-500 to-pink-500 bg-clip-text text-transparent">
              digital experiences.
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-gray-600 sm:text-xl">
            I build modern, responsive, and user-focused web applications
            using modern frontend, backend, and AI-driven technologies.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-full bg-gray-950 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-gray-200 transition duration-300 hover:-translate-y-1 hover:bg-violet-600"
            >
              View My Work
            </a>

            <a
              href="#contact"
              className="rounded-full border border-gray-300 bg-white px-7 py-3.5 text-sm font-semibold text-gray-800 transition duration-300 hover:-translate-y-1 hover:border-violet-500 hover:text-violet-600"
            >
              Let&apos;s Connect
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-6 text-sm font-medium text-gray-500">
            <a
              href="https://github.com/devnadiaa"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-violet-600"
            >
              GitHub
            </a>

            <span className="h-1 w-1 rounded-full bg-gray-300" />

            <a
              href="mailto:nadia36901haider@gmail.com"
              className="transition hover:text-violet-600"
            >
              Email
            </a>

            <span className="h-1 w-1 rounded-full bg-gray-300" />

            <a
              href="#skills"
              className="transition hover:text-violet-600"
            >
              Tech Stack
            </a>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <div className="relative h-[420px] w-[360px] sm:h-[480px] sm:w-[400px]">
            <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-violet-600 via-fuchsia-500 to-pink-500 p-1 shadow-2xl shadow-violet-200">
              <div className="relative h-full w-full overflow-hidden rounded-[2.8rem] bg-gray-50">
                <Image
                  src="/assets/profile.png"
                  alt="Nadia Akter"
                  fill
                  priority
                  sizes="(max-width: 640px) 360px, 400px"
                  className="object-cover object-[center_40%] scale-[1.03]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;