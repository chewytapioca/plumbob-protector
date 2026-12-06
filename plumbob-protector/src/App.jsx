import { useEffect, useState } from 'react'
import './App.css'
import {
  PAGES,
  CSF_TAG,
  WHY_RISK,
  CSF_CARDS,
  INSTALL_STEPS,
  MODS_PATH,
  FILE_RULES,
  FILE_TYPES,
  CHECKLIST,
  SOURCES,
  PATHS,
  DONTS,
  RESOURCES,
  FOR_CREATORS,
} from './data.jsx'

const STORAGE_KEY = 'pp-checklist-v3'

/* ---------- little stitched decorations ---------- */

const PETALS = [
  [50, 16.4],
  [76.27, 29.05],
  [82.76, 57.48],
  [64.58, 80.27],
  [35.42, 80.27],
  [17.24, 57.48],
  [23.73, 29.05],
]

function Plumbob({ size = 28, fill = '#7FA373', center = '#FFFDF7', className, style }) {
  return (
    <svg className={className} style={style} width={size} height={size} viewBox="0.4 0.4 99.2 99.2" aria-hidden="true">
      <g fill={fill}>
        <circle cx="50" cy="50" r="30" />
        {PETALS.map(([cx, cy]) => (
          <circle key={cx + '-' + cy} cx={cx} cy={cy} r="15.6" />
        ))}
      </g>
      <circle cx="50" cy="50" r="15.8" fill={center} />
    </svg>
  )
}

function Sprig({ size = 40, style }) {
  return (
    <svg className="sprig" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={style}>
      <path d="M12 22 C12 15 12 9 12 3" stroke="#7FA373" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      <ellipse cx="8.6" cy="9" rx="3.2" ry="1.7" transform="rotate(-35 8.6 9)" fill="#B9D3AE" />
      <ellipse cx="15.4" cy="12" rx="3.2" ry="1.7" transform="rotate(35 15.4 12)" fill="#B9D3AE" />
      <ellipse cx="8.6" cy="16" rx="3.2" ry="1.7" transform="rotate(-35 8.6 16)" fill="#B9D3AE" />
    </svg>
  )
}

function Sparkle({ size, fill, style }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={style}>
      <path d="M12 1.5c.6 5.6 4.9 9.9 10.5 10.5-5.6.6-9.9 4.9-10.5 10.5C11.4 16.9 7.1 12.6 1.5 12 7.1 11.4 11.4 7.1 12 1.5z" fill={fill} />
    </svg>
  )
}

function Kao({ children, size = 20, className = '' }) {
  return (
    <span className={'kao ' + className} style={{ fontSize: size }} aria-hidden="true">
      {children}
    </span>
  )
}

function CsfTag({ csf, small }) {
  const [bg, fg] = CSF_TAG[csf]
  return (
    <span className={'csf' + (small ? ' small' : '')} style={{ background: bg, color: fg }}>
      {csf}
    </span>
  )
}

const VERDICT_ICON = {
  safe: <polyline points="20 6 9 17 4 12" />,
  caution: (
    <>
      <path d="M12 9v4M12 17h.01" />
      <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
    </>
  ),
  danger: (
    <>
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </>
  ),
}

function Verdict({ tone, children }) {
  return (
    <span className={'verdict v-' + tone}>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
        {VERDICT_ICON[tone]}
      </svg>
      <span>{children}</span>
    </span>
  )
}

function PageLink({ to, go, className, children, ...rest }) {
  return (
    <a
      className={className}
      href={'#' + to}
      onClick={(e) => {
        e.preventDefault()
        go(to)
      }}
      {...rest}
    >
      {children}
    </a>
  )
}

function PageHead({ step, title, kao, children }) {
  return (
    <div className="page-head">
      <p className="eyebrow mono">
        <Plumbob size={18} />
        <span>step {step}</span>
        <Plumbob size={18} />
      </p>
      <h1 className="mono heading">
        <span>{title}</span>
        <Kao size={30}>{kao}</Kao>
      </h1>
      <p className="lede">{children}</p>
    </div>
  )
}

