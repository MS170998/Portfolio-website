import { useEffect, useRef, useState } from "react";
import { pipelineStages, stats } from "../data";
import { motionOn, useCountUp, useInView } from "../utils/hooks";
import Section from "./Section";

function Stat({ value, suffix, label, start }) {
  const n = useCountUp(value, start);
  return (
    <div className="stat">
      <span className="stat-value">
        {n}
        {suffix}
      </span>
      <span className="stat-label">{label}</span>
    </div>
  );
}

export function Impact() {
  const [ref, inView] = useInView();
  return (
    <Section id="impact" title="Impact" aside="from my work at IBM & Deloitte">
      <div className="stats" ref={ref}>
        {stats.map((s) => (
          <Stat key={s.label} {...s} start={inView} />
        ))}
      </div>
    </Section>
  );
}

export default function Pipeline() {
  const [active, setActive] = useState(0);
  const [running, setRunning] = useState(false);
  const [completed, setCompleted] = useState(-1);
  const timer = useRef();
  const [ref, inView] = useInView({ threshold: 0.4 });

  const run = () => {
    clearTimeout(timer.current);
    setRunning(true);
    setCompleted(-1);
    let i = 0;
    const step = () => {
      setActive(i);
      timer.current = setTimeout(
        () => {
          setCompleted(i);
          i += 1;
          if (i < pipelineStages.length) step();
          else setRunning(false);
        },
        motionOn() ? 900 : 0,
      );
    };
    step();
  };

  useEffect(() => {
    if (inView) run();
    return () => clearTimeout(timer.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  const stage = pipelineStages[active];
  const allDone = completed === pipelineStages.length - 1;

  return (
    <Section
      id="pipeline"
      title="How I ship"
      aside={
        <button className="btn btn-dark btn-sm" onClick={run} disabled={running}>
          {running ? "Running…" : allDone ? "↻ Run again" : "▶ Run pipeline"}
        </button>
      }
    >
      <p className="block-lede">
        Most engineers hand off at the pull request. I like seeing it through, from the first line of
        Go to a healthy pod in production.
      </p>
      <div className="pipeline" ref={ref}>
        <ol className="pipeline-track">
          {pipelineStages.map((s, i) => {
            const state = i <= completed ? "done" : i === active && running ? "running" : "";
            return (
              <li key={s.id} className={`stage ${state}`}>
                <button onClick={() => setActive(i)} aria-pressed={active === i} className="stage-node">
                  <span className="stage-dot">{i <= completed ? "✓" : i + 1}</span>
                  <span className="stage-label">{s.label}</span>
                </button>
                {i < pipelineStages.length - 1 && (
                  <span className="stage-link" aria-hidden="true">
                    <i />
                  </span>
                )}
              </li>
            );
          })}
        </ol>
        <div className="stage-detail" key={stage.id}>
          <div>
            <h3>{stage.title}</h3>
            <p>{stage.body}</p>
            <ul className="chip-list">
              {stage.tools.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <code className="stage-log">
            <span>$</span> {stage.log}
          </code>
        </div>
      </div>
    </Section>
  );
}
