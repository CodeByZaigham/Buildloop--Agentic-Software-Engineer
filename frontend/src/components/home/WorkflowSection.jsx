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

const stepVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.12,
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  }),
};

function StepNode({ step, index }) {
  const Icon = step.icon;
  return (
    <motion.div
      className="relative flex flex-col items-center"
      custom={index}
      variants={stepVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
    >
      <div
        className="w-16 h-16 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 flex items-center justify-center mb-3 transition-all duration-300 hover:scale-110 hover:border-white/20"
        style={{
          boxShadow: `0 0 30px ${step.color}15, 0 0 60px ${step.color}08`,
        }}
      >
        <Icon className="w-7 h-7" style={{ color: step.color }} />
      </div>
      <h4 className="text-sm font-semibold text-white text-center whitespace-nowrap">
        {step.name}
      </h4>
      <p className="text-xs text-white/40 text-center mt-1 max-w-[140px]">
        {step.description}
      </p>
    </motion.div>
  );
}

function Connector({ className = '' }) {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div className="hidden lg:block w-12 h-px bg-gradient-to-r from-white/20 to-white/10 relative">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-white/30" />
      </div>
      <div className="lg:hidden h-8 w-px bg-gradient-to-b from-white/20 to-white/10 relative">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-white/30" />
      </div>
    </div>
  );
}
