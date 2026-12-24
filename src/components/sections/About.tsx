import { Microscope, Zap, Eye, TrendingUp, Search, Coffee } from 'lucide-react'
import { ScrollReveal } from '../ScrollReveal'

const bullets = [
  { icon: Microscope, text: 'I came into engineering from a non-traditional path — a B.Sc. in Microbiology — which shaped how I think: systematically, with attention to how things work at a system level. Turns out the obsessive attention to detail transfers perfectly.' },
  { icon: TrendingUp, text: '5+ years building fintech products — savings platforms, payroll tools, lending systems, cross-border payments, and everything in between.' },
  { icon: Zap, text: 'I\'m the kind of engineer who loses sleep over the gap between "it works" and "it works well" — monitoring, test coverage, clean architecture, UX that doesn\'t frustrate people.' },
  { icon: Eye, text: 'I\'ve shipped production code with Datadog, Sentry, Mixpanel, PostHog, and Amplitude watching. I build things that are meant to be observed.' },
  { icon: Search, text: 'Currently exploring: systems design at scale, application security, and everything AI security.' },
  { icon: Coffee, text: 'Fuelled by curiosity, strong opinions about component architecture, and a milkshake (obviously).' },
]

const steps = [
  { emoji: '🧬', label: 'B.Sc. Microbiology', sub: 'Lagos State University, 2021' },
  { emoji: '💡', label: 'Discovered Frontend Engineering', sub: 'Self-taught + SAIL Tech, 2022' },
  { emoji: '🚀', label: 'First engineering role', sub: 'The Loremi, 2022' },
  { emoji: '🏦', label: 'Fintech specialist', sub: 'Credit Direct + multiple contracts, 2023–now' },
]

export function About() {
  return (
    <section id="about" className="sec" style={{ backgroundColor: '#FAF6F0' }}>
      <div className="wrap">
        <ScrollReveal>
          <div className="sec-header">
            <span className="sec-label">About me</span>
            <h2 className="sec-title" style={{ color: '#1C0A00' }}>
              A little bit about{' '}
              <span style={{ color: '#800020' }}>my world</span>
            </h2>
            <div className="sec-rule" />
          </div>
        </ScrollReveal>

        <div className="grid-2">
          {/* Bullets */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {bullets.map((item, i) => {
              const Icon = item.icon
              return (
                <ScrollReveal key={i} delay={i * 0.08}>
                  <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                    <div style={{
                      width: 38, height: 38, borderRadius: '0.5rem',
                      backgroundColor: '#F0E6D6', display: 'flex',
                      alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                    }}>
                      <Icon size={17} style={{ color: '#800020' }} />
                    </div>
                    <p style={{ color: '#1C0A00', lineHeight: 1.7, fontSize: '0.925rem', paddingTop: '0.4rem' }}>
                      {item.text}
                    </p>
                  </div>
                </ScrollReveal>
              )
            })}
          </div>

          {/* Right card */}
          <ScrollReveal delay={0.2}>
            <div style={{
              backgroundColor: '#1C0A00', borderRadius: '1rem',
              padding: '2.5rem', position: 'relative', overflow: 'hidden',
            }}>
              <div style={{
                position: 'absolute', top: '-20%', right: '-10%',
                width: '60%', height: '60%',
                background: 'radial-gradient(ellipse, rgba(128,0,32,0.25) 0%, transparent 70%)',
                pointerEvents: 'none',
              }} />

              <span style={{ color: '#8B6355', fontSize: '0.72rem', letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 600, display: 'block', marginBottom: '1.75rem' }}>
                Path to code
              </span>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {steps.map((step, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: '50%',
                      backgroundColor: 'rgba(128,0,32,0.2)',
                      border: '1px solid rgba(128,0,32,0.35)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      flexShrink: 0, fontSize: '1rem',
                    }}>
                      {step.emoji}
                    </div>
                    <div style={{ paddingTop: '0.25rem' }}>
                      <p style={{ color: '#FAF6F0', fontWeight: 600, fontSize: '0.9rem' }}>{step.label}</p>
                      <p style={{ color: '#8B6355', fontSize: '0.78rem', marginTop: '0.2rem' }}>{step.sub}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid rgba(250,246,240,0.08)' }}>
                <p style={{ color: '#FAF6F0', fontSize: '1rem', fontWeight: 300, lineHeight: 1.65, fontStyle: 'italic' }}>
                  "The best engineers aren't just problem solvers — they're systems thinkers."
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
