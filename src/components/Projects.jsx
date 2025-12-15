import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { ExternalLink, Github } from 'lucide-react'

const Projects = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const projects = [
    {
      title: 'Enhancing the Ride Experience – Rapido',
      description:
        'Concept feature for Rapido that lets customers choose bike types that match their needs (comfort bikes for elderly passengers, carrier bikes for luggage, utility bikes for groceries). Designed to improve ride comfort, align service with user preferences, and unlock a premium revenue stream.',
      tech: [
        'Product Management',
        'Market & User Research',
        'Wireframing',
        'Workflow Design',
        'Pricing & Monetization'
      ],
      image: 'https://images.unsplash.com/photo-1600359756097-1c5b1a30c3e1?w=800&h=600&fit=crop',
      live: '#',
      github: '#'
    },
    {
      title: 'SAID – Smart Address Identity Code (Verified Address API)',
      description:
        'Location-based address identity system to improve last-mile delivery accuracy for Indian e-commerce and logistics. Users create a unique alphanumeric SAID tied to exact address, geolocation, and landmark photos. Designed as an API product with ₹0.75/call monetization, enabling ~40% reduction in delivery errors during MVP testing.',
      tech: [
        'API Product',
        'New Product Development',
        'PRD & Roadmapping',
        'Revenue Model',
        'UX & Data Design'
      ],
      image: 'https://images.unsplash.com/photo-1546527868-ccb7ee7dfa6a?w=800&h=600&fit=crop',
      live: '#',
      github: '#'
    },
    {
      title: 'Smart Invoicing Experience – Vyapar App',
      description:
        'Redesigned invoice creation flow for Vyapar, a business accounting app for SMBs. Introduced voice-to-text item entry, AI-powered suggestions based on history, and a rewards-based completion system—reducing invoice creation time by ~40% in usability tests and making invoicing less tedious for busy merchants.',
      tech: [
        'Product Design',
        'User Research',
        'Data-informed UX',
        'Workflow Optimization',
        'Experimentation'
      ],
      image: 'https://images.unsplash.com/photo-1554224155-3a58922a22c3?w=800&h=600&fit=crop',
      live: '#',
      github: '#'
    }
  ]

  return (
    <section id="projects" ref={ref} className="min-h-screen py-16 sm:py-24 md:py-32 px-4 relative gradient-mesh">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16 md:mb-20"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="inline-block text-[#00d4ff] text-xs sm:text-sm font-semibold tracking-wider uppercase mb-4 px-4 py-2 rounded-full bg-[#00d4ff]/10 border border-[#00d4ff]/30"
          >
            Portfolio Showcase
          </motion.span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4 font-display bg-gradient-to-r from-gray-900 via-[#00d4ff] to-gray-900 dark:from-white dark:via-[#00d4ff] dark:to-white bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base max-w-2xl mx-auto px-4">
            A selection of my recent work
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="glass rounded-2xl sm:rounded-3xl overflow-hidden group cursor-pointer border-2 border-transparent hover:border-[#00d4ff]/30 transition-all duration-300 relative"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#00d4ff]/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0" />
              <div className="relative h-40 sm:h-48 overflow-hidden">
                <motion.img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                  onError={(e) => {
                    e.target.onerror = null
                    e.target.src = '/photo.png'
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex gap-2">
                  {project.live !== '#' && (
                    <motion.a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-2 glass rounded-lg hover:bg-[#00d4ff]/20 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4 text-white dark:text-white" />
                    </motion.a>
                  )}
                  {project.github !== '#' && (
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-2 glass rounded-lg hover:bg-[#00d4ff]/20 transition-colors"
                    >
                      <Github className="w-4 h-4 text-white dark:text-white" />
                    </motion.a>
                  )}
                </div>
              </div>
              <div className="p-4 sm:p-6 relative z-10">
                <h3 className="text-lg sm:text-xl font-bold mb-2 text-gray-900 dark:text-white group-hover:text-[#00d4ff] transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-3 sm:mb-4 leading-relaxed text-xs sm:text-sm">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <motion.span
                      key={tech}
                      whileHover={{ scale: 1.05 }}
                      className="px-3 py-1 rounded-full bg-gradient-to-r from-[#00d4ff]/10 to-[#00f0ff]/10 text-[#00d4ff] text-xs font-medium border border-[#00d4ff]/30 hover:border-[#00d4ff]/50 hover:shadow-sm hover:shadow-[#00d4ff]/20 transition-all"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects

