const variantStyles = {
  info: 'bg-accent-blue/15 text-accent-blue border-accent-blue/30',
  success: 'bg-accent-emerald/15 text-accent-emerald border-accent-emerald/30',
  warning: 'bg-accent-amber/15 text-accent-amber border-accent-amber/30',
  error: 'bg-accent-rose/15 text-accent-rose border-accent-rose/30',
  neutral: 'bg-white/10 text-gray-300 border-white/10',
}

const sizeStyles = {
  sm: 'px-2 py-0.5 text-xs gap-1',
  md: 'px-2.5 py-1 text-xs font-medium gap-1.5',
}

export default function Badge({
  children,
  variant = 'info',
  size = 'md',
  icon = null,
  className = '',
  ...rest
}) {
  const variantClass = variantStyles[variant] || variantStyles.info
  const sizeClass = sizeStyles[size] || sizeStyles.md

  return (
    <span
      className={`inline-flex items-center rounded-full border select-none transition-colors ${variantClass} ${sizeClass} ${className}`}
      {...rest}
    >
      {icon && <span className="shrink-0 flex items-center">{icon}</span>}
      {children}
    </span>
  )
}
