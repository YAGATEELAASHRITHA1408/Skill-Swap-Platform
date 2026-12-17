// Single number in the stats strip.
export function Stat({ n, label, accent }) {
  return (
    <div className={"stat" + (accent ? " stat-accent" : "")}>
      <span className="stat-n">{n}</span>
      <span className="stat-label">{label}</span>
    </div>
  );
}

// One numbered step in the "how it works" sequence.
export function Step({ n, title, body }) {
  return (
    <div className="step">
      <span className="step-n mono">{n}</span>
      <h3 className="step-title">{title}</h3>
      <p className="step-body">{body}</p>
    </div>
  );
}
