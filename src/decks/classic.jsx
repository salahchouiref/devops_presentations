import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Slide, Stagger, Item, Counter, CheckList, Segmented, Hint, Icons, ease, containerV, itemV } from '../components/ui'

const AMBER = 'var(--amber)'
const VIOLET = 'var(--violet)'
const GREEN = 'var(--green)'
const CYAN = 'var(--cyan)'

/* ============================================================
   01 · TITLE
   ============================================================ */
function S01() {
  return (
    <div className="slide" style={{ justifyContent: 'center', '--accent': AMBER }}>
      <Stagger stagger={0.12} style={{ maxWidth: 980, position: 'relative', zIndex: 2 }}>
        <Item><span className="kicker">Software Development Life Cycles</span></Item>
        <Item>
          <h1 className="title" style={{ fontSize: 104, lineHeight: 1 }}>
            <span className="grad" style={{ '--g1': '#f5a524', '--g2': '#a78bfa' }}>Waterfall & V-Model</span>
          </h1>
        </Item>
        <Item>
          <h1 className="title" style={{ fontSize: 104, lineHeight: 1.1 }}>
            <span style={{ color: 'var(--dim)' }}>vs </span>
            <span className="grad" style={{ '--g1': '#34d399', '--g2': '#22d3ee' }}>Agile</span>
          </h1>
        </Item>
        <Item>
          <p className="sub" style={{ fontSize: 28, marginTop: 26, maxWidth: 820 }}>
            Strengths, limits, real company results — and how to pick the right approach for a project.
          </p>
        </Item>
      </Stagger>
      <TitleVisual />
    </div>
  )
}

function TitleVisual() {
  const steps = [0, 1, 2, 3]
  return (
    <div style={{ position: 'absolute', right: 70, top: 170, width: 470, height: 560 }}>
      {steps.map((i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 + i * 0.18, duration: 0.6, ease }}
          style={{
            position: 'absolute', left: i * 58, top: i * 62, width: 190, height: 44, borderRadius: 12,
            background: 'linear-gradient(90deg, rgba(245,165,36,.35), rgba(167,139,250,.25))', border: '1px solid rgba(245,165,36,.45)',
          }}
        />
      ))}
      <motion.svg width="300" height="300" viewBox="0 0 300 300" style={{ position: 'absolute', right: 0, bottom: 0 }}
        initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.2, duration: 0.8, ease }}>
        <circle cx="150" cy="150" r="110" fill="none" stroke="rgba(52,211,153,.25)" strokeWidth="16" />
        <motion.circle cx="150" cy="150" r="110" fill="none" stroke="url(#tg)" strokeWidth="16" strokeLinecap="round"
          strokeDasharray="160 531" animate={{ strokeDashoffset: [0, -691] }} transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }} />
        <defs>
          <linearGradient id="tg" x1="0" x2="1"><stop offset="0" stopColor="#34d399" /><stop offset="1" stopColor="#22d3ee" /></linearGradient>
        </defs>
        <text x="150" y="146" textAnchor="middle" fill="#e9edf6" fontFamily="Space Grotesk" fontSize="30" fontWeight="700">iterate</text>
        <text x="150" y="176" textAnchor="middle" fill="#8d96ab" fontFamily="Inter" fontSize="16">plan · build · learn</text>
      </motion.svg>
    </div>
  )
}

/* ============================================================
   02 · ROADMAP
   ============================================================ */
function S02() {
  const parts = [
    { t: 'Classic models', d: 'Waterfall & V-Model: how they work, strengths, limits', sp: 0, c: AMBER },
    { t: 'The cost of change', d: 'Why late feedback hurts classic projects', sp: 0, c: AMBER },
    { t: 'The agile mindset', d: 'Manifesto, sprints, value delivered early', sp: 1, c: GREEN },
    { t: 'Real results', d: 'Numbers & big companies that switched', sp: 1, c: GREEN },
    { t: 'How to choose', d: 'Side-by-side comparison + decision helper', sp: 1, c: CYAN },
  ]
  return (
    <Slide kicker="Roadmap" title="What we'll cover in 15 minutes" accent={AMBER}>
      <div style={{ position: 'relative', marginTop: 70 }}>
        <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.4, ease, delay: 0.2 }}
          style={{ position: 'absolute', left: 30, right: 30, top: 30, height: 2, transformOrigin: 'left', background: 'linear-gradient(90deg, var(--amber), var(--green), var(--cyan))' }} />
        <Stagger stagger={0.16} delay={0.35} className="row" style={{ gap: 22 }}>
          {parts.map((p, i) => (
            <Item key={i} style={{ flex: 1 }}>
              <div style={{ width: 62, height: 62, borderRadius: '50%', display: 'grid', placeItems: 'center', background: 'var(--bg2)', border: `2px solid ${p.c}`, fontFamily: 'var(--display)', fontWeight: 700, fontSize: 24, color: p.c, position: 'relative' }}>
                {i + 1}
              </div>
              <div className="card" style={{ marginTop: 26, minHeight: 190 }}>
                <div>
                  <h3>{p.t}</h3>
                  <p>{p.d}</p>
                </div>
              </div>
            </Item>
          ))}
        </Stagger>
      </div>
    </Slide>
  )
}

/* ============================================================
   03 · HOOK — bridge vs app
   ============================================================ */
function S03() {
  return (
    <Slide kicker="Start with a question" title={<>Would you build a <span style={{ color: 'var(--amber)' }}>bridge</span> like a <span style={{ color: 'var(--green)' }}>mobile app</span>?</>} accent={AMBER}>
      <div className="grid2" style={{ marginTop: 10 }}>
        <motion.div className="card glow" style={{ '--accent': AMBER, minHeight: 380 }} initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25, duration: 0.7, ease }}>
          <div className="tag" style={{ color: 'var(--amber)' }}>Predictable work</div>
          <h3 style={{ fontSize: 34, marginTop: 8 }}>Building a bridge</h3>
          <CheckList kind="neutral" delay={0.6} items={[
            'Requirements are known: span, load, river width',
            'Physics does not change during the project',
            'You cannot deliver "half a bridge" to get feedback',
            'Changing the design late is extremely expensive',
          ]} />
          <div className="pill" style={{ marginTop: 22, '--accent': AMBER }}><span className="dot" />Plan everything first → plan-driven</div>
        </motion.div>
        <motion.div className="card glow" style={{ '--accent': GREEN, minHeight: 380 }} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, duration: 0.7, ease }}>
          <div className="tag" style={{ color: 'var(--green)' }}>Uncertain work</div>
          <h3 style={{ fontSize: 34, marginTop: 8 }}>Building a mobile app</h3>
          <CheckList kind="neutral" delay={0.8} items={[
            'Users discover what they want once they try it',
            'The market and competitors change every month',
            'You can ship a small version in two weeks',
            'Code can be changed cheaply — if it is well tested',
          ]} />
          <div className="pill" style={{ marginTop: 22, '--accent': GREEN }}><span className="dot" />Learn as you go → adaptive / agile</div>
        </motion.div>
      </div>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }} style={{ textAlign: 'center', marginTop: 30, fontSize: 24, color: 'var(--muted)' }}>
        The nature of the project decides the method. <b style={{ color: 'var(--text)' }}>Today's whole talk is about that idea.</b>
      </motion.p>
    </Slide>
  )
}

/* ============================================================
   04 · WATERFALL MODEL
   ============================================================ */
const WF_PHASES = [
  { name: 'Requirements', out: 'Specification document' },
  { name: 'Design', out: 'Architecture & design docs' },
  { name: 'Implementation', out: 'Source code' },
  { name: 'Verification', out: 'Test report' },
  { name: 'Maintenance', out: 'Released product' },
]

