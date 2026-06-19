import useReveal from '../../hooks/useReveal.js';

export default function Reveal({ as = 'div', children, className = '', delay = 0, ...props }) {
  const ref = useReveal();
  const Component = as;
  const delayClass = delay > 0 ? 'reveal-delay' : '';

  return (
    <Component ref={ref} className={`reveal-on-scroll ${delayClass} ${className}`} {...props}>
      {children}
    </Component>
  );
}
