import { motion, animate } from 'framer-motion'
import { useEffect, useState } from 'react'
import { TEAM, initials } from '../team'

export const ease = [0.22, 1, 0.36, 1]

export const containerV = (stagger = 0.08, delay = 0.15) => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren: delay } },
})
export const itemV = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
}

export function Stagger({ children, stagger, delay, className, style }) {
  return (
    <motion.div variants={containerV(stagger, delay)} initial="hidden" animate="show" className={className} style={style}>
      {children}
    </motion.div>
  )
}

export function Item({ children, className, style, ...rest }) {
  return (
    <motion.div variants={itemV} className={className} style={style} {...rest}>
      {children}
    </motion.div>
  )
}

/** Standard slide layout: kicker + title + optional subtitle, then body. */
export function Slide({ kicker, title, sub, accent = 'var(--green)', children, source }) {
  return (
    <div className="slide" style={{ '--accent': accent }}>
      <motion.div
        className="slide-head"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease }}
      >
        {kicker && <div className="kicker">{kicker}</div>}
        <h2 className="title">{title}</h2>
        {sub && <p className="sub">{sub}</p>}
      </motion.div>
      <div className="slide-body">{children}</div>
      {source && (
        <motion.div className="source" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
          Source: {source}
        </motion.div>
      )}
    </div>
  )
}

export function Counter({ to, duration = 1.6, delay = 0.3, suffix = '', prefix = '', decimals = 0 }) {
  const [v, setV] = useState(0)
  useEffect(() => {
    const c = animate(0, to, { duration, delay, ease: [0.16, 1, 0.3, 1], onUpdate: setV })
    return () => c.stop()
  }, [to, duration, delay])
  return (
    <span>
      {prefix}
      {v.toFixed(decimals)}
      {suffix}
    </span>
  )
}

export const Icons = {
  check: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7" /></svg>
  ),
  cross: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
  ),
  arrow: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
  ),
  left: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M15 6l-6 6 6 6" /></svg>
  ),
  right: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l6 6-6 6" /></svg>
  ),
  star: (
    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z" /></svg>
  ),
  bolt: (
    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 2L4 14h7l-1 8 9-12h-7z" /></svg>
  ),
}

/** A bullet list with check (good) or cross (bad) icons. */
export function CheckList({ items, kind = 'good', small, stagger = 0.07, delay = 0.25 }) {
  const color = kind === 'good' ? 'var(--green)' : kind === 'bad' ? 'var(--red)' : 'var(--accent)'
  const icon = kind === 'good' ? Icons.check : kind === 'bad' ? Icons.cross : Icons.arrow
  return (
    <motion.ul className={'list' + (small ? ' small' : '')} variants={containerV(stagger, delay)} initial="hidden" animate="show">
      {items.map((t, i) => (
        <motion.li key={i} variants={itemV}>
          <span className="ico" style={{ background: `color-mix(in srgb, ${color} 18%, transparent)`, color }}>{icon}</span>
          <span>{t}</span>
        </motion.li>
      ))}
    </motion.ul>
  )
}

export function Segmented({ options, value, onChange, accent }) {
  return (
    <div className="seg" style={{ '--accent': accent }}>
      {options.map((o) => (
        <button key={o.value} className={value === o.value ? 'on' : ''} onClick={() => onChange(o.value)}>
          {value === o.value && <motion.span layoutId={'seg-' + options.map((x) => x.value).join('')} className="seg-bg" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
          {o.label}
        </button>
      ))}
    </div>
  )
}

export function Hint({ children }) {
  return (
    <span className="hint">
      <span className="pulse" />
      {children}
    </span>
  )
}

export function TeamRow({ delay = 0.8 }) {
  return (
    <motion.div className="row" style={{ gap: 14, flexWrap: 'wrap' }} variants={containerV(0.08, delay)} initial="hidden" animate="show">
      {TEAM.map((m) => (
        <motion.div key={m.name} variants={itemV} className="speaker-chip" style={{ fontSize: 17, padding: '7px 18px 7px 7px' }}>
          <span className="av" style={{ background: m.color, width: 34, height: 34, fontSize: 14 }}>{initials(m.name)}</span>
          {m.name}
        </motion.div>
      ))}
    </motion.div>
  )
}
