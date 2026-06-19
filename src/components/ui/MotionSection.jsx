import useReveal from '../../hooks/useReveal.js';

export default function MotionSection({ children, className = '', ...props }) {
  const ref = useReveal();

  return (
    <div ref={ref} data-motion-section="" className={`reveal-on-scroll ${className}`} {...props}>
      {children}
    </div>
  );
}