function H2({ id, children, size }) {
  return (
    <h2 id={id} className="mono heading" style={size ? { fontSize: size } : undefined}>
      {children}
    </h2>
  )
}

/* ---------- shell ---------- */

function Nav({ page, go }) {
  return (
    <header className="site-head">
      <nav className="nav" aria-label="Main">
        <PageLink to="home" go={go} className="brand">
          <Plumbob size={28} />
          <span className="mono brand-name">plumbob protector</span>
          <Kao size={14}>˖⁺‧₊˚</Kao>
        </PageLink>
        <div className="nav-links">
          {PAGES.map((p) => (
            <PageLink key={p.id} to={p.id} go={go} className="nl" aria-current={page === p.id ? 'page' : undefined}>
              {p.nav}
            </PageLink>
          ))}
        </div>
      </nav>
    </header>
  )
}

function Foot() {
  return (
    <footer className="site-foot">
      <div className="foot-inner">
        <span className="foot-bit">
          <Plumbob size={20} />
          <span className="mono foot-name">plumbob protector</span>
          <Kao size={12}>˖⁺‧₊˚</Kao>
        </span>
        <a
          className="mono foot-gh"
          href="https://github.com/chewytapioca/plumbob-protector"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="kao-sys" aria-hidden="true">₍^. .^₎⟆</span>{' '}
          <span className="foot-gh-text">peek at our code ↗</span>
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        <span className="foot-note">Student project; not affiliated with EA or Maxis.</span>
      </div>
    </footer>
  )
}

/* ---------- home ---------- */

function Hoop() {
  return (
    <div className="hoop-wrap">
      <div className="hoop">
        <div className="hoop-ring" />
        <div className="hoop-dash" />
        <Plumbob size={64} fill="#FFFFFF" center="#9DB892" className="abs" style={{ left: 62, top: 70 }} />
        <Plumbob size={44} className="abs" style={{ left: 170, top: 58 }} />
        <Plumbob size={52} fill="#FFFFFF" center="#9DB892" className="abs" style={{ left: 150, top: 150 }} />
        <Plumbob size={36} fill="#9DB892" className="abs" style={{ left: 84, top: 170 }} />
        <Sprig size={46} style={{ position: 'absolute', left: 118, top: 112, transform: 'rotate(-15deg)' }} />
        <Sprig size={40} style={{ position: 'absolute', left: 200, top: 120, transform: 'rotate(25deg)' }} />
        <Sprig size={40} style={{ position: 'absolute', left: 52, top: 128, transform: 'rotate(-30deg)' }} />
        <span className="hoop-kao mono" aria-hidden="true">(｡•ᴗ•｡)</span>
        <Sparkle size={26} fill="#9DB892" style={{ position: 'absolute', left: 238, top: 26 }} />
        <Sparkle size={16} fill="#B9D3AE" style={{ position: 'absolute', left: 30, top: 236 }} />
      </div>
    </div>
  )
}

function CsfFlip({ card }) {
  const [on, setOn] = useState(false)
  return (
    <button
      type="button"
      className={'csfc' + (on ? ' on' : '')}
      aria-pressed={on}
      aria-label={card.csf + ': ' + card.front + '. Flip for what it means'}
      onClick={() => setOn(!on)}
    >
      <span className="flipper">
        <span className="face front">
          <CsfTag csf={card.csf} />
          <span className="csfc-title">{card.front}</span>
          <span className="csfc-hint">
            <span aria-hidden="true">↻</span>
            <span>What it means</span>
          </span>
        </span>
        <span className="face back">
          <CsfTag csf={card.csf} />
          <span className="csfc-body">{card.back}</span>
        </span>
      </span>
    </button>
  )
}

