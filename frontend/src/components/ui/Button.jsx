import { forwardRef } from 'react'
import { motion } from 'framer-motion'
import { Loader2 } from 'lucide-react'

const variantStyles = {
  primary:
    'bg-gradient-to-r from-accent-blue to-accent-purple text-white shadow-lg shadow-accent-blue/20 hover:shadow-accent-blue/35 border border-white/10',
  secondary:
    'bg-white/5 hover:bg-white/10 text-gray-200 border border-white/10 backdrop-blur-md hover:border-white/20',
  success:
    'bg-accent-emerald hover:bg-emerald-600 text-white shadow-lg shadow-accent-emerald/20 border border-transparent',
  danger:
    'bg-accent-rose hover:bg-rose-600 text-white shadow-lg shadow-accent-rose/20 border border-transparent',
  ghost:
    'bg-transparent hover:bg-white/5 text-gray-300 hover:text-white border border-transparent',
}

const sizeStyles = {
  sm: 'px-3 py-1.5 text-xs rounded-lg gap-1.5',
  md: 'px-4 py-2 text-sm rounded-xl gap-2',
  lg: 'px-6 py-2.5 text-base rounded-xl gap-2.5',
}

const iconSizes = {
  sm: 'w-3.5 h-3.5',
  md: 'w-4 h-4',
  lg: 'w-5 h-5',
}

const Button = forwardRef(function Button(
  {
    children,
    variant = 'primary',
    size = 'md',
    disabled = false,
    loading = false,
    className = '',
    icon = null,
    type = 'button',
    ...rest
  },
  ref
) {
  const isDisabled = disabled || loading
  const variantClass = variantStyles[variant] || variantStyles.primary
  const sizeClass = sizeStyles[size] || sizeStyles.md
  const iconClass = iconSizes[size] || iconSizes.md

  return (
    <motion.button
      ref={ref}
      type={type}
      disabled={isDisabled}
      whileHover={isDisabled ? undefined : { scale: 1.02 }}
      whileTap={isDisabled ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.15, ease: 'easeOut' }}
      className={`inline-flex items-center justify-center font-medium select-none transition-colors outline-none focus:outline-none focus:ring-2 focus:ring-accent-blue/50 ${variantClass} ${sizeClass} ${
        isDisabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
      } ${className}`}
      {...rest}
    >
      {loading ? (
        <Loader2 className={`animate-spin ${iconClass} shrink-0`} />
      ) : icon ? (
        <span className="shrink-0 flex items-center">{icon}</span>
      ) : null}
      {children}
    </motion.button>
  )
})

export default Button
