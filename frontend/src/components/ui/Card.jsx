import { forwardRef } from 'react'
import { motion } from 'framer-motion'

const glowPresets = {
  blue: '0 0 25px rgba(59, 130, 246, 0.25)',
  purple: '0 0 25px rgba(139, 92, 246, 0.25)',
  cyan: '0 0 25px rgba(6, 182, 212, 0.25)',
  emerald: '0 0 25px rgba(16, 185, 129, 0.25)',
  amber: '0 0 25px rgba(245, 158, 11, 0.25)',
  rose: '0 0 25px rgba(244, 63, 94, 0.25)',
}

const Card = forwardRef(function Card(
  {
    children,
    className = '',
    hover = false,
    glow = null,
    style,
    ...rest
  },
  ref
) {
  const glowStyle = glow
    ? {
        boxShadow: glowPresets[glow] || (glow.includes(' ') ? glow : `0 0 25px ${glow}`),
      }
    : {}

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      style={{ ...glowStyle, ...style }}
      className={`bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 ${
        hover ? 'hover:bg-white/10 transition-all hover:border-white/20' : ''
      } ${className}`}
      {...rest}
    >
      {children}
    </motion.div>
  )
})

export default Card
