export default function Section({ as: Component = 'section', children, className = '', id }) {
  return (
    <Component
      id={id}
      className={['performance-section scroll-mt-20 px-5 py-16 sm:px-8 lg:py-24', className].join(
        ' ',
      )}
    >
      {children}
    </Component>
  );
}
