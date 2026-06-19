import useReveal from '../../hooks/useReveal.js';

export default function FloatingMockup({ children, className = '', delay = 0 }) {
  const ref = useReveal();
  const delayClass = delay > 0 ? 'reveal-delay' : '';

  return (
    <div ref={ref} className={`reveal-on-scroll ${delayClass} ${className}`}>
      <div className="mockup-float h-full w-full">{children}</div>
    </div>
  );
}
