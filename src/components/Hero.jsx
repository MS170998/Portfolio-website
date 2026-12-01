import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { email, socials } from "../data";
import Section from "./Section";
const SpacemanCanvas = lazy(() => import("./Spaceman"));

const roles = [
  "ships software.",
  "runs it in production.",
  "automates the boring parts.",
  "keeps the pipeline green.",
];

const script = [
  { kind: "cmd", text: "git push origin main" },
  { kind: "out", text: "→ jenkins  build passed · tests green" },
  { kind: "out", text: "→ docker   api image pushed to registry" },
  { kind: "cmd", text: "argocd app sync capacity-planner" },
  { kind: "out", text: "→ eks/prod rolling update · 3/3 pods ready" },
  { kind: "ok", text: "✓ deployed in 20m  (was 40m)" },
];

const MAX_RUNS = 3;

function Terminal({ motionEnabled }) {
  const ref = useRef(null);
  const [onScreen, setOnScreen] = useState(false);
  const [lines, setLines] = useState(script);
  const [typed, setTyped] = useState("");
  const [typing, setTyping] = useState(false);
  const runs = useRef(0);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting));
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!motionEnabled || !onScreen || runs.current >= MAX_RUNS) {
      setLines(script);
      setTyped("");
      setTyping(false);
      return undefined;
    }
    let cancelled = false;
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    (async () => {
      while (!cancelled && runs.current < MAX_RUNS) {
        setTyping(true);
        setLines([]);
        for (const line of script) {
          if (line.kind === "cmd") {
            for (let i = 1; i <= line.text.length; i++) {
              if (cancelled) return;
              setTyped(line.text.slice(0, i));
              await wait(38 + Math.random() * 40);
            }
            await wait(260);
            setTyped("");
          } else {
            await wait(520);
          }
          if (cancelled) return;
          setLines((prev) => [...prev, line]);
        }
        runs.current += 1;
        setTyping(false);
        await wait(4200);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [motionEnabled, onScreen]);

  const done = !typing && lines.length === script.length;
  return (
    <div ref={ref} className="terminal" role="img" aria-label="An example deployment running in a terminal">
      <div className="terminal-bar">
        <span className="window-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span>mayank@isl ~ zsh</span>
        <span className={`terminal-state ${done ? "ok" : ""}`}>{done ? "● live" : "● deploying"}</span>
      </div>
      <div className="terminal-body" aria-hidden="true">
        {lines.map((line, i) => (
          <div key={i} className={`t-line t-${line.kind}`}>
            {line.kind === "cmd" && <span className="t-prompt">❯</span>}
            {line.text}
          </div>
        ))}
        {typing && lines.length < script.length && (
          <div className="t-line t-cmd">
            <span className="t-prompt">❯</span>
            {typed}
            <span className="t-caret" />
          </div>
        )}
      </div>
    </div>
  );
}

function RoleRotator({ motionEnabled }) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (!motionEnabled) return undefined;
    const id = setInterval(() => setIndex((i) => (i + 1) % roles.length), 2600);
    return () => clearInterval(id);
  }, [motionEnabled]);
  // Every phrase sits in the same grid cell, so the box is always as wide as
  // the longest one and the text below never shifts.
  return (
    <span className="role-rotator">
      {roles.map((role, i) => (
        <span
          key={i === index ? `active-${index}` : i}
          className={`role-word ${i === index ? "is-active" : ""}`}
          aria-hidden={i !== index}
        >
          {role}
        </span>
      ))}
    </span>
  );
}

/** Waits until the browser is idle so the 3D bundle never competes with first paint. */
function useIdle() {
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(() => setIdle(true), { timeout: 2500 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(() => setIdle(true), 1200);
    return () => clearTimeout(id);
  }, []);
  return idle;
}

const orbiters = ["Go", "K8s", "AWS", "Docker", "Argo", "React"];

