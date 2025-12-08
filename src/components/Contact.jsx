import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Send, Mail, Linkedin, Github, Download, FileText } from 'lucide-react'

const Contact = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <section id="contact" ref={ref} className="min-h-screen py-16 sm:py-24 md:py-32 px-4 relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16 md:mb-20"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4 font-display">
            Get In <span className="text-[#00d4ff]">Touch</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base max-w-2xl mx-auto px-4">
            Let's work together on your next project
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 sm:gap-8 md:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-4 sm:space-y-6"
          >
            <div className="glass rounded-xl sm:rounded-2xl p-4 sm:p-6">
              <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4 text-[#00d4ff] font-display">Let's Connect</h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4 sm:mb-6 leading-relaxed text-xs sm:text-sm">
                I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
              </p>
              <div className="space-y-4">
                <a
                  href="mailto:santhoshckm2001@gmail.com"
                  className="flex items-center gap-2 sm:gap-3 text-gray-700 dark:text-gray-300 hover:text-[#00d4ff] transition-colors text-xs sm:text-sm break-all"
                >
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                  <span className="break-all">santhoshckm2001@gmail.com</span>
                </a>
                <a
                  href="tel:+918431194176"
                  className="flex items-center gap-2 sm:gap-3 text-gray-700 dark:text-gray-300 hover:text-[#00d4ff] transition-colors text-xs sm:text-sm"
                >
                  <span className="text-base sm:text-lg">📱</span>
                  <span>+91 84311 94176</span>
                </a>
                <motion.a
                  href="/SanthoshResume1%20(1).pdf"
                  download="Santhosh_C_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02, x: 2 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center gap-2 sm:gap-3 text-gray-700 dark:text-gray-300 hover:text-[#00d4ff] transition-colors text-xs sm:text-sm p-2 rounded-lg hover:bg-[#00d4ff]/5 border border-transparent hover:border-[#00d4ff]/20"
                >
                  <FileText className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                  <span>Download Resume</span>
                  <Download className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                </motion.a>
              </div>
            </div>

            <div             className="flex gap-3 sm:gap-4">
              <motion.a
                href="https://github.com/santhu587"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className="p-3 sm:p-4 glass rounded-lg sm:rounded-xl hover:border-[#00d4ff]/50 transition-colors"
              >
                <Github className="w-5 h-5 sm:w-6 sm:h-6 text-gray-900 dark:text-white" />
              </motion.a>
              <motion.a
                href="https://www.linkedin.com/in/santhosh-c-a63690193/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className="p-3 sm:p-4 glass rounded-lg sm:rounded-xl hover:border-[#00d4ff]/50 transition-colors"
              >
                <Linkedin className="w-5 h-5 sm:w-6 sm:h-6 text-gray-900 dark:text-white" />
              </motion.a>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            onSubmit={handleSubmit}
            className="glass rounded-2xl sm:rounded-3xl p-6 sm:p-8 space-y-4 sm:space-y-6"
          >
            <div>
              <label htmlFor="name" className="block text-xs sm:text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white/50 dark:bg-black/30 border border-gray-300 dark:border-white/10 rounded-lg focus:outline-none focus:border-[#00d4ff]/50 text-gray-900 dark:text-white transition-colors text-sm sm:text-base"
                required
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-xs sm:text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white/50 dark:bg-black/30 border border-gray-300 dark:border-white/10 rounded-lg focus:outline-none focus:border-[#00d4ff]/50 text-gray-900 dark:text-white transition-colors text-sm sm:text-base"
                required
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-xs sm:text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white/50 dark:bg-black/30 border border-gray-300 dark:border-white/10 rounded-lg focus:outline-none focus:border-[#00d4ff]/50 text-gray-900 dark:text-white transition-colors resize-none text-sm sm:text-base"
                required
              />
            </div>
            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full px-4 sm:px-6 py-3 sm:py-4 bg-gradient-to-r from-[#00d4ff] to-[#00f0ff] text-black font-semibold rounded-lg flex items-center justify-center gap-2 glow-cyan text-sm sm:text-base"
            >
              <Send className="w-4 h-4 sm:w-5 sm:h-5" />
              Send Message
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}

export default Contact

