
import { useEffect, useState } from 'react'
import './TimeIsPassing.css'

function getTimeData() {
  const now = new Date()

  const start = new Date(now)
  start.setHours(0, 0, 0, 0)

  const end = new Date(now)
  end.setHours(24, 0, 0, 0)

  const elapsed = now.getTime() - start.getTime()
  const duration = end.getTime() - start.getTime()

  return {
    now,
    progress: (elapsed / duration) * 100,
    remaining: duration - elapsed,
  }
}

export default function TimeIsPassing() {
  const [time, setTime] = useState(getTimeData)

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTime(getTimeData())
    }, 1000)

    return () => window.clearInterval(interval)
  }, [])

  const hours = Math.floor(time.remaining / 3600000)
  const minutes = Math.floor((time.remaining % 3600000) / 60000)
  const seconds = Math.floor((time.remaining % 60000) / 1000)

  const date = time.now.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })

  const clock = time.now.toLocaleTimeString('en-GB', {
    hour12: false,
  })

  const progress = time.progress
  const circumference = 2 * Math.PI * 105

  return (
    <div className="time-page">
      <div className="time-grain" />

      <div className="time-header">
        <span className="time-brand">SOLAS<span>.</span></span>
        <span className="time-edition">EXPERIMENT 002 / TIME</span>
      </div>

      <main className="time-content">
        <span className="time-eyebrow">
          <span className="time-live-dot" />
          RIGHT HERE, RIGHT NOW
        </span>

        <div className="time-date">{date}</div>

        <h1 className="time-clock">{clock}</h1>

        <p className="time-subtitle">
          Another second. Another moment.
        </p>

        <div className="time-visual">
          <div className="time-ring">
            <svg viewBox="0 0 240 240">
              <circle
                className="ring-track"
                cx="120"
                cy="120"
                r="105"
              />
              <circle
                className="ring-progress"
                cx="120"
                cy="120"
                r="105"
                strokeDasharray={circumference}
                strokeDashoffset={
                  circumference * (1 - progress / 100)
                }
              />
            </svg>

            <div className="ring-label">
              <span className="ring-number">
                {progress.toFixed(2)}%
              </span>
              <span className="ring-caption">OF TODAY GONE</span>
            </div>
          </div>

          <div className="time-stat">
            <span className="time-stat-label">TIME REMAINING</span>
            <div className="remaining-time">
              {String(hours).padStart(2, '0')}:
              {String(minutes).padStart(2, '0')}:
              {String(seconds).padStart(2, '0')}
            </div>
            <span className="time-stat-note">
              Until a new day begins.
            </span>
          </div>
        </div>

        <div className="time-message">
          "You don't notice time passing.<br />
          Until you look back."
        </div>
      </main>

      <footer className="time-footer">
        <span>AN EXPERIMENT IN EXISTENCE</span>
        <span>LOCAL TIME · LIVE</span>
      </footer>
    </div>
  )
}
