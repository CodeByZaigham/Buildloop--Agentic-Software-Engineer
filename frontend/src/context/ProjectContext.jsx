import { createContext, useContext, useReducer, useCallback } from 'react'

const ProjectContext = createContext(null)

const initialState = {
  // Project data
  projectId: null,
  requirement: '',
  status: 'idle', // idle | generating | pending_review | reviewing | completed | error
  reviewData: null, // { files, compilation_check, instructions }
  downloadUrl: null,
  error: null,

  // UI state
  isLoading: false,
  generationStartTime: null,
}

function projectReducer(state, action) {
  switch (action.type) {
    case 'START_GENERATION':
      return {
        ...initialState,
        requirement: action.payload,
        status: 'generating',
        isLoading: true,
        generationStartTime: Date.now(),
      }

    case 'GENERATION_RESULT':
      return {
        ...state,
        projectId: action.payload.project_id,
        status: action.payload.status === 'pending_review' ? 'pending_review' : action.payload.status,
        reviewData: action.payload.review || null,
        downloadUrl: action.payload.download_url || null,
        error: action.payload.error || null,
        isLoading: false,
      }

    case 'START_REVIEW':
      return {
        ...state,
        status: 'reviewing',
        isLoading: true,
        generationStartTime: Date.now(),
      }

    case 'REVIEW_RESULT':
      return {
        ...state,
        status: action.payload.status === 'pending_review' ? 'pending_review' : action.payload.status,
        reviewData: action.payload.review || null,
        downloadUrl: action.payload.download_url || null,
        error: action.payload.error || null,
        isLoading: false,
      }

    case 'SET_COMPLETED':
      return {
        ...state,
        status: 'completed',
        downloadUrl: action.payload.download_url,
        isLoading: false,
      }

    case 'SET_ERROR':
      return {
        ...state,
        status: 'error',
        error: action.payload,
        isLoading: false,
      }

    case 'RESET':
      return { ...initialState }

    default:
      return state
  }
}

export function ProjectProvider({ children }) {
  const [state, dispatch] = useReducer(projectReducer, initialState)

  const startGeneration = useCallback((requirement) => {
    dispatch({ type: 'START_GENERATION', payload: requirement })
  }, [])

  const setGenerationResult = useCallback((data) => {
    dispatch({ type: 'GENERATION_RESULT', payload: data })
  }, [])

  const startReview = useCallback(() => {
    dispatch({ type: 'START_REVIEW' })
  }, [])

  const setReviewResult = useCallback((data) => {
    dispatch({ type: 'REVIEW_RESULT', payload: data })
  }, [])

  const setCompleted = useCallback((downloadUrl) => {
    dispatch({ type: 'SET_COMPLETED', payload: { download_url: downloadUrl } })
  }, [])

  const setError = useCallback((error) => {
    dispatch({ type: 'SET_ERROR', payload: error })
  }, [])

  const reset = useCallback(() => {
    dispatch({ type: 'RESET' })
  }, [])

  const value = {
    ...state,
    startGeneration,
    setGenerationResult,
    startReview,
    setReviewResult,
    setCompleted,
    setError,
    reset,
  }

  return (
    <ProjectContext.Provider value={value}>
      {children}
    </ProjectContext.Provider>
  )
}

export function useProjectContext() {
  const context = useContext(ProjectContext)
  if (!context) {
    throw new Error('useProjectContext must be used within a ProjectProvider')
  }
  return context
}

export default ProjectContext
