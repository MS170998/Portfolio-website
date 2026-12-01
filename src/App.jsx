import { useCallback, useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Pipeline, { Impact } from "./components/Pipeline";
import Projects from "./components/Projects";
import Experience, { Stack } from "./components/Experience";
import Contact from "./components/Contact";
import CommandPalette from "./components/CommandPalette";
import { useRevealAll } from "./utils/hooks";

const THEME_KEY = "theme";
const darkQuery = () => window.matchMedia("(prefers-color-scheme: dark)");
const readOverride = () => {
  try {
    const stored = localStorage.getItem(THEME_KEY);
    return stored === "light" || stored === "dark" ? stored : null;
  } catch {
    return null;
  }
};

export default function App() {
  const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)");
  const [motionEnabled, setMotionEnabled] = useState(() => !reducedMotion().matches);
  // `override` is null while following the OS; the stored value is only ever an explicit choice.
  const [override, setOverride] = useState(readOverride);
  const [systemDark, setSystemDark] = useState(() => darkQuery().matches);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const theme = override ?? (systemDark ? "dark" : "light");
  const toggleMotion = useCallback(() => setMotionEnabled((m) => !m), []);
  // Two states for the visitor: what the OS gives them, or the opposite of it.
  const toggleTheme = useCallback(
    () => setOverride((o) => (o ? null : darkQuery().matches ? "light" : "dark")),
    [],
  );

  useEffect(() => {
    const mq = darkQuery();
    const onScheme = (e) => setSystemDark(e.matches);
    const motion = reducedMotion();
    const onMotion = (e) => setMotionEnabled(!e.matches);
    const onStorage = (e) => {
      if (e.key === THEME_KEY) setOverride(readOverride());
    };
    mq.addEventListener("change", onScheme);
    motion.addEventListener("change", onMotion);
    window.addEventListener("storage", onStorage);
    return () => {
      mq.removeEventListener("change", onScheme);
      motion.removeEventListener("change", onMotion);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  useEffect(() => {
    document.documentElement.dataset.motion = motionEnabled ? "on" : "off";
  }, [motionEnabled]);

  useEffect(() => {
    if (override) document.documentElement.dataset.theme = override;
    else delete document.documentElement.dataset.theme;
    try {
      if (override) localStorage.setItem(THEME_KEY, override);
      else localStorage.removeItem(THEME_KEY);
    } catch {
      /* storage unavailable */
    }
  }, [override]);

  useEffect(() => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#0a0a0a" : "#ffffff");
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
          <Hero motionEnabled={motionEnabled} toggleMotion={toggleMotion} />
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
            <button className="footer-link" onClick={toggleMotion}>
              {motionEnabled ? "Pause motion" : "Play motion"}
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
