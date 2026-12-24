import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { ScrollReveal } from '../ScrollReveal'
import { impact } from '../../data/content'

function Counter({ target, suffix, started }: { target: number; suffix: string; started: boolean }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!started) return
    const duration = 1800
    const steps = 60
    const increment = target / steps
    let current = 0
    let step = 0
    const timer = setInterval(() => {
      step++
      current = Math.min(Math.round(increment * step), target)
      setCount(current)
      if (step >= steps) clearInterval(timer)
    }, duration / steps)
    return () => clearInterval(timer)
  }, [started, target])

  return <span>{count}{suffix}</span>
}

export function Impact() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="impact" className="sec" style={{ backgroundColor: '#1C0A00' }}>
      <div className="wrap">
        <ScrollReveal>
          <div className="sec-header" style={{ textAlign: 'center' }}>
            <span className="sec-label" style={{ display: 'block', textAlign: 'center' }}>Results</span>
            <h2 className="sec-title" style={{ color: '#FAF6F0' }}>
              Impact by the{' '}
              <span style={{ color: '#800020' }}>numbers</span>
            </h2>
            <div className="sec-rule" style={{ margin: '0 auto' }} />
          </div>
        </ScrollReveal>

        <div
          ref={ref}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '2.5rem 2rem',
          }}
          className="impact-grid"
        >
          {impact.map((item, i) => (
            <ScrollReveal key={i} delay={i * 0.1}>
              <div style={{ textAlign: 'center' }}>
                <div style={{
                  fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
                  fontWeight: 800, lineHeight: 1, marginBottom: '0.6rem',
                  background: 'linear-gradient(135deg, #FAF6F0 0%, #800020 100%)',
                  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                }}>
                  <Counter target={item.value} suffix={item.suffix} started={isInView} />
                </div>
                <p style={{ color: '#8B6355', fontSize: '0.78rem', lineHeight: 1.5, maxWidth: 140, margin: '0 auto' }}>
                  {item.label}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <style>{`
        @media (min-width: 640px) {
          .impact-grid { grid-template-columns: repeat(3, 1fr) !important; }
        }
        @media (min-width: 1024px) {
          .impact-grid { grid-template-columns: repeat(5, 1fr) !important; }
        }
      `}</style>
    </section>
  )
}
