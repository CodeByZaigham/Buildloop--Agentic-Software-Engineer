import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ClipboardList,
  Map,
  Building2,
  Globe,
  Code2,
  CheckCircle2,
  Sparkles,
  Loader2,
  Circle,
} from 'lucide-react'

const PIPELINE_STAGES = [
  { id: 'requirements', label: 'Requirements Analysis', icon: ClipboardList, duration: 15 },
  { id: 'planning', label: 'Project Planning', icon: Map, duration: 20 },
  { id: 'architecture', label: 'Architecture Design', icon: Building2, duration: 25 },
  { id: 'api', label: 'API Design', icon: Globe, duration: 20 },
  { id: 'codegen', label: 'Code Generation', icon: Code2, duration: 30 },
  { id: 'compilation', label: 'Compilation Check', icon: CheckCircle2, duration: 15 },
  { id: 'finalizing', label: 'Finalizing', icon: Sparkles, duration: 15 },
]