function WaterfallDiagram({ dx = 110, dy = 98, w = 330 }) {
  return (
    <div style={{ position: 'relative', width: w + dx * 4, height: 66 + dy * 4 }}>
      {WF_PHASES.map((p, i) => (
        <motion.div key={p.name}
          initial={{ opacity: 0, y: -26 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 + i * 0.32, duration: 0.55, ease }}
          style={{
            position: 'absolute', left: i * dx, top: i * dy, width: w, height: 66, borderRadius: 16,
            background: `linear-gradient(100deg, rgba(245,165,36,${0.28 - i * 0.03}), rgba(245,165,36,0.06))`,
            border: '1px solid rgba(245,165,36,.45)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px',
          }}>
          <span style={{ fontFamily: 'var(--display)', fontWeight: 600, fontSize: 23 }}>
            <span style={{ color: 'var(--amber)', marginRight: 10, fontFamily: 'var(--mono)', fontSize: 16 }}>0{i + 1}</span>{p.name}
          </span>
          <span style={{ fontSize: 13, color: 'var(--muted)', textAlign: 'right', maxWidth: 120, lineHeight: 1.25 }}>{p.out}</span>
        </motion.div>
      ))}
      {WF_PHASES.slice(0, -1).map((_, i) => (
        <motion.svg key={i} width="20" height={dy - 66 + 4} style={{ position: 'absolute', left: i * dx + w - 70, top: i * dy + 64 }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 + i * 0.32 }}>
          <path d={`M10 0 V${dy - 66 - 6} M4 ${dy - 66 - 12} L10 ${dy - 66 - 4} L16 ${dy - 66 - 12}`} stroke="#f5a524" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </motion.svg>
      ))}
      {/* a "drop" flowing down the cascade */}
      <motion.div
        style={{ position: 'absolute', width: 12, height: 12, borderRadius: '50%', background: 'var(--amber)', boxShadow: '0 0 18px var(--amber)' }}
        animate={{
          left: [w - 66, w - 66 + dx, w - 66 + dx * 2, w - 66 + dx * 3, w - 66 + dx * 4],
          top: [60, 60 + dy, 60 + dy * 2, 60 + dy * 3, 60 + dy * 4],
          opacity: [0, 1, 1, 1, 0],
        }}
        transition={{ duration: 4, repeat: Infinity, delay: 2, ease: 'easeInOut' }}
      />
    </div>
  )
}

function S04() {
  return (
    <Slide kicker="Classic model #1" title="The Waterfall model" sub="Phases run one after another, like water falling down steps — it never flows back up." accent={AMBER}>
      <div className="row" style={{ gap: 60, alignItems: 'flex-start' }}>
        <WaterfallDiagram />
        <Stagger delay={1.6} stagger={0.14} className="col" style={{ flex: 1, gap: 16 }}>
          <Item className="card" style={{ padding: '18px 22px' }}>
            <div className="tag">Origin</div>
            <p style={{ color: 'var(--text)', marginTop: 4 }}>Described by <b>Winston Royce in 1970</b> — who ironically warned that the pure sequential version is <i>risky</i>.</p>
          </Item>
          <Item className="card" style={{ padding: '18px 22px' }}>
            <div className="tag">Golden rule</div>
            <p style={{ color: 'var(--text)', marginTop: 4 }}>A phase must be <b>finished and signed off</b> before the next one starts.</p>
          </Item>
          <Item className="card" style={{ padding: '18px 22px' }}>
            <div className="tag">Hand-offs</div>
            <p style={{ color: 'var(--text)', marginTop: 4 }}>Teams communicate through <b>documents</b>: each phase produces one deliverable.</p>
          </Item>
          <Item className="card" style={{ padding: '18px 22px', borderColor: 'rgba(245,165,36,.4)' }}>
            <div className="tag" style={{ color: 'var(--amber)' }}>Key consequence</div>
            <p style={{ color: 'var(--text)', marginTop: 4 }}>The customer sees working software <b>only at the very end</b>.</p>
          </Item>
        </Stagger>
      </div>
    </Slide>
  )
}

/* ============================================================
   05 · WATERFALL IN PRACTICE — Gantt example
   ============================================================ */
function S05() {
  const rows = [
    { n: 'Requirements', s: 1, e: 2 },
    { n: 'Design', s: 3, e: 4 },
    { n: 'Development', s: 5, e: 9 },
    { n: 'Testing', s: 10, e: 11 },
    { n: 'Deployment', s: 12, e: 12 },
  ]
  const L = 230
  const M = 99
  return (
    <Slide kicker="Example · Waterfall in practice" title="A 12-month HR & payroll system for a bank" sub="Illustrative example — a classic fixed-scope, fixed-price contract planned as a waterfall." accent={AMBER}>
      <div style={{ position: 'relative', height: 455 }}>
        <div style={{ position: 'absolute', left: L, top: 0, display: 'flex' }}>
          {Array.from({ length: 12 }, (_, i) => (
            <div key={i} className="mono" style={{ width: M, fontSize: 14, color: 'var(--dim)', textAlign: 'center' }}>M{i + 1}</div>
          ))}
        </div>
        {Array.from({ length: 13 }, (_, i) => (
          <div key={i} style={{ position: 'absolute', left: L + i * M, top: 28, bottom: 30, width: 1, background: 'rgba(255,255,255,0.05)' }} />
        ))}
        {rows.map((r, i) => (
          <div key={r.n} style={{ position: 'absolute', left: 0, top: 44 + i * 62, height: 46, right: 0 }}>
            <div style={{ position: 'absolute', left: 0, width: L - 20, height: 46, display: 'flex', alignItems: 'center', fontSize: 20, fontWeight: 600 }}>{r.n}</div>
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }} animate={{ scaleX: 1, opacity: 1 }}
              transition={{ delay: 0.4 + i * 0.45, duration: 0.6, ease }}
              style={{
                position: 'absolute', left: L + (r.s - 1) * M + 4, width: (r.e - r.s + 1) * M - 8, height: 46, borderRadius: 12, transformOrigin: 'left',
                background: 'linear-gradient(90deg, rgba(245,165,36,.55), rgba(245,165,36,.25))', border: '1px solid rgba(245,165,36,.6)',
              }}
            />
          </div>
        ))}
        {/* markers */}
        <Marker x={L + 5.5 * M} top={20} delay={2.8} color="var(--red)" label="Month 6: the bank changes a payroll rule → back to design?" right />
        <Marker x={L + 10 * M} top={20} delay={3.4} color="var(--amber)" label="Month 11: users see the product for the first time" right />
      </div>
      <Stagger delay={3.9} stagger={0.12} className="grid3" style={{ marginTop: 6 }}>
        <Item className="card" style={{ padding: '16px 22px' }}><span className="title" style={{ fontSize: 40, color: 'var(--amber)' }}>~11</span><span className="muted" style={{ fontSize: 18, marginLeft: 12 }}>months before real user feedback</span></Item>
        <Item className="card" style={{ padding: '16px 22px' }}><span className="title" style={{ fontSize: 40, color: 'var(--amber)' }}>1</span><span className="muted" style={{ fontSize: 18, marginLeft: 12 }}>"big-bang" release at the end</span></Item>
        <Item className="card" style={{ padding: '16px 22px' }}><span className="title" style={{ fontSize: 40, color: 'var(--red)' }}>$$$</span><span className="muted" style={{ fontSize: 18, marginLeft: 12 }}>every late change = change request</span></Item>
      </Stagger>
    </Slide>
  )
}

function Marker({ x, top, delay, color, label, right }) {
  return (
    <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay, duration: 0.5 }}
      style={{ position: 'absolute', left: x, top, bottom: 10, width: 2, background: color, boxShadow: `0 0 12px ${color}` }}>
      <div style={{
        position: 'absolute', bottom: -6, [right ? 'right' : 'left']: 10, width: 300, fontSize: 15, lineHeight: 1.35,
        background: 'rgba(12,17,32,.95)', border: `1px solid ${color}`, borderRadius: 12, padding: '8px 12px', color: 'var(--text)', textAlign: right ? 'right' : 'left',
      }}>{label}</div>
    </motion.div>
  )
}

/* ============================================================
   06 · WATERFALL STRENGTHS & LIMITS
   ============================================================ */
