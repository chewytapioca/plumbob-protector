import { useEffect, useState } from 'react'
import './App.css'
import {
  CSF,
  CSF_LEGEND,
  WHY_RISK,
  REPORTED,
  FILE_TYPES,
  CHECKLIST,
  PRACTICES,
  PATHS,
  THREATS,
  RESOURCES,
  FOR_CREATORS,
} from './data.js'

const PAGES = [
  { id: 'home', nav: 'Home' },
  { id: 'before', nav: 'Before you download' },
  { id: 'fix', nav: 'Troubleshooting' },
  { id: 'resources', nav: 'Resources' },
]

const STORAGE_KEY = 'pp-checklist-v2'

/* ---------- little stitched decorations ---------- */

function Plumbob({ size = 28, fill = '#7FA373', center = '#FFFDF7', className = '' }) {
  const petals = [
    [50, 16.4],
    [76.27, 29.05],
    [82.76, 57.48],
    [64.58, 80.27],
    [35.42, 80.27],
    [17.24, 57.48],
    [23.73, 29.05],
  ]
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0.4 0.4 99.2 99.2"
      aria-hidden="true"
    >
      <g fill={fill}>
        <circle cx="50" cy="50" r="30" />
        {petals.map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="15.6" />
        ))}
      </g>
      <circle cx="50" cy="50" r="15.8" fill={center} />
    </svg>
  )
}

function Sprig({ size = 40, rotate = 0, className = 'sprig' }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      <path d="M12 22 C12 15 12 9 12 3" stroke="#7FA373" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      <ellipse cx="8.6" cy="9" rx="3.2" ry="1.7" transform="rotate(-35 8.6 9)" fill="#B9D3AE" />
      <ellipse cx="15.4" cy="12" rx="3.2" ry="1.7" transform="rotate(35 15.4 12)" fill="#B9D3AE" />
      <ellipse cx="8.6" cy="16" rx="3.2" ry="1.7" transform="rotate(-35 8.6 16)" fill="#B9D3AE" />
    </svg>
  )
}

function Sparkle({ size = 20, fill = '#9DB892', style }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={style}>
      <path
        d="M12 1.5c.6 5.6 4.9 9.9 10.5 10.5-5.6.6-9.9 4.9-10.5 10.5C11.4 16.9 7.1 12.6 1.5 12 7.1 11.4 11.4 7.1 12 1.5z"
        fill={fill}
      />
    </svg>
  )
}

function Csf({ k }) {
  return <span className={`csf csf-${k}`}>{CSF[k]}</span>
}

function Cite({ source }) {
  return (
    <p className="cite">
      <a href={source.url} target="_blank" rel="noreferrer">
        {source.text}
      </a>
    </p>
  )
}

/* ---------- flip card ---------- */

