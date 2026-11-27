import { useEffect, useMemo, useRef, useState } from "react";
import { email, navLinks, socials } from "../data";
import { products } from "./Projects";

const copyEmail = async () => {
  try {
    await navigator.clipboard.writeText(email);
  } catch {
    window.location.href = `mailto:${email}`;
  }
};

export default function CommandPalette({ open, setOpen, toggleMotion, motionEnabled, toggleTheme, theme }) {
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const input = useRef();
  const returnFocus = useRef(null);

  const commands = useMemo(
    () => [
      ...[...navLinks, { id: "contact", label: "Contact" }].map(({ id, label }) => ({
        group: "Go to",
        label,
        run: () => document.getElementById(id)?.scrollIntoView(),
      })),
      ...products.map((p) => ({
        group: "Open product",
        label: p.name,
        hint: p.domain,
        run: () => window.open(p.url, "_blank", "noopener"),
      })),
      ...socials.map((s) => ({
        group: "Connect",
        label: s.label,
        run: () => window.open(s.href, "_blank", "noopener"),
      })),
      { group: "Connect", label: "Copy email address", hint: email, run: copyEmail },
      { group: "Preferences", label: theme === "dark" ? "Switch to light theme" : "Switch to dark theme", run: toggleTheme },
      { group: "Preferences", label: motionEnabled ? "Turn motion off" : "Turn motion on", run: toggleMotion },
    ],
    [motionEnabled, toggleMotion, theme, toggleTheme],
  );

  const filtered = commands.filter((c) =>
    `${c.group} ${c.label} ${c.hint || ""}`.toLowerCase().includes(query.toLowerCase()),
  );

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setOpen]);

  useEffect(() => {
    if (!open) return undefined;
    returnFocus.current = document.activeElement;
    setQuery("");
    setIndex(0);
    input.current?.focus();
    return () => {
      // Put focus back where it was (the button or shortcut that opened the menu).
      if (returnFocus.current instanceof HTMLElement) returnFocus.current.focus({ preventScroll: true });
    };
  }, [open]);

  if (!open) return null;

  const choose = (cmd) => {
    setOpen(false);
    cmd?.run();
  };

  const onKeyDown = (e) => {
    if (e.key === "Tab") {
      // The input is the only focusable element; options are reached with the arrow keys.
      e.preventDefault();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      choose(filtered[index]);
    }
  };

  let lastGroup = null;
  return (
    <div className="palette-backdrop" onMouseDown={() => setOpen(false)}>
      <div
        className="palette"
        role="dialog"
        aria-modal="true"
        aria-label="Command menu"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="palette-input">
          <span aria-hidden="true">❯</span>
          <input
            ref={input}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIndex(0);
            }}
            onKeyDown={onKeyDown}
            placeholder="Type a command or search…"
            aria-label="Search commands"
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-list"
            aria-activedescendant={filtered[index] ? `cmd-${index}` : undefined}
          />
          <kbd>esc</kbd>
        </div>
        <ul className="palette-list" id="palette-list" role="listbox">
          {filtered.length === 0 && <li className="palette-empty">No results. Try “Recto” or “GitHub”.</li>}
          {filtered.map((cmd, i) => {
            const header = cmd.group !== lastGroup ? cmd.group : null;
            lastGroup = cmd.group;
            return (
              <li key={`${cmd.group}-${cmd.label}`} role="presentation">
                {header && <span className="palette-group">{header}</span>}
                <button
                  id={`cmd-${i}`}
                  tabIndex={-1}
                  role="option"
                  aria-selected={i === index}
                  className={i === index ? "active" : ""}
                  onMouseEnter={() => setIndex(i)}
                  onClick={() => choose(cmd)}
                >
                  <span>{cmd.label}</span>
                  {cmd.hint && <span className="palette-hint">{cmd.hint}</span>}
                  <span className="palette-enter" aria-hidden="true">↵</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