function S06() {
  return (
    <Slide kicker="Waterfall · Forces & limits" title="Simple and predictable… until things change" accent={AMBER}>
      <div className="grid2">
        <div className="card glow" style={{ '--accent': GREEN }}>
          <h3 style={{ color: 'var(--green)' }}>Strengths</h3>
          <CheckList kind="good" items={[
            'Clear structure, milestones and deliverables',
            'Budget and deadline estimated up front (fixed-price contracts)',
            'Strong documentation: easy onboarding and audits',
            'Easy to manage, even for less experienced teams',
            'Great when requirements are stable and well understood',
          ]} />
        </div>
        <div className="card glow" style={{ '--accent': 'var(--red)' }}>
          <h3 style={{ color: 'var(--red)' }}>Limits</h3>
          <CheckList kind="bad" delay={0.6} items={[
            'Late feedback: the customer sees the product at the end',
            'Changing requirements is slow and expensive',
            'Testing comes late → bugs are found late',
            'Risk piles up until one "big-bang" delivery',
            'Assumes we can know everything on day one',
          ]} />
        </div>
      </div>
      <motion.div className="card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3 }}
        style={{ marginTop: 22, padding: '16px 24px', display: 'flex', gap: 16, alignItems: 'center', borderColor: 'rgba(245,165,36,.4)' }}>
        <span className="pill" style={{ '--accent': AMBER }}><span className="dot" />Best fit</span>
        <span style={{ fontSize: 20 }}>Short projects with a frozen scope: data migrations, regulatory reports, a small website from a precise spec.</span>
      </motion.div>
    </Slide>
  )
}

/* ============================================================
   07 · V-MODEL
   ============================================================ */
function VModel() {
  const left = ['Requirements analysis', 'System design', 'Architecture design', 'Module design']
  const right = ['Acceptance testing', 'System testing', 'Integration testing', 'Unit testing']
  const bw = 206
  const bh = 54
  const lx = (i) => 10 + i * 62
  const rx = (i) => 900 - 10 - bw - i * 62
  const y = (i) => 10 + i * 96
  const cx = 450
  const cy = 410
  const path = [
    ...left.map((_, i) => `${i ? 'L' : 'M'}${lx(i) + bw / 2} ${y(i) + bh / 2}`),
    `L${cx} ${cy + bh / 2}`,
    ...right.map((_, i) => `L${rx(3 - i) + bw / 2} ${y(3 - i) + bh / 2}`),
  ].join(' ')
  return (
    <svg viewBox="0 0 900 480" width="880" height="470">
      <motion.path d={path} fill="none" stroke="url(#vg)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2.4, ease: 'easeInOut', delay: 0.2 }} />
      <defs>
        <linearGradient id="vg" x1="0" x2="1"><stop offset="0" stopColor="#a78bfa" /><stop offset="0.5" stopColor="#f5a524" /><stop offset="1" stopColor="#34d399" /></linearGradient>
      </defs>
      {left.map((_, i) => (
        <motion.g key={'d' + i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.6 + i * 0.25 }}>
          <line x1={lx(i) + bw} y1={y(i) + bh / 2} x2={rx(i)} y2={y(i) + bh / 2} stroke="rgba(255,255,255,.28)" strokeWidth="1.5" strokeDasharray="6 7" />
          <text x={cx} y={y(i) + bh / 2 - 8} textAnchor="middle" fill="#8d96ab" fontSize="13" fontFamily="JetBrains Mono">tested by</text>
        </motion.g>
      ))}
      {left.map((t, i) => (
        <motion.g key={'l' + i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.3 }}>
          <rect x={lx(i)} y={y(i)} width={bw} height={bh} rx="14" fill="#1a1530" stroke="#a78bfa" strokeOpacity=".6" />
          <text x={lx(i) + bw / 2} y={y(i) + bh / 2 + 6} textAnchor="middle" fill="#e9edf6" fontSize="16" fontWeight="600" fontFamily="Inter">{t}</text>
        </motion.g>
      ))}
      <motion.g initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.5 }} style={{ transformOrigin: `${cx}px ${cy}px` }}>
        <rect x={cx - 110} y={cy} width="220" height={bh} rx="14" fill="#2a1f0b" stroke="#f5a524" strokeOpacity=".7" />
        <text x={cx} y={cy + bh / 2 + 6} textAnchor="middle" fill="#e9edf6" fontSize="18" fontWeight="700" fontFamily="Inter">Coding</text>
      </motion.g>
      {right.map((t, i) => (
        <motion.g key={'r' + i} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.8 + (3 - i) * 0.3 }}>
          <rect x={rx(i)} y={y(i)} width={bw} height={bh} rx="14" fill="#0d2420" stroke="#34d399" strokeOpacity=".6" />
          <text x={rx(i) + bw / 2} y={y(i) + bh / 2 + 6} textAnchor="middle" fill="#e9edf6" fontSize="16" fontWeight="600" fontFamily="Inter">{t}</text>
        </motion.g>
      ))}
      <text x={lx(0)} y="470" fill="#a78bfa" fontSize="14" fontFamily="JetBrains Mono" letterSpacing="2">◀ VERIFICATION · DEFINE</text>
      <text x={900 - 10} y="470" textAnchor="end" fill="#34d399" fontSize="14" fontFamily="JetBrains Mono" letterSpacing="2">VALIDATION · TEST ▶</text>
    </svg>
  )
}

function S07() {
  return (
    <Slide kicker="Classic model #2" title="The V-Model" sub="An evolution of Waterfall: every design phase on the left has a matching test phase on the right." accent={VIOLET}>
      <div className="row" style={{ gap: 40, alignItems: 'flex-start' }}>
        <VModel />
        <Stagger delay={3.3} stagger={0.15} className="col" style={{ flex: 1, gap: 16 }}>
          <Item className="card" style={{ padding: '18px 22px' }}>
            <div className="tag" style={{ color: 'var(--violet)' }}>Key idea</div>
            <p style={{ color: 'var(--text)', marginTop: 4 }}>Tests are <b>designed at the same time</b> as the matching requirement, not after the code.</p>
          </Item>
          <Item className="card" style={{ padding: '18px 22px' }}>
            <div className="tag" style={{ color: 'var(--violet)' }}>Example</div>
            <p style={{ color: 'var(--text)', marginTop: 4 }}>"Car brakes within 40 m at 100 km/h" is written <b>with its acceptance test</b>.</p>
          </Item>
          <Item className="card" style={{ padding: '18px 22px' }}>
            <div className="tag" style={{ color: 'var(--violet)' }}>Origin</div>
            <p style={{ color: 'var(--text)', marginTop: 4 }}>Formalised in Germany (<b>V-Modell</b>, 1980s–90s) for government & defence projects.</p>
          </Item>
        </Stagger>
      </div>
    </Slide>
  )
}

/* ============================================================
   08 · V-MODEL STRENGTHS / LIMITS / WHERE
   ============================================================ */
function S08() {
  const uses = [
    { d: 'Automotive', s: 'ISO 26262', e: 'Airbag & braking software' },
    { d: 'Aerospace', s: 'DO-178C', e: 'Flight-control systems' },
    { d: 'Medical devices', s: 'IEC 62304', e: 'Pacemakers, infusion pumps' },
    { d: 'Railway', s: 'EN 50128', e: 'Signalling systems' },
  ]
  return (
    <Slide kicker="V-Model · Forces & limits" title="Built for safety and traceability" accent={VIOLET}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1.05fr', gap: 22 }}>
        <div className="card glow" style={{ '--accent': GREEN }}>
          <h3 style={{ color: 'var(--green)' }}>Strengths</h3>
          <CheckList small kind="good" items={[
            'Testing is planned from day one',
            'Full traceability: requirement ↔ test',
            'Design errors caught early in reviews',
            'Matches certification standards',
            'Very clear verification at each level',
          ]} />
        </div>
        <div className="card glow" style={{ '--accent': 'var(--red)' }}>
          <h3 style={{ color: 'var(--red)' }}>Limits</h3>
          <CheckList small kind="bad" delay={0.6} items={[
            'Still rigid: change remains expensive',
            'No working software until late',
            'Very heavy documentation & cost',
            'Poor fit for unclear requirements',
            'Long time before any user feedback',
          ]} />
        </div>
        <div className="card" style={{ borderColor: 'rgba(167,139,250,.35)' }}>
          <h3 style={{ color: 'var(--violet)' }}>Where it shines</h3>
          <Stagger delay={0.9} stagger={0.12} className="col" style={{ gap: 12, marginTop: 6 }}>
            {uses.map((u) => (
              <Item key={u.d} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 14px', borderRadius: 14, background: 'rgba(167,139,250,.07)' }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 19 }}>{u.d}</div>
                  <div className="muted" style={{ fontSize: 15 }}>{u.e}</div>
                </div>
                <span className="pill mono" style={{ fontSize: 13 }}>{u.s}</span>
              </Item>
            ))}
          </Stagger>
        </div>
      </div>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }} style={{ textAlign: 'center', marginTop: 26, fontSize: 22, color: 'var(--muted)' }}>
        When a bug can cost a life, <b style={{ color: 'var(--text)' }}>proof and traceability matter more than speed.</b>
      </motion.p>
    </Slide>
  )
}

