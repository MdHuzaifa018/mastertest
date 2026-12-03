export function SectionHeader({
  title,
  subtitle,
  action,
  align = 'left',
  as: Heading = 'h2',
  className = '',
}) {
  const isCentered = align === 'center';

  return (
    <div
      className={[
        'flex flex-col gap-4',
        isCentered ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className={isCentered ? 'max-w-2xl' : 'max-w-2xl'}>
        <Heading className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-navy-900">
          {title}
        </Heading>
        {subtitle && (
          <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export default SectionHeader;
