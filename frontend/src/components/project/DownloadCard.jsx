import { motion } from 'framer-motion'
import { PartyPopper, Download, Plus } from 'lucide-react'
import Card from '../ui/Card'
import Button from '../ui/Button'

export default function DownloadCard({ projectId, onDownload, onNewProject }) {
  return (
    <Card glow="emerald" className="max-w-lg mx-auto text-center p-8">
      <motion.div
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.1 }}
        className="w-16 h-16 rounded-2xl bg-accent-emerald/15 flex items-center justify-center mx-auto mb-6"
      >
        <PartyPopper className="w-8 h-8 text-accent-emerald" />
      </motion.div>

      <h2 className="text-xl font-semibold text-white mb-2">
        Your project is ready
      </h2>
      <p className="text-gray-400 text-sm mb-6 max-w-sm mx-auto leading-relaxed">
        The pipeline finished and your code was approved. Download the zip to get every
        generated file, ready to run.
      </p>

      {projectId && (
        <p className="text-xs text-gray-600 font-mono mb-8">ID: {projectId}</p>
      )}

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <Button
          variant="success"
          size="lg"
          icon={<Download className="w-4 h-4" />}
          onClick={onDownload}
          className="w-full sm:w-auto"
        >
          Download Project
        </Button>
        <Button
          variant="ghost"
          size="lg"
          icon={<Plus className="w-4 h-4" />}
          onClick={onNewProject}
          className="w-full sm:w-auto"
        >
          Start New Project
        </Button>
      </div>
    </Card>
  )
}
