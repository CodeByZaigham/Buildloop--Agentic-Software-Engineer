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

export default function WorkflowSection() {
  // Separate linear steps from branching steps
  const preSteps = steps.filter((s) => !s.branch && steps.indexOf(s) < 2);
  const branchTop = steps.find((s) => s.branch === 'top');
  const branchBottom = steps.find((s) => s.branch === 'bottom');
  const postSteps = steps.filter(
    (s) => !s.branch && steps.indexOf(s) >= 4
  );

  return (
    <section className="relative px-4 py-24 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            How It{' '}
            <span className="bg-gradient-to-r from-accent-blue via-accent-purple to-accent-cyan bg-clip-text text-transparent">
              Works
            </span>
          </h2>
          <p className="mt-4 text-white/50 text-lg max-w-2xl mx-auto">
            Our multi-agent pipeline takes your idea from concept to
            production-ready code in minutes.
          </p>
        </motion.div>

        {/* Desktop Pipeline (horizontal) */}
        <div className="hidden lg:block">
          <div className="flex items-center justify-center gap-2">
            {/* Pre-branch linear steps */}
            {preSteps.map((step, i) => (
              <div key={step.name} className="flex items-center gap-2">
                <StepNode step={step} index={i} />
                <Connector />
              </div>
            ))}

            {/* Branching section */}
            <div className="flex flex-col items-center gap-6 relative px-4">
              {/* Branch connectors (SVG) */}
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                {/* Left branch lines */}
                <line
                  x1="0"
                  y1="50%"
                  x2="30%"
                  y2="25%"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="1"
                />
                <line
                  x1="0"
                  y1="50%"
                  x2="30%"
                  y2="75%"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="1"
                />
                {/* Right merge lines */}
                <line
                  x1="70%"
                  y1="25%"
                  x2="100%"
                  y2="50%"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="1"
                />
                <line
                  x1="70%"
                  y1="75%"
                  x2="100%"
                  y2="50%"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="1"
                />
              </svg>

              <StepNode step={branchTop} index={2} />
              <StepNode step={branchBottom} index={3} />
            </div>

            <Connector />

            {/* Post-branch linear steps */}
            {postSteps.map((step, i) => (
              <div key={step.name} className="flex items-center gap-2">
                <StepNode step={step} index={i + 4} />
                {i < postSteps.length - 1 && <Connector />}
              </div>
            ))}
          </div>
        </div>

        {/* Mobile/Tablet Pipeline (vertical) */}
        <div className="lg:hidden">
          <div className="flex flex-col items-center gap-2">
            {/* Pre-branch steps */}
            {preSteps.map((step, i) => (
              <div key={step.name} className="flex flex-col items-center">
                <StepNode step={step} index={i} />
                <Connector />
              </div>
            ))}

            {/* Branching section (side by side on mobile) */}
            <motion.div
              className="flex items-start gap-8 relative py-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              {/* Branch divider visual */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-4 bg-gradient-to-b from-white/20 to-transparent" />
              <div className="absolute left-1/2 top-4 -translate-x-1/2 w-32 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

              <StepNode step={branchTop} index={2} />
              <StepNode step={branchBottom} index={3} />

              <div className="absolute left-1/2 bottom-4 -translate-x-1/2 w-32 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px h-4 bg-gradient-to-b from-transparent to-white/20" />
            </motion.div>

            <Connector />

            {/* Post-branch steps */}
            {postSteps.map((step, i) => (
              <div key={step.name} className="flex flex-col items-center">
                <StepNode step={step} index={i + 4} />
                {i < postSteps.length - 1 && <Connector />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
