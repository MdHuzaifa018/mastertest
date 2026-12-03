const SIZE_CLASSES = {
  sm: 'max-w-3xl',
  md: 'max-w-5xl',
  lg: 'max-w-7xl',
  xl: 'max-w-[1400px]',
};

export function Container({
  as: Component = 'div',
  size = 'lg',
  className = '',
  children,
  ...props
}) {
  return (
    <Component
      className={[
        'mx-auto w-full px-4 sm:px-6 lg:px-8',
        SIZE_CLASSES[size] || SIZE_CLASSES.lg,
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

export default Container;
