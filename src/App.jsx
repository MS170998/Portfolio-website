import { useCallback, useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Pipeline, { Impact } from "./components/Pipeline";
import Projects from "./components/Projects";
import Experience, { Stack } from "./components/Experience";
import Contact from "./components/Contact";
import CommandPalette from "./components/CommandPalette";
import { useRevealAll } from "./utils/hooks";

// index.html applies the saved theme before first paint; start from what it chose.
const readTheme = () => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

export default function App() {
  const [motionEnabled, setMotionEnabled] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [theme, setTheme] = useState(readTheme);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const toggleMotion = useCallback(() => setMotionEnabled((m) => !m), []);
  const toggleTheme = useCallback(() => setTheme((t) => (t === "dark" ? "light" : "dark")), []);

  useEffect(() => {
    document.documentElement.dataset.motion = motionEnabled ? "on" : "off";
  }, [motionEnabled]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#0a0a0a" : "#ffffff");
    try {
      localStorage.setItem("theme", theme);
    } catch {
      /* storage unavailable */
    }
  }, [theme]);

  useRevealAll();

  return (
    <>
      <a href="#work" className="skip-link">
        Skip to products
      </a>
      <div className="shell">
        <Navbar onOpenPalette={() => setPaletteOpen(true)} theme={theme} toggleTheme={toggleTheme} />
        <main>
          <Hero motionEnabled={motionEnabled} />
          <Impact />
          <Pipeline />
          <Projects />
          <Stack />
          <Experience />
          <Contact />
        </main>
        <footer className="site-footer">
          <p>Designed, built and deployed by Mayank Singh. © {new Date().getFullYear()}.</p>
          <div>
            <button className="footer-link" onClick={toggleMotion} aria-pressed={motionEnabled}>
              Motion {motionEnabled ? "on" : "off"}
            </button>
            <a className="footer-link" href="#home">
              Back to top ↑
            </a>
          </div>
        </footer>
      </div>
      <CommandPalette
        open={paletteOpen}
        setOpen={setPaletteOpen}
        toggleMotion={toggleMotion}
        motionEnabled={motionEnabled}
        toggleTheme={toggleTheme}
        theme={theme}
      />
    </>
  );
}
