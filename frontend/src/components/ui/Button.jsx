import { forwardRef } from 'react';
import { Loader2 } from 'lucide-react';

const VARIANT_CLASSES = {
  primary:
    'bg-cobalt-600 text-white hover:bg-cobalt-700 shadow-sm hover:shadow focus-visible:ring-cobalt-600',
  navy:
    'bg-navy-900 text-white hover:bg-navy-800 shadow-sm focus-visible:ring-navy-900',
  secondary:
    'bg-slate-100 text-navy-900 hover:bg-slate-200 focus-visible:ring-slate-400',
  outline:
    'border border-slate-300 bg-white text-navy-900 hover:bg-slate-50 hover:border-slate-400 focus-visible:ring-cobalt-600',
  ghost:
    'bg-transparent text-slate-700 hover:bg-slate-100 hover:text-navy-900 focus-visible:ring-slate-400',
  success:
    'bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm focus-visible:ring-emerald-600',
  danger:
    'bg-red-600 text-white hover:bg-red-700 shadow-sm focus-visible:ring-red-600',
};

const SIZE_CLASSES = {
  sm: 'min-h-[36px] px-3 py-1.5 text-xs gap-1.5 rounded-lg',
  md: 'min-h-[44px] px-4 py-2.5 text-sm gap-2 rounded-xl',
  lg: 'min-h-[48px] px-6 py-3 text-base gap-2.5 rounded-xl',
};

export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

export const Button = forwardRef(function Button(
  {
    as: Component = 'button',
    variant = 'primary',
    size = 'md',
    loading = false,
    disabled = false,
    className = '',
    children,
    type,
    ...props
  },
  ref
) {
  const isButton = Component === 'button';
  const resolvedType = isButton ? type ?? 'button' : undefined;

  return (
    <Component
      ref={ref}
      type={resolvedType}
      disabled={isButton ? disabled || loading : undefined}
      aria-busy={loading || undefined}
      className={cn(
        'inline-flex items-center justify-center font-semibold transition-all duration-150 select-none',
        'active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
        'disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100',
        loading && 'cursor-wait opacity-80',
        VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary,
        SIZE_CLASSES[size] || SIZE_CLASSES.md,
        className
      )}
      {...props}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin shrink-0" aria-hidden="true" />}
      {children}
    </Component>
  );
});

export default Button;
