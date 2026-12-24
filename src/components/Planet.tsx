import { motion } from 'framer-motion'

const starPositions = [
  { top: '8%', left: '12%' }, { top: '15%', left: '78%' }, { top: '22%', left: '5%' },
  { top: '5%', left: '55%' }, { top: '30%', left: '90%' }, { top: '70%', left: '8%' },
  { top: '75%', left: '82%' }, { top: '85%', left: '25%' }, { top: '90%', left: '65%' },
  { top: '45%', left: '95%' }, { top: '60%', left: '2%' }, { top: '50%', left: '50%' },
]

export function Planet({ size = 220 }: { size?: number }) {
  const orbitSize = size * 0.65

  return (
    <div
      className="relative flex items-center justify-center"
      style={{ width: size + 100, height: size + 100 }}
    >
      {/* Background stars */}
      {starPositions.map((pos, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: i % 3 === 0 ? 3 : 2,
            height: i % 3 === 0 ? 3 : 2,
            top: pos.top,
            left: pos.left,
            backgroundColor: '#FAF6F0',
          }}
          animate={{ opacity: [0.2, 0.7, 0.2] }}
          transition={{
            duration: 2 + (i % 4) * 0.5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.2,
          }}
        />
      ))}

      {/* Floating planet wrapper */}
      <motion.div
        animate={{ y: [0, -16, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        style={{ position: 'relative', width: size, height: size }}
      >
        {/* Planet sphere */}
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: '50%',
            background:
              'radial-gradient(ellipse at 35% 30%, #C4956A 0%, #800020 30%, #6B4226 65%, #2D0A14 100%)',
            boxShadow: [
              'inset -20px -20px 40px rgba(0,0,0,0.6)',
              'inset 10px 10px 30px rgba(196,149,106,0.15)',
              '0 0 60px rgba(128,0,32,0.5)',
              '0 0 120px rgba(128,0,32,0.2)',
            ].join(', '),
          }}
        />

        {/* Atmospheric glow ring */}
        <div
          style={{
            position: 'absolute',
            inset: -6,
            borderRadius: '50%',
            background:
              'radial-gradient(ellipse at 50% 50%, transparent 60%, rgba(128,0,32,0.15) 100%)',
            pointerEvents: 'none',
          }}
        />

        {/* Orbital ring — tilted ellipse */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%) rotateX(75deg)',
            width: '130%',
            height: '130%',
            borderRadius: '50%',
            border: '1.5px solid rgba(250,246,240,0.2)',
            boxShadow: '0 0 12px rgba(128,0,32,0.3)',
          }}
        />

        {/* Orbiting dot */}
        <motion.div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: orbitSize,
            height: orbitSize,
            marginTop: -orbitSize / 2,
            marginLeft: -orbitSize / 2,
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              background: '#FAF6F0',
              boxShadow: '0 0 10px rgba(250,246,240,0.9)',
              marginLeft: 'auto',
              marginTop: 0,
            }}
          />
        </motion.div>

        {/* Second slower orbiting dot */}
        <motion.div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: orbitSize * 0.7,
            height: orbitSize * 0.7,
            marginTop: -(orbitSize * 0.7) / 2,
            marginLeft: -(orbitSize * 0.7) / 2,
          }}
          animate={{ rotate: -360 }}
          transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
        >
          <div
            style={{
              width: 6,
              height: 6,
              borderRadius: '50%',
              background: '#A0304A',
              boxShadow: '0 0 8px rgba(160,48,74,0.8)',
              marginLeft: 0,
              marginTop: 'auto',
            }}
          />
        </motion.div>
      </motion.div>
    </div>
  )
}
