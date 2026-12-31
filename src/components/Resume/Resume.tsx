const Resume = () => {
  return (
    <section id="resume" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] border border-gray-200 bg-gray-50 px-8 py-12 sm:px-12 sm:py-16 lg:px-16">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-violet-200/40 blur-3xl" />

          <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-pink-200/40 blur-3xl" />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-violet-600">
                Resume / CV
              </p>

              <h2 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight text-gray-950 sm:text-5xl">
                A closer look at my
                <span className="block bg-gradient-to-r from-violet-600 via-fuchsia-500 to-pink-500 bg-clip-text text-transparent">
                  skills and journey.
                </span>
              </h2>

              <p className="mt-6 max-w-2xl text-base leading-8 text-gray-600">
                Explore my educational background, technical skills,
                development projects, and professional goals in my resume.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="https://drive.google.com/file/d/1JazBIpBXhSj9eDo09wjoIaPqYHL5A0ET/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-xl bg-gray-950 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-violet-700"
                >
                  View Resume
                  <span className="ml-2" aria-hidden="true">
                    ↗
                  </span>
                </a>

                <a
                  href="https://drive.google.com/uc?export=download&id=1JazBIpBXhSj9eDo09wjoIaPqYHL5A0ET"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-xl border border-gray-300 bg-white px-6 py-3.5 text-sm font-semibold text-gray-800 transition hover:border-violet-300 hover:bg-violet-50"
                >
                  Download CV
                  <span className="ml-2" aria-hidden="true">
                    ↓
                  </span>
                </a>
              </div>
            </div>

            <div className="mx-auto flex h-48 w-48 items-center justify-center rounded-[2rem] border border-violet-100 bg-white shadow-xl shadow-violet-100/50 sm:h-56 sm:w-56">
              <div className="text-center">
                <div className="mx-auto flex h-20 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 via-fuchsia-500 to-pink-500 text-3xl font-bold text-white shadow-lg">
                  CV
                </div>

                <p className="mt-4 text-sm font-bold text-gray-950">
                  Nadia Akter
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  Full Stack Web Developer in Training
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;