/* ============================================================
   09 · COST OF CHANGE — interactive
   ============================================================ */
function S09() {
  const phases = [
    { n: 'Requirements', c: 1 },
    { n: 'Design', c: 5 },
    { n: 'Coding', c: 10 },
    { n: 'Testing', c: 25 },
    { n: 'Production', c: 100 },
  ]
  const [sel, setSel] = useState(4)
  const maxH = 330
  return (
    <Slide kicker="The core problem" title="The later a change, the more it costs" sub="Click a phase: when does the customer change their mind?" accent="var(--red)"
      source="Rule of thumb popularised by Barry Boehm, Software Engineering Economics (1981) — orders of magnitude, not exact values">
      <div className="row" style={{ gap: 50, alignItems: 'flex-end' }}>
        <div style={{ position: 'relative', display: 'flex', gap: 26, alignItems: 'flex-end', height: maxH + 120, paddingTop: 30 }}>
          {/* zones */}
          <div style={{ position: 'absolute', left: -10, width: 3 * 150 - 4, top: 0, height: 26, borderRadius: 8, background: 'rgba(52,211,153,.12)', border: '1px dashed rgba(52,211,153,.5)', fontSize: 14, display: 'grid', placeItems: 'center', color: 'var(--green)' }}>Agile feedback happens here (every sprint)</div>
          <div style={{ position: 'absolute', left: 3 * 150 - 4, width: 2 * 150 - 6, top: 0, height: 26, borderRadius: 8, background: 'rgba(248,113,113,.12)', border: '1px dashed rgba(248,113,113,.5)', fontSize: 14, display: 'grid', placeItems: 'center', color: 'var(--red)' }}>Waterfall feedback happens here</div>
          {phases.map((p, i) => {
            const on = i === sel
            return (
              <button key={p.n} onClick={() => setSel(i)} style={{ width: 124, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
                <span className="mono" style={{ fontSize: 18, color: on ? 'var(--text)' : 'var(--muted)' }}>{p.c}×</span>
                <motion.div
                  initial={{ height: 0 }} animate={{ height: Math.max(6, (p.c / 100) * maxH) }}
                  transition={{ delay: 0.3 + i * 0.15, duration: 0.9, ease }}
                  style={{
                    width: '100%', borderRadius: 12,
                    background: on ? (i < 3 ? 'linear-gradient(180deg,#34d399,#0e7a5a)' : 'linear-gradient(180deg,#f87171,#9b2c2c)') : 'rgba(255,255,255,.1)',
                    boxShadow: on ? `0 0 30px ${i < 3 ? 'rgba(52,211,153,.4)' : 'rgba(248,113,113,.4)'}` : 'none',
                    transition: 'background .3s, box-shadow .3s',
                  }}
                />
                <span style={{ fontSize: 17, fontWeight: 600, color: on ? 'var(--text)' : 'var(--muted)' }}>{p.n}</span>
              </button>
            )
          })}
        </div>
        <div className="col" style={{ flex: 1, gap: 18, paddingBottom: 30 }}>
          <AnimatePresence mode="wait">
            <motion.div key={sel} className="card" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.3 }}
              style={{ borderColor: sel < 3 ? 'rgba(52,211,153,.5)' : 'rgba(248,113,113,.5)' }}>
              <div className="tag">Change found during {phases[sel].n}</div>
              <div className="title" style={{ fontSize: 96, color: sel < 3 ? 'var(--green)' : 'var(--red)', margin: '6px 0' }}>{phases[sel].c}×</div>
              <p>
                {[
                  'Just edit a sentence in the specification.',
                  'Update the design documents and diagrams.',
                  'Rewrite code that was already written.',
                  'Rewrite code, re-test, re-document, re-plan.',
                  'Hotfix in production, data migration, unhappy users, reputation damage.',
                ][sel]}
              </p>
            </motion.div>
          </AnimatePresence>
          <p style={{ fontSize: 21, lineHeight: 1.5 }}>
            <b>This is why Agile was born:</b> <span className="muted">show working software early, so changes are found while they are still cheap.</span>
          </p>
        </div>
      </div>
    </Slide>
  )
}

/* ============================================================
   10 · AGILE MANIFESTO
   ============================================================ */
function S10() {
  const values = [
    ['Individuals and interactions', 'processes and tools'],
    ['Working software', 'comprehensive documentation'],
    ['Customer collaboration', 'contract negotiation'],
    ['Responding to change', 'following a plan'],
  ]
  return (
    <Slide kicker="The agile mindset" title="The Agile Manifesto" sub="February 2001 · Snowbird, Utah · 17 software practitioners agree on 4 values and 12 principles." accent={GREEN}>
      <div className="col" style={{ gap: 16, marginTop: 6 }}>
        {values.map(([a, b], i) => (
          <motion.div key={a} className="card" style={{ display: 'grid', gridTemplateColumns: '1fr 110px 1fr', alignItems: 'center', padding: '20px 30px' }}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.25, duration: 0.6, ease }}>
            <span style={{ fontFamily: 'var(--display)', fontSize: 34, fontWeight: 700, color: 'var(--green)' }}>{a}</span>
            <span className="mono" style={{ textAlign: 'center', color: 'var(--dim)', fontSize: 18 }}>over</span>
            <motion.span initial={{ opacity: 1 }} animate={{ opacity: 0.42 }} transition={{ delay: 1.6 + i * 0.25, duration: 0.8 }}
              style={{ fontFamily: 'var(--display)', fontSize: 30, fontWeight: 500, color: 'var(--muted)', textAlign: 'right' }}>{b}</motion.span>
          </motion.div>
        ))}
      </div>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.8 }} style={{ textAlign: 'center', marginTop: 26, fontSize: 21, color: 'var(--muted)' }}>
        The right side still has value — <b style={{ color: 'var(--text)' }}>the left side simply matters more.</b>
      </motion.p>
    </Slide>
  )
}

/* ============================================================
   11 · HOW AGILE WORKS — loop + increments
   ============================================================ */
function AgileLoop({ sprint }) {
  const nodes = ['Plan', 'Design', 'Build', 'Test', 'Review']
  const R = 175
  const C = 220
  return (
    <svg width="440" height="440" viewBox="0 0 440 440">
      <circle cx={C} cy={C} r={R} fill="none" stroke="rgba(52,211,153,.4)" strokeWidth="2.5" strokeDasharray="5 9" />
      <g className="spin" style={{ transformOrigin: `${C}px ${C}px` }}>
        <circle cx={C} cy={C - R} r="9" fill="#34d399" style={{ filter: 'drop-shadow(0 0 10px #34d399)' }} />
      </g>
      {nodes.map((n, i) => {
        const a = (i / nodes.length) * Math.PI * 2 - Math.PI / 2
        const x = C + R * Math.cos(a)
        const y = C + R * Math.sin(a)
        return (
          <motion.g key={n} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 + i * 0.12 }} style={{ transformOrigin: `${x}px ${y}px` }}>
            <rect x={x - 54} y={y - 22} width="108" height="44" rx="22" fill="#0d1f1b" stroke="#34d399" strokeOpacity=".55" />
            <text x={x} y={y + 6} textAnchor="middle" fill="#e9edf6" fontSize="17" fontWeight="600" fontFamily="Inter">{n}</text>
          </motion.g>
        )
      })}
      <text x={C} y={C - 14} textAnchor="middle" fill="#8d96ab" fontSize="15" fontFamily="JetBrains Mono" letterSpacing="3">SPRINT</text>
      <AnimatePresence mode="wait">
        <motion.text key={sprint} x={C} y={C + 44} textAnchor="middle" fill="#34d399" fontSize="64" fontWeight="700" fontFamily="Space Grotesk"
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
          {sprint}
        </motion.text>
      </AnimatePresence>
      <text x={C} y={C + 74} textAnchor="middle" fill="#5d6579" fontSize="14" fontFamily="Inter">1–4 weeks each</text>
    </svg>
  )
}

