const Footer = () => {
  return (
    <footer className="border-t border-gray-200 bg-gray-50">
      <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <a
              href="#home"
              className="text-xl font-bold tracking-tight text-gray-950"
            >
              Nadia<span className="text-violet-600">.</span>
            </a>

            <p className="mt-2 max-w-md text-sm leading-6 text-gray-500">
              AI-Driven Full Stack Web Engineer building modern and
              user-focused digital experiences.
            </p>
          </div>

          <div className="flex flex-wrap gap-6">
            <a
              href="#about"
              className="text-sm font-medium text-gray-600 transition hover:text-violet-600"
            >
              About
            </a>

            <a
              href="#skills"
              className="text-sm font-medium text-gray-600 transition hover:text-violet-600"
            >
              Skills
            </a>

            <a
              href="#projects"
              className="text-sm font-medium text-gray-600 transition hover:text-violet-600"
            >
              Projects
            </a>

            <a
              href="#contact"
              className="text-sm font-medium text-gray-600 transition hover:text-violet-600"
            >
              Contact
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-200 pt-6 text-center">
          <p className="text-sm text-gray-500">
            © 2026 Nadia Akter. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;