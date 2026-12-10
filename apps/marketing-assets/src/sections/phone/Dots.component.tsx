type DotsProps = { ids: readonly string[]; active: string; className: string };

export function Dots({ ids, active, className }: DotsProps) {
  return (
    <span className={`dots ${className}`} aria-hidden="true">
      {ids.map((id) => (
        <i key={id} className={id === active ? 'dots__on' : undefined} />
      ))}
    </span>
  );
}
