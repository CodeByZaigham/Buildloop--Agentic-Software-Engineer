import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ClipboardList,
  Map,
  Building2,
  Globe,
  Code2,
  CheckCircle2,
  Sparkles,
  Loader2,
  Circle,
} from 'lucide-react'

const PIPELINE_STAGES = [
  { id: 'requirements', label: 'Requirements Analysis', icon: ClipboardList, duration: 15 },
  { id: 'planning', label: 'Project Planning', icon: Map, duration: 20 },
  { id: 'architecture', label: 'Architecture Design', icon: Building2, duration: 25 },
  { id: 'api', label: 'API Design', icon: Globe, duration: 20 },
  { id: 'codegen', label: 'Code Generation', icon: Code2, duration: 30 },
  { id: 'compilation', label: 'Compilation Check', icon: CheckCircle2, duration: 15 },
  { id: 'finalizing', label: 'Finalizing', icon: Sparkles, duration: 15 },
]

export default function PipelineProgress({ isActive }) {
  const [currentStage, setCurrentStage] = useState(0)
  const [elapsedSeconds, setElapsedSeconds] = useState(0)
  const [stageProgress, setStageProgress] = useState(0)
  const startTimeRef = useRef(null)

  // Elapsed time counter
  useEffect(() => {
    if (!isActive) return

    startTimeRef.current = Date.now()
    setCurrentStage(0)
    setElapsedSeconds(0)
    setStageProgress(0)

    const timer = setInterval(() => {
      setElapsedSeconds(Math.floor((Date.now() - startTimeRef.current) / 1000))
    }, 1000)

    return () => clearInterval(timer)
  }, [isActive])

  // Stage progression simulation
  useEffect(() => {
    if (!isActive) return

    const stage = PIPELINE_STAGES[currentStage]
    if (!stage) return

    const stageDuration = stage.duration * 1000
    const tickInterval = 100
    let elapsed = 0

    setStageProgress(0)

    const interval = setInterval(() => {
      elapsed += tickInterval
      const progress = Math.min((elapsed / stageDuration) * 100, 100)
      setStageProgress(progress)

      if (elapsed >= stageDuration && currentStage < PIPELINE_STAGES.length - 1) {
        setCurrentStage((prev) => prev + 1)
      }
    }, tickInterval)

    return () => clearInterval(interval)
  }, [isActive, currentStage])

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  if (!isActive) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="glass p-6 w-full max-w-lg mx-auto"
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="relative">
          <motion.div
            className="w-10 h-10 rounded-xl bg-accent-blue/20 flex items-center justify-center"
            animate={{ boxShadow: ['0 0 0 0 rgba(59,130,246,0.2)', '0 0 20px 4px rgba(59,130,246,0.15)', '0 0 0 0 rgba(59,130,246,0.2)'] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Loader2 className="w-5 h-5 text-accent-blue animate-spin" />
          </motion.div>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-gray-100">Generating Project</h3>
          <p className="text-xs text-gray-500">AI pipeline in progress…</p>
        </div>
      </div>

      {/* Pipeline Stages */}
      <div className="space-y-1">
        {PIPELINE_STAGES.map((stage, index) => {
          const StageIcon = stage.icon
          const isCompleted = index < currentStage
          const isCurrent = index === currentStage
          const isPending = index > currentStage

          return (
            <motion.div
              key={stage.id}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.08, duration: 0.4, ease: 'easeOut' }}
              className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-500 ${
                isCurrent
                  ? 'bg-accent-blue/10 border border-accent-blue/20'
                  : isCompleted
                  ? 'bg-accent-emerald/5'
                  : ''
              }`}
            >
              {/* Connector line */}
              {index < PIPELINE_STAGES.length - 1 && (
                <div
                  className={`absolute left-[1.625rem] top-[2.75rem] w-px h-3 transition-colors duration-500 ${
                    isCompleted ? 'bg-accent-emerald/40' : isCurrent ? 'bg-accent-blue/30' : 'bg-white/5'
                  }`}
                />
              )}

              {/* Icon */}
              <div className="relative flex-shrink-0">
                <AnimatePresence mode="wait">
                  {isCompleted ? (
                    <motion.div
                      key="check"
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      exit={{ scale: 0 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                      className="w-8 h-8 rounded-lg bg-accent-emerald/20 flex items-center justify-center"
                    >
                      <CheckCircle2 className="w-4 h-4 text-accent-emerald" />
                    </motion.div>
                  ) : isCurrent ? (
                    <motion.div
                      key="current"
                      className="w-8 h-8 rounded-lg bg-accent-blue/20 flex items-center justify-center"
                      animate={{
                        boxShadow: [
                          '0 0 0 0 rgba(59,130,246,0)',
                          '0 0 12px 2px rgba(59,130,246,0.3)',
                          '0 0 0 0 rgba(59,130,246,0)',
                        ],
                      }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    >
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                      >
                        <Loader2 className="w-4 h-4 text-accent-blue" />
                      </motion.div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="pending"
                      className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center opacity-40"
                    >
                      <StageIcon className="w-4 h-4 text-gray-500" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Label */}
              <div className="flex-1 min-w-0">
                <span
                  className={`text-sm font-medium transition-colors duration-500 ${
                    isCompleted
                      ? 'text-accent-emerald'
                      : isCurrent
                      ? 'text-gray-100'
                      : 'text-gray-600 opacity-40'
                  }`}
                >
                  {stage.label}
                </span>

                {/* Progress bar for current stage */}
                {isCurrent && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-1.5 w-full h-1 bg-white/5 rounded-full overflow-hidden"
                  >
                    <motion.div
                      className="h-full bg-gradient-to-r from-accent-blue to-accent-cyan rounded-full"
                      style={{ width: `${stageProgress}%` }}
                      transition={{ duration: 0.1 }}
                    />
                  </motion.div>
                )}
              </div>

              {/* Status indicator */}
              <div className="flex-shrink-0">
                {isCompleted && (
                  <span className="text-[10px] font-medium text-accent-emerald/70">Done</span>
                )}
                {isCurrent && (
                  <motion.span
                    className="text-[10px] font-medium text-accent-blue"
                    animate={{ opacity: [1, 0.5, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    Running
                  </motion.span>
                )}
                {isPending && (
                  <Circle className="w-2 h-2 text-gray-700 opacity-40" />
                )}
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Elapsed Time */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-5 pt-4 border-t border-white/5 flex items-center justify-between"
      >
        <span className="text-xs text-gray-600">Elapsed time</span>
        <span className="text-xs font-mono text-gray-400">{formatTime(elapsedSeconds)}</span>
      </motion.div>

      {/* Info note */}
      <p className="text-[10px] text-gray-600 mt-3 text-center leading-relaxed">
        This may take a few minutes. The AI is writing your entire project.
      </p>
    </motion.div>
  )
}
