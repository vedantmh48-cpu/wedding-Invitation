import { motion, useReducedMotion } from 'framer-motion'

const particles = Array.from({ length: 15 }, (_, i) => ({
  left: `${7 + ((i * 37) % 87)}%`, delay: (i % 6) * 1.1,
  duration: 8 + ((i * 13) % 9), size: 2 + (i % 3), drift: (i % 2 ? 1 : -1) * (12 + (i % 4) * 7),
}))

export default function FloatingParticles() {
  const reduceMotion = useReducedMotion()
  return <div className="particles" aria-hidden="true">{particles.map((p, i) => <motion.i key={i}
    className="particle" style={{ left: p.left, width: p.size, height: p.size }}
    animate={reduceMotion ? {} : { y: ['105vh', '-12vh'], x: [0, p.drift, 0], opacity: [0, .7, .45, 0] }}
    transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'linear' }} />)}</div>
}
