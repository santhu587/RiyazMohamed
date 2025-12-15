import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const Skills = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const skillCategories = [
    {
      title: 'Customer Experience & CX Ops',
      skills: [
        'Customer Experience',
        'Retention Strategies',
        'Customer Relationship Management (CRM)',
        'Business Process',
        'Business Requirements',
        'Business Insights',
        'Growth Strategies'
      ]
    },
    {
      title: 'Product Management & Strategy',
      skills: [
        'Product Management',
        'Product Requirements',
        'User Stories',
        'Product Lifecycle Management',
        'New Product Development',
        'Go-to-Market Strategy',
        'Business-to-Business (B2B)',
        'Strategy'
      ]
    },
    {
      title: 'Program & Project Management',
      skills: [
        'Program Management',
        'PMO / Project Management Office',
        'Project Management',
        'Project Delivery',
        'Project Documentation',
        'Requirements Gathering',
        'Cross-functional Coordination',
        'Data-driven Decision Making'
      ]
    },
    {
      title: 'Tools, Analytics & UX',
      skills: [
        'Dashboards',
        'Marketing Analytics',
        'User Experience (UX)',
        'Agile & Waterfall Methodologies',
        'Agile Development',
        'Jira',
        'Figma',
        'Microsoft Excel'
      ]
    }
  ]

  return (
    <section id="skills" ref={ref} className="min-h-screen py-16 sm:py-24 md:py-32 px-4 relative gradient-mesh">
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
            Technical Expertise
          </motion.span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4 font-display bg-gradient-to-r from-gray-900 via-[#00d4ff] to-gray-900 dark:from-white dark:via-[#00d4ff] dark:to-white bg-clip-text text-transparent">
            My Skills
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base max-w-2xl mx-auto px-4">
            Technologies and tools I work with
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: categoryIndex * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="glass rounded-2xl sm:rounded-3xl p-6 sm:p-8 relative overflow-hidden group border-2 border-transparent hover:border-[#00d4ff]/30 transition-all duration-300"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#00d4ff]/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4 sm:mb-6">
                  <div className="w-1 h-8 bg-gradient-to-b from-[#00d4ff] to-[#00f0ff] rounded-full" />
                  <h3 className="text-lg sm:text-xl font-bold text-[#00d4ff] font-display">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2 sm:gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ 
                      duration: 0.5, 
                      delay: categoryIndex * 0.1 + skillIndex * 0.05 
                    }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-gradient-to-r from-[#00d4ff]/10 to-[#00f0ff]/10 border border-[#00d4ff]/30 text-xs font-medium text-gray-900 dark:text-white hover:border-[#00d4ff]/50 hover:glow-blue hover:scale-105 transition-all cursor-default relative overflow-hidden group"
                  >
                    <span className="relative z-10">{skill}</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-[#00d4ff]/20 to-[#00f0ff]/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </motion.div>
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

export default Skills

