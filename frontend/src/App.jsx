import { Routes, Route } from 'react-router-dom'
import { ProjectProvider } from './context/ProjectContext'
import ErrorBoundary from './components/common/ErrorBoundary'
import Layout from './components/layout/Layout'

export default function App() {
  return (
    <ErrorBoundary>
      <ProjectProvider>
        <Layout>
          <Routes>
          </Routes>
        </Layout>
      </ProjectProvider>
    </ErrorBoundary>
  )
}
