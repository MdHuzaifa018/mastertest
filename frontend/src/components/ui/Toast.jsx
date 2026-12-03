import { useEffect } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

const VARIANT_STYLES = {
  success: {
    container: 'bg-white border-emerald-200 text-navy-900',
    icon: <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" aria-hidden="true" />,
  },
  error: {
    container: 'bg-white border-red-200 text-navy-900',
    icon: <AlertCircle className="h-5 w-5 text-red-600 shrink-0" aria-hidden="true" />,
  },
  info: {
    container: 'bg-white border-cobalt-200 text-navy-900',
    icon: <Info className="h-5 w-5 text-cobalt-600 shrink-0" aria-hidden="true" />,
  },
};

export function Toast({
  open,
  onClose,
  title,
  description,
  variant = 'info',
  duration = 4000,
}) {
  useEffect(() => {
    if (!open || !duration) return undefined;
    const timer = setTimeout(() => {
      onClose?.();
    }, duration);
    return () => clearTimeout(timer);
  }, [open, duration, onClose]);

  if (!open) return null;

  const style = VARIANT_STYLES[variant] || VARIANT_STYLES.info;

  return (
    <div
      role="status"
      aria-live="polite"
      className={[
        'fixed bottom-5 right-5 z-50 w-full max-w-sm rounded-2xl border p-4 shadow-elevated animate-fade-in-up',
        'flex items-start gap-3',
        style.container,
      ].join(' ')}
    >
      {style.icon}
      <div className="flex-1 min-w-0">
        {title && <p className="text-sm font-semibold text-navy-900">{title}</p>}
        {description && <p className="mt-0.5 text-xs text-slate-600">{description}</p>}
      </div>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss notification"
          className="rounded-lg p-1 text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

export default Toast;
