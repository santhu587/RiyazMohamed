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
            Program and support leader specialising in customer experience, operations, and retention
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
                    src="/Riyaz.png"
                    alt="Riyaz Mohamad"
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
              I'm Riyaz Mohamad, a Senior Support Executive and Program Lead working at the intersection of customer experience, operations, and product.
              I specialise in fixing broken journeys, simplifying processes, and creating workflows that scale.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-sm sm:text-base">
              Over the last few years I've led cross-functional initiatives across health-tech and mobility, owning the end-to-end customer journey—from
              first touchpoint to resolution and post-service feedback. My focus is on reducing friction, building trust, and turning complex,
              messy operations into predictable, data-driven execution.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-4 sm:space-y-6"
          >
            <div className="glass rounded-xl sm:rounded-2xl p-4 sm:p-6 hover:border-[#00d4ff]/30 transition-colors">
              <h4 className="text-base sm:text-lg font-semibold mb-2 text-gray-900 dark:text-white">Education & Certification</h4>
              <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm mb-3">
                PG Certification in Product Management – SP Jain School of Global Management (2022 - 2023)
                <br />
                Bachelor of Business Administration (BBA) – Arunodaya Degree College (2019 - 2022)
              </p>
              <div className="space-y-3">
                <a
                  href="/S%20P%20jain%20PM%20certificate.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-[#00d4ff]/10 border border-[#00d4ff]/40 text-[11px] sm:text-xs text-[#00d4ff] font-medium hover:bg-[#00d4ff]/20 hover:border-[#00d4ff]/60 transition-colors"
                >
                  <span>View SP Jain PM Certificate (PDF)</span>
                </a>
                <div className="rounded-xl overflow-hidden border border-white/20 dark:border-white/10 bg-white/40 dark:bg-black/40">
                  <img
                    src="/SPJ.png"
                    alt="SP Jain Professional Certification in Product Management"
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            </div>
            <div className="glass rounded-2xl p-6 hover:border-[#00d4ff]/30 transition-colors">
              <h4 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">Contact</h4>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                📧 riyaz.mohamad.17@gmail.com
                <br />
                📱 +91 87470 37097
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

