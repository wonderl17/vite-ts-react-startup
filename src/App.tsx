import './App.css'

const metrics = [
  { label: 'Launch window', value: '6 weeks' },
  { label: 'Product bets', value: '3' },
  { label: 'Weekly signal', value: '+18%' },
]

const priorities = [
  'Validate the sharpest customer pain',
  'Ship one focused workflow end to end',
  'Track activation, retention, and revenue signals',
]

const stack = ['Vite 8', 'React 19', 'TypeScript 6', 'ESLint 10']

function App() {
  return (
    <main className="shell">
      <nav className="topbar" aria-label="Primary">
        <a className="brand" href="/" aria-label="Startup template home">
          <span className="brand-mark">S</span>
          Startup Template
        </a>
        <div className="nav-actions">
          <a href="https://vite.dev/" target="_blank" rel="noreferrer">
            Vite
          </a>
          <a href="https://react.dev/" target="_blank" rel="noreferrer">
            React
          </a>
        </div>
      </nav>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">React + TypeScript starter</p>
          <h1 id="hero-title">A clean base for building the first real version.</h1>
          <p className="lede">
            Use this as a tidy starting point for a SaaS, internal tool, or product
            prototype without committing to a heavy framework too early.
          </p>
          <div className="hero-actions" aria-label="Project actions">
            <a className="button primary" href="https://vite.dev/guide/" target="_blank" rel="noreferrer">
              Read Vite Guide
            </a>
            <a className="button secondary" href="https://react.dev/learn" target="_blank" rel="noreferrer">
              React Docs
            </a>
          </div>
        </div>

        <aside className="status-panel" aria-label="Startup snapshot">
          <div className="panel-header">
            <span>Product Sprint</span>
            <strong>Active</strong>
          </div>
          <div className="metric-grid">
            {metrics.map((metric) => (
              <div className="metric" key={metric.label}>
                <span>{metric.label}</span>
                <strong>{metric.value}</strong>
              </div>
            ))}
          </div>
        </aside>
      </section>

      <section className="workspace" aria-label="Starter sections">
        <article className="panel">
          <h2>Next Priorities</h2>
          <ul className="checklist">
            {priorities.map((priority) => (
              <li key={priority}>{priority}</li>
            ))}
          </ul>
        </article>

        <article className="panel">
          <h2>Current Stack</h2>
          <div className="stack-list">
            {stack.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </article>
      </section>
    </main>
  )
}

export default App