function S11() {
  const inc = ['Browse restaurants & menus', 'Cart & checkout', 'Online payment', 'Live order tracking', 'Ratings & reviews']
  const [sprint, setSprint] = useState(1)
  useEffect(() => {
    const t = setInterval(() => setSprint((s) => (s >= inc.length ? 1 : s + 1)), 4000)
    return () => clearInterval(t)
  }, [inc.length])
  return (
    <Slide kicker="How Agile works" title="Small loops that deliver working software" sub="Example: a food-delivery app. Every sprint ends with something real that users can try." accent={GREEN}>
      <div className="row" style={{ gap: 56, alignItems: 'center' }}>
        <AgileLoop sprint={sprint} />
        <div className="col" style={{ flex: 1, gap: 12 }}>
          {inc.map((t, i) => {
            const done = i < sprint
            return (
              <motion.div key={t} className="card" animate={{ opacity: done ? 1 : 0.28, x: done ? 0 : 20 }} transition={{ duration: 0.5, ease }}
                style={{ padding: '14px 20px', display: 'flex', alignItems: 'center', gap: 16, borderColor: i === sprint - 1 ? 'rgba(52,211,153,.6)' : undefined }}>
                <span className="mono" style={{ fontSize: 14, color: 'var(--green)', width: 86 }}>SPRINT {i + 1}</span>
                <span style={{ fontSize: 20, fontWeight: 600, flex: 1 }}>{t}</span>
                {done && <span className="pill" style={{ fontSize: 13, '--accent': GREEN }}><span className="dot" />released</span>}
              </motion.div>
            )
          })}
          <div className="row" style={{ gap: 10, marginTop: 10, flexWrap: 'wrap', alignItems: 'center' }}>
            <span className="tag" style={{ marginRight: 6 }}>Agile frameworks</span>
            {['Scrum', 'Kanban', 'Extreme Programming (XP)', 'Lean', 'SAFe'].map((f) => (
              <span key={f} className="pill" style={{ fontSize: 15 }}>{f}</span>
            ))}
          </div>
        </div>
      </div>
    </Slide>
  )
}

/* ============================================================
   12 · VALUE OVER TIME — interactive chart
   ============================================================ */
function S12() {
  const [mode, setMode] = useState('both')
  const W = 820
  const H = 400
  const P = 44
  const x = (m) => P + (m / 12) * (W - P * 2)
  const y = (v) => H - P - (v / 100) * (H - P * 2)
  const wf = `M${x(0)} ${y(0)} L${x(11.6)} ${y(0)} L${x(12)} ${y(85)}`
  let ag = `M${x(0)} ${y(0)}`
  for (let m = 1; m <= 12; m++) {
    const v = Math.min(100, m * 8.3)
    ag += ` L${x(m)} ${y((m - 1) * 8.3)} L${x(m)} ${y(v)}`
  }
  const agArea = ag + ` L${x(12)} ${y(0)} Z`
  const show = (k) => mode === 'both' || mode === k
  return (
    <Slide kicker="Time & key improvements" title="Agile delivers value from the first month" sub="Business value delivered to users over a 12-month project (illustrative)." accent={GREEN}>
      <div className="row" style={{ gap: 40, alignItems: 'flex-start' }}>
        <div className="card" style={{ padding: 18 }}>
          <div className="row" style={{ justifyContent: 'space-between', alignItems: 'center', marginBottom: 6, padding: '0 8px' }}>
            <Segmented value={mode} onChange={setMode} options={[{ value: 'waterfall', label: 'Waterfall' }, { value: 'agile', label: 'Agile' }, { value: 'both', label: 'Both' }]} />
            <Hint>toggle the curves</Hint>
          </div>
          <svg width={W} height={H}>
            {[0, 25, 50, 75, 100].map((v) => (
              <g key={v}>
                <line x1={P} x2={W - P} y1={y(v)} y2={y(v)} stroke="rgba(255,255,255,.06)" />
                <text x={P - 10} y={y(v) + 4} textAnchor="end" fill="#5d6579" fontSize="12" fontFamily="JetBrains Mono">{v}%</text>
              </g>
            ))}
            {[0, 3, 6, 9, 12].map((m) => (
              <text key={m} x={x(m)} y={H - P + 22} textAnchor="middle" fill="#5d6579" fontSize="12" fontFamily="JetBrains Mono">M{m}</text>
            ))}
            <AnimatePresence>
              {show('agile') && (
                <motion.g key="ag" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <path d={agArea} fill="url(#agf)" />
                  <motion.path d={ag} fill="none" stroke="#34d399" strokeWidth="3.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.8, ease: 'easeInOut' }} />
                  <circle cx={x(1)} cy={y(8.3)} r="7" fill="#34d399" />
                  <text x={x(1) + 12} y={y(8.3) - 12} fill="#34d399" fontSize="15" fontWeight="600" fontFamily="Inter">First value: month 1</text>
                </motion.g>
              )}
              {show('waterfall') && (
                <motion.g key="wf" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <motion.path d={wf} fill="none" stroke="#f5a524" strokeWidth="3.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.8, ease: 'easeInOut' }} />
                  <circle cx={x(12)} cy={y(85)} r="7" fill="#f5a524" />
                  <text x={x(11.5)} y={y(30)} textAnchor="end" fill="#f5a524" fontSize="15" fontWeight="600" fontFamily="Inter">First value: month 12 (if still relevant)</text>
                </motion.g>
              )}
            </AnimatePresence>
            <defs>
              <linearGradient id="agf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#34d399" stopOpacity=".28" /><stop offset="1" stopColor="#34d399" stopOpacity="0" /></linearGradient>
            </defs>
          </svg>
        </div>
        <Stagger delay={0.6} stagger={0.1} className="col" style={{ flex: 1, gap: 12 }}>
          {[
            ['Time to first release', 'months → weeks'],
            ['Feedback loop', 'end of project → every sprint'],
            ['Risks discovered', 'late → early'],
            ['Testing', 'at the end → continuous'],
            ['Priorities', 'frozen → re-ordered each sprint'],
          ].map(([k, v]) => (
            <Item key={k} className="card" style={{ padding: '14px 20px' }}>
              <div className="tag">{k}</div>
              <div style={{ fontSize: 21, fontWeight: 600, marginTop: 4 }}>
                {v.split('→')[0]}<span style={{ color: 'var(--green)' }}>→{v.split('→')[1]}</span>
              </div>
            </Item>
          ))}
        </Stagger>
      </div>
    </Slide>
  )
}

/* ============================================================
   13 · NUMBERS — CHAOS report
   ============================================================ */
function S13() {
  const data = [
    { k: 'Successful', a: 39, w: 11, c: 'var(--green)' },
    { k: 'Challenged', a: 52, w: 60, c: 'var(--amber)' },
    { k: 'Failed', a: 9, w: 29, c: 'var(--red)' },
  ]
  return (
    <Slide kicker="Results in numbers" title="Agile projects succeed more often" sub="Outcome of ~10,000 software projects (2011–2015), Agile vs Waterfall." accent={GREEN} source="Standish Group, CHAOS Report 2015">
      <div className="row" style={{ gap: 56, alignItems: 'center' }}>
        <div className="col" style={{ flex: 1.4, gap: 28 }}>
          {data.map((d, i) => (
            <div key={d.k}>
              <div style={{ fontSize: 20, fontWeight: 600, marginBottom: 10, color: d.c }}>{d.k}</div>
              {[['Agile', d.a, 0.9], ['Waterfall', d.w, 0.45]].map(([lab, v, op], j) => (
                <div key={lab} className="row" style={{ alignItems: 'center', gap: 14, marginBottom: 8 }}>
                  <span className="mono" style={{ width: 100, fontSize: 14, color: 'var(--muted)' }}>{lab}</span>
                  <div style={{ flex: 1, height: 30, borderRadius: 10, background: 'rgba(255,255,255,.05)', overflow: 'hidden' }}>
                    <motion.div initial={{ width: 0 }} animate={{ width: `${v}%` }} transition={{ delay: 0.4 + i * 0.3 + j * 0.15, duration: 1.1, ease }}
                      style={{ height: '100%', borderRadius: 10, background: d.c, opacity: op }} />
                  </div>
                  <span className="mono" style={{ width: 54, fontSize: 18, fontWeight: 600 }}><Counter to={v} delay={0.4 + i * 0.3 + j * 0.15} suffix="%" /></span>
                </div>
              ))}
            </div>
          ))}
        </div>
        <Stagger delay={1.6} stagger={0.2} className="col" style={{ flex: 1, gap: 22 }}>
          <Item className="card glow" style={{ '--accent': GREEN }}>
            <div className="title" style={{ fontSize: 88, color: 'var(--green)' }}><Counter to={3.5} decimals={1} delay={1.8} suffix="×" /></div>
            <p>more likely to <b style={{ color: 'var(--text)' }}>succeed</b> with Agile (39% vs 11%)</p>
          </Item>
          <Item className="card glow" style={{ '--accent': 'var(--red)' }}>
            <div className="title" style={{ fontSize: 88, color: 'var(--red)' }}><Counter to={3} delay={2} suffix="×" /></div>
            <p>less likely to <b style={{ color: 'var(--text)' }}>fail</b> with Agile (9% vs 29%)</p>
          </Item>
        </Stagger>
      </div>
    </Slide>
  )
}

