import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  FileCode2,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  ThumbsUp,
  Send,
} from 'lucide-react'
import Card from '../ui/Card'
import Button from '../ui/Button'
import TextArea from '../ui/TextArea'
import Badge from '../ui/Badge'

function IssueGroup({ title, icon: Icon, items, renderItem, tone }) {
  if (!items || items.length === 0) return null

  const toneClass = {
    rose: 'text-accent-rose bg-accent-rose/10',
    amber: 'text-accent-amber bg-accent-amber/10',
  }[tone]

  return (
    <div>
      <div className="flex items-center gap-2 mb-2">
        <span className={`w-6 h-6 rounded-lg flex items-center justify-center ${toneClass}`}>
          <Icon className="w-3.5 h-3.5" />
        </span>
        <h4 className="text-sm font-medium text-gray-200">{title}</h4>
        <Badge variant={tone === 'rose' ? 'error' : 'warning'} size="sm">
          {items.length}
        </Badge>
      </div>
      <ul className="space-y-1.5 pl-8">
        {items.map((item, i) => (
          <li key={i} className="text-xs text-gray-400 font-mono leading-relaxed break-all">
            {renderItem(item)}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function ReviewPanel({ reviewData, onApprove, onRevise, isLoading }) {
  const [feedback, setFeedback] = useState('')

  const { files = [], compilation_check: check = {}, instructions } = reviewData || {}
  const isValid = !!check.valid
  const hasIssues =
    (check.syntax_errors?.length || 0) +
      (check.unresolved_imports?.length || 0) +
      (check.lint_issues?.length || 0) >
    0

  const handleRevise = () => {
    const trimmed = feedback.trim()
    if (!trimmed) return
    onRevise(trimmed)
    setFeedback('')
  }

  return (
    <div className="space-y-6">
      {/* Status header */}
      <Card glow={isValid ? 'emerald' : 'amber'} className="flex items-start gap-4">
        <div
          className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
            isValid ? 'bg-accent-emerald/15' : 'bg-accent-amber/15'
          }`}
        >
          {isValid ? (
            <CheckCircle2 className="w-5 h-5 text-accent-emerald" />
          ) : (
            <AlertTriangle className="w-5 h-5 text-accent-amber" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-base font-semibold text-white">
              {isValid ? 'Ready for review' : 'Generated with open issues'}
            </h3>
            <Badge variant={isValid ? 'success' : 'warning'} size="sm">
              {isValid ? 'Compiles cleanly' : 'Needs a look'}
            </Badge>
          </div>
          <p className="text-sm text-gray-400 mt-1">
            {instructions || "Type accept to approve or type your feedback to request another revision."}
          </p>
        </div>
      </Card>

      {/* Files generated */}
      <Card>
        <div className="flex items-center gap-2 mb-4">
          <FileCode2 className="w-4 h-4 text-accent-blue" />
          <h3 className="text-sm font-semibold text-gray-100">
            Generated Files
          </h3>
          <Badge variant="info" size="sm">{files.length}</Badge>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-64 overflow-y-auto pr-1">
          {files.map((file, i) => (
            <motion.div
              key={file}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.02, duration: 0.3 }}
              className="glass-sm px-3 py-2 text-xs font-mono text-gray-300 truncate"
              title={file}
            >
              {file}
            </motion.div>
          ))}
        </div>
      </Card>

      {/* Compilation check details */}
      {hasIssues && (
        <Card className="space-y-5">
          <div className="flex items-center gap-2">
            <XCircle className="w-4 h-4 text-accent-rose" />
            <h3 className="text-sm font-semibold text-gray-100">Compilation Check</h3>
          </div>

          <IssueGroup
            title="Syntax Errors"
            icon={XCircle}
            tone="rose"
            items={check.syntax_errors}
            renderItem={(e) => (
              <>
                <span className="text-gray-300">{e.file}</span>
                {' — '}
                {e.error}
              </>
            )}
          />

          <IssueGroup
            title="Unresolved Imports"
            icon={AlertTriangle}
            tone="amber"
            items={check.unresolved_imports}
            renderItem={(e) => (
              <>
                <span className="text-gray-300">{e.file}</span>
                {' — '}
                {e.import}
              </>
            )}
          />

          <IssueGroup
            title="Lint Issues"
            icon={AlertTriangle}
            tone="amber"
            items={check.lint_issues}
            renderItem={(e) => (
              <>
                <span className="text-gray-300">{e.file}</span>
                {e.line != null ? `:${e.line}` : ''}
                {' — '}
                {e.code ? `[${e.code}] ` : ''}
                {e.message}
              </>
            )}
          />
        </Card>
      )}

      {/* Feedback / decision */}
      <Card className="space-y-4">
        <h3 className="text-sm font-semibold text-gray-100">Your Decision</h3>
        <TextArea
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          placeholder="Leave blank and approve, or describe what should change for another revision…"
          rows={3}
          disabled={isLoading}
        />
        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            variant="success"
            icon={<ThumbsUp className="w-4 h-4" />}
            onClick={onApprove}
            loading={isLoading}
            className="flex-1"
          >
            Approve &amp; Deliver
          </Button>
          <Button
            variant="secondary"
            icon={<Send className="w-4 h-4" />}
            onClick={handleRevise}
            disabled={!feedback.trim()}
            loading={isLoading}
            className="flex-1"
          >
            Request Revision
          </Button>
        </div>
      </Card>
    </div>
  )
}
