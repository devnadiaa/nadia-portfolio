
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
                Have an idea, project, or opportunity in mind? I&apos;d love to
                hear about it and explore how we can turn it into a modern
                digital experience.
              </p>
            </div>

            <div className="flex flex-col justify-center gap-4">
              <a
                href="mailto:nadia36901haider@gmail.com"
                className="rounded-2xl border border-white/10 bg-white/5 px-6 py-5 transition hover:border-violet-400/50 hover:bg-white/10"
              >
                <p className="text-sm text-gray-400">Email</p>

                <p className="mt-1 text-base font-semibold text-white">
                  nadia36901haider@gmail.com
                </p>
              </a>

              <a
                href="https://github.com/devnadiaa"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-white/10 bg-white/5 px-6 py-5 transition hover:border-violet-400/50 hover:bg-white/10"
              >
                <p className="text-sm text-gray-400">GitHub</p>

                <p className="mt-1 text-base font-semibold text-white">
                  github.com/devnadiaa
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