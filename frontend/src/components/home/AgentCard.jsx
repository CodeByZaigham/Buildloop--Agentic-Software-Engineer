import { motion } from 'framer-motion';

export default function AgentCard({ icon: Icon, title, description, color, delay = 0 }) {
  return (
    <motion.div
      className="group relative rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.07] cursor-default"
      style={{
        '--agent-color': color,
      }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        delay,
        duration: 0.5,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      whileHover={{
        borderColor: `${color}40`,
      }}
    >
      {/* Icon with colored glow */}
      <div className="relative mb-5">
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center relative z-10"
          style={{ backgroundColor: `${color}15` }}
        >
          <Icon className="w-7 h-7" style={{ color }} />
        </div>
        {/* Glow effect */}
        <div
          className="absolute -inset-2 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ backgroundColor: `${color}12` }}
          aria-hidden="true"
        />
      </div>

      {/* Title */}
      <h3 className="text-lg font-semibold text-white mb-2 transition-colors duration-300 group-hover:text-white/95">
        {title}
      </h3>

      {/* Description */}
      <p className="text-sm text-white/50 leading-relaxed group-hover:text-white/60 transition-colors duration-300">
        {description}
      </p>

      {/* Bottom accent line */}
      <div
        className="absolute bottom-0 left-6 right-6 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `linear-gradient(90deg, transparent, ${color}40, transparent)`,
        }}
        aria-hidden="true"
      />
    </motion.div>
  );
}
