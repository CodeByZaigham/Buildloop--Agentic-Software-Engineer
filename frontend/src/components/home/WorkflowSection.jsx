import { motion } from 'framer-motion';
import {
  ClipboardList,
  Map,
  Building2,
  Globe,
  Code2,
  CheckCircle2,
  UserCheck,
  Package,
} from 'lucide-react';

const steps = [
  {
    icon: ClipboardList,
    name: 'Requirements Analysis',
    description: 'Parse and understand your project requirements',
    color: '#3B82F6',
  },
  {
    icon: Map,
    name: 'Project Planning',
    description: 'Create a structured development plan',
    color: '#8B5CF6',
  },
  {
    icon: Building2,
    name: 'Architecture Design',
    description: 'Design system architecture and patterns',
    color: '#06B6D4',
    branch: 'top',
  },
  {
    icon: Globe,
    name: 'API Design',
    description: 'Create RESTful API contracts and schemas',
    color: '#10B981',
    branch: 'bottom',
  },
  {
    icon: Code2,
    name: 'Code Generation',
    description: 'Generate production-ready source code',
    color: '#F59E0B',
  },
  {
    icon: CheckCircle2,
    name: 'Compilation Check',
    description: 'Validate and auto-fix code with Ruff',
    color: '#EF4444',
  },
  {
    icon: UserCheck,
    name: 'Human Review',
    description: 'Review code and provide feedback',
    color: '#EC4899',
  },
  {
    icon: Package,
    name: 'Delivery',
    description: 'Package and deliver the final project',
    color: '#14B8A6',
  },
];
