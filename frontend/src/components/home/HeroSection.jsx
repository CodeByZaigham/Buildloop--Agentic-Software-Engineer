import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import Button from '../ui/Button';
import TextArea from '../ui/TextArea';

const floatingOrbs = [
  {
    size: 300,
    x: '10%',
    y: '20%',
    gradient: 'from-accent-blue/20 to-accent-purple/10',
    duration: 18,
    delay: 0,
  },
  {
    size: 220,
    x: '75%',
    y: '60%',
    gradient: 'from-accent-purple/15 to-accent-cyan/10',
    duration: 22,
    delay: 2,
  },
  {
    size: 180,
    x: '50%',
    y: '10%',
    gradient: 'from-accent-cyan/15 to-accent-blue/10',
    duration: 15,
    delay: 4,
  },
  {
    size: 250,
    x: '85%',
    y: '15%',
    gradient: 'from-accent-emerald/10 to-accent-blue/15',
    duration: 20,
    delay: 1,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

export default function HeroSection({ onGenerate }) {
  const [requirement, setRequirement] = useState('');

  const handleGenerate = () => {
    if (requirement.trim().length >= 3) {
      onGenerate(requirement.trim());
    }
  };

  const isDisabled = requirement.trim().length < 3;

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden px-4 py-20">
      {/* Animated floating orbs */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {floatingOrbs.map((orb, index) => (
          <motion.div
            key={index}
            className={`absolute rounded-full bg-gradient-to-br ${orb.gradient} blur-3xl`}
            style={{
              width: orb.size,
              height: orb.size,
              left: orb.x,
              top: orb.y,
            }}
            animate={{
              x: [0, 40, -30, 20, 0],
              y: [0, -50, 30, -20, 0],
              scale: [1, 1.1, 0.95, 1.05, 1],
            }}
            transition={{
              duration: orb.duration,
              repeat: Infinity,
              repeatType: 'loop',
              ease: 'easeInOut',
              delay: orb.delay,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <motion.div
        className="relative z-10 w-full max-w-3xl mx-auto text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Badge */}
        <motion.div variants={itemVariants} className="mb-6">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium bg-white/5 backdrop-blur-xl border border-white/10 text-white/70">
            <Sparkles className="w-4 h-4 text-accent-blue" />
            AI-Powered Software Engineering
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-tight"
        >
          Build Software with
          <br />
          <span className="bg-gradient-to-r from-accent-blue via-accent-purple to-accent-cyan bg-clip-text text-transparent">
            AI Agents
          </span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          variants={itemVariants}
          className="mt-6 text-lg sm:text-xl text-white/60 max-w-2xl mx-auto leading-relaxed"
        >
          Transform your ideas into production-ready code with our multi-agent AI
          pipeline. From requirements to deployment — fully automated.
        </motion.p>

        {/* Textarea */}
        <motion.div variants={itemVariants} className="mt-10">
          <TextArea
            value={requirement}
            onChange={(e) => setRequirement(e.target.value)}
            placeholder="Describe the software you want to build... e.g., Build a REST API for a Todo application using FastAPI and PostgreSQL."
            rows={4}
          />
        </motion.div>

        {/* Button */}
        <motion.div variants={itemVariants} className="mt-6">
          <Button
            onClick={handleGenerate}
            disabled={isDisabled}
            icon={<Sparkles className="w-5 h-5" />}
            size="lg"
          >
            Generate Project
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
}
