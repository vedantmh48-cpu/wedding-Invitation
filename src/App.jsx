import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import FloatingParticles from './components/FloatingParticles'
import PageOne from './components/PageOne'
import PageTwo from './components/PageTwo'
import PageThree from './components/PageThree'

const pages = [PageOne, PageTwo, PageThree]
const transitions = {
  initial: (direction) => ({ opacity: 0, x: direction > 0 ? 25 : -25, scale: .985 }),
  animate: { opacity: 1, x: 0, scale: 1, transition: { duration: .75, ease: [.22, 1, .36, 1] } },
  exit: (direction) => ({ opacity: 0, x: direction > 0 ? -18 : 18, scale: .99, transition: { duration: .45, ease: 'easeInOut' } }),
}

export default function App() {
  const [page, setPage] = useState(0)
  const [direction, setDirection] = useState(1)
  const [showGate, setShowGate] = useState(true)
  const audioRef = useRef(null)
  useEffect(() => {
    const timer = window.setTimeout(() => setShowGate(false), 3550)
    return () => window.clearTimeout(timer)
  }, [])
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    let started = false
    let starting = false
    const resumePlayback = () => {
      if (started || starting) return
      starting = true
      audio.play().then(() => {
        started = true
        document.removeEventListener('pointerdown', resumePlayback, true)
        document.removeEventListener('keydown', resumePlayback, true)
      }).catch((error) => {
        starting = false
        if (error.name !== 'NotAllowedError') console.error('Unable to play invitation audio:', error)
      })
    }

    document.addEventListener('pointerdown', resumePlayback, true)
    document.addEventListener('keydown', resumePlayback, true)
    resumePlayback()

    return () => {
      document.removeEventListener('pointerdown', resumePlayback, true)
      document.removeEventListener('keydown', resumePlayback, true)
    }
  }, [])
  const navigate = (next) => { setDirection(next > page ? 1 : -1); setPage(next) }
  const Page = pages[page]
  return <main className="app-shell">
    <audio ref={audioRef} src={`${import.meta.env.BASE_URL}images/sajna.mp3`} autoPlay preload="auto" />
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <div className="invitation-frame">
      <div className="story-progress" aria-label={`Page ${page + 1} of 3`}>{pages.map((_, i) => <span key={i} className={i <= page ? 'active' : ''} />)}</div>
      {page > 0 && <button className="back-button" onClick={() => navigate(page - 1)} aria-label="Go back"><ArrowLeft size={15} /> <span>Back</span></button>}
      <FloatingParticles />
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div className="page-layer" key={page} custom={direction} variants={transitions} initial="initial" animate="animate" exit="exit">
          <Page onBack={() => navigate(page - 1)} onNext={() => navigate(Math.min(2, page + 1))} onReplay={() => navigate(0)} />
        </motion.div>
      </AnimatePresence>
      <AnimatePresence>{showGate && <GateOpening key="gate" />}</AnimatePresence>
      <div className="frame-vignette" aria-hidden="true" />
    </div>
  </main>
}

function GateOpening() {
  return <motion.div className="gate-opening" initial={{ opacity: 1, scale: 1 }} animate={{ opacity: [1, 1, 0], scale: [1, 1, 2.7] }} transition={{ duration: 3.5, times: [0, .69, 1], ease: 'easeInOut' }} exit={{ opacity: 0, transition: { duration: .2 } }} aria-hidden="true">
    <motion.div className="gate-door gate-door-left" initial={{ rotateY: 0 }} animate={{ rotateY: -112 }} transition={{ delay: .85, duration: 1.8, ease: [.68, 0, .22, 1] }} />
    <motion.div className="gate-door gate-door-right" initial={{ rotateY: 0 }} animate={{ rotateY: 112 }} transition={{ delay: .85, duration: 1.8, ease: [.68, 0, .22, 1] }} />
  </motion.div>
}
