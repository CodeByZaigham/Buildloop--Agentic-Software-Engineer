import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Cpu, ExternalLink, Github } from 'lucide-react'

export default function Navbar() {
  const location = useLocation()

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 bg-dark-950/80 backdrop-blur-xl border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Left: Brand / Logo */}
        <Link
          to="/"
          className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue rounded-xl"
          aria-label="AgentForge Home"
        >
          <div className="relative p-2 rounded-xl bg-gradient-to-br from-accent-blue/20 via-accent-purple/10 to-transparent border border-white/10 group-hover:border-accent-blue/40 group-hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] transition-all duration-300">
            <Cpu className="w-5 h-5 text-accent-blue group-hover:scale-105 transition-transform duration-200" />
            <div className="absolute inset-0 rounded-xl bg-accent-blue/10 opacity-0 group-hover:opacity-100 transition-opacity blur-sm pointer-events-none" />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="font-bold text-lg tracking-tight text-white">
              Agent<span className="bg-gradient-to-r from-accent-blue to-accent-purple bg-clip-text text-transparent">Forge</span>
            </span>
            <span className="text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded bg-accent-blue/10 text-accent-blue border border-accent-blue/20 hidden sm:inline-block">
              AI
            </span>
          </div>
        </Link>

      </div>
    </motion.header>
  )
}
