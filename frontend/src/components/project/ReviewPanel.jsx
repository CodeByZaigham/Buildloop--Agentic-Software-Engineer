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
