import { motion } from 'framer-motion'
import { Planet } from '../Planet'

const stars = Array.from({ length: 80 }, (_, i) => ({
  id: i,
  top: `${Math.random() * 100}%`,
  left: `${Math.random() * 100}%`,
  size: Math.random() > 0.85 ? 2.5 : Math.random() > 0.6 ? 1.5 : 1,
  delay: Math.random() * 5,
  duration: 2 + Math.random() * 4,
  opacity: 0.15 + Math.random() * 0.4,
}))

export function Hero() {
  return (
    <section
      id="hero"
      style={{
        backgroundColor: '#0D0507',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        textAlign: 'center',
      }}
    >
      {/* Starfield */}
      {stars.map((star) => (
        <motion.div
          key={star.id}
          style={{
            position: 'absolute',
            top: star.top,
            left: star.left,
            width: star.size,
            height: star.size,
            borderRadius: '50%',
            backgroundColor: '#FAF6F0',
            pointerEvents: 'none',
          }}
          animate={{ opacity: [star.opacity * 0.3, star.opacity, star.opacity * 0.3] }}
          transition={{ duration: star.duration, repeat: Infinity, ease: 'easeInOut', delay: star.delay }}
        />
      ))}

      {/* Deep space atmosphere — radial glow at center-bottom */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse 80% 60% at 50% 70%, rgba(128,0,32,0.1) 0%, transparent 70%)',
      }} />

      {/* Top vignette */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '30%', pointerEvents: 'none',
        background: 'linear-gradient(to bottom, rgba(13,5,7,0.6), transparent)',
      }} />

      {/* Content */}
      <div className="wrap" style={{ position: 'relative', paddingTop: '6rem', paddingBottom: '5rem', width: '100%' }}>

        {/* Status chip */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          style={{ display: 'flex', justifyContent: 'center', marginBottom: '2.5rem' }}
        >
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            border: '1px solid rgba(128,0,32,0.4)',
            borderRadius: '2rem', padding: '0.35rem 1rem',
            backgroundColor: 'rgba(128,0,32,0.06)',
          }}>
            <motion.span
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{ width: 7, height: 7, borderRadius: '50%', backgroundColor: '#4ade80', display: 'inline-block', flexShrink: 0 }}
            />
            <span style={{ color: '#8B6355', fontSize: '0.75rem', fontWeight: 500, letterSpacing: '0.06em' }}>
              Open to new opportunities
            </span>
          </div>
        </motion.div>

        {/* Planet */}
        <motion.div
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          style={{ display: 'flex', justifyContent: 'center' }}
        >
          <div className="planet-size-desktop">
            <Planet size={260} />
          </div>
          <div className="planet-size-mobile">
            <Planet size={170} />
          </div>
        </motion.div>

        {/* Welcome label */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          style={{
            color: '#8B6355', fontSize: '0.72rem', letterSpacing: '0.2em',
            textTransform: 'uppercase', fontWeight: 500,
            marginBottom: '0.75rem', marginTop: '-0.5rem',
          }}
        >
          Welcome to Planet Adun
        </motion.p>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          style={{
            color: '#FAF6F0',
            fontWeight: 800,
            lineHeight: 1.05,
            fontSize: 'clamp(2.75rem, 7.5vw, 6rem)',
            letterSpacing: '-0.02em',
            marginBottom: '1.25rem',
          }}
        >
          Adunola{' '}
          <span style={{
            color: 'transparent',
            WebkitTextStroke: '2px #800020',
          }}>
            Suliat
          </span>{' '}
          Lawal
        </motion.h1>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.75 }}
          style={{
            width: '4rem', height: '1px',
            backgroundColor: '#800020',
            margin: '0 auto 1.25rem',
            transformOrigin: 'center',
          }}
        />

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          style={{
            color: '#F0E6D6',
            fontSize: 'clamp(1rem, 2.2vw, 1.2rem)',
            lineHeight: 1.7,
            maxWidth: '34rem',
            margin: '0 auto 1.5rem',
          }}
        >
          Building financial products that actually work —{' '}
          <span style={{ color: '#8B6355' }}>for real people, in African markets, at scale.</span>
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.05 }}
          style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginTop: '0.5rem' }}
        >
          <a
            href="#contact"
            style={{
              backgroundColor: '#800020', color: '#FAF6F0',
              padding: '0.85rem 2.25rem', borderRadius: '0.5rem',
              fontWeight: 600, fontSize: '0.95rem', textDecoration: 'none',
              display: 'inline-block', transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#A0304A'; e.currentTarget.style.transform = 'translateY(-2px)' }}
            onMouseLeave={e => { e.currentTarget.style.backgroundColor = '#800020'; e.currentTarget.style.transform = 'translateY(0)' }}
          >
            Let's connect
          </a>
          <a
            href="#projects"
            style={{
              border: '1.5px solid rgba(250,246,240,0.25)', color: '#FAF6F0',
              padding: '0.85rem 2.25rem', borderRadius: '0.5rem',
              fontWeight: 600, fontSize: '0.95rem', textDecoration: 'none',
              display: 'inline-block', transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(250,246,240,0.65)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(250,246,240,0.25)'; e.currentTarget.style.transform = 'translateY(0)' }}
          >
            See my work
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)' }}
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div style={{ width: 1, height: 44, background: 'linear-gradient(to bottom, #800020, transparent)', margin: '0 auto' }} />
        <p style={{ color: '#6B4226', fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginTop: '0.5rem', fontFamily: 'monospace' }}>
          scroll
        </p>
      </motion.div>

      <style>{`
        .planet-size-desktop { display: flex; }
        .planet-size-mobile { display: none; }
        @media (max-width: 640px) {
          .planet-size-desktop { display: none; }
          .planet-size-mobile { display: flex; }
        }
      `}</style>
    </section>
  )
}
