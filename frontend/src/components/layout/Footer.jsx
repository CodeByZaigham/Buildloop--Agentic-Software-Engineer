import { Bot, Code2, Sparkles } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="w-full bg-dark-950 border-t border-white/10 py-8 px-4 sm:px-6 lg:px-8 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col items-center justify-center text-center space-y-4">
        {/* Decorative Icons Row */}
        <div className="flex items-center justify-center gap-3 text-gray-500">
          <div
            className="p-1.5 rounded-lg bg-white/5 border border-white/10 text-accent-blue hover:text-accent-blue/80 transition-colors"
            title="Autonomous Agents"
          >
            <Bot className="w-4 h-4" />
          </div>
          <div className="w-6 h-px bg-gradient-to-r from-accent-blue/30 via-accent-purple/30 to-accent-purple/30" />
          <div
            className="p-1.5 rounded-lg bg-white/5 border border-white/10 text-accent-purple hover:text-accent-purple/80 transition-colors"
            title="Code Synthesis"
          >
            <Code2 className="w-4 h-4" />
          </div>
          <div className="w-6 h-px bg-gradient-to-r from-accent-purple/30 via-accent-emerald/30 to-accent-emerald/30" />
          <div
            className="p-1.5 rounded-lg bg-white/5 border border-white/10 text-accent-emerald hover:text-accent-emerald/80 transition-colors"
            title="Quality Verification"
          >
            <Sparkles className="w-4 h-4" />
          </div>
        </div>

        {/* Primary Pipeline Information */}
        <p className="text-sm font-medium text-gray-400">
          Built with{' '}
          <span className="text-gray-200 font-semibold bg-gradient-to-r from-accent-blue via-accent-purple to-accent-cyan bg-clip-text text-transparent">
            LangGraph Multi-Agent Pipeline
          </span>
        </p>

        {/* Copyright / Subtitle */}
        <p className="text-xs text-gray-500 font-normal">
          AI Software Engineering Agent &copy; 2024
        </p>
      </div>
    </footer>
  )
}
