import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useProject } from '../hooks/useProject'
import PipelineProgress from '../components/project/PipelineProgress'
import ReviewPanel from '../components/project/ReviewPanel'
import DownloadCard from '../components/project/DownloadCard'
import { AlertTriangle, ArrowLeft, RotateCcw } from 'lucide-react'

export default function ProjectPage() {
  const {
    status,
    requirement,
    projectId,
    reviewData,
    downloadUrl,
    error,
    isLoading,
    generate,
    submitReview,
    download,
    startNew,
  } = useProject()

  const navigate = useNavigate()

  // Redirect to home if no project is in progress
  useEffect(() => {
    if (status === 'idle') {
      navigate('/', { replace: true })
    }
  }, [status, navigate])

  if (status === 'idle') return null

  return (
    <div className="min-h-screen pt-8 pb-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Requirement display */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <button
            onClick={startNew}
            className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </button>
          <div className="glass-sm p-4">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
              Project Requirement
            </p>
            <p className="text-gray-300 text-sm leading-relaxed">{requirement}</p>
            {projectId && (
              <p className="text-xs text-gray-600 mt-2 font-mono">
                ID: {projectId}
              </p>
            )}
          </div>
        </motion.div>

        {/* Phase content */}
        <AnimatePresence mode="wait">
          {/* Phase 1: Generating */}
          {(status === 'generating' || status === 'reviewing') && (
            <motion.div
              key="generating"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <PipelineProgress
                isActive={true}
                isRevision={status === 'reviewing'}
              />
            </motion.div>
          )}

          {/* Phase 2: Review */}
          {status === 'pending_review' && reviewData && (
            <motion.div
              key="review"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <ReviewPanel
                reviewData={reviewData}
                onApprove={() => submitReview('approve')}
                onRevise={(feedback) => submitReview(feedback)}
                isLoading={isLoading}
              />
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  )
}
