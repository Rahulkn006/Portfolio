
import { useEffect, useState } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";

type Theme = "dark" | "light";

const navLinks = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Capabilities", id: "capabilities" },
  { label: "Journey", id: "journey" },
  { label: "Selected Work", id: "projects" },
  { label: "Contact", id: "contact" },
];

function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  const [theme, setTheme] = useState<Theme>(() => {
    try {
      return localStorage.getItem("portfolio-theme") === "light" ? "light" : "dark";
    } catch {
      return "dark";
    }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch {
      // The selected theme still applies when browser storage is unavailable.
    }
  }, [theme]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        threshold: 0,
        rootMargin: "-25% 0px -55% 0px",
      }
    );

    navLinks.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  const toggleTheme = () => {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  };

  return (
    <header className="navbar-glass fixed left-1/2 top-4 z-50 w-[calc(100%-2rem)] max-w-[1360px] -translate-x-1/2 rounded-2xl">
      <nav
        className="relative z-10 flex items-center justify-between px-5 py-3 sm:px-7"
        aria-label="Main navigation"
      >
        {/* Custom RK Brand Logo */}
        <a
          href="#home"
          onClick={() => setMenuOpen(false)}
          className="group flex shrink-0 items-center gap-3"
          aria-label="Rahul K N - Home"
        >
          <span className="brand-mark relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-[#B18A5A]/50 bg-gradient-to-br from-[#B18A5A]/25 to-transparent shadow-[inset_0_1px_0_rgba(255,255,255,0.15)] transition-all duration-300 group-hover:border-[#D1AD7B] group-hover:scale-105">

<svg
  viewBox="0 0 64 54"
  fill="none"
  className="h-7 w-7"
  aria-hidden="true"
>
  <path
    d="M13 45 V9 H28 C38 9 41 23 28 27 H13 L42 45 V9 M42 27 L56 9 M42 27 L56 45"
    stroke="#E5C395"
    strokeWidth="3.2"
    strokeLinecap="round"
    strokeLinejoin="round"
  />
</svg>


            <span className="absolute bottom-1 right-1 h-1 w-1 rounded-full bg-[#D1AD7B]" />
          </span>
          <span className="hidden text-left sm:block">
            <span className="block font-[Manrope] text-[11px] font-semibold tracking-[0.2em] text-[#F4F0E8]">RAHUL K N</span>
            <span className="mt-0.5 block font-[IBM_Plex_Mono] text-[9px] tracking-[0.14em] text-white/45">DEVELOPER</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-4 lg:flex xl:gap-6">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`whitespace-nowrap text-[10px] uppercase tracking-[0.16em] transition-colors duration-300 xl:text-[11px] ${
                activeSection === link.id
                  ? "text-[#C39A69]"
                  : "text-neutral-400 hover:text-white"
              }`}
              aria-current={
                activeSection === link.id ? "location" : undefined
              }
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Theme and Mobile Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#D1AD7B] transition-all duration-300 hover:rotate-12 hover:border-[#B18A52] hover:bg-white/10"
          >
            {theme === "dark" ? (
              <Sun size={18} strokeWidth={1.6} />
            ) : (
              <Moon size={18} strokeWidth={1.6} />
            )}
          </button>

          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center text-[#F4F0E8] lg:hidden"
            onClick={() => setMenuOpen((previous) => !previous)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls={menuOpen ? "mobile-navigation" : undefined}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div id="mobile-navigation" className="navbar-mobile-menu relative z-10 border-t border-white/10 px-6 py-5 lg:hidden">
          <div className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMenuOpen(false)}
                aria-current={activeSection === link.id ? "location" : undefined}
                className={`text-xs uppercase tracking-[0.2em] transition-colors ${
                  activeSection === link.id
                    ? "text-[#C39A69]"
                    : "text-neutral-300 hover:text-white"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
