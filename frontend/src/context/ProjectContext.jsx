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

    default:
      return state
  }
}
