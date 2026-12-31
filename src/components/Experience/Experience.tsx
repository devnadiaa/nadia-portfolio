import Link from "next/link";

const Experience = () => {
  const experiences = [
    {
      number: "01",
      title: "LifeDrop",
      type: "Blood Donation Management Platform",
      description:
        "Developed a full-stack blood donation platform with role-based dashboards for donors, volunteers, and administrators. Features include donation request management, donor search, funding through Stripe, payment receipts, and an AI-powered chatbot supporting English and Bangla.",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Better Auth",
        "Stripe",
        "Gemini AI",
      ],
    },
    {
      number: "02",
      title: "FixMate",
      type: "Full Stack Service Marketplace",
      description:
        "Built a full-stack service marketplace where customers can discover and book services, technicians can manage bookings, and administrators can oversee platform operations. Integrated secure authentication, JWT authorization, Stripe payments, and an AI-powered assistant.",
      technologies: [
        "Next.js",
        "Express.js",
        "MongoDB",
        "Better Auth",
        "JWT",
        "Stripe",
        "Gemini AI",
      ],
    },
    {
      number: "03",
      title: "StudioSpace",
      type: "Full Stack Web Application",
      description:
        "A creative studio booking platform that helps users explore studio spaces, discover available facilities, and manage studio bookings through an organized online experience.",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Node.js",
        "Express.js",
        "MongoDB",
      ],
    },
    {
      number: "04",
      title: "SpotterRoute",
      type: "Weather-Aware Truck Routing",
      description:
        "Built a weather-aware truck routing application that helps users explore routes using weather conditions, truck load weight, and travel information. Includes map-based route visualization, checkpoints, weather forecasts, and route risk insights.",
      technologies: [
        "React",
        "TypeScript",
        "Vite",
        "Tailwind CSS",
        "Python",
        "Django",
        "Django REST Framework",
        "TomTom API",
        "Open-Meteo API",
        "Leaflet",
      ],
    },
    {
      number: "05",
      title: "Full Stack Web Development",
      type: "Hands-on Project Experience",
      description:
        "Developing web applications using Next.js, React, TypeScript, and Tailwind CSS while learning to structure components and build responsive user interfaces.",
      technologies: ["Next.js", "React", "TypeScript"],
    },
    {
      number: "06",
      title: "Bazar Dor",
      type: "Full Stack Project",
      description:
        "Building a Bangla product price tracking platform that helps users explore essential product prices across different markets.",
      technologies: ["Next.js", "MongoDB", "Better Auth"],
    },
    {
      number: "07",
      title: "FitLog",
      type: "Web Application Project",
      description:
        "Developing a fitness-focused web application as part of my practical experience with modern React and Next.js development.",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    },
    {
      number: "08",
      title: "DevStack",
      type: "Frontend Project",
      description:
        "Creating a developer resource platform using reusable React components and a responsive interface.",
      technologies: ["React", "TypeScript", "Tailwind CSS"],
    },
  ];

  const visibleExperiences = experiences.slice(0, 4);

  return (
    <section id="experience" className="relative overflow-hidden bg-gray-950 py-24">
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-violet-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-fuchsia-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-16 max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-violet-400">
            Experience & Journey
          </p>

          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Learning by building,
            <span className="mt-2 block bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
              growing through projects.
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-8 text-gray-400">
            I am developing my skills through hands-on projects and
            continuous learning. Each project helps me improve my
            problem-solving, coding, and modern web development skills.
          </p>
        </div>

        <div className="mb-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-violet-400/20 bg-gradient-to-br from-violet-500/10 to-transparent p-6">
            <p className="text-sm font-medium text-violet-300">
              Current Role
            </p>
            <h3 className="mt-3 text-xl font-bold text-white">
              Full Stack Web Developer
            </h3>
            <p className="mt-1 text-sm text-gray-400">In Training</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <p className="text-sm font-medium text-gray-400">
              Featured Projects
            </p>
            <h3 className="mt-3 text-3xl font-bold text-white">08</h3>
            <p className="mt-1 text-sm text-gray-400">
              Hands-on development projects
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:col-span-2 lg:col-span-1">
            <p className="text-sm font-medium text-gray-400">
              Core Focus
            </p>
            <h3 className="mt-3 text-xl font-bold text-white">
              Full Stack Development
            </h3>
            <p className="mt-1 text-sm text-gray-400">
              Frontend, Backend & Database
            </p>
          </div>
        </div>

        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="text-2xl font-bold text-white">
            Project Experience
          </h3>
          <span className="text-sm text-gray-500">
            My learning journey through practical projects
          </span>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {visibleExperiences.map((experience) => (
            <div
              key={experience.number}
              className="group rounded-3xl border border-white/10 bg-white/[0.04] p-7 transition duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:bg-white/[0.07] sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-sm font-bold tracking-widest text-violet-400">
                    {experience.number}
                  </span>

                  <h3 className="mt-3 text-xl font-bold text-white transition group-hover:text-violet-300 sm:text-2xl">
                    {experience.title}
                  </h3>
                </div>

                <span className="rounded-full border border-violet-400/20 bg-violet-400/10 px-3 py-1.5 text-xs font-medium text-violet-300">
                  {experience.type}
                </span>
              </div>

              <p className="mt-5 text-sm leading-7 text-gray-400">
                {experience.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {experience.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full border border-white/10 bg-gray-900/80 px-3 py-1.5 text-xs font-medium text-gray-300 transition group-hover:border-violet-400/20"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/experience"
            className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-8 py-3.5 text-sm font-semibold text-violet-300 transition duration-300 hover:-translate-y-1 hover:border-violet-400 hover:bg-violet-500/20"
          >
            See More
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Experience;