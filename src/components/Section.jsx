export default function Section({ id, title, aside, children, className = "" }) {
  return (
    <section id={id} className={`block ${className}`} aria-labelledby={`${id}-title`}>
      <div className="block-head">
        <h2 id={`${id}-title`}>{title}</h2>
        {aside && <span className="block-aside">{aside}</span>}
      </div>
      <div className="block-body" data-reveal>
        {children}
      </div>
    </section>
  );
}
