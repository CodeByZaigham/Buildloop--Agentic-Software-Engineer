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

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

export default function FeaturesSection() {
  return (
    <section className="relative px-4 py-24">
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
            Why{' '}
            <span className="bg-gradient-to-r from-accent-blue via-accent-purple to-accent-cyan bg-clip-text text-transparent">
              AgentForge?
            </span>
          </h2>
          <p className="mt-4 text-white/50 text-lg max-w-2xl mx-auto">
            A complete AI-powered software engineering pipeline that handles
            every step of the development process.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div key={feature.title} variants={itemVariants}>
                <Card hover className="h-full p-6">
                  <div
                    className={`w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-4 ${feature.color}`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-white/50 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
