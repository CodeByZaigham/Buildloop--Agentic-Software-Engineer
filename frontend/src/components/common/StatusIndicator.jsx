import { motion } from 'framer-motion'

const statusConfig = {
  idle: {
    color: 'bg-gray-500',
    pulse: false,
    label: 'Idle',
  },
  online: {
    color: 'bg-accent-emerald',
    pulse: true,
    label: 'Online',
  },
  generating: {
    color: 'bg-accent-blue',
    pulse: true,
    label: 'Generating',
  },
  pending_review: {
    color: 'bg-accent-amber',
    pulse: true,
    label: 'Pending Review',
  },
  reviewing: {
    color: 'bg-accent-blue',
    pulse: true,
    label: 'Reviewing',
  },
  completed: {
    color: 'bg-accent-emerald',
    pulse: false,
    label: 'Completed',
  },
  error: {
    color: 'bg-accent-rose',
    pulse: true,
    label: 'Error',
  },
}

export default function StatusIndicator({ status = 'idle', showLabel = true, className = '' }) {
  const config = statusConfig[status] || statusConfig.idle

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <span className="relative flex h-2.5 w-2.5">
        {config.pulse && (
          <motion.span
            className={`absolute inline-flex h-full w-full rounded-full ${config.color} opacity-75`}
            animate={{ scale: [1, 1.5, 1], opacity: [0.75, 0, 0.75] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}
        <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${config.color}`} />
      </span>
      {showLabel && (
        <span className="text-xs font-medium text-gray-400">{config.label}</span>
      )}
    </div>
  )
}
