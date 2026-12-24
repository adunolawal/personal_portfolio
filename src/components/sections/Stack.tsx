import { motion } from 'framer-motion'
import { ScrollReveal } from '../ScrollReveal'
import { stack } from '../../data/content'

export function Stack() {
  return (
    <section id="stack" className="sec" style={{ backgroundColor: '#0D0507' }}>
      <div className="wrap">
        <ScrollReveal>
          <div className="sec-header">
            <span className="sec-label">Tools</span>
            <h2 className="sec-title" style={{ color: '#FAF6F0' }}>
              My <span style={{ color: '#800020' }}>stack</span>
            </h2>
            <div className="sec-rule" />
          </div>
        </ScrollReveal>

        <div className="grid-2">
          {stack.map((group, gi) => (
            <ScrollReveal key={gi} delay={gi * 0.1}>
              <div>
                <p style={{
                  color: '#8B6355', fontSize: '0.72rem', letterSpacing: '0.12em',
                  textTransform: 'uppercase', fontWeight: 600, marginBottom: '1rem',
                }}>
                  {group.label}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                  {group.items.map((item, ii) => (
                    <motion.span
                      key={ii}
                      whileHover={{ backgroundColor: '#800020', borderColor: '#800020', color: '#FAF6F0' }}
                      transition={{ duration: 0.15 }}
                      style={{
                        fontSize: '0.85rem', fontWeight: 500, color: '#F0E6D6',
                        border: '1px solid rgba(128,0,32,0.5)',
                        padding: '0.4rem 1rem', borderRadius: '2rem',
                        cursor: 'default', display: 'inline-block',
                      }}
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