function Home({ go }) {
  return (
    <main className="main home">
      <section className="hero">
        <div className="hero-text">
          <p className="eyebrow mono">
            <Plumbob size={18} />
            <span>a safe-modding guide for simmers</span>
            <Plumbob size={18} />
          </p>
          <h1 className="mono hero-title">
            Mod your game without the scary{' '}
            <span className="nowrap">
              surprises <Kao size={30} className="h-kao">(ᵔᴥᵔ)</Kao>
            </span>
          </h1>
          <p className="lede hero-lede">
            A beginner-friendly guide to safely downloading Sims mods and custom content (CC), fixing your game if
            something breaks, and finding community resources that you can trust.
          </p>
          <div className="btn-row">
            <PageLink to="basics" go={go} className="btn btn-primary">
              <span>New to mods? Start here</span>
              <span className="spark" aria-hidden="true">✧</span>
            </PageLink>
            <PageLink to="fix" go={go} className="btn btn-secondary">
              <span>Something broke?</span>
            </PageLink>
          </div>
        </div>
        <Hoop />
      </section>

      <section className="panel meadow wig-host why" aria-labelledby="why">
        <Sprig size={40} style={{ position: 'absolute', left: 20, top: -18, transform: 'rotate(-20deg)' }} />
        <H2 id="why" size={32}>
          <span>Why mods carry security risks</span>
          <Kao>˚₊‧꒰ა ✧ ໒꒱ ‧₊˚</Kao>
        </H2>
        <div className="grid-why">
          {WHY_RISK.map((c) => (
            <div className="wig card" key={c.title}>
              <Plumbob size={26} className="pin" />
              <Kao>{c.kao}</Kao>
              <h3>{c.title}</h3>
              <p>{c.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="panel outline" aria-labelledby="csf">
        <div className="stack-8">
          <H2 id="csf">
            <span>How to read this guide</span>
            <Plumbob size={26} />
          </H2>
          <p className="muted">
            Each tip is tagged with one of the five functions of the NIST Cybersecurity Framework (CSF), which is the
            same model that security teams use to protect their systems. Flip a card to see what each one means!
          </p>
        </div>
        <div className="grid-csf">
          {CSF_CARDS.map((c) => (
            <CsfFlip key={c.csf} card={c} />
          ))}
        </div>
      </section>
    </main>
  )
}

/* ---------- new to mods ---------- */

function FileCard({ f }) {
  const [on, setOn] = useState(false)
  return (
    <div className={'filecard' + (on ? ' on' : '')}>
      <div className="flipper">
        <div className="face front" aria-hidden={on}>
          <div className="filecard-top">
            <code className="ext">{f.ext}</code>
            <Kao size={16}>{f.kao}</Kao>
          </div>
          <Verdict tone={f.tone}>{f.verdict}</Verdict>
          <p className="filecard-front">{f.front}</p>
          <button type="button" className="btn btn-secondary btn-sm" aria-expanded={on} tabIndex={on ? -1 : 0} onClick={() => setOn(true)}>
            <span aria-hidden="true">↻</span>
            <span>Learn more</span>
          </button>
        </div>
        <div className="face back" aria-hidden={!on}>
          <div className="filecard-top">
            <code className="ext small">{f.ext}</code>
            <Verdict tone={f.tone}>{f.verdict}</Verdict>
          </div>
          <ul>
            {f.back.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>
          <button type="button" className="btn btn-secondary btn-sm back-btn" tabIndex={on ? 0 : -1} onClick={() => setOn(false)}>
            <span aria-hidden="true">↺</span>
            <span>Back</span>
          </button>
        </div>
      </div>
    </div>
  )
}

function Basics({ go }) {
  const [os, setOs] = useState('win')
  return (
    <main className="main page">
      <PageHead step={1} title="New to mods?" kao="(｡•ᴗ•｡)">
        Mods and CC take a few minutes to set up. Here’s how to unzip a download, where to put files, and which file
        types are normal.
      </PageHead>

      <section className="stack-18" aria-labelledby="install">
        <div className="split">
          <H2 id="install">
            <span>Install a mod in 5 steps</span>
            <Plumbob size={24} />
          </H2>
          <div className="os-toggle" role="group" aria-label="Your computer">
            {[
              ['win', 'Windows'],
              ['mac', 'Mac'],
            ].map(([id, label]) => (
              <button key={id} type="button" className="btn btn-secondary os-btn" aria-pressed={os === id} onClick={() => setOs(id)}>
                {label}
              </button>
            ))}
          </div>
        </div>
        <ol className="install-steps">
          {INSTALL_STEPS.map((s, i) => (
            <li key={s.title}>
              <span className="num-circle mono" aria-hidden="true">{i + 1}</span>
              <div className="stack-4">
                <h3>{s.title}</h3>
                <p>
                  {s.body(os)}
                  {s.path ? (
                    <>
                      {' '}
                      <code className="inline-code">{MODS_PATH[os]}</code>
                    </>
                  ) : null}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="panel meadow wig-host stack-18" aria-labelledby="where">
        <Sprig size={40} style={{ position: 'absolute', right: 28, top: -18, transform: 'rotate(18deg)' }} />
        <H2 id="where">
          <span>Where files go</span>
          <Kao>(・ω・)ノ</Kao>
        </H2>
        <div className="where-grid">
          <div
            className="tree mono"
            role="img"
            aria-label="Folder layout: The Sims 4 folder contains Mods. Mods holds Resource.cfg, which the game makes, and a folder per creator. Package files can sit up to five folders deep. Script files can sit at most one folder deep. Zip files must be unzipped first."
          >
            {'The Sims 4/\n└─ Mods/\n   ├─ Resource.cfg\n   ├─ CreatorName/\n   │  ├─ hair.package   '}
            <span className="t-ok">✓ Up to 5 folders deep</span>
            {'\n   │  └─ mod.ts4script  '}
            <span className="t-warn">! 1 folder deep max</span>
            {'\n   └─ cool-set.zip      '}
            <span className="t-bad">✗ Unzip it first</span>
          </div>
          <div className="stack-10">
            {FILE_RULES.map((r) => (
              <div className="rule" key={r.ext}>
                <p>
                  <b>{r.ext}</b> {r.body}
                </p>
              </div>
            ))}
          </div>
        </div>
        <p className="muted small">
          Playing The Sims 3? Package files go in Mods/Packages instead. You may also see .sims3pack files, which install
          through the launcher.
        </p>
      </section>

      <section className="stack-18" aria-labelledby="files-h" id="files">
        <H2 id="files-h">
          <span>File-type cheat sheet</span>
          <Plumbob size={24} />
        </H2>
        <p className="muted">Not sure what you downloaded? Flip a card to learn more about it!</p>
        <div className="grid-files">
          {FILE_TYPES.map((f) => (
            <FileCard key={f.ext} f={f} />
          ))}
        </div>
      </section>

      <div className="btn-row">
        <PageLink to="before" go={go} className="btn btn-primary">
          <span>Next: Before you download</span>
        </PageLink>
        <PageLink to="fix" go={go} className="btn btn-secondary">
          <span>Something broke?</span>
        </PageLink>
      </div>
    </main>
  )
}

/* ---------- before you download ---------- */

function useSavedChecks() {
  const [checked, setChecked] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
      return CHECKLIST.map((_, i) => Boolean(saved[i]))
    } catch {
      return CHECKLIST.map(() => false)
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checked))
    } catch {
      /* storage can be blocked, the page still works */
    }
  }, [checked])
  return [checked, setChecked]
}

// Flowers and sparkles that burst out when the checklist hits 8/8.
const BURST = Array.from({ length: 18 }, (_, i) => {
  const angle = (i / 18) * Math.PI * 2 + (i % 2 ? 0.17 : 0)
  const dist = 90 + (i % 3) * 45
  return {
    dx: Math.round(Math.cos(angle) * dist * 1.7),
    dy: Math.round(Math.sin(angle) * dist * 0.9 - 30),
    spin: ((i * 67) % 300) - 150,
    size: 14 + (i % 3) * 6,
    kind: i % 3 === 1 ? 'sparkle' : 'flower',
    fill: ['#7FA373', '#E8C468', '#2E6B4F', '#B9D3AE'][i % 4],
    delay: (i % 4) * 0.04,
  }
})

function Burst() {
  return (
    <div className="burst" aria-hidden="true">
      {BURST.map((b, i) => (
        <span
          key={i}
          className="bit"
          style={{ '--dx': b.dx + 'px', '--dy': b.dy + 'px', '--spin': b.spin + 'deg', animationDelay: b.delay + 's' }}
        >
          {b.kind === 'sparkle' ? <Sparkle size={b.size} fill="#E8C468" /> : <Plumbob size={b.size} fill={b.fill} />}
        </span>
      ))}
    </div>
  )
}

function Before({ go }) {
  const [checked, setChecked] = useSavedChecks()
  const done = checked.filter(Boolean).length
  const total = CHECKLIST.length
  const allDone = done === total
  const [party, setParty] = useState(0)

  useEffect(() => {
    if (!party) return
    const t = setTimeout(() => setParty(0), 1600)
    return () => clearTimeout(t)
  }, [party])

  const toggle = (i) => {
    const next = checked.map((v, j) => (j === i ? !v : v))
    if (next.every(Boolean) && !allDone) setParty(Date.now())
    setChecked(next)
  }

  return (
    <main className="main page">
      <PageHead step={2} title="Before you download" kao="(・ω・)ノ">
        Run through this checklist before you download Mods or CC.
        <br />
        Not sure which file types are normal? Check the{' '}
        <a
          className="text-link"
          href="#basics"
          onClick={(e) => {
            e.preventDefault()
            go('basics', 'files')
          }}
        >
          file-type cheat sheet
        </a>
        .
      </PageHead>

      <section className={'panel meadow wig-host stack-18' + (party ? ' panel-party' : '')} aria-labelledby="check">
        <Sprig size={40} style={{ position: 'absolute', right: 28, top: -18, transform: 'rotate(18deg)' }} />
        <div className="split center">
          <div className="stack-6">
            <H2 id="check">
              <span>Pre-download checklist</span>
              <Kao>✓ ˖⁺</Kao>
            </H2>
            <p className="count">
              <span>
                {done} of {total} complete
              </span>
              {allDone ? <span className="count-kao">(ﾉ◕ヮ◕)ﾉ*:・ﾟ✧</span> : null}
            </p>
          </div>
          <button type="button" className="btn btn-secondary reset-btn" onClick={() => setChecked(CHECKLIST.map(() => false))}>
            Reset
          </button>
        </div>
        <div className="progress-wrap">
          <div
            className={'progress' + (allDone ? ' full' : '')}
            role="progressbar"
            aria-label="Checklist progress"
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={done}
          >
            <div style={{ width: Math.round((done / total) * 100) + '%' }} />
          </div>
          {party ? <Burst key={party} /> : null}
        </div>
        <div role="status">
          {allDone ? <p className="done-msg">All set! You’re ready to download safely. Happy simming! ♪</p> : null}
        </div>
        <div className="stack-10">
          {CHECKLIST.map((t, i) => (
            <label key={t.text} className={'row' + (checked[i] ? ' row-done' : '')}>
              <input type="checkbox" checked={checked[i]} onChange={() => toggle(i)} />
              <span className="row-text">{t.text}</span>
              <CsfTag csf={t.csf} small />
            </label>
          ))}
        </div>
      </section>

      <section className="stack-16" aria-labelledby="sources">
        <div className="stack-6">
          <H2 id="sources">
            <span>Where Simmers download</span>
            <Kao className="kao-sys">( ˘͈ ᵕ ˘͈ )</Kao>
          </H2>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th scope="col">Source</th>
                <th scope="col">Community experience</th>
                <th scope="col">Tip</th>
              </tr>
            </thead>
            <tbody>
              {SOURCES.map((s) => (
                <tr key={s.name}>
                  <td className="bold">{s.name}</td>
                  <td>{s.said}</td>
                  <td>{s.tip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  )
}

/* ---------- troubleshooting ---------- */

function SourceNote({ b }) {
  return (
    <>
      {b.q && <blockquote className="sq">“{b.q}”</blockquote>}
      {b.src && (
        <p className="src">
          {b.url ? (
            <a href={b.url} target="_blank" rel="noopener noreferrer">
              {b.src}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : (
            b.src
          )}
        </p>
      )}
    </>
  )
}

function StepCard({ n, st }) {
  const [on, setOn] = useState(false)
  return (
    <div className={'stepcard' + (on ? ' on' : '')}>
      <div className="flipper">
        <div className="face front" aria-hidden={on}>
          <div className="stepcard-top">
            <span className="num-square mono">{n}</span>
            <CsfTag csf={st.csf} small />
          </div>
          <h3 className="mono stepcard-title">{st.title}</h3>
          <p className="stepcard-front">{st.front}</p>
          <button type="button" className="btn btn-secondary btn-sm" aria-expanded={on} tabIndex={on ? -1 : 0} onClick={() => setOn(true)}>
            <span aria-hidden="true">↻</span>
            <span>Learn more</span>
          </button>
        </div>
        <div className="face back" aria-hidden={!on}>
          <div className="stepcard-top">
            <span className="num-square mono small">{n}</span>
            <span className="mono stepcard-backtitle">{st.title}</span>
          </div>
          <div className="stepcard-back">
            {st.back.map((b, i) => (
              <div className="sb" key={i}>
                {b.p && <p>{b.p}</p>}
                <SourceNote b={b} />
              </div>
            ))}
          </div>
          <button type="button" className="btn btn-secondary btn-sm back-btn" tabIndex={on ? 0 : -1} onClick={() => setOn(false)}>
            <span aria-hidden="true">↺</span>
            <span>Back</span>
          </button>
        </div>
      </div>
    </div>
  )
}

function Fix({ go }) {
  const [path, setPath] = useState('bad')
  const current = PATHS[path]

  return (
    <main className="main page gap-36">
      <PageHead step={3} title="Troubleshooting" kao="(˘･_･˘)">
        Pick the path that matches what happened.
      </PageHead>

      <div className="path-row" role="group" aria-label="What happened?">
        {Object.entries(PATHS).map(([id, p]) => (
          <button key={id} type="button" className="btn path-card" aria-pressed={path === id} onClick={() => setPath(id)}>
            <Kao size={26} className="kao-strong">{p.kao}</Kao>
            <span className="stack-4">
              <span className="mono path-title">{p.label}</span>
              <span className="path-blurb">{p.blurb}</span>
            </span>
          </button>
        ))}
      </div>

      <section className="panel meadow wig-host stack-18 fix-panel" aria-label={current.short + ' steps'}>
        <Sprig size={40} style={{ position: 'absolute', left: 22, top: -18, transform: 'rotate(-18deg)' }} />
        <h2 className="mono path-h2">
          <span>{current.heading}</span>
          <Plumbob size={22} />
        </h2>
        <p className="fix-hint">Flip a card to see the details.</p>
        <ol className="fix-steps" key={path}>
          {current.steps.map((st, i) => (
            <li className="step-li" key={st.title} style={{ animationDelay: (i * 0.08).toFixed(2) + 's' }}>
              <StepCard n={i + 1} st={st} />
            </li>
          ))}
        </ol>
        {current.callout && (
          <aside className="fix-callout stack-8" aria-label={current.callout.title}>
            <h3 className="mono fix-callout-title">
              <Kao size={16}>(°ロ°) !</Kao>
              <span>{current.callout.title}</span>
            </h3>
            <p>{current.callout.p}</p>
            <SourceNote b={current.callout} />
          </aside>
        )}
      </section>

      <section className="stack-16" aria-labelledby="donts">
        <H2 id="donts" size={24}>
          <span>What not to do</span>
          <Kao size={18}>(｀・ω・´)</Kao>
        </H2>
        <ul className="donts">
          {DONTS.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      </section>

      <div className="stuck">
        <span className="stuck-text">
          <span>Still stuck? The community can take a look at your exact error.</span>
          <Kao size={17}>(っ˘ω˘ς )</Kao>
        </span>
        <PageLink to="resources" go={go} className="btn btn-primary">
          <span>Find help and tools</span>
        </PageLink>
      </div>
    </main>
  )
}

/* ---------- resources ---------- */

function Resources() {
  return (
    <main className="main page">
      <PageHead step={4} title="Resources & creators" kao="(っ˘▽˘)っ">
        Take a look at the amazing resources in the Sims community!
      </PageHead>

      <section className="stack-20" aria-labelledby="tools">
        <H2 id="tools">
          <span>Trusted community resources</span>
          <Plumbob size={24} />
        </H2>
        <div className="grid-res">
          {RESOURCES.map((r) => (
            <div className="wig card res" key={r.name}>
              <Plumbob size={24} className="pin pin-24" />
              <Kao size={18}>{r.kao}</Kao>
              <h3>{r.name}</h3>
              <p>{r.body}</p>
              {r.href && (
                <a className="text-link visit" href={r.href} target="_blank" rel="noopener noreferrer" aria-label={'Open ' + r.name + ' (opens in a new tab)'}>
                  Visit site <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="panel meadow wig-host creators" aria-labelledby="creators">
        <Sprig size={40} style={{ position: 'absolute', left: 22, top: -18, transform: 'rotate(-20deg)' }} />
        <div className="creators-intro stack-10">
          <CsfTag csf="Protect" />
          <H2 id="creators">
            <span>For creators</span>
            <Kao>✎ᐝ.</Kao>
          </H2>
          <p>Small habits to help players trust your downloads and keep your accounts safe.</p>
        </div>
        <ul className="creator-list">
          {FOR_CREATORS.map((line) => (
            <li key={line}>
              <Plumbob size={20} />
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="kind" aria-labelledby="kind">
        <Kao size={28} className="kao-strong">(っ˘ω˘ς )</Kao>
        <div className="stack-6 kind-body">
          <H2 id="kind" size={24}>
            <span>Be kind to creators</span>
            <Plumbob size={22} />
          </H2>
          <p>
            Most mod creators are volunteers. When something breaks, please report it politely; empathy keeps the Sims
            community safe and thriving!
          </p>
        </div>
      </section>
    </main>
  )
}

/* ---------- app ---------- */

function readHash() {
  const id = (window.location.hash || '').replace('#', '')
  return PAGES.some((p) => p.id === id) ? id : 'home'
}

export default function App() {
  const [page, setPage] = useState(readHash)

  useEffect(() => {
    const onHash = () => setPage(readHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  function go(id, anchor) {
    window.location.hash = id
    setPage(id)
    if (anchor) {
      requestAnimationFrame(() => document.getElementById(anchor)?.scrollIntoView({ behavior: 'auto' }))
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }

  return (
    <div className="app">
      <Nav page={page} go={go} />
      {page === 'home' && <Home go={go} />}
      {page === 'basics' && <Basics go={go} />}
      {page === 'before' && <Before go={go} />}
      {page === 'fix' && <Fix go={go} />}
      {page === 'resources' && <Resources />}
      <Foot />
    </div>
  )
}
