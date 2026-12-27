import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const rise = { hidden: { opacity: 0, y: 14 }, show: (delay = 0) => ({ opacity: 1, y: 0, transition: { delay, duration: .75, ease: [.22, 1, .36, 1] } }) }

export default function PageOne({ onNext }) {
  return <section className="scene scene-one">
    <motion.div className="scene-copy invitation-copy" initial="hidden" animate="show">
      <motion.p className="blessing" variants={rise} custom={.3}>{'\u0950 \u0936\u094d\u0930\u0940 \u0917\u0923\u0947\u0936\u093e\u092f \u0928\u092e\u0903 \u0950'}</motion.p>
      <motion.h1 className="page-one-title" variants={rise} custom={.7}>Two Hearts, One<br />Beautiful Journey</motion.h1>
      <motion.p className="intro" variants={rise} custom={1.1}>Together with our families, we invite you to celebrate our togetherness.</motion.p>
      <motion.div className="couple-block" variants={rise} custom={1.5}>
        <p className="name-script">Rupal</p>
        <p className="family">Daughter of Mrs. Bhavna Vaghela<br />and Late Mr. Balubhai Vaghela</p>
        <div className="weds"><span /> <i>Weds</i> <span /></div>
        <p className="name-script">Vipul</p>
        <p className="family">Son of Mrs. Chetna Rathode<br />and Mr. Praful Rathode</p>
      </motion.div>
    </motion.div>
    <motion.button className="gold-button invitation-button" initial="hidden" animate="show" variants={rise} custom={2.2} onClick={onNext}>
      Open our invitation <ArrowRight size={16} strokeWidth={1.7} />
    </motion.button>
  </section>
}
