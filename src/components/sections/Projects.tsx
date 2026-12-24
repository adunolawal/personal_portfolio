import { motion } from 'framer-motion'
import { ScrollReveal } from '../ScrollReveal'
import { projects } from '../../data/content'

export function Projects() {
  return (
    <section id="projects" className="sec" style={{ backgroundColor: '#FAF6F0' }}>
      <div className="wrap">
        <ScrollReveal>
          <div className="sec-header">
            <span className="sec-label">Work</span>
            <h2 className="sec-title" style={{ color: '#1C0A00' }}>
              What I've{' '}
              <span style={{ color: '#800020' }}>shipped recently</span>
            </h2>
            <div className="sec-rule" />
          </div>
        </ScrollReveal>

        <div className="grid-2">
          {projects.map((project, i) => (
            <ScrollReveal key={i} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -4, boxShadow: '0 12px 32px rgba(107,66,38,0.18)' }}
                transition={{ duration: 0.2 }}
                style={{
                  backgroundColor: '#F0E6D6',
                  borderRadius: '0.75rem',
                  padding: '2rem',
                  borderTop: '3px solid #800020',
                  height: '100%',
                  cursor: 'default',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div style={{ marginBottom: '0.75rem' }}>
                  <h3 style={{ color: '#1C0A00', fontWeight: 700, fontSize: '1.05rem' }}>{project.name}</h3>
                  <p style={{ color: '#800020', fontSize: '0.8rem', fontWeight: 600, marginTop: '0.2rem' }}>{project.company}</p>
                </div>

                <p style={{ color: '#6B4226', fontSize: '0.9rem', lineHeight: 1.65, flexGrow: 1, marginBottom: '1.25rem' }}>
                  {project.description}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {project.tags.map((tag, j) => (
                    <span key={j} style={{
                      fontSize: '0.72rem', fontWeight: 600, color: '#800020',
                      backgroundColor: 'rgba(128,0,32,0.08)',
                      border: '1px solid rgba(128,0,32,0.2)',
                      padding: '0.2rem 0.6rem', borderRadius: '2rem',
                    }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
