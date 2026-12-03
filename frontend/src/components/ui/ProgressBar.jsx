const COLOR_CLASSES = {
  primary: 'bg-cobalt-600',
  success: 'bg-emerald-600',
  warning: 'bg-amber-500',
  danger: 'bg-red-600',
  navy: 'bg-navy-900',
};

export function ProgressBar({
  value = 0,
  max = 100,
  label,
  showValue = true,
  color = 'primary',
  size = 'md',
  className = '',
}) {
  const safeMax = max > 0 ? max : 100;
  const clamped = Math.min(Math.max(value, 0), safeMax);
  const percent = Math.round((clamped / safeMax) * 100);
  const heightClass = size === 'sm' ? 'h-1.5' : size === 'lg' ? 'h-3' : 'h-2';

  return (
    <div className={className}>
      {(label || showValue) && (
        <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-600 mb-1.5">
          {label && <span>{label}</span>}
          {showValue && <span className="font-mono tabular-nums text-navy-900">{percent}%</span>}
        </div>
      )}
      <div
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={safeMax}
        aria-label={label || 'Progress'}
        className={`w-full overflow-hidden rounded-full bg-slate-200/80 ${heightClass}`}
      >
        <div
          className={`h-full rounded-full transition-all duration-300 ${COLOR_CLASSES[color] || COLOR_CLASSES.primary}`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}

export default ProgressBar;
