const Contact = () => {
  return (
    <section id="contact" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2rem] bg-gray-950">
          <div className="grid gap-12 px-8 py-12 sm:px-12 lg:grid-cols-2 lg:px-16 lg:py-16">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-violet-400">
                Get In Touch
              </p>

              <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Let&apos;s build something
                <span className="block bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
                  meaningful together.
                </span>
              </h2>

              <p className="mt-6 max-w-xl text-base leading-8 text-gray-400">
                I&apos;m a Full Stack Web Developer in Training who enjoys
                building modern, responsive web applications. If you have a
                project, collaboration idea, or junior developer opportunity,
                feel free to connect with me.
              </p>

              <p className="mt-6 text-sm font-medium text-gray-300">
                Open to learning, collaboration, and new opportunities.
              </p>
            </div>

            <div className="flex flex-col justify-center gap-4">
              <a
                href="mailto:nadia36901haider@gmail.com"
                className="group rounded-2xl border border-white/10 bg-white/5 px-6 py-5 transition hover:border-violet-400/50 hover:bg-white/10"
              >
                <p className="text-sm text-gray-400">Email</p>
                <p className="mt-1 break-words text-base font-semibold text-white transition group-hover:text-violet-300">
                  nadia36901haider@gmail.com
                </p>
                <p className="mt-2 text-sm text-gray-500">
                  Send me an email →
                </p>
              </a>

              <a
                href="https://github.com/devnadiaa"
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl border border-white/10 bg-white/5 px-6 py-5 transition hover:border-violet-400/50 hover:bg-white/10"
              >
                <p className="text-sm text-gray-400">GitHub</p>
                <p className="mt-1 text-base font-semibold text-white transition group-hover:text-violet-300">
                  github.com/devnadiaa
                </p>
                <p className="mt-2 text-sm text-gray-500">
                  Explore my projects →
                </p>
              </a>

              <a
                href="https://www.linkedin.com/in/nadia-akter-662992442/"
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl border border-white/10 bg-white/5 px-6 py-5 transition hover:border-violet-400/50 hover:bg-white/10"
              >
                <p className="text-sm text-gray-400">LinkedIn</p>
                <p className="mt-1 break-words text-base font-semibold text-white transition group-hover:text-violet-300">
                  Connect with me on LinkedIn
                </p>
                <p className="mt-2 text-sm text-gray-500">
                  Let&apos;s connect professionally →
                </p>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
