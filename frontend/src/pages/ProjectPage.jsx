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

          {/* Phase 3: Completed */}
          {status === 'completed' && (
            <motion.div
              key="completed"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5 }}
            >
              <DownloadCard
                projectId={projectId}
                onDownload={download}
                onNewProject={startNew}
              />
            </motion.div>
          )}

          {/* Error State */}
          {status === 'error' && (
            <motion.div
              key="error"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="glass p-8 text-center"
            >
              <div className="w-16 h-16 rounded-full bg-accent-rose/10 flex items-center justify-center mx-auto mb-6">
                <AlertTriangle className="w-8 h-8 text-accent-rose" />
              </div>
              <h2 className="text-xl font-semibold text-white mb-2">
                Generation Failed
              </h2>
              <p className="text-gray-400 text-sm mb-6 max-w-md mx-auto">
                {error || 'An unexpected error occurred during project generation.'}
              </p>
              <div className="flex items-center justify-center gap-3">
                <button
                  onClick={() => generate(requirement)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent-blue/10 text-accent-blue hover:bg-accent-blue/20 transition-colors font-medium text-sm"
                >
                  <RotateCcw className="w-4 h-4" />
                  Retry
                </button>
                <button
                  onClick={startNew}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 text-gray-400 hover:bg-white/10 transition-colors font-medium text-sm"
                >
                  Start New
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
