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
