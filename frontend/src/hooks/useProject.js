import { useCallback, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useProjectContext } from '../context/ProjectContext'
import { createProject, reviewProject, downloadProject } from '../api/client'

export function useProject() {
  const ctx = useProjectContext()
  const navigate = useNavigate()
  const abortRef = useRef(null)

  const generate = useCallback(async (requirement) => {
    // Abort any in-flight request
    if (abortRef.current) {
      abortRef.current.abort()
    }
    const controller = new AbortController()
    abortRef.current = controller

    ctx.startGeneration(requirement)
    navigate('/project')

    try {
      const result = await createProject(requirement, controller.signal)
      ctx.setGenerationResult(result)

      if (result.status === 'pending_review') {
        toast.success('Project generated! Review the code below.')
      } else if (result.status === 'completed') {
        toast.success('Project completed successfully!')
      }
    } catch (err) {
      if (err.name === 'CanceledError' || err.name === 'AbortError') return
      const message = err.response?.data?.detail || err.message || 'Failed to generate project'
      ctx.setError(message)
      toast.error(message)
    }
  }, [ctx, navigate])

  const submitReview = useCallback(async (feedback) => {
    if (!ctx.projectId) return

    if (abortRef.current) {
      abortRef.current.abort()
    }
    const controller = new AbortController()
    abortRef.current = controller

    const isApproval = ['approve', 'approved', 'yes', 'good', 'go ahead'].includes(
      feedback.trim().toLowerCase()
    )

    ctx.startReview()

    try {
      const result = await reviewProject(ctx.projectId, feedback, controller.signal)
      ctx.setReviewResult(result)

      if (result.status === 'completed') {
        toast.success('Project approved and delivered!')
      } else if (result.status === 'pending_review') {
        toast.success('Revision complete — review the updated code.')
      }
    } catch (err) {
      if (err.name === 'CanceledError' || err.name === 'AbortError') return
      const message = err.response?.data?.detail || err.message || 'Review submission failed'
      ctx.setError(message)
      toast.error(message)
    }
  }, [ctx])

  const download = useCallback(async () => {
    if (!ctx.projectId) return
    try {
      await downloadProject(ctx.projectId)
      toast.success('Download started!')
    } catch (err) {
      const message = err.response?.data?.detail || err.message || 'Download failed'
      toast.error(message)
    }
  }, [ctx.projectId])

  const startNew = useCallback(() => {
    if (abortRef.current) {
      abortRef.current.abort()
    }
    ctx.reset()
    navigate('/')
  }, [ctx, navigate])

  return {
    ...ctx,
    generate,
    submitReview,
    download,
    startNew,
  }
}
