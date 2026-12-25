import { useInView } from '../hooks/useInView'

interface RevealProps {
  children: React.ReactNode
  delay?: number
  className?: string
}

/** Wraps children in a scroll-triggered fade-up reveal. */
export function Reveal({ children, delay = 0, className = '' }: RevealProps) {
  const { ref, inView } = useInView()
  const transitionDelay = Math.min(delay, 80)
  return (
    <div
      ref={ref}
      className={`reveal ${inView ? 'visible' : ''} ${className}`}
      style={transitionDelay > 0 ? { transitionDelay: `${transitionDelay}ms` } : undefined}
    >
      {children}
    </div>
  )
}