/* ============================================================
   14 · BIG COMPANIES — clickable cards
   ============================================================ */
const COMPANIES = [
  { id: 'ing', name: 'ING Bank', sector: 'Banking · 2015', color: '#ff7a00', head: 'Releases every 2–3 weeks',
    before: 'Classic departments (IT, marketing, product) and a few big software releases per year.',
    change: 'Reorganised ~3,500 head-office staff into small multidisciplinary "squads" and "tribes", inspired by Spotify.',
    after: 'Releases went from a few per year to every 2–3 weeks; faster time to market and higher employee engagement.',
    lesson: 'Agile is an organisational change, not only an IT method.' },
  { id: 'ms', name: 'Microsoft', sector: 'Developer Division · 2010s', color: '#60a5fa', head: '2–3 years → 3-week sprints',
    before: 'Big products shipped every 2–3 years with long design and stabilisation phases.',
    change: 'Teams moved to 3-week sprints, small feature teams and continuous delivery (Azure DevOps).',
    after: 'New features reach millions of users every few weeks; the roadmap is driven by real usage data.',
    lesson: 'Even huge, legacy products can move to short cycles.' },
  { id: 'spotify', name: 'Spotify', sector: 'Music streaming · 2012+', color: '#1ed760', head: 'Autonomous squads at scale',
    before: 'A fast-growing startup at risk of slowing down as it hired hundreds of engineers.',
    change: 'Small autonomous squads grouped into tribes, with chapters and guilds to share skills.',
    after: 'Many teams able to build, test and release independently; the model inspired companies worldwide.',
    lesson: 'Copy the principles (autonomy + alignment), not the org chart — Spotify keeps adapting it.' },
  { id: 'fbi', name: 'FBI Sentinel', sector: 'Government · USA', color: '#a78bfa', head: 'A failing project rescued',
    before: 'A case-management system built with a traditional contract approach: over $400M spent, still not usable by 2010.',
    change: 'The FBI took the project in-house with a small agile team working in short sprints.',
    after: 'The system was delivered in 2012 for a small fraction of the money already spent.',
    lesson: 'Delivering in small verified pieces reduces risk on large projects.' },
  { id: 'sf', name: 'Salesforce', sector: 'SaaS · 2006', color: '#22d3ee', head: '3 predictable releases / year',
    before: 'Release dates kept slipping and releases became less frequent as the company grew.',
    change: 'Moved all R&D teams to an agile, Scrum-based process at once.',
    after: 'Three predictable major releases every year (Spring, Summer, Winter) — a cadence kept ever since.',
    lesson: 'A reliable rhythm builds customer trust.' },
  { id: 'amz', name: 'Amazon', sector: 'E-commerce & cloud', color: '#f5a524', head: 'A deploy every ~11.6 s (2011)',
    before: 'A large monolithic website where teams waited on each other to release.',
    change: '"Two-pizza" teams owning their service end-to-end, with automated testing and deployment.',
    after: 'By 2011, a production deployment every ~11.6 seconds on average.',
    lesson: 'Agile + DevOps make releasing a non-event.' },
]

function S14() {
  const [open, setOpen] = useState(null)
  const c = COMPANIES.find((x) => x.id === open)
  return (
    <Slide kicker="Real-world proof" title="Big companies that won by going agile" sub="Click a company to see before → change → after." accent={GREEN}>
      <div className="grid3" style={{ gap: 18 }}>
        {COMPANIES.map((co, i) => (
          <motion.button key={co.id} layoutId={'co-' + co.id} onClick={() => setOpen(co.id)} className="card"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.08 }}
            whileHover={{ y: -4, borderColor: co.color }}
            style={{ textAlign: 'left', minHeight: 205, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div className="row" style={{ alignItems: 'center', gap: 14 }}>
              <span style={{ width: 46, height: 46, borderRadius: 14, background: co.color, color: '#0b0f1a', display: 'grid', placeItems: 'center', fontWeight: 800, fontSize: 20, fontFamily: 'var(--display)' }}>{co.name[0]}</span>
              <div>
                <div style={{ fontFamily: 'var(--display)', fontSize: 25, fontWeight: 700 }}>{co.name}</div>
                <div className="muted" style={{ fontSize: 15 }}>{co.sector}</div>
              </div>
            </div>
            <div style={{ fontSize: 21, fontWeight: 600, color: co.color, marginTop: 16 }}>{co.head}</div>
          </motion.button>
        ))}
      </div>
      <Hint>click any card</Hint>
      <AnimatePresence>
        {c && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}
              style={{ position: 'absolute', inset: '-20px -40px', background: 'rgba(7,10,19,.88)', borderRadius: 24, zIndex: 5 }} />
            <motion.div layoutId={'co-' + c.id} className="card" onClick={() => setOpen(null)}
              style={{ position: 'absolute', left: 120, right: 120, top: -10, zIndex: 6, padding: 36, borderColor: c.color, background: '#0d1222', cursor: 'pointer' }}>
              <div className="row" style={{ alignItems: 'center', gap: 16, marginBottom: 22 }}>
                <span style={{ width: 56, height: 56, borderRadius: 16, background: c.color, color: '#0b0f1a', display: 'grid', placeItems: 'center', fontWeight: 800, fontSize: 24, fontFamily: 'var(--display)' }}>{c.name[0]}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: 'var(--display)', fontSize: 34, fontWeight: 700 }}>{c.name}</div>
                  <div className="muted" style={{ fontSize: 16 }}>{c.sector}</div>
                </div>
                <span className="muted" style={{ fontSize: 14 }}>click to close</span>
              </div>
              <Stagger delay={0.15} stagger={0.1} className="grid3">
                {[['Before', c.before, 'var(--red)'], ['The change', c.change, 'var(--amber)'], ['After', c.after, 'var(--green)']].map(([k, v, col]) => (
                  <Item key={k} style={{ padding: 18, borderRadius: 16, background: 'rgba(255,255,255,.04)', borderTop: `3px solid ${col}` }}>
                    <div className="tag" style={{ color: col }}>{k}</div>
                    <p style={{ fontSize: 19, marginTop: 8, lineHeight: 1.5 }}>{v}</p>
                  </Item>
                ))}
              </Stagger>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} style={{ marginTop: 20, fontSize: 21 }}>
                <span className="tag" style={{ marginRight: 10 }}>Lesson</span><b>{c.lesson}</b>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </Slide>
  )
}

/* ============================================================
   15 · COMPARISON TABLE
   ============================================================ */
function S15() {
  const rows = [
    ['Philosophy', 'Predictive, sequential', 'Predictive + test-driven', 'Adaptive, iterative'],
    ['Requirements', 'Frozen up front', 'Frozen, linked to tests', 'Evolve every sprint'],
    ['Customer role', 'Start and end', 'Start and acceptance', 'All the time'],
    ['Delivery', 'One final release', 'One final release', 'Every 1–4 weeks'],
    ['Testing', 'After coding', 'Planned early, run late', 'Continuous, automated'],
    ['Change', 'Expensive', 'Expensive', 'Welcome'],
    ['Documentation', 'Heavy', 'Very heavy', 'Just enough'],
    ['Risk discovered', 'Late', 'Mid-late', 'Early'],
  ]
  return (
    <Slide kicker="Side by side" title="Waterfall vs V-Model vs Agile" accent={CYAN}>
      <div className="card" style={{ padding: '10px 14px' }}>
        <table className="ctable">
          <thead>
            <tr>
              <th />
              <th style={{ color: 'var(--amber)' }}>Waterfall</th>
              <th style={{ color: 'var(--violet)' }}>V-Model</th>
              <th style={{ color: 'var(--green)' }}>Agile</th>
            </tr>
          </thead>
          <motion.tbody variants={containerV(0.09, 0.3)} initial="hidden" animate="show">
            {rows.map((r) => (
              <motion.tr key={r[0]} variants={itemV}>
                {r.map((c, j) => (
                  <td key={j} style={j === 3 ? { color: 'var(--text)' } : null}>{c}</td>
                ))}
              </motion.tr>
            ))}
          </motion.tbody>
        </table>
      </div>
    </Slide>
  )
}

