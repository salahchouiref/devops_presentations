import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Icons } from '../components/ui'
import ErrorBoundary from './ErrorBoundary'

const W = 1600
const H = 900

function useScale() {
  const [s, setS] = useState(1)
  useEffect(() => {
    const f = () => setS(Math.min(window.innerWidth / W, window.innerHeight / H))
    f()
    window.addEventListener('resize', f)
    return () => window.removeEventListener('resize', f)
  }, [])
  return s
}

function useIdle(ms = 2600) {
  const [idle, setIdle] = useState(false)
  useEffect(() => {
    let t
    const wake = () => {
      setIdle(false)
      clearTimeout(t)
      t = setTimeout(() => setIdle(true), ms)
    }
    wake()
    window.addEventListener('mousemove', wake)
    window.addEventListener('touchstart', wake)
    return () => {
      clearTimeout(t)
      window.removeEventListener('mousemove', wake)
      window.removeEventListener('touchstart', wake)
    }
  }, [ms])
  return idle
}

const variants = {
  enter: (d) => ({ opacity: 0, x: d * 80, scale: 0.985 }),
  center: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
  exit: (d) => ({ opacity: 0, x: d * -80, scale: 0.985, transition: { duration: 0.3, ease: [0.4, 0, 1, 1] } }),
}

export default function Deck({ deck, index, onIndex, onExit }) {
  const [dir, setDir] = useState(1)
  const [overview, setOverview] = useState(false)
  const [notes, setNotes] = useState(false)
  const scale = useScale()
  const idle = useIdle()
  const n = deck.slides.length
  const slide = deck.slides[index]
  const touch = useRef(null)

  const go = useCallback(
    (i) => {
      const t = Math.max(0, Math.min(n - 1, i))
      if (t === index) return
      setDir(t > index ? 1 : -1)
      onIndex(t)
    },
    [index, n, onIndex],
  )

  useEffect(() => {
    const onKey = (e) => {
      const tag = e.target?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return
      if (e.ctrlKey || e.metaKey || e.altKey) return
      const k = e.key
      if (['ArrowRight', 'PageDown', ' ', 'Enter'].includes(k)) {
        if (k === 'Enter' && tag === 'BUTTON') return
        e.preventDefault()
        go(index + 1)
      } else if (['ArrowLeft', 'PageUp', 'Backspace'].includes(k)) {
        e.preventDefault()
        go(index - 1)
      } else if (k === 'Home') go(0)
      else if (k === 'End') go(n - 1)
      else if (k === 'o' || k === 'O' || k === 'g' || k === 'G') setOverview((v) => !v)
      else if (k === 'n' || k === 'N') setNotes((v) => !v)
      else if (k === 'f' || k === 'F') toggleFullscreen()
      else if (k === 'Escape') {
        if (overview) setOverview(false)
        else if (!document.fullscreenElement) onExit()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go, index, n, overview, onExit])

  const Comp = slide.Component

  return (
    <>
      <div className="progress" style={{ '--g1': deck.colors[0], '--g2': deck.colors[1] }}>
        <motion.div animate={{ width: `${((index + 1) / n) * 100}%` }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} />
      </div>

      <div
        className="viewport"
        onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touch.current == null) return
          const dx = e.changedTouches[0].clientX - touch.current
          if (Math.abs(dx) > 60) go(index + (dx < 0 ? 1 : -1))
          touch.current = null
        }}
      >
        <div className="stage" style={{ transform: `scale(${scale})` }}>
          <AnimatePresence custom={dir} mode="popLayout" initial={false}>
            <motion.div key={deck.id + index} className="slide-abs" custom={dir} variants={variants} initial="enter" animate="center" exit="exit">
              <ErrorBoundary>
                <Comp go={go} />
              </ErrorBoundary>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className={'help' + (idle ? ' hidden' : '')}>
        <span className="kbd">←</span><span className="kbd">→</span> navigate · <span className="kbd">O</span> overview · <span className="kbd">N</span> notes · <span className="kbd">F</span> fullscreen
      </div>

      <div className={'chrome' + (idle && !notes ? ' hidden' : '')}>
        <button className="ctrl" title="Home (Esc)" onClick={onExit}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" /></svg>
        </button>
        <span className="deckname">{deck.title}</span>
        <span className="spacer" />
        <button className="ctrl" title="Speaker notes (N)" onClick={() => setNotes((v) => !v)} style={notes ? { borderColor: 'var(--cyan)' } : null}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 4h14v16H5zM9 9h6M9 13h6M9 17h3" /></svg>
        </button>
        <button className="ctrl" title="Overview (O)" onClick={() => setOverview(true)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="4" width="7" height="7" rx="1.5" /><rect x="13" y="4" width="7" height="7" rx="1.5" /><rect x="4" y="13" width="7" height="7" rx="1.5" /><rect x="13" y="13" width="7" height="7" rx="1.5" /></svg>
        </button>
        <button className="ctrl" title="Fullscreen (F)" onClick={toggleFullscreen}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></svg>
        </button>
        <button className="ctrl" disabled={index === 0} onClick={() => go(index - 1)} title="Previous">{Icons.left}</button>
        <span className="count">{String(index + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</span>
        <button className="ctrl" disabled={index === n - 1} onClick={() => go(index + 1)} title="Next">{Icons.right}</button>
      </div>

      <AnimatePresence>
        {notes && (
          <motion.div className="notes" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 16 }}>
            <h4>Speaker notes</h4>
            <div>{slide.notes || 'No notes for this slide.'}</div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {overview && (
          <motion.div className="overview" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOverview(false)}>
            <h2>{deck.title}</h2>
            <div className="ov-grid">
              {deck.slides.map((s, i) => {
                return (
                  <motion.button
                    key={i}
                    className={'ov-card' + (i === index ? ' cur' : '')}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0, transition: { delay: i * 0.025 } }}
                    onClick={(e) => {
                      e.stopPropagation()
                      go(i)
                      setOverview(false)
                    }}
                  >
                    <span className="n">{String(i + 1).padStart(2, '0')}</span>
                    <span className="t">{s.title}</span>
                  </motion.button>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function toggleFullscreen() {
  if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {})
  else document.exitFullscreen?.()
}
