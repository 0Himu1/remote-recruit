const variants = {
  primary: 'bg-brand-500 text-white shadow-sm hover:bg-brand-600 focus-visible:ring-brand-500',
  secondary:
    'border border-brand-500 bg-transparent text-brand-700 hover:bg-brand-50 focus-visible:ring-brand-500',
  light: 'bg-white text-navy shadow-sm hover:bg-slate-50 focus-visible:ring-white',
};

const sizes = {
  sm: 'text-xs sm:text-sm',
  md: 'text-sm',
  lg: 'text-base',
};

export default function Button({
  children,
  className = '',
  href,
  size = 'md',
  type = 'button',
  variant = 'primary',
  ...props
}) {
  const classes = [
    'inline-flex items-center justify-center rounded-2xl px-[18px] py-[10px] font-semibold leading-5 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
    variants[variant],
    sizes[size],
    className,
  ].join(' ');

  if (href) {
    return (
      <a className={classes} href={href} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} type={type} {...props}>
      {children}
    </button>
  );
}