function FlipCard({ tone = 'safe', kao, heading, verdict, front, csf, backTitle, back, quote, source }) {
  const [flipped, setFlipped] = useState(false)

  return (
    <div className={`flip ${flipped ? 'on' : ''}`}>
      <div className="flip-inner">
        <div className={`face front stitch tone-${tone}`} aria-hidden={flipped}>
          <span className="kao">{kao}</span>
          <h3 className="mono">{heading}</h3>
          {verdict ? <span className={`verdict v-${tone}`}>{verdict}</span> : null}
          <p>{front}</p>
          <div className="face-foot">
            {csf ? <Csf k={csf} /> : <span />}
            <button type="button" className="flip-btn" onClick={() => setFlipped(true)} tabIndex={flipped ? -1 : 0}>
              <span aria-hidden="true">↻</span> Read the details
            </button>
          </div>
        </div>

        <div className={`face back stitch tone-${tone}`} aria-hidden={!flipped}>
          <span className="back-tag mono">{heading}</span>
          <h4>{backTitle}</h4>
          <ul>
            {back.map((line) => (
              <li key={line.slice(0, 24)}>{line}</li>
            ))}
          </ul>
          {quote ? <p className="pull">{quote}</p> : null}
          {source ? <Cite source={source} /> : null}
          <div className="face-foot">
            <span />
            <button type="button" className="flip-btn" onClick={() => setFlipped(false)} tabIndex={flipped ? 0 : -1}>
              <span aria-hidden="true">↺</span> Back
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---------- shell ---------- */

function Nav({ page, go }) {
  return (
    <header className="site-head">
      <nav className="nav" aria-label="Main">
        <a
          className="brand"
          href="#home"
          onClick={(e) => {
            e.preventDefault()
            go('home')
          }}
        >
          <Plumbob size={28} />
          <span className="mono brand-name">plumbob protector</span>
          <span className="kao tiny" aria-hidden="true">˖⁺‧₊˚</span>
        </a>
        <div className="nav-links">
          {PAGES.map((p) => (
            <a
              key={p.id}
              className={`nl ${page === p.id ? 'here' : ''}`}
              href={`#${p.id}`}
              aria-current={page === p.id ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault()
                go(p.id)
              }}
            >
              {p.nav}
            </a>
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
          <span>Plumbob Protector · Stephanie Lee &amp; Christina Nguyen · INFO 410, Autumn 2026</span>
        </span>
        <span className="foot-bit">
          <span>Student project. Not affiliated with EA or Maxis.</span>
          <span className="kao" aria-hidden="true">(｡•ᴗ•｡)</span>
        </span>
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
        <Plumbob size={64} fill="#FFFFFF" center="#9DB892" className="hp hp1" />
        <Plumbob size={44} className="hp hp2" />
        <Plumbob size={52} fill="#FFFFFF" center="#9DB892" className="hp hp3" />
        <Plumbob size={36} fill="#9DB892" className="hp hp4" />
        <span className="hoop-kao mono" aria-hidden="true">(｡•ᴗ•｡)</span>
        <Sparkle size={26} style={{ position: 'absolute', left: 238, top: 26 }} />
        <Sparkle size={16} fill="#B9D3AE" style={{ position: 'absolute', left: 30, top: 236 }} />
      </div>
    </div>
  )
}

function Home({ go }) {
  const peak = Math.max(...REPORTED.rows.map((r) => r.count))

  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <p className="eyebrow mono">
            <Plumbob size={18} />
            <span>a safe-modding guide for simmers</span>
            <Plumbob size={18} />
          </p>
          <h1 className="mono">
            Mod your game without the scary surprises{' '}
            <span className="kao h-kao" aria-hidden="true">(ᵔᴥᵔ)</span>
          </h1>
          <p className="lede">
            A friendly guide to downloading Sims mods and CC safely, fixing your game when something
            breaks, and finding the community tools you can trust.
          </p>
          <div className="btn-row">
            <button type="button" className="btn btn-primary" onClick={() => go('before')}>
              <span>New to mods? Start here</span>
              <span className="spark" aria-hidden="true">✧</span>
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => go('fix')}>
              <span>Something broke?</span>
            </button>
          </div>
        </div>
        <Hoop />
      </section>

      <section className="panel meadow wig-host" aria-labelledby="why">
        <Sprig size={40} rotate={-20} className="sprig corner-sprig" />
        <h2 id="why" className="mono">
          Why mods carry security risks{' '}
          <span className="kao" aria-hidden="true">˚₊‧꒰ა ✧ ໒꒱ ‧₊˚</span>
        </h2>
        <div className="grid-3">
          {WHY_RISK.map((card) => (
            <div className="wig stitch mini" key={card.title}>
              <Plumbob size={26} className="pin" />
              <span className="kao" aria-hidden="true">{card.kao}</span>
              <h3>{card.title}</h3>
              <p>{card.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="panel card-panel" aria-labelledby="csf">
        <h2 id="csf" className="mono">
          How to read this guide <Plumbob size={26} />
        </h2>
        <p className="muted">
          Every tip is tagged with one of the five functions of the NIST Cybersecurity Framework,
          the same model security teams use.
        </p>
        <div className="grid-5">
          {CSF_LEGEND.map((row) => (
            <div className="chip" key={row.key}>
              <Csf k={row.key} />
              <span className="chip-blurb">{row.blurb}</span>
              <span className="kao tiny" aria-hidden="true">{row.kao}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="panel card-panel" aria-labelledby="found">
        <h2 id="found" className="mono">
          What players reported <span className="kao" aria-hidden="true">(・o・)</span>
        </h2>
        <p className="muted">
          We coded {REPORTED.total} posts from r/thesims, r/ModTheSims4, r/sims4cc, r/Sims4 and
          r/thesimscc, then tagged what happened in each.
        </p>
        <div className="stats">
          {REPORTED.rows.map((row) => (
            <div className={`stat ${row.calm ? 'calm' : ''}`} key={row.tag}>
              <span className="stat-name">{row.tag}</span>
              <div className="meter">
                <span style={{ width: `${(row.count / peak) * 100}%` }} />
              </div>
              <b className="mono">{row.count}</b>
            </div>
          ))}
        </div>
        <p className="muted small">
          These are posts people chose to write, so they show what gets reported, not how often
          problems really happen. A post with two tags counts in both rows.
        </p>
      </section>
    </>
  )
}

/* ---------- before you download ---------- */

function Checklist() {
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

  const done = checked.filter(Boolean).length
  const total = CHECKLIST.length
  const faces = ['(・_・)', '(・ω・)', '(◕‿◕)', '(๑>◡<๑)', '(ﾉ◕ヮ◕)ﾉ✧']
  const notes = [
    'Start with where the file comes from.',
    'Nice start. Keep going.',
    'You are checking like a pro.',
    'Almost there.',
    'All stitched up. Happy downloading!',
  ]
  const step = done === 0 ? 0 : done === total ? 4 : Math.min(3, Math.ceil((done / total) * 3))

  return (
    <div className="panel card-panel">
      <div className="meter-top">
        <span className="kaoface mono" aria-hidden="true">{faces[step]}</span>
        <span className="meter-copy">
          <strong className="mono">{done} of {total} checked</strong>
          <span className="muted">{notes[step]}</span>
        </span>
        <button type="button" className="btn btn-secondary tiny-btn" onClick={() => setChecked(CHECKLIST.map(() => false))}>
          Start over
        </button>
      </div>

      <div
        className="meter big"
        role="progressbar"
        aria-label="Checklist progress"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={done}
      >
        <span style={{ width: `${(done / total) * 100}%` }} />
      </div>

      <ul className="checks">
        {CHECKLIST.map((item, i) => (
          <li key={item.id}>
            <label className={checked[i] ? 'done' : ''}>
              <input
                type="checkbox"
                checked={checked[i]}
                onChange={() => setChecked((p) => p.map((v, j) => (j === i ? !v : v)))}
              />
              <span className="check-body">
                <span className="check-top">
                  <strong>{item.label}</strong>
                  <Csf k={item.csf} />
                </span>
                <span className="why">{item.why}</span>
                <span className="pull small">{item.quote}</span>
                <Cite source={item.source} />
              </span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Before() {
  return (
    <>
      <section className="page-head">
        <p className="step mono">step 1</p>
        <h1 className="mono">
          Before you download <span className="kao h-kao" aria-hidden="true">(・ω・)ノ</span>
        </h1>
        <p className="lede">
          Two things stop most of what goes wrong: knowing what a normal file looks like, and running
          the same six checks every time.
        </p>
      </section>

      <section className="panel meadow" aria-labelledby="cheat">
        <h2 id="cheat" className="mono">File-type cheat sheet</h2>
        <p className="muted">
          Flip a card for the technical side: what the format actually is, and what it can and cannot do.
        </p>
        <div className="grid-flip">
          {FILE_TYPES.map((f) => (
            <FlipCard
              key={f.ext}
              tone={f.tone}
              kao={f.kao}
              heading={f.ext}
              verdict={f.verdict}
              front={f.front}
              csf={f.csf}
              backTitle={f.backTitle}
              back={f.back}
              quote={f.quote}
              source={f.source}
            />
          ))}
        </div>
        <p className="muted small">
          Script mods load from Mods or one folder down, no deeper. Plain .package files can sit further
          in. Windows hides file extensions by default, so turn them on before you trust any of this.
        </p>
      </section>

      <section aria-labelledby="check">
        <h2 id="check" className="mono section-title">
          The six checks <span className="kao" aria-hidden="true">(๑•̀ㅂ•́)و✧</span>
        </h2>
        <Checklist />
      </section>

      <section aria-labelledby="habits">
        <h2 id="habits" className="mono section-title">
          Safety practices <span className="kao" aria-hidden="true">( ˘▽˘)っ</span>
        </h2>
        <div className="grid-2">
          {PRACTICES.map((group) => (
            <div className="stitch practice" key={group.heading}>
              <div className="practice-head">
                <h3>{group.heading}</h3>
                <Csf k={group.csf} />
              </div>
              <ul>
                {group.items.map((line) => (
                  <li key={line.slice(0, 28)}>{line}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

/* ---------- troubleshooting ---------- */

function Fix({ go }) {
  const [path, setPath] = useState('suspicious')
  const current = PATHS[path]

  return (
    <>
      <section className="page-head">
        <p className="step mono">step 2</p>
        <h1 className="mono">
          Troubleshooting <span className="kao h-kao" aria-hidden="true">(˘･_･˘)</span>
        </h1>
        <p className="lede">Pick the path that matches what happened.</p>
      </section>

      <div className="path-row" role="tablist" aria-label="What went wrong">
        {Object.values(PATHS).map((p) => (
          <button
            key={p.id}
            type="button"
            role="tab"
            id={`tab-${p.id}`}
            aria-selected={path === p.id}
            aria-controls="path-panel"
            className={`path-card stitch ${path === p.id ? 'on' : ''}`}
            onClick={() => setPath(p.id)}
          >
            <span className="kao big" aria-hidden="true">{p.kao}</span>
            <strong>{p.label}</strong>
            <span className="muted small">{p.blurb}</span>
          </button>
        ))}
      </div>

      <p className="muted hint">
        Most of what goes wrong is a broken mod, not malware. If both are true, do the suspicious file
        steps first, because passwords come before savegames.
      </p>

      <section
        className="panel card-panel"
        id="path-panel"
        role="tabpanel"
        aria-labelledby={`tab-${current.id}`}
      >
        <h2 className="mono">{current.label}: do these in order</h2>
        <ol className="steps">
          {current.steps.map((st, i) => (
            <li key={st.text.slice(0, 24)}>
              <span className="num mono">{i + 1}</span>
              <span className="step-body">
                <span>{st.text}</span>
                <Csf k={st.csf} />
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="threats">
        <h2 id="threats" className="mono section-title">
          How these attacks actually work <span className="kao" aria-hidden="true">(・・？)</span>
        </h2>
        <p className="muted hint">
          Flip a card for the security mechanism behind each one, for anyone who wants the why and not
          just the what.
        </p>
        <div className="grid-flip">
          {THREATS.map((t) => (
            <FlipCard
              key={t.title}
              tone="caution"
              kao={t.kao}
              heading={t.title}
              front={t.front}
              csf={t.csf}
              backTitle={t.backTitle}
              back={t.back}
              source={t.source}
            />
          ))}
        </div>
      </section>

      <section className="panel meadow stuck">
        <span className="kao big" aria-hidden="true">(っ˘ω˘ς )</span>
        <p>Still stuck? The community can look at your exact error.</p>
        <button type="button" className="btn btn-primary" onClick={() => go('resources')}>
          <span>Find help and tools</span>
          <span className="spark" aria-hidden="true">✧</span>
        </button>
      </section>
    </>
  )
}

/* ---------- resources ---------- */

function Resources() {
  return (
    <>
      <section className="page-head">
        <p className="step mono">step 3</p>
        <h1 className="mono">
          Resources &amp; creators <span className="kao h-kao" aria-hidden="true">(っ˘▽˘)っ</span>
        </h1>
        <p className="lede">Take a look at the amazing resources in the Sims community.</p>
      </section>

      <section aria-labelledby="trusted">
        <h2 id="trusted" className="mono section-title">Trusted community resources</h2>
        <div className="grid-3">
          {RESOURCES.map((r) => (
            <article className="stitch resource" key={r.name}>
              <span className="kao" aria-hidden="true">{r.kao}</span>
              <h3>{r.name}</h3>
              <p>{r.body}</p>
              <div className="face-foot">
                <Csf k={r.csf} />
                <a href={r.href} target="_blank" rel="noreferrer">{r.label}</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="panel meadow" aria-labelledby="creators">
        <div className="practice-head">
          <h2 id="creators" className="mono">
            For creators <span className="kao" aria-hidden="true">✎ᝰ.</span>
          </h2>
          <Csf k="protect" />
        </div>
        <p className="muted">
          Small habits that help players trust your downloads and keep your accounts safe.
        </p>
        <ul className="creator-list">
          {FOR_CREATORS.map((line) => (
            <li key={line.slice(0, 24)}>{line}</li>
          ))}
        </ul>
      </section>

      <section className="panel card-panel kind">
        <span className="kao big" aria-hidden="true">(っ˘ω˘ς )</span>
        <h2 className="mono">Be kind to creators</h2>
        <p>
          Most mod creators are volunteers. When something breaks, report it politely. Empathy keeps
          our community safe and thriving.
        </p>
      </section>

      <section className="panel card-panel" aria-labelledby="method">
        <h2 id="method" className="mono">How we built this</h2>
        <p className="muted">
          We hand-collected Reddit posts about Sims 4 mods and CC, coded each one for what went wrong
          and which download source it named, and then coded the comments for the safety practices
          players recommend. Every claim on this site links back to a post in that sheet.
        </p>
        <p className="muted small">
          Limits worth stating: people post when something goes wrong, so our counts show what gets
          reported and not how often problems really happen. A few tips here are our own
          recommendations drawn from the pattern, and those are labelled where they appear.
        </p>
      </section>
    </>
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

  function go(id) {
    window.location.hash = id
    setPage(id)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  return (
    <div className="app">
      <Nav page={page} go={go} />
      <main className="main">
        {page === 'home' && <Home go={go} />}
        {page === 'before' && <Before />}
        {page === 'fix' && <Fix go={go} />}
        {page === 'resources' && <Resources />}
      </main>
      <Foot />
    </div>
  )
}