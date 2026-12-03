const VARIANT_CLASSES = {
  default: 'bg-white border border-slate-200 shadow-card',
  interactive:
    'bg-white border border-slate-200 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-cobalt-300 hover:shadow-card-hover',
  elevated: 'bg-white border border-slate-200/80 shadow-elevated',
  muted: 'bg-slate-50 border border-slate-200/80',
  navy: 'bg-navy-900 text-white border border-navy-800 shadow-elevated',
};

export function Card({
  as: Component = 'div',
  variant = 'default',
  className = '',
  children,
  ...props
}) {
  return (
    <Component
      className={[
        'rounded-2xl overflow-hidden',
        VARIANT_CLASSES[variant] || VARIANT_CLASSES.default,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {children}
    </Component>
  );
}

Card.Header = function CardHeader({ className = '', children }) {
  return <div className={`px-6 pt-6 pb-4 ${className}`}>{children}</div>;
};

Card.Body = function CardBody({ className = '', children }) {
  return <div className={`px-6 py-4 ${className}`}>{children}</div>;
};

Card.Footer = function CardFooter({ className = '', children }) {
  return (
    <div className={`px-6 py-4 border-t border-slate-100 bg-slate-50/60 ${className}`}>
      {children}
    </div>
  );
};

export default Card;
