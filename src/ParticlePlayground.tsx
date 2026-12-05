
import { useEffect, useRef, useState } from 'react'
import './ParticlePlayground.css'

type Theme = 'violet' | 'blue' | 'cyan' | 'white'

type Particle = {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  life: number
}

const themes: Record<Theme, string> = {
  violet: '#b9a0ff',
  blue: '#83b8ff',
  cyan: '#75f0ed',
  white: '#eeeeee',
}

export default function ParticlePlayground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const settingsRef = useRef({ density: 2, speed: 1, theme: 'violet' as Theme })

  const [density, setDensity] = useState(2)
  const [speed, setSpeed] = useState(1)
  const [theme, setTheme] = useState<Theme>('violet')
  const [showControls, setShowControls] = useState(true)

  settingsRef.current = { density, speed, theme }

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    let width = 0
    let height = 0
    let animationId = 0

    const mouse = { x: -1000, y: -1000 }
    const particles: Particle[] = []

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)

      width = rect.width
      height = rect.height
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const createParticles = () => {
      particles.length = 0
      const count = Math.min(
        280,
        Math.floor((width * height / 7000) * settingsRef.current.density)
      )

      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.6,
          vy: (Math.random() - 0.5) * 0.6,
          size: Math.random() * 1.5 + 0.6,
          life: -1,
        })
      }
    }

    resize()
    createParticles()

    const onResize = () => {
      resize()
      createParticles()
    }

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
    }

    const onLeave = () => {
      mouse.x = -1000
      mouse.y = -1000
    }

    const onClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top

      for (let i = 0; i < 45; i++) {
        const angle = Math.random() * Math.PI * 2
        const velocity = Math.random() * 3 + 1

        particles.push({
          x,
          y,
          vx: Math.cos(angle) * velocity,
          vy: Math.sin(angle) * velocity,
          size: Math.random() * 2 + 1,
          life: 70,
        })
      }
    }

    canvas.addEventListener('mousemove', onMove)
    canvas.addEventListener('mouseleave', onLeave)
    canvas.addEventListener('click', onClick)
    window.addEventListener('resize', onResize)

    const animate = () => {
      ctx.clearRect(0, 0, width, height)

      const settings = settingsRef.current
      const color = themes[settings.theme]

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]

        const dx = mouse.x - p.x
        const dy = mouse.y - p.y
        const distance = Math.sqrt(dx * dx + dy * dy)

        if (distance < 125 && distance > 0) {
          const force = (125 - distance) / 125
          p.vx -= (dx / distance) * force * 0.13
          p.vy -= (dy / distance) * force * 0.13
        }

        const velocity = settings.speed
        p.vx *= 0.995
        p.vy *= 0.995
        p.x += p.vx * velocity
        p.y += p.vy * velocity

        if (p.life > 0) {
          p.life--
        } else if (p.life === 0) {
          particles.splice(i, 1)
          continue
        } else {
          if (p.x < 0 || p.x > width) p.vx *= -1
          if (p.y < 0 || p.y > height) p.vy *= -1

          p.x = Math.max(0, Math.min(width, p.x))
          p.y = Math.max(0, Math.min(height, p.y))
        }

        const alpha = p.life > 0 ? Math.min(1, p.life / 25) : 1

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = color
        ctx.globalAlpha = alpha
        ctx.shadowBlur = 12
        ctx.shadowColor = color
        ctx.fill()
        ctx.shadowBlur = 0
        ctx.globalAlpha = 1

        for (let j = i + 1; j < particles.length; j++) {
          const other = particles[j]
          const ox = p.x - other.x
          const oy = p.y - other.y
          const d = Math.sqrt(ox * ox + oy * oy)

          if (d < 95) {
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(other.x, other.y)
            ctx.strokeStyle = color
            ctx.globalAlpha = 0.17 * (1 - d / 95) * alpha
            ctx.lineWidth = 0.7
            ctx.stroke()
            ctx.globalAlpha = 1
          }
        }
      }

      animationId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      cancelAnimationFrame(animationId)
      canvas.removeEventListener('mousemove', onMove)
      canvas.removeEventListener('mouseleave', onLeave)
      canvas.removeEventListener('click', onClick)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  const changeDensity = (value: number) => {
    setDensity(value)
    // Reload the experiment to apply the new particle count.
    window.dispatchEvent(new Event('resize'))
  }

  return (
    <div className="particle-stage">
      <canvas ref={canvasRef} className="particle-canvas" />

      <div className="particle-title">
        <span className="particle-eyebrow">SOLAS / EXPERIMENT 001</span>
        <h1>Particle Playground</h1>
        <p>Move around. Make something happen.</p>
      </div>

      <div className="particle-hint">
        CLICK ANYWHERE TO CREATE AN EXPLOSION
      </div>

      <button
        className="particle-controls-toggle"
        onClick={() => setShowControls(!showControls)}
      >
        {showControls ? 'Hide controls −' : 'Show controls +'}
      </button>

      {showControls && (
        <div className="particle-panel">
          <div className="panel-heading">
            <span>EXPERIMENT SETTINGS</span>
            <span className="panel-live">● LIVE</span>
          </div>

          <div className="control-group">
            <div className="control-label">
              <span>Particle density</span>
              <span>{density}</span>
            </div>
            <input
              type="range"
              min="1"
              max="4"
              step="1"
              value={density}
              onChange={(e) => changeDensity(Number(e.target.value))}
            />
          </div>

          <div className="control-group">
            <div className="control-label">
              <span>Animation speed</span>
              <span>{speed.toFixed(1)}x</span>
            </div>
            <input
              type="range"
              min="0.3"
              max="3"
              step="0.1"
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
            />
          </div>

          <div className="control-group">
            <div className="control-label">
              <span>Colour palette</span>
              <span>{theme.toUpperCase()}</span>
            </div>
            <div className="theme-options">
              {(Object.keys(themes) as Theme[]).map((item) => (
                <button
                  key={item}
                  className={`theme-swatch ${theme === item ? 'selected' : ''}`}
                  style={{ background: themes[item] }}
                  onClick={() => setTheme(item)}
                  aria-label={item}
                  title={item}
                />
              ))}
            </div>
          </div>

          <button
            className="reset-button"
            onClick={() => {
              setDensity(2)
              setSpeed(1)
              setTheme('violet')
              window.dispatchEvent(new Event('resize'))
            }}
          >
            Reset settings ↺
          </button>
        </div>
      )}

      <div className="particle-footer">
        AN EXPERIMENT IN MOTION <span>001 / 004</span>
      </div>
    </div>
  )
}
