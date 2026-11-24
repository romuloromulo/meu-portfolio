import React, { useState, useEffect } from "react";
import { HashLink } from "react-router-hash-link";
import { Search } from "lucide-react";
import classes from "./navbar.module.css";

interface NavbarProps {
  onOpenCommandMenu?: () => void;
}

function NavbarC({ onOpenCommandMenu }: NavbarProps) {
  const [openNav, setOpenNav] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setOpenNav(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const scrollWithOffset = (el: HTMLElement) => {
    const yCoordinate = el.getBoundingClientRect().top + window.pageYOffset;
    const yOffset = -100;
    window.scrollTo({ top: yCoordinate + yOffset, behavior: "smooth" });
  };

  const navItems = [
    { label: "// home", to: "/#Home" },
    { label: "// sobre mim", to: "/#Sobre", offset: true },
    { label: "// stack", to: "/#Habilidades", offset: true },
    { label: "// portfólio", to: "/#Portfolio", offset: true },
    { label: "// contato", to: "/#Contato" },
  ];

  const navList = (
    <ul className="mb-4 mt-2 flex flex-col gap-4 lg:mb-0 lg:mt-0 lg:flex-row lg:items-center lg:gap-7">
      {navItems.map((item) => (
        <li key={item.to} className="p-1 font-medium text-xs md:text-sm text-dim-gray hover:text-white transition-colors">
          <HashLink
            smooth
            to={item.to}
            scroll={item.offset ? scrollWithOffset : undefined}
            onClick={() => setOpenNav(false)}
            className={`flex items-center tracking-wide font-mono ${classes.linkNav || ""}`}
          >
            {item.label}
          </HashLink>
        </li>
      ))}
    </ul>
  );

  return (
    <header className="fixed top-4 left-0 right-0 z-40 flex justify-center px-4">
      <nav className="w-full max-w-4xl rounded-2xl border border-white/10 bg-[#12121a]/85 backdrop-blur-md px-5 py-3 shadow-xl shadow-black/30 transition-all duration-300">
        <div className="flex items-center justify-between">
          <HashLink
            smooth
            to="/#Home"
            className="text-base font-bold tracking-tight text-white hover:text-indigo-400 transition-colors font-mono"
          >
            &lt;rv /&gt;
          </HashLink>

          {/* Desktop Nav */}
          <div className="hidden lg:block">{navList}</div>

          {/* Command Menu Button + Mobile Toggle */}
          <div className="flex items-center gap-2">
            {onOpenCommandMenu && (
              <button
                type="button"
                onClick={onOpenCommandMenu}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 text-xs font-mono text-cool-black-100 hover:text-white transition-colors"
                title="Abrir Menu de Comandos (⌘K ou Ctrl+K)"
              >
                <Search size={12} className="text-cool-black-200" />
                <span className="hidden sm:inline">Comandos</span>
                <kbd className="text-[10px] bg-white/10 px-1 py-0.5 rounded text-cool-black-100">⌘K</kbd>
              </button>
            )}

            <button
              type="button"
              className="p-1.5 text-dim-gray hover:text-white lg:hidden rounded-lg hover:bg-white/5 transition-colors"
              onClick={() => setOpenNav(!openNav)}
              aria-label="Alternar navegação"
            >
              {openNav ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        {openNav && (
          <div className="pt-4 pb-2 border-t border-white/10 mt-3 lg:hidden">
            {navList}
          </div>
        )}
      </nav>
    </header>
  );
}

export default NavbarC;
