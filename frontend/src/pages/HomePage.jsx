import { motion } from 'framer-motion'
import { useProject } from '../hooks/useProject'
import HeroSection from '../components/home/HeroSection'
import FeaturesSection from '../components/home/FeaturesSection'
import WorkflowSection from '../components/home/WorkflowSection'

export default function HomePage() {
  const { generate } = useProject()

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <HeroSection onGenerate={generate} />
      <WorkflowSection />
      <FeaturesSection />
    </motion.div>
  )
}