/* ============================================================
   16 · WHEN TO CHOOSE — decision helper
   ============================================================ */
const QUESTIONS = [
  { q: 'Requirements are clear and unlikely to change', y: { W: 2, V: 2, A: -1 }, n: { A: 2 } },
  { q: 'Safety-critical or must pass certification', y: { V: 4 }, n: { A: 1 } },
  { q: 'The customer can give feedback regularly', y: { A: 2 }, n: { W: 1, V: 1 } },
  { q: 'Fast time-to-market is important', y: { A: 2 }, n: { W: 1 } },
  { q: 'Product or technology is new / uncertain', y: { A: 2 }, n: { W: 1, V: 1 } },
  { q: 'Fixed-price, fixed-scope contract', y: { W: 2, V: 1 }, n: { A: 1 } },
]
const PRESETS = [
  { name: 'Startup mobile app', a: [false, false, true, true, true, false] },
  { name: 'Pacemaker software', a: [true, true, false, false, false, true] },
  { name: 'Small site, fixed spec', a: [true, false, false, false, false, true] },
  { name: 'Regulated banking app', a: [false, true, true, true, true, false] },
]
const METHODS = {
  W: { name: 'Waterfall', color: 'var(--amber)', why: 'Stable, well-known scope with a fixed contract: plan once, execute, deliver.' },
  V: { name: 'V-Model', color: 'var(--violet)', why: 'Safety or certification matters most: every requirement needs a matching, documented test.' },
  A: { name: 'Agile', color: 'var(--green)', why: 'Uncertainty and speed matter: deliver small increments and learn from real feedback.' },
}

