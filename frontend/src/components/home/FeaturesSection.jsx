import { motion } from 'framer-motion';
import { Bot, UserCheck, Wrench, Network, Globe, Download } from 'lucide-react';
import Card from '../ui/Card';

const features = [
  {
    icon: Bot,
    title: 'Multi-Agent Pipeline',
    description:
      'Specialized AI agents collaborate like a real engineering team to build your software from the ground up.',
    color: 'text-accent-blue',
  },
  {
    icon: UserCheck,
    title: 'Human-in-the-Loop',
    description:
      'Review generated code and provide feedback before delivery, ensuring quality at every stage.',
    color: 'text-accent-emerald',
  },
  {
    icon: Wrench,
    title: 'Auto Code Fixing',
    description:
      'Automated compilation checks with Ruff auto-fix for clean, production-ready code output.',
    color: 'text-accent-amber',
  },
  {
    icon: Network,
    title: 'Smart Architecture',
    description:
      'AI architect designs optimal patterns and data flow tailored to your project requirements.',
    color: 'text-accent-purple',
  },
  {
    icon: Globe,
    title: 'API-First Design',
    description:
      'Dedicated API designer creates RESTful contracts with proper endpoints and schemas.',
    color: 'text-accent-cyan',
  },
  {
    icon: Download,
    title: 'Instant Delivery',
    description:
      'Download your complete project as a ready-to-run zip file with all dependencies configured.',
    color: 'text-accent-rose',
  },
];
