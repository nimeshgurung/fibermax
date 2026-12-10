export function SafeZones() {
  return (
    <div className="zones" aria-hidden="true">
      <span className="zones__band zones__band--top">
        <em>App UI · top 14%</em>
      </span>
      <span className="zones__band zones__band--left" />
      <span className="zones__band zones__band--right" />
      <span className="zones__band zones__band--bottom">
        <em>App UI · bottom 35%</em>
      </span>
      <span className="zones__safe" />
    </div>
  );
}
