import React, { useContext, useState } from "react";
import { NavLink } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi";
import { FiMoon, FiSun } from "react-icons/fi";
import { ThemeContext } from "../context/themeContext";

const navItems = [
  { name: "Home", to: "/" },
  { name: "About", to: "/about" },
  { name: "Experience", to: "/#experience" },
  { name: "Skills", to: "/skills" },
  { name: "Projects", to: "/projects" },
  { name: "Contact", to: "/contact" },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const themeContext = useContext(ThemeContext);

  if (!themeContext) {
    throw new Error("Navbar must be rendered within a ThemeProvider");
  }

  const { theme, toggleTheme } = themeContext;

  return (
    <header className="site-header fixed inset-x-0 top-0 z-50">
      <nav className="mx-auto flex h-[68px] max-w-6xl items-center justify-between gap-5 px-5 md:px-8">
        <NavLink
          to="/"
          className="shrink-0 text-[15px] font-semibold tracking-tight text-[var(--text)]"
          onClick={() => setIsMenuOpen(false)}
        >
          Divyanshu Chauhan
        </NavLink>

        <div className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.to}
              className={({ isActive }) =>
                `site-nav-link text-[13px] ${isActive ? "font-semibold" : "font-medium"}`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            aria-pressed={theme === "dark"}
            title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            className="theme-toggle flex h-9 w-9 items-center justify-center rounded-md"
          >
            {theme === "light" ? <FiMoon size={16} /> : <FiSun size={16} />}
          </button>

          <NavLink to="/resume" className="button-primary resume-desktop min-h-9 rounded-md px-4 py-2 text-[13px]">
            Resume
          </NavLink>

          <button
            type="button"
            className="theme-toggle flex h-9 w-9 items-center justify-center rounded-md md:hidden"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? <HiX size={19} /> : <HiMenu size={19} />}
          </button>
        </div>
      </nav>

      {isMenuOpen && (
        <div className="mobile-menu absolute inset-x-0 top-full border-t px-5 py-4 shadow-lg md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.to}
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  `site-nav-link border-b border-[var(--border)] py-3 text-sm last:border-0 ${
                    isActive ? "font-semibold" : "font-medium"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
            <NavLink
              to="/resume"
              onClick={() => setIsMenuOpen(false)}
              className="button-primary mt-4 w-full"
            >
              Resume
            </NavLink>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
