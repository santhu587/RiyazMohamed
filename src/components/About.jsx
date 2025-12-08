import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const About = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" ref={ref} className="min-h-screen py-16 sm:py-24 md:py-32 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16 md:mb-20"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4 font-display">
            About <span className="text-[#00d4ff]">Me</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base max-w-2xl mx-auto px-4">
            A passionate developer crafting digital experiences
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="glass rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 relative overflow-hidden"
          >
            {/* Profile Photo in About Section */}
            <div className="flex justify-center mb-6">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-[#00d4ff] to-[#00f0ff] rounded-full blur-xl opacity-30" />
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden border-2 border-[#00d4ff]/30 shadow-lg"
                >
                  <img
                    src="/Santhu.jpeg"
                    alt="Santhosh C"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop';
                    }}
                  />
                </motion.div>
              </div>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-[#00d4ff] font-display text-center">About Me</h3>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-3 sm:mb-4 text-sm sm:text-base">
              A dedicated Django REST Framework developer skilled in building scalable APIs, backend systems, and automation tools. 
              Passionate about clean architecture, database design, and delivering reliable backend solutions for real-world needs.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-sm sm:text-base">
              I specialize in creating robust backend systems, debugging complex issues, and automating routine tasks to improve efficiency. 
              My experience spans from API development to system support and optimization.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-4 sm:space-y-6"
          >
            <div className="glass rounded-xl sm:rounded-2xl p-4 sm:p-6 hover:border-[#00d4ff]/30 transition-colors">
              <h4 className="text-base sm:text-lg font-semibold mb-2 text-gray-900 dark:text-white">Education</h4>
              <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm">
                B.E. in Computer Science from Visvesvaraya Technological University (2023)
                <br />
                <span className="text-xs">GPA: 7.0</span>
              </p>
            </div>
            <div className="glass rounded-2xl p-6 hover:border-[#00d4ff]/30 transition-colors">
              <h4 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">Contact</h4>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                📧 santhoshckm2001@gmail.com
                <br />
                📱 +91 84311 94176
              </p>
            </div>
            <div className="glass rounded-2xl p-6 hover:border-[#00d4ff]/30 transition-colors">
              <h4 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">Location</h4>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Available for remote and on-site opportunities
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About

