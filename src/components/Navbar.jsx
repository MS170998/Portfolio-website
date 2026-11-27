import { useEffect, useState } from "react";
import { navLinks as links } from "../data";

export default function Navbar({ onOpenPalette, theme, toggleTheme }) {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting && links.some(({ id }) => id === entry.target.id)) setActive(entry.target.id);
        }),
      { rootMargin: "-30% 0px -60% 0px" },
    );
    document.querySelectorAll("main section[id]").forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);
  return (
    <header className="site-header">
      <nav className="nav-pill" aria-label="Main navigation">
        <a className="nav-avatar" href="#home" aria-label="Mayank Singh, home">
          ms
        </a>
        <div className="nav-links">
          {links.map(({ id, label }) => (
            <a href={`#${id}`} key={id} aria-current={active === id ? "location" : undefined}>
              {label}
            </a>
          ))}
        </div>
        <span className="nav-sep" aria-hidden="true" />
        <button className="nav-icon" onClick={onOpenPalette} aria-label="Open command menu" title="Command menu (⌘K)">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
        </button>
        <button
          className="nav-icon"
          onClick={toggleTheme}
          aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
        >
          {theme === "dark" ? (
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
            </svg>
          )}
        </button>
      </nav>
    </header>
  );
}
