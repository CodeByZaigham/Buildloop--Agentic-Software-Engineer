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
