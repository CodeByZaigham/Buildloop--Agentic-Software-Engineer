import { forwardRef } from 'react'
import { motion } from 'framer-motion'

const TextArea = forwardRef(function TextArea(
  {
    className = '',
    rows = 4,
    error = false,
    ...rest
  },
  ref
) {
  return (
    <motion.textarea
      ref={ref}
      rows={rows}
      whileFocus={{ scale: 1.005 }}
      transition={{ duration: 0.15, ease: 'easeOut' }}
      className={`w-full resize-none bg-white/5 backdrop-blur-xl border rounded-2xl px-5 py-4 text-sm text-gray-100 placeholder:text-gray-500 outline-none transition-colors focus:bg-white/[0.07] ${
        error
          ? 'border-accent-rose/40 focus:border-accent-rose/60'
          : 'border-white/10 focus:border-accent-blue/50'
      } ${className}`}
      {...rest}
    />
  )
})

export default TextArea
