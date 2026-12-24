import { ScrollReveal } from '../ScrollReveal'
import { experience } from '../../data/content'

export function Experience() {
  return (
    <section id="experience" className="sec" style={{ backgroundColor: '#0D0507' }}>
      <div className="wrap">
        <ScrollReveal>
          <div className="sec-header">
            <span className="sec-label">Career</span>
            <h2 className="sec-title" style={{ color: '#FAF6F0' }}>
              Where I've{' '}
              <span style={{ color: '#800020' }}>been</span>
            </h2>
            <div className="sec-rule" />
          </div>
        </ScrollReveal>

        <div>
          {experience.map((item, i) => (
            <ScrollReveal key={i} delay={i * 0.08}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '0.5rem 2rem',
                  padding: '1.25rem 0',
                  borderBottom: '1px solid rgba(250,246,240,0.06)',
                }}
              >
                {/* Left: role + company */}
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem', flexWrap: 'wrap' }}>
                  <span style={{ color: '#FAF6F0', fontWeight: 600, fontSize: '1rem' }}>
                    {item.role}
                  </span>
                  {item.note && (
                    <span style={{
                      color: '#8B6355', fontSize: '0.7rem', fontWeight: 500,
                      border: '1px solid rgba(139,99,85,0.3)',
                      padding: '0.1rem 0.5rem', borderRadius: '2rem',
                    }}>
                      {item.note}
                    </span>
                  )}
                  <span style={{ color: '#800020', fontSize: '0.925rem', fontWeight: 500 }}>
                    {item.company}
                  </span>
                </div>

                {/* Right: period */}
                <span style={{ color: '#6B4226', fontSize: '0.825rem', fontWeight: 400, whiteSpace: 'nowrap', fontFamily: 'monospace' }}>
                  {item.period}
                </span>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Teaser nudge */}
        <ScrollReveal delay={0.35}>
          <p style={{ color: '#6B4226', fontSize: '0.8rem', marginTop: '1.75rem', fontStyle: 'italic' }}>
            Want the full picture?{' '}
            <a
              href="mailto:adunolalawal@gmail.com"
              style={{ color: '#800020', textDecoration: 'underline', textUnderlineOffset: '3px' }}
            >
              Request my CV →
            </a>
          </p>
        </ScrollReveal>
      </div>
    </section>
  )
}
