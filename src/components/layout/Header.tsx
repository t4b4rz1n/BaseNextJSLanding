"use client";

import Link from "next/link";
import { SimpleThemeToggle } from "@/components/ui/ThemeToggle";
import { useState } from "react";

interface NavItem {
  label: string;
  href: string;
}

interface HeaderProps {
  logo?: string;
  navItems?: NavItem[];
}

const defaultNavItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Features", href: "#features" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function Header({
  logo = "Logo",
  navItems = defaultNavItems,
}: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-base-200 bg-base-100/80 backdrop-blur-md">
      <div className="navbar container mx-auto">
        {/* Mobile menu button */}
        <div className="navbar-start">
          <div className="lg:hidden">
            <button
              className="btn btn-ghost btn-square"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                className="inline-block h-6 w-6 stroke-current"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d={
                    isMenuOpen
                      ? "M6 18L18 6M6 6l12 12"
                      : "M4 6h16M4 12h16M4 18h16"
                  }
                />
              </svg>
            </button>
          </div>

          <Link href="/" className="btn btn-ghost text-xl font-bold">
            {logo}
          </Link>
        </div>

        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal gap-1 px-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded-lg transition-colors hover:bg-base-200"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="navbar-end flex items-center gap-2">
          <SimpleThemeToggle />
          <Link
            href="#contact"
            className="btn btn-primary hidden sm:inline-flex"
          >
            Get Started
          </Link>
        </div>
      </div>

      {isMenuOpen && (
        <div className="absolute left-0 top-full w-full bg-base-100 shadow-lg lg:hidden">
          <ul className="menu w-full p-4">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="py-3"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="mt-2">
              <Link
                href="#contact"
                className="btn btn-primary w-full"
                onClick={() => setIsMenuOpen(false)}
              >
                Get Started
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
