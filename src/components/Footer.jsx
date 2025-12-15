import { motion } from 'framer-motion'

const Footer = () => {
  return (
    <footer className="py-12 px-4 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <p className="text-gray-600 dark:text-gray-500 text-sm">
            © {new Date().getFullYear()} All rights reserved. Built with passion and precision. Developed by team Sansa.
          </p>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer

