import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { ExternalLink, Github } from 'lucide-react'

const Projects = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const projects = [
    {
      title: 'LMS - Learning Management System',
      description: 'Complete LMS with student, course, and lecture management. Implemented JWT auth, role-based access, pagination, filters, and REST API endpoints.',
      tech: ['Django', 'DRF', 'JWT', 'MySQL', 'REST APIs'],
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop',
      live: 'https://lms-cwrq.vercel.app/',
      github: 'https://github.com/santhu587/MyLearn'
    },
    {
      title: 'E-Commerce Platform',
      description: 'Developed product listing, cart, checkout, and order management APIs. Integrated middleware, serializers, query optimizations, and admin dashboards.',
      tech: ['Django', 'DRF', 'MySQL', 'REST APIs', 'Query Optimization'],
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop',
      live: '#',
      github: '#'
    },
    {
      title: 'Order Management System (OMS)',
      description: 'Debugged order lifecycle issues using API testing (Postman) and log analysis. Performed UAT for new releases and created Python scripts to validate orders.',
      tech: ['Python', 'Postman', 'API Testing', 'Automation'],
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
      live: '#',
      github: '#'
    },
    {
      title: 'Appointment Scheduler (Emedic)',
      description: 'Troubleshot slot booking, PN assignment, and routing logic using APIs + Kibana logs. Supported scheduler release testing and built automation scripts.',
      tech: ['Python', 'API Debugging', 'Kibana', 'Automation'],
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800&h=600&fit=crop',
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

