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

/**
 * GET /projects/{projectId}/status — Lightweight poll.
 */
export async function getProjectStatus(projectId) {
  const response = await api.get(`/projects/${projectId}/status`)
  return response.data
}

/**
 * GET /projects/{projectId}/download — Download the zip file.
 */
export async function downloadProject(projectId) {
  const response = await api.get(`/projects/${projectId}/download`, {
    responseType: 'blob',
  })

  // Trigger browser download
  const url = window.URL.createObjectURL(new Blob([response.data]))
  const link = document.createElement('a')
  link.href = url
  link.setAttribute('download', `${projectId}.zip`)
  document.body.appendChild(link)
  link.click()
  link.remove()
  window.URL.revokeObjectURL(url)
}

/**
 * GET /health — Check if the backend is reachable.
 */
export async function healthCheck() {
  const response = await api.get('/health', { timeout: 5000 })
  return response.data
}

export default api