const icons = {
  Email: <path d="M3 6h18v12H3zM3 7l9 6 9-6" />,
  GitHub: (
    <path d="M9 19c-4 1.5-4-2-6-2.5m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
  ),
  LinkedIn: (
    <>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
      <circle cx="4" cy="4" r="2" />
    </>
  ),
  X: <path d="M4 4l16 16M20 4L4 20" />,
};

export function Icon({ name }) {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icons[name]}
    </svg>
  );
}

export default function Hero({ motionEnabled, toggleMotion }) {
  const idle = useIdle();
  return (
    <>
      <section className="intro" id="home" aria-labelledby="hero-title">
        <div className="banner" aria-hidden="true">
          <div className="banner-dots" />
          <div className="banner-scene">
            <div className="orbit-ring" />
            {orbiters.map((label, i) => (
              <span key={label} className="orbiter" style={{ "--i": i, "--n": orbiters.length }}>
                <span>{label}</span>
              </span>
            ))}
            {idle && (
              <Suspense fallback={null}>
                <SpacemanCanvas motionEnabled={motionEnabled} />
              </Suspense>
            )}
          </div>
          <span className="banner-caption">EXPLORING THE POSSIBLE / 001</span>
        </div>
        <div className="profile">
          <div className="avatar" aria-hidden="true">
            <span>ms</span>
            <i className="avatar-status" />
          </div>
          <div className="profile-text">
            <h1 id="hero-title">Mayank Singh</h1>
            <p className="profile-role">Software Engineer · Full-stack & DevOps</p>
            <div className="profile-actions">
              <a className="btn btn-dark" href="#work">
                See my work
              </a>
              <a className="btn btn-dark" href={`mailto:${email}`}>
                <Icon name="Email" /> Send an email
              </a>
            </div>
          </div>
          <span className="profile-location">
            <span className="live-dot" /> Bengaluru, India
          </span>
        </div>
        <p className="tagline">
          Builds software that <RoleRotator motionEnabled={motionEnabled} />
        </p>
        <button className="motion-toggle" onClick={toggleMotion}>
          {motionEnabled ? "❚❚ Pause animations" : "▶ Play animations"}
        </button>
      </section>

      <Section id="about" title="About">
        <div className="about-grid">
          <ul className="about-list">
            <li>
              Software Engineer II at <strong>IBM India Software Labs</strong>, previously{" "}
              <strong>Deloitte</strong>. <span className="hl">5+ years</span> shipping production software.
            </li>
            <li>
              I build <strong>Node.js and Python</strong> services, use <strong>Go</strong> for platform
              infrastructure, and ship it all to <strong>Kubernetes on AWS</strong> with CI/CD and GitOps.
              Deploys went from <span className="hl">40 minutes to 20</span>.
            </li>
            <li>
              I’ve built <a href="#recto">Recto</a> <span className="dim">(resume builder)</span>,{" "}
              <a href="#physio-with-monica">Physio with Monica</a> <span className="dim">(rehab guides)</span>,{" "}
              <a href="#hello-drawing">Hello Drawing</a> <span className="dim">(whiteboard)</span> and{" "}
              <a href="#realtime-note">RealTimeNote</a> <span className="dim">(live notes)</span>.
            </li>
            <li>
              Also into <strong>AI apps</strong>: RAG and agent workflows with LangChain, LangGraph and IBM watsonx.
            </li>
          </ul>
          <Terminal motionEnabled={motionEnabled} />
        </div>
      </Section>

      <Section id="connect" title="Connect">
        <div className="connect-row">
          <a className="btn btn-dark btn-sm" href={`mailto:${email}`}>
            <Icon name="Email" /> Email
          </a>
          {socials.map((s) => (
            <a key={s.label} className="btn btn-dark btn-sm" href={s.href} target="_blank" rel="noreferrer">
              <Icon name={s.label} /> {s.label}
            </a>
          ))}
        </div>
      </Section>
    </>
  );
}
