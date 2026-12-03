const VARIANT_CLASSES = {
  neutral: 'bg-slate-100 text-slate-700 border-slate-200',
  primary: 'bg-cobalt-50 text-cobalt-700 border-cobalt-200',
  navy: 'bg-navy-50 text-navy-900 border-navy-200',
  success: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  warning: 'bg-amber-50 text-amber-800 border-amber-200',
  danger: 'bg-red-50 text-red-700 border-red-200',
};

const DOT_CLASSES = {
  neutral: 'bg-slate-500',
  primary: 'bg-cobalt-600',
  navy: 'bg-navy-800',
  success: 'bg-emerald-600',
  warning: 'bg-amber-600',
  danger: 'bg-red-600',
};

const SIZE_CLASSES = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-2.5 py-1 text-xs',
};

export function Badge({
  variant = 'neutral',
  size = 'md',
  dot = false,
  className = '',
  children,
}) {
  return (
    <span
      className={[
        'inline-flex items-center gap-1.5 rounded-full border font-medium leading-none whitespace-nowrap',
        VARIANT_CLASSES[variant] || VARIANT_CLASSES.neutral,
        SIZE_CLASSES[size] || SIZE_CLASSES.md,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {dot && (
        <span
          className={`h-1.5 w-1.5 rounded-full ${DOT_CLASSES[variant] || DOT_CLASSES.neutral}`}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  );
}

export default Badge;
