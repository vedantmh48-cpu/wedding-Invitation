import { motion } from 'framer-motion'
import { MapPin, RotateCcw } from 'lucide-react'

const address = 'Mahim - Rivale (Guarai), Kelva - Mahim Road, District - Palghar, 401502'
const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Magalam Resort, ${address}`)}`
const rise = { hidden: { opacity: 0, y: 15 }, show: (delay = 0) => ({ opacity: 1, y: 0, transition: { delay, duration: .75, ease: [.22, 1, .36, 1] } }) }

export default function PageThree({ onReplay }) {
  return <section className="scene scene-three">
    <motion.div className="scene-copy venue-copy" initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .9, ease: [.22, 1, .36, 1] }}>
      <motion.p className="eyebrow" variants={rise} custom={.3}>WITH JOY IN OUR HEARTS</motion.p>
      <motion.h1 className="section-title venue-title" variants={rise} custom={.4}>The Wedding<br /><em>Venue</em></motion.h1>
      <motion.div className="venue-card" variants={{ hidden: { opacity: 0, scale: .92 }, show: { opacity: 1, scale: 1, transition: { delay: .7, duration: .75, ease: [.2, .8, .2, 1] } } }}>
        <div className="venue-icon"><MapPin size={19} strokeWidth={1.5} /></div>
        <p className="venue-name">Magalam Resort</p>
        <div className="fine-line" />
        <p className="venue-address">{address}</p>
      </motion.div>
      <motion.div className="venue-actions" variants={rise} custom={1.2}>
        <a className="gold-button map-button" href={mapUrl} target="_blank" rel="noreferrer"><MapPin size={15} /> Open in Google Maps</a>
        <button className="outline-button" onClick={onReplay}><RotateCcw size={15} /> Replay invitation</button>
      </motion.div>
      <motion.p className="venue-signoff" variants={rise} custom={1.55}>We can’t wait to celebrate with you</motion.p>
    </motion.div>
  </section>
}
