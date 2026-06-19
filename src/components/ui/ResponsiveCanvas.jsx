export default function ResponsiveCanvas({
  children,
  className = '',
  height,
  label,
  width,
  ...props
}) {
  return (
    <div
      className={['relative mx-auto w-full', className].join(' ')}
      style={{ aspectRatio: `${width} / ${height}`, containerType: 'inline-size', maxWidth: width }}
      role="img"
      aria-label={label}
      {...props}
    >
      <div
        className="absolute left-0 top-0"
        style={{
          height,
          transform: `scale(calc(100cqw / ${width}px))`,
          transformOrigin: 'top left',
          width,
        }}
      >
        {children}
      </div>
    </div>
  );
}
