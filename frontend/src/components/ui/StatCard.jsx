export function StatCard({
  label,
  value,
  subtext,
  icon,
  trend,
  className = '',
}) {
  return (
    <div
      className={[
        'rounded-2xl border border-slate-200 bg-white p-5 shadow-card flex items-start justify-between gap-4',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="min-w-0">
        <p className="text-xs font-medium text-slate-500">{label}</p>
        <p className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-navy-900 tabular-nums">
          {value}
        </p>
        {(subtext || trend) && (
          <div className="mt-1.5 flex items-center gap-2 text-xs">
            {trend && <span className="font-semibold text-emerald-700">{trend}</span>}
            {subtext && <span className="text-slate-500">{subtext}</span>}
          </div>
        )}
      </div>
      {icon && (
        <div
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cobalt-50 text-cobalt-600"
          aria-hidden="true"
        >
          {icon}
        </div>
      )}
    </div>
  );
}

export default StatCard;
