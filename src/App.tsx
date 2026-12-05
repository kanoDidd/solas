import ParticlePlayground from './ParticlePlayground'
import TimeIsPassing from './TimeIsPassing'
import { useState } from 'react'
import './App.css'

const experiments = [
  {
    number: '01',
    title: 'Particle Playground',
    description: 'A little universe that responds to your presence.',
    category: 'INTERACTIVE ART',
    symbol: '✳',
    color: 'violet',
    status: 'AVAILABLE',
  },
  {
    number: '02',
    title: 'Time Is Passing',
    description: 'A quiet reminder that every second is unique.',
    category: 'DIGITAL EXPERIENCE',
    symbol: '◷',
    color: 'blue',
    status: 'AVAILABLE',
  },
  {
    number: '03',
    title: 'Shape Shifter',
    description: 'Order, chaos and everything in between.',
    category: 'GENERATIVE ART',
    symbol: '◇',
    color: 'orange',
    status: 'COMING SOON',
  },
  {
    number: '04',
    title: 'Soundscape',
    description: 'Turn sound into something you can see.',
    category: 'AUDIO EXPERIMENT',
    symbol: '〰',
    color: 'green',
    status: 'COMING SOON',
  },
]

function App() {
  const [showTime, setShowTime] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [showParticles, setShowParticles] = useState(false)
if (showTime) {
  return (
    <div className="time-experiment-page">
      <button
        className="particle-back"
        onClick={() => setShowTime(false)}
      >
        ← Back to SOLAS
      </button>
      <TimeIsPassing />
    </div>
  )
}


  if (showParticles) {
    return (
      <div className="particle-page">
        <button
          className="particle-back"
          onClick={() => setShowParticles(false)}
        >
          ← Back to SOLAS
        </button>
        <ParticlePlayground />
      </div>
    )
  }
  const explore = () => {
    document.getElementById('experiments')?.scrollIntoView({
      behavior: 'smooth',
    })
    setMenuOpen(false)
  }

  return (
    <main>
      <nav className="navbar">
        <a className="logo" href="#">
          solas<span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <a href="#experiments" onClick={() => setMenuOpen(false)}>Experiments</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="https://github.com" target="_blank" rel="noreferrer">GitHub ↗</a>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-glow" />
        <div className="eyebrow">
          <span className="live-dot" />
          AN OPEN SPACE FOR CURIOSITY
        </div>

        <h1>
          The internet<br />
          could be <span className="muted-word">more</span><br />
          <span className="gradient-text">interesting.</span>
        </h1>

        <p className="hero-description">
          A collection of little experiments, strange ideas,
          and things that probably didn't need to exist.
          But we're glad they do.
        </p>

        <button className="explore-button" onClick={explore}>
          Explore the playground <span>↗</span>
        </button>

        <div className="hero-bottom">
          <span>MADE FOR THE CURIOUS</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </section>

      <section className="experiments-section" id="experiments">
        <div className="section-heading">
          <div>
            <div className="section-label">THE COLLECTION / 001—004</div>
            <h2>Little things.<br /><span>Big curiosity.</span></h2>
          </div>
          <p>
            No particular purpose.<br />
            Just things worth exploring.
          </p>
        </div>

        <div className="experiment-grid">
          {experiments.map((experiment) => (
            <article className={`experiment-card ${experiment.color}`} key={experiment.number}>
              <div className="card-top">
                <span>EXPERIMENT {experiment.number}</span>
                <span className="card-status">{experiment.status}</span>
              </div>

              <div className="card-art">
                <div className="art-orb">{experiment.symbol}</div>
                <div className="art-ring" />
              </div>

              <div className="card-info">
                <span className="category">{experiment.category}</span>
                <h3>{experiment.title}</h3>
                <p>{experiment.description}</p>
                <button
                  className="card-link"
                  onClick={() => {
  if (experiment.number === '01') {
    setShowParticles(true)
  } else if (experiment.number === '02') {
    setShowTime(true)
  }
}}
                  disabled={experiment.status !== 'AVAILABLE'}
                >
                  {experiment.status === 'AVAILABLE' ? 'Enter experiment ↗' : 'Coming soon'}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="section-label">A LITTLE ABOUT SOLAS</div>
        <h2>Not everything<br />needs a <span>reason.</span></h2>
        <p>
          SOLAS is an independent playground for digital curiosity.
          A place to experiment, explore and occasionally get lost
          in something completely unnecessary.
        </p>
      </section>

      <footer>
        <a className="logo" href="#">solas<span>.</span></a>
        <span>AN INTERNET PLAYGROUND · 2026</span>
        <a href="https://github.com" target="_blank" rel="noreferrer">GITHUB ↗</a>
      </footer>
    </main>
  )
}

export default App
