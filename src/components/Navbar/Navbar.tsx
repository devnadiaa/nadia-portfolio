"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", href: "/#home" },
    { name: "About", href: "/#about" },
    { name: "Skills", href: "/#skills" },
    { name: "Projects", href: "/#projects" },
    { name: "Education", href: "/#education" },
    { name: "Experience", href: "/#experience" },
    { name: "Resume", href: "/#resume" },
    { name: "Contact", href: "/#contact" },
  ];

  const handleNavigation = () => {
    setIsOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200/80 bg-white/85 backdrop-blur-xl">
      <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-6 lg:px-8">
        <Link
          href="/#home"
          onClick={handleNavigation}
          className="group flex items-center gap-1 text-xl font-bold tracking-tight text-gray-950"
        >
          Nadia
          <span className="bg-gradient-to-r from-violet-600 via-fuchsia-500 to-pink-500 bg-clip-text text-transparent transition duration-300 group-hover:from-pink-500 group-hover:to-violet-600">
            .
          </span>
        </Link>

        <div className="hidden items-center gap-1 rounded-full border border-gray-200 bg-gray-50/80 p-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`rounded-full px-3 py-2 text-sm font-medium transition duration-300 hover:bg-white hover:text-violet-600 hover:shadow-sm ${
                link.name === "Projects" && pathname === "/projects"
                  ? "bg-white text-violet-600 shadow-sm"
                  : "text-gray-600"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <Link
          href="/#contact"
          className="hidden rounded-full bg-gray-950 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:bg-violet-600 hover:shadow-lg hover:shadow-violet-200 md:block"
        >
          Let&apos;s Talk
        </Link>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-gray-50 transition hover:border-violet-300 hover:bg-violet-50 md:hidden"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          <div className="flex flex-col gap-1.5">
            <span className="h-0.5 w-5 bg-gray-900" />
            <span className="h-0.5 w-5 bg-gray-900" />
            <span className="h-0.5 w-5 bg-gray-900" />
          </div>
        </button>
      </nav>

      {isOpen && (
        <div className="border-t border-gray-200/80 bg-white px-6 py-5 shadow-lg md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={handleNavigation}
                className="rounded-xl px-4 py-3 text-sm font-medium text-gray-700 transition hover:bg-violet-50 hover:text-violet-600"
              >
                {link.name}
              </Link>
            ))}

            <Link
              href="/#contact"
              onClick={handleNavigation}
              className="mt-3 rounded-xl bg-gray-950 px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-violet-600"
            >
              Let&apos;s Talk
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;