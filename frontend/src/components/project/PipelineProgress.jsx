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

  return null
}
