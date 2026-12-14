import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Deck from './engine/Deck'
import classicDeck from './decks/classic'
import { TEAM, initials } from './team'
import { Icons, containerV, itemV } from './components/ui'

const DECKS = [classicDeck]

// Hash routing: #/classic/3  → deck "classic", slide 3 (1-based) — shareable links, works on any static host.
function parseHash() {
  const [, id, num] = window.location.hash.match(/^#\/([\w-]+)(?:\/(\d+))?/) || []
  const deck = DECKS.find((d) => d.id === id)
  if (!deck) return { deck: null, index: 0 }
  const index = Math.max(0, Math.min(deck.slides.length - 1, (parseInt(num, 10) || 1) - 1))
  return { deck, index }
}

export default function App() {
  const [route, setRoute] = useState(parseHash)

  useEffect(() => {
    const f = () => setRoute(parseHash())
    window.addEventListener('hashchange', f)
    return () => window.removeEventListener('hashchange', f)
  }, [])

  const setIndex = useCallback((i) => {
    if (!route.deck) return
    window.history.replaceState(null, '', `#/${route.deck.id}/${i + 1}`)
    setRoute({ deck: route.deck, index: i })
  }, [route.deck])

  const open = (deck, i = 0) => {
    window.location.hash = `#/${deck.id}/${i + 1}`
  }
  const home = useCallback(() => {
    window.history.pushState(null, '', window.location.pathname)
    setRoute({ deck: null, index: 0 })
  }, [])

  const colors = route.deck ? route.deck.colors : ['#34d399', '#22d3ee']

  return (
    <>
      <Background colors={colors} />
      <AnimatePresence mode="wait">
        {route.deck ? (
          <motion.div key={route.deck.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
            <Deck deck={route.deck} index={route.index} onIndex={setIndex} onExit={home} />
          </motion.div>
        ) : (
          <motion.div key="home" style={{ height: '100%' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
            <Home open={open} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function Background({ colors }) {
  return (
    <>
      <div className="bg-grid" />
      <div className="bg-orbs">
        <motion.div className="orb" animate={{ x: [0, 60, 0], y: [0, 40, 0] }} transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }} style={{ '--orb': colors[0], width: 900, height: 900, left: '-18%', top: '-30%' }} />
        <motion.div className="orb" animate={{ x: [0, -50, 0], y: [0, -30, 0] }} transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }} style={{ '--orb': colors[1], width: 820, height: 820, right: '-16%', bottom: '-34%' }} />
      </div>
    </>
  )
}

function Home({ open }) {
  return (
    <div className="home">
      <motion.div variants={containerV(0.1, 0.1)} initial="hidden" animate="show" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
        <motion.span variants={itemV} className="pill" style={{ marginBottom: 26 }}>
          <span className="dot" /> Software Development Life Cycles · Interactive presentation
        </motion.span>
        <motion.h1 variants={itemV}>
          Plan it all, <span className="grad" style={{ '--g1': '#f5a524', '--g2': '#a78bfa' }}>or</span>
          <br />
          <span className="grad" style={{ '--g1': '#34d399', '--g2': '#22d3ee' }}>learn as you go?</span>
        </motion.h1>
        <motion.p variants={itemV} className="lead">
          An interactive talk on how software projects are run: the classic plan-driven models, the agile way, and how to choose between them.
        </motion.p>

        <div className="deck-cards" style={{ maxWidth: 560 }}>
          {DECKS.map((d, i) => (
            <motion.button
              key={d.id}
              variants={itemV}
              className="deck-card"
              onClick={() => open(d)}
              whileHover={{ y: -6, borderColor: 'rgba(255,255,255,0.22)' }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
            >
              <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(600px circle at 100% 0%, ${d.colors[0]}22, transparent 55%)`, pointerEvents: 'none' }} />
              <div>
                <div className="num">INTERACTIVE PRESENTATION · {d.slides.length} SLIDES</div>
                <h2>{d.title}</h2>
                <p>{d.description}</p>
              </div>
              <div className="row" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
                <span />
                <span className="go" style={{ color: d.colors[0] }}>
                  Start <span style={{ width: 18, height: 18, display: 'inline-flex' }}>{Icons.arrow}</span>
                </span>
              </div>
            </motion.button>
          ))}
        </div>

        {/* <motion.div variants={itemV} className="team-row">
          {TEAM.map((m) => (
            <div key={m.name} className="speaker-chip" style={{ fontSize: 14 }}>
              <span className="av" style={{ background: m.color }}>{initials(m.name)}</span>
              <b style={{ fontWeight: 600 }}>{m.name}</b>
            </div>
          ))}
        </motion.div>
        <motion.div variants={itemV} className="keys">
          <span className="kbd">←</span><span className="kbd">→</span> or <span className="kbd">Space</span> navigate · <span className="kbd">O</span> overview · <span className="kbd">N</span> speaker notes · <span className="kbd">F</span> fullscreen · <span className="kbd">Esc</span> home
        </motion.div> */}
      </motion.div>
    </div>
  )
}
