import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_URL || '/api'

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Long timeout for blocking LLM calls (10 minutes)
const LONG_TIMEOUT = 10 * 60 * 1000

/**
 * POST /projects — Start a new project generation.
 * This is a blocking call that can take several minutes.
 * Returns ProjectStatusResponse.
 */
export async function createProject(requirement, signal) {
  const response = await api.post(
    '/projects',
    { requirement },
    { timeout: LONG_TIMEOUT, signal },
  )
  return response.data
}

/**
 * POST /projects/{projectId}/review — Submit review feedback or approval.
 * Also a blocking call — the pipeline continues running after resume.
 * Send feedback="approve" to approve the project.
 */
export async function reviewProject(projectId, feedback, signal) {
  const response = await api.post(
    `/projects/${projectId}/review`,
    { feedback },
    { timeout: LONG_TIMEOUT, signal },
  )
  return response.data
}