function S16() {
  const [ans, setAns] = useState(PRESETS[0].a)
  const score = { W: 0, V: 0, A: 0 }
  ans.forEach((v, i) => {
    const eff = v ? QUESTIONS[i].y : QUESTIONS[i].n
    Object.entries(eff).forEach(([k, s]) => (score[k] += s))
  })
  const max = Math.max(1, ...Object.values(score))
  const sorted = Object.entries(score).sort((a, b) => b[1] - a[1])
  const best = sorted[0][0]
  const hybrid = sorted[0][1] - sorted[1][1] <= 1
  return (
    <Slide kicker="When to choose which" title="Decision helper" sub="Answer for your project — or pick an example scenario." accent={CYAN}>
      <div className="row" style={{ gap: 36, alignItems: 'flex-start' }}>
        <div className="col" style={{ flex: 1.15, gap: 10 }}>
          <div className="row" style={{ gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
            {PRESETS.map((p) => (
              <button key={p.name} className={'btn' + (JSON.stringify(p.a) === JSON.stringify(ans) ? ' on' : '')} style={{ '--accent': CYAN, fontSize: 15, padding: '8px 14px' }} onClick={() => setAns(p.a)}>{p.name}</button>
            ))}
          </div>
          {QUESTIONS.map((q, i) => (
            <div key={q.q} className="card" style={{ padding: '12px 18px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14 }}>
              <span style={{ fontSize: 19 }}>{q.q}</span>
              <button onClick={() => setAns(ans.map((v, j) => (j === i ? !v : v)))}
                style={{ width: 64, height: 34, borderRadius: 999, background: ans[i] ? 'var(--green)' : 'rgba(255,255,255,.12)', position: 'relative', flex: 'none', transition: 'background .25s' }}>
                <motion.span layout transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  style={{ position: 'absolute', top: 4, left: ans[i] ? 34 : 4, width: 26, height: 26, borderRadius: '50%', background: '#fff' }} />
              </button>
            </div>
          ))}
        </div>
        <div className="col" style={{ flex: 1, gap: 18 }}>
          <div className="card">
            {Object.entries(METHODS).map(([k, m]) => (
              <div key={k} style={{ marginBottom: 16 }}>
                <div className="row" style={{ justifyContent: 'space-between', fontSize: 19, fontWeight: 600, marginBottom: 6 }}>
                  <span style={{ color: m.color }}>{m.name}</span>
                  <span className="mono muted">{Math.max(0, score[k])}</span>
                </div>
                <div style={{ height: 14, borderRadius: 8, background: 'rgba(255,255,255,.06)' }}>
                  <motion.div animate={{ width: `${(Math.max(0, score[k]) / max) * 100}%` }} transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    style={{ height: '100%', borderRadius: 8, background: m.color }} />
                </div>
              </div>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={best + hybrid} className="card glow" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }}
              style={{ '--accent': METHODS[best].color, borderColor: METHODS[best].color }}>
              <div className="tag">Recommendation</div>
              <div className="title" style={{ fontSize: 46, color: METHODS[best].color, margin: '6px 0 8px' }}>
                {hybrid ? `${METHODS[best].name} + ${METHODS[sorted[1][0]].name}` : METHODS[best].name}
              </div>
              <p>{hybrid ? 'Scores are close: consider a hybrid — plan and contract the classic way, deliver in short iterations.' : METHODS[best].why}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Slide>
  )
}

/* ============================================================
   17 · CONCLUSION
   ============================================================ */
function S17() {
  const take = [
    { n: '01', t: 'No silver bullet', d: 'The project context — not fashion — decides the method.', c: CYAN },
    { n: '02', t: 'Stable & critical → classic', d: 'Fixed scope, regulation, safety: Waterfall or V-Model.', c: AMBER },
    { n: '03', t: 'Uncertain & fast → Agile', d: 'Changing needs, competition, innovation: short iterations.', c: GREEN },
    { n: '04', t: 'Hybrids are common', d: 'Many companies plan & contract classically, then build in sprints.', c: VIOLET },
  ]
  return (
    <Slide kicker="Conclusion" title="Key takeaways" accent={CYAN}>
      <Stagger className="grid4" stagger={0.14}>
        {take.map((t) => (
          <Item key={t.n} className="card glow" style={{ '--accent': t.c, minHeight: 250 }}>
            <div className="mono" style={{ color: t.c, fontSize: 18 }}>{t.n}</div>
            <h3 style={{ marginTop: 14, fontSize: 27 }}>{t.t}</h3>
            <p>{t.d}</p>
          </Item>
        ))}
      </Stagger>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }}
        className="row" style={{ marginTop: 50, alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div className="title" style={{ fontSize: 64 }}>Thank you! <span className="grad" style={{ '--g1': '#34d399', '--g2': '#22d3ee' }}>Questions?</span></div>
        </div>
      </motion.div>
    </Slide>
  )
}

/* ============================================================
   18 · QUICK QUIZ (MCQ)
   ============================================================ */
const MCQ = [
  { q: 'In Waterfall, when does the customer first see working software?',
    o: ['After the first sprint', 'At the very end of the project', 'During the design phase', 'Every two weeks'], a: 1 },
  { q: 'What is the key idea of the V-Model?',
    o: ['No documentation at all', 'Each development phase is paired with a test level', 'Short sprints of 1–4 weeks', 'Deploying many times a day'], a: 1 },
  { q: 'How long does a typical Agile sprint last?',
    o: ['1 day', '1–4 weeks', '6 months', '1–2 years'], a: 1 },
  { q: 'Which project fits the V-Model best?',
    o: ['A startup testing a new app idea', 'A small marketing website', 'Pacemaker (medical device) software', 'A weekend hackathon prototype'], a: 2 },
]

function S18() {
  const [picked, setPicked] = useState(Array(MCQ.length).fill(null))
  const answered = picked.filter((p) => p !== null).length
  const score = picked.filter((p, i) => p === MCQ[i].a).length
  return (
    <Slide kicker="Check your understanding" title="Quick quiz" sub="Four questions — click an answer to reveal it." accent={VIOLET}>
      <Stagger className="grid2" stagger={0.1} style={{ gap: 20 }}>
        {MCQ.map((m, i) => (
          <Item key={i} className="card" style={{ padding: '18px 22px' }}>
            <div className="row" style={{ gap: 12, alignItems: 'baseline', marginBottom: 12 }}>
              <span className="mono" style={{ color: VIOLET, fontSize: 18 }}>Q{i + 1}</span>
              <span style={{ fontSize: 21, fontWeight: 600, lineHeight: 1.3 }}>{m.q}</span>
            </div>
            <div className="grid2" style={{ gap: 8 }}>
              {m.o.map((opt, j) => {
                const done = picked[i] !== null
                const right = j === m.a
                const chosen = picked[i] === j
                const c = done && right ? 'var(--green)' : done && chosen ? 'var(--red)' : null
                return (
                  <button key={j} className="btn" disabled={done}
                    onClick={() => setPicked(picked.map((p, k) => (k === i ? j : p)))}
                    style={{ fontSize: 16, padding: '9px 12px', textAlign: 'left', display: 'flex', alignItems: 'center', gap: 8,
                      cursor: done ? 'default' : 'pointer', opacity: done && !right && !chosen ? 0.45 : 1,
                      ...(c ? { borderColor: c, background: `color-mix(in srgb, ${c} 18%, transparent)` } : null) }}>
                    <span className="mono muted" style={{ fontSize: 14 }}>{'ABCD'[j]}</span>
                    <span style={{ flex: 1 }}>{opt}</span>
                    {c && <span style={{ width: 18, height: 18, color: c, flex: 'none' }}>{right ? Icons.check : Icons.cross}</span>}
                  </button>
                )
              })}
            </div>
          </Item>
        ))}
      </Stagger>
      <div className="row" style={{ marginTop: 22, alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: 22 }}>
          {answered === MCQ.length
            ? <>Score: <b style={{ color: score === MCQ.length ? 'var(--green)' : VIOLET }}>{score} / {MCQ.length}</b>{score === MCQ.length && ' — perfect!'}</>
            : <span className="muted">{answered} / {MCQ.length} answered</span>}
        </span>
        {answered > 0 && (
          <button className="btn" style={{ '--accent': VIOLET, fontSize: 16 }} onClick={() => setPicked(Array(MCQ.length).fill(null))}>Reset</button>
        )}
      </div>
    </Slide>
  )
}

/* ============================================================
   DECK DEFINITION  (speaker: index in TEAM, notes: what to say)
   ============================================================ */
const deck = {
  id: 'classic',
  title: 'Waterfall & V-Model vs Agile',
  description: 'How the classic plan-driven models work, why late change hurts, how Agile answers it — with real company results and a decision helper.',
  colors: ['#f5a524', '#34d399'],
  slides: [
    { title: 'Waterfall & V-Model vs Agile', speaker: 0, Component: S01,
      notes: 'Welcome everyone. Introduce the team. Today we compare two families of methods: the classic plan-driven ones (Waterfall and V-Model) and Agile. Our goal is not to say one is better, but to show when each one fits.' },
    { title: 'Roadmap', speaker: 0, Component: S02,
      notes: 'Quick roadmap: first the classic models and their limits, then the agile mindset with real numbers and companies, and finally a side-by-side comparison and a tool to choose.' },
    { title: 'Bridge vs mobile app', speaker: 0, Component: S03,
      notes: 'Ask the audience: would you build a bridge the same way as an app? A bridge has fixed requirements and you cannot ship half of it, so you plan everything. An app is uncertain and can be shipped in small pieces. Keep this idea in mind during the whole talk.' },
    { title: 'The Waterfall model', speaker: 0, Component: S04,
      notes: 'Waterfall: requirements, design, implementation, verification, maintenance — strictly in order. Fun fact: Royce described it in 1970 but warned the purely sequential version is risky. Each phase is signed off and produces a document. Main consequence: the customer only sees working software at the end. Hand over to Member 2.' },
    { title: 'Waterfall example: 12-month project', speaker: 1, Component: S05,
      notes: 'Illustrative example: a payroll system for a bank. Look at the timeline: development only starts in month 5, testing in month 10, and users see the product in month 11. If the bank changes a rule in month 6, we must go back to design — that is a formal change request, costing time and money.' },
    { title: 'Waterfall strengths & limits', speaker: 1, Component: S06,
      notes: 'Strengths: structure, predictable budget, documentation, easy management. Limits: late feedback, expensive change, late testing, big-bang risk. Best fit: short projects with a frozen scope.' },
    { title: 'The V-Model', speaker: 1, Component: S07,
      notes: 'The V-Model is a stricter Waterfall: the left side defines, the right side tests. Each level is paired: requirements with acceptance tests, system design with system tests, and so on. Tests are written at the same time as the requirement. Example: a braking requirement written together with its acceptance test.' },
    { title: 'V-Model strengths & limits', speaker: 1, Component: S08,
      notes: 'Strengths: testing from day one, traceability, fits certification. Limits: still rigid, heavy documentation, late working software. It shines in safety-critical industries: cars (ISO 26262), aircraft (DO-178C), medical devices (IEC 62304), railways. When a bug can kill, proof matters more than speed. Hand over to Member 3.' },
    { title: 'The cost of change', speaker: 2, Component: S09,
      notes: 'Click through the phases. A change found during requirements costs 1x, in production it can cost 100x. In classic models, real feedback arrives in testing or production: the expensive zone. That is exactly the problem Agile tries to solve.' },
    { title: 'The Agile Manifesto', speaker: 2, Component: S10,
      notes: 'In 2001, 17 practitioners met in Utah and wrote the Agile Manifesto: 4 values and 12 principles. Read the four values. Important: the right side still has value — documentation and plans are not forbidden, they are just less important than working software and collaboration.' },
    { title: 'How Agile works', speaker: 2, Component: S11,
      notes: 'Agile works in short loops called sprints, 1 to 4 weeks. Each sprint goes through plan, design, build, test, review — and ends with working software. Example: a food-delivery app. After sprint 1, users can already browse menus. Scrum, Kanban and XP are frameworks that implement these ideas.' },
    { title: 'Value over time', speaker: 2, Component: S12,
      notes: 'Toggle Waterfall and Agile. With Waterfall, value is zero until month 12 — and maybe the product is already outdated. With Agile, value starts in month 1 and grows every sprint. Key improvements: time to release goes from months to weeks, feedback every sprint, risks found early, continuous testing, priorities re-ordered. Hand over to Member 4.' },
    { title: 'Results in numbers', speaker: 3, Component: S13,
      notes: 'The Standish Group CHAOS report 2015 studied about 10,000 projects. Agile projects: 39% successful, 9% failed. Waterfall: 11% successful, 29% failed. So agile projects were about 3.5 times more likely to succeed and 3 times less likely to fail. Note: these are mostly software projects.' },
    { title: 'Big companies that went agile', speaker: 3, Component: S14,
      notes: 'Open 2 or 3 cards depending on time. ING: reorganised 3,500 people into squads, releases every 2-3 weeks. Microsoft: from 2-3 year cycles to 3-week sprints. FBI Sentinel: a failing project rescued by a small agile team. Amazon: a deployment every 11.6 seconds in 2011. Lesson: agile is a culture change.' },
    { title: 'Comparison table', speaker: 3, Component: S15,
      notes: 'Summary of the three approaches across 8 criteria. Waterfall and V-Model are predictive: they assume we can plan everything. Agile is adaptive: it assumes we will learn along the way. The V-Model adds strong testing discipline to Waterfall.' },
    { title: 'Decision helper', speaker: 3, Component: S16,
      notes: 'Live demo: click the scenarios. Startup app → Agile. Pacemaker software → V-Model. Small fixed-spec website → Waterfall. Then toggle some answers to show how the recommendation changes. When scores are close, a hybrid is a good answer.' },
    { title: 'Conclusion', speaker: 3, Component: S17,
      notes: 'Four takeaways: no silver bullet; stable and critical projects fit classic models; uncertain and fast projects fit Agile; hybrids are common in real companies. Thank the audience and take questions.' },
    { title: 'Quick quiz', speaker: 3, Component: S18,
      notes: 'Ask the audience each question and let them vote by raising hands before clicking. Answers: Q1 B (only at the end), Q2 B (each phase paired with a test level), Q3 B (1–4 weeks), Q4 C (pacemaker software). Show the final score.' },
  ],
}

export default deck
