import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { credentials, experiences, skillGroups } from "../data";
import Section from "./Section";
import SkillIcon from "./SkillIcon";

export function Stack() {
  const body = useRef(null);
  const lens = useRef(null);

  // A glass "lens" glides to whichever skill the pointer is over.
  const moveLens = (event) => {
    const chip = event.target.closest(".skill-chip");
    if (!chip || !body.current || !lens.current) return;
    const outer = body.current.getBoundingClientRect();
    const r = chip.getBoundingClientRect();
    const el = lens.current;
    el.style.width = `${r.width + 8}px`;
    el.style.height = `${r.height + 8}px`;
    el.style.transform = `translate(${r.left - outer.left - 4}px, ${r.top - outer.top - 4}px)`;
    el.classList.add("on");
  };
  const hideLens = () => lens.current?.classList.remove("on");

  return (
    <Section id="stack" title="Skills" aside="software engineer · DevOps by habit">
      <div className="skill-body" ref={body} onPointerOver={moveLens} onPointerLeave={hideLens}>
        <span className="skill-lens" ref={lens} aria-hidden="true" />
        {skillGroups.map((group) => (
          <div className="skill-row" key={group.title}>
            <span className="skill-label">{group.title}</span>
            <ul className="skill-chips">
              {group.items.map(([label, icon]) => (
                <li className="skill-chip" key={label}>
                  <SkillIcon name={icon} />
                  {label}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

/** Collapsed text stays findable (Cmd/Ctrl-F) via hidden="until-found"; a match opens the row. */
function Details({ id, open, onFound, children }) {
  const ref = useRef(null);
  // React 18 can only write hidden="" so the until-found value is set by hand.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open) el.removeAttribute("hidden");
    else el.setAttribute("hidden", "until-found");
  }, [open]);
  useEffect(() => {
    const el = ref.current;
    el.addEventListener("beforematch", onFound);
    return () => el.removeEventListener("beforematch", onFound);
  }, [onFound]);
  return (
    <div id={id} className="exp-details" ref={ref}>
      {children}
    </div>
  );
}

const logos = { IBM: "IBM", "Deloitte USI": "D." };

export default function Experience() {
  const [expanded, setExpanded] = useState(null);
  return (
    <Section id="experience" title="Experience">
      <ol className="exp-list">
        {experiences.map((exp, index) => {
          const open = expanded === index;
          return (
            <li className={`exp ${open ? "open" : ""}`} key={exp.company}>
              <div className="exp-logo" aria-hidden="true">
                {logos[exp.company]}
              </div>
              <div className="exp-main">
                <div className="exp-head">
                  <div>
                    <h3>{exp.company}</h3>
                    <span className="exp-role">
                      {exp.role}
                      {exp.team !== exp.role && ` · ${exp.team}`}
                    </span>
                  </div>
                  <div className="exp-right">
                    <span className="exp-date">
                      {exp.date}
                      {exp.current && <span className="now-badge">NOW</span>}
                    </span>
                    <button
                      className="chevron"
                      aria-expanded={open}
                      aria-controls={`exp-${index}`}
                      aria-label={`${open ? "Hide" : "Show"} details for ${exp.company}`}
                      onClick={() => setExpanded(open ? null : index)}
                    >
                      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </button>
                  </div>
                </div>
                <p className="exp-summary">{exp.summary}</p>
                <div className="metric-row">
                  {exp.metrics.map(([value, label]) => (
                    <div key={label} className="metric">
                      <strong>{value}</strong>
                      <span>{label}</span>
                    </div>
                  ))}
                </div>
                <Details id={`exp-${index}`} open={open} onFound={() => setExpanded(index)}>
                  <ul>
                    {exp.details.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                  <div className="exp-tags">
                    <span className="skill-label">TECH</span>
                    <ul className="chip-list">
                      {exp.tags.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </div>
                </Details>
              </div>
            </li>
          );
        })}
      </ol>
      <div className="credentials">
        {credentials.map(([name, year]) => (
          <div key={name} className="credential">
            <span>{name}</span>
            <span className="credential-year">{year}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}
