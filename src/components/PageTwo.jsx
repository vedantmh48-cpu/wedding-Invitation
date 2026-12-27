import { motion } from 'framer-motion'
import { ArrowRight, Clock3 } from 'lucide-react'

const rise = { hidden: { opacity: 0, y: 16 }, show: (delay = 0) => ({ opacity: 1, y: 0, transition: { delay, duration: .75, ease: [.22, 1, .36, 1] } }) }

export default function PageTwo({ onNext }) {
  return <section className="scene scene-two">
    <motion.div className="scene-copy date-copy" initial="hidden" animate="show">
      <motion.h1 className="section-title" variants={rise} custom={.3}>The Wait is<br /><em>Almost Over...</em></motion.h1>
      <motion.p className="poem" variants={rise} custom={.7}>Two hearts, one beautiful journey. The day we've been dreaming of is finally approaching. Save the date and get ready to celebrate our forever!</motion.p>
      <motion.div className="date-reveal" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05, duration: .85, ease: [.2, .8, .2, 1] }}>
        <motion.p className="date-label" initial={{ letterSpacing: '.4em', opacity: 0 }} animate={{ letterSpacing: '.22em', opacity: 1 }} transition={{ delay: 1.18, duration: .9 }}>Save the date</motion.p>
        <motion.div className="date-flourish" initial={{ scaleX: 0, opacity: 0 }} animate={{ scaleX: 1, opacity: 1 }} transition={{ delay: 1.35, duration: .75, ease: 'easeOut' }}><span>✧</span></motion.div>
        <motion.p className="date-value" initial={{ opacity: 0, scale: .72, rotateX: 24, filter: 'blur(8px)' }} animate={{ opacity: 1, scale: 1, rotateX: 0, filter: 'blur(0px)' }} transition={{ delay: 1.42, duration: 1, ease: [.16, 1, .3, 1] }}>29<sup>th</sup> Jan 2027</motion.p>
        <motion.p className="date-time" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.8, duration: .55 }}><Clock3 size={15} strokeWidth={1.6} /> 12:39 p.m</motion.p>
      </motion.div>
      <motion.p className="closing-line" variants={rise} custom={1.8}>Mark your calendars.<br />Our forever begins soon!</motion.p>
      <motion.button className="gold-button" variants={rise} custom={2.2} onClick={onNext}>View venue <ArrowRight size={16} strokeWidth={1.7} /></motion.button>
    </motion.div>
  </section>
}
