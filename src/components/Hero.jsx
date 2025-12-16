import { motion } from 'framer-motion'
import { ArrowDown, Sparkles, Download } from 'lucide-react'

const Hero = ({ onScrollToProjects }) => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden px-4 pt-20 sm:pt-24">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-gray-50 to-white dark:from-[#0a0a0a] dark:via-[#111111] dark:to-[#0a0a0a]" />
      
      {/* Animated background elements */}
      <motion.div
        className="absolute top-20 right-20 w-64 h-64 md:w-96 md:h-96 bg-[#00d4ff]/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-20 left-20 w-64 h-64 md:w-96 md:h-96 bg-[#00f0ff]/10 rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="relative z-10 text-center max-w-5xl mx-auto">
        {/* Profile Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mb-8 flex justify-center"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-[#00d4ff] to-[#00f0ff] rounded-full blur-2xl opacity-50 animate-pulse" />
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-[#00d4ff] ring-4 ring-[#00d4ff]/20 shadow-2xl shadow-[#00d4ff]/30"
            >
              <img
                src="/Riyaz.png"
                alt="Riyaz Mohamad"
                className="w-full h-full object-cover object-center"
                style={{ transform: 'scale(1.1)' }}
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop';
                }}
              />
            </motion.div>
            <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-[#00d4ff] rounded-full border-4 border-white dark:border-[#0a0a0a] flex items-center justify-center">
              <span className="text-white text-xs">✓</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6"
        >
          <motion.span
            className="inline-block text-[#00d4ff] text-xs font-medium tracking-wider uppercase mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Senior Support Executive · CX & Operations
          </motion.span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 md:mb-6 leading-tight font-display px-2"
        >
          <span className="text-glow">Riyaz </span>
          <span className="bg-gradient-to-r from-white via-[#00d4ff] to-white bg-clip-text text-transparent">
            Mohamad
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-8 md:mb-12 max-w-2xl mx-auto font-light px-4"
        >
          Senior support and program leader focused on building reliable customer journeys across health-tech operations, support, logistics, and product. I help teams reduce errors, fix broken experiences, and scale processes without losing the human touch.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.button
            onClick={onScrollToProjects}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative px-6 py-3 sm:px-8 sm:py-4 bg-gradient-to-r from-[#00d4ff] to-[#00f0ff] text-black font-semibold rounded-full overflow-hidden glow-cyan text-sm sm:text-base w-full sm:w-auto"
          >
            <span className="relative z-10 flex items-center gap-2">
              View My Work
              <ArrowDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
            </span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-[#00f0ff] to-[#00d4ff]"
              initial={{ x: '-100%' }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3 }}
            />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 sm:px-8 sm:py-4 glass rounded-full font-semibold border border-white/20 hover:border-[#00d4ff]/50 transition-colors text-sm sm:text-base w-full sm:w-auto"
          >
            Get In Touch
          </motion.button>
          
          <motion.a
            href="/Riyaz_PM_Resume.pdf"
            download="Riyaz_PM_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 sm:px-8 sm:py-4 glass rounded-full font-semibold border border-white/20 hover:border-[#00d4ff]/50 transition-colors text-sm sm:text-base w-full sm:w-auto flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4 sm:w-5 sm:h-5" />
            Download Resume
          </motion.a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, repeat: Infinity, repeatType: "reverse", duration: 2 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <ArrowDown className="w-6 h-6 text-gray-500" />
        </motion.div>
      </div>

      {/* Floating decorative elements */}
      <motion.div
        className="absolute top-1/4 left-4 md:left-10 text-[#00d4ff]/20 hidden sm:block"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <Sparkles className="w-6 h-6 md:w-8 md:h-8" />
      </motion.div>
      <motion.div
        className="absolute bottom-1/4 right-4 md:right-10 text-[#00f0ff]/20 hidden sm:block"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <Sparkles className="w-6 h-6 md:w-8 md:h-8" />
      </motion.div>
    </section>
  )
}

export default Hero

