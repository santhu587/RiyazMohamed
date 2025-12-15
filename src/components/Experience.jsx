import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Briefcase, Calendar, TrendingUp, ExternalLink } from 'lucide-react'

const Experience = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const experiences = [
    {
      company: 'OrangeHealth Labs',
      position: 'Senior Support Executive',
      period: '2023 – Present · 2 yrs',
      website: 'https://www.orangehealth.in/',
      logo: 'https://www.orangehealth.in/static/images/orange-health-logo.png',
      achievements: [
        'Improved support quality and resolution speed across diagnostics operations',
      ],
      responsibilities: [
        'Own end-to-end support for diagnostic bookings, sample collection, and report delivery across multiple cities',
        'Handle escalations from customers, operations, phlebotomy teams, and partner clinics with clear, action-oriented communication',
        'Work closely with product and operations teams to highlight recurring issues and close the loop with process or product fixes',
        'Document edge cases, build playbooks, and train new support agents on tools, tone, and resolution workflows',
      ],
      projects: []
    },
    {
      company: 'Stealth Health-Tech Startup (Orchard Healthcare)',
      position: 'Program Manager I – Customer Experience & Operations',
      period: 'Dec 2024 – Present · 1 yr+',
      website: 'https://www.orangehealth.in/',
      logo: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=200&h=200&fit=crop',
      achievements: [
        'Reduced diagnostic booking errors from 5% to <1% with a new prescription upload & verification flow',
        'Improved sample collection success by 67% through address verification, alternate contact flows, and better field visibility',
        'Eliminated 30–34% revenue leakage from invalid doctor referral claims via a digital consent validation system',
        'Achieved 97% chat SLA adherence and cut ticket reopen rates below 6% after a 12-week support transformation program',
        'Increased customer satisfaction by 23% by launching OTP-secured PDF and web-based report delivery',
      ],
      responsibilities: [
        'Lead cross-functional programs across product, operations, logistics, marketing, and support to fix systemic CX issues',
        'Own the full customer journey—from booking to collection, reporting, and post-service feedback—with clear SLAs and health metrics',
        'Design and roll out new workflows, SOPs, and tooling to make frontline teams more effective and reduce manual errors',
        'Partner with analytics and leadership to define success metrics, review weekly performance, and prioritise experiments',
      ],
      projects: []
    },
    {
      company: 'Jobaaj.com',
      position: 'Product Management Intern',
      period: 'Oct 2023 – Jan 2024 · 4 mos',
      website: 'https://www.jobaaj.com/',
      logo: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=200&h=200&fit=crop',
      achievements: [
        'Delivered a detailed PRD and UX flows for a new community platform MVP',
      ],
      responsibilities: [
        'Conducted competitor research to identify gaps and opportunities for a large, diverse learner community',
        'Created wireframes, mind maps, and product roadmaps aligned with business and user goals',
        'Collaborated with design and engineering to clarify edge cases and prioritise features for launch',
      ],
      projects: []
    },
    {
      company: 'Ola Electric',
      position: 'Senior Associate – Program Management',
      period: 'Dec 2021 – Jun 2023 · 1 yr 7 mos',
      website: 'https://olaelectric.com/',
      logo: 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92eee?w=200&h=200&fit=crop',
      achievements: [
        'Retained 35% of at-risk orders, protecting ₹63 crore in revenue',
        'Converted 60% of eligible customers to upgraded product versions',
        'Saved ₹27,000,000 by resolving a complex FAME subsidy claim with a reluctant customer',
      ],
      responsibilities: [
        'Built and led a high-performing retention team focused on cancellations, upgrades, and experience recovery',
        'Designed and rolled out a \"hold\" feature in the Order Management System to reduce unnecessary registrations',
        'Managed projects like 24-hour delivery, in-house EMI financing, and operations improvements to boost NPS and revenue',
        'Monitored delivery TAT, finance ops, and claims workflows, driving corrective actions and continuous optimization',
      ],
      projects: []
    },
  ]

  return (
    <section id="experience" ref={ref} className="min-h-screen py-16 sm:py-24 md:py-32 px-4 relative gradient-mesh">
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
            Professional Journey
          </motion.span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4 font-display bg-gradient-to-r from-gray-900 via-[#00d4ff] to-gray-900 dark:from-white dark:via-[#00d4ff] dark:to-white bg-clip-text text-transparent">
            Work Experience
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base max-w-2xl mx-auto px-4">
            My professional journey and contributions
          </p>
        </motion.div>

        <div className="space-y-8 sm:space-y-10 md:space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              whileHover={{ y: -5, scale: 1.01 }}
              className="glass rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 relative overflow-hidden group border-2 border-transparent hover:border-[#00d4ff]/30 transition-all duration-300"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#00d4ff]/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4 sm:mb-6">
                  <div className="flex-1">
                    <div className="flex items-start gap-4 mb-3">
                      <div className="relative flex-shrink-0">
                        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl sm:rounded-2xl overflow-hidden border-2 border-[#00d4ff]/30 bg-gradient-to-br from-[#00d4ff]/10 to-[#00f0ff]/10 flex items-center justify-center">
                          {exp.logo ? (
                            <img 
                              src={exp.logo} 
                              alt={exp.company} 
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                e.target.style.display = 'none';
                                e.target.nextSibling.style.display = 'block';
                              }}
                            />
                          ) : null}
                          <Briefcase className={`w-8 h-8 sm:w-10 sm:h-10 text-[#00d4ff] ${exp.logo ? 'hidden' : ''}`} />
                        </div>
                        <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-[#00d4ff] rounded-full flex items-center justify-center border-2 border-white dark:border-[#0a0a0a]">
                          <Briefcase className="w-3 h-3 text-white" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl sm:text-2xl font-bold text-[#00d4ff] mb-1 font-display">{exp.position}</h3>
                        <div className="flex items-center gap-2 mb-2">
                          <p className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white">{exp.company}</p>
                          {exp.website && (
                            <motion.a
                              href={exp.website}
                              target="_blank"
                              rel="noopener noreferrer"
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              className="p-1.5 rounded-lg bg-[#00d4ff]/10 hover:bg-[#00d4ff]/20 border border-[#00d4ff]/30 hover:border-[#00d4ff]/50 transition-all"
                              title="Visit company website"
                            >
                              <ExternalLink className="w-4 h-4 text-[#00d4ff]" />
                            </motion.a>
                          )}
                        </div>
                        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 text-xs sm:text-sm">
                          <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                          <span>{exp.period}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

              {exp.responsibilities.length > 0 && (
                <div className="mb-4 sm:mb-6 relative z-10">
                  <h4 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 text-gray-900 dark:text-white flex items-center gap-2">
                    <div className="w-1 h-6 bg-gradient-to-b from-[#00d4ff] to-[#00f0ff] rounded-full" />
                    Key Responsibilities
                  </h4>
                  <ul className="space-y-2.5">
                    {exp.responsibilities.map((resp, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: index * 0.2 + idx * 0.1 }}
                        className="text-gray-700 dark:text-gray-300 text-xs sm:text-sm flex items-start gap-3 p-2 rounded-lg hover:bg-[#00d4ff]/5 transition-colors"
                      >
                        <span className="text-[#00d4ff] mt-1 flex-shrink-0 font-bold">▸</span>
                        <span>{resp}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              )}

              {exp.achievements.length > 0 && (
                <div className="mb-4 sm:mb-6 relative z-10">
                  <h4 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 text-gray-900 dark:text-white flex items-center gap-2">
                    <div className="w-1 h-6 bg-gradient-to-b from-[#00f0ff] to-[#00d4ff] rounded-full" />
                    Key Achievements
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {exp.achievements.map((achievement, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ delay: index * 0.2 + idx * 0.1 }}
                        className="flex items-start gap-2 p-3 rounded-lg bg-gradient-to-r from-[#00d4ff]/5 to-[#00f0ff]/5 border border-[#00d4ff]/20 hover:border-[#00d4ff]/40 transition-all"
                      >
                        <span className="text-[#00d4ff] mt-0.5 flex-shrink-0 font-bold">✓</span>
                        <span className="text-gray-700 dark:text-gray-300 text-xs sm:text-sm">{achievement}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {exp.projects.length > 0 && (
                <div className="relative z-10">
                  <h4 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 text-gray-900 dark:text-white flex items-center gap-2">
                    <div className="w-1 h-6 bg-gradient-to-b from-[#00d4ff] to-[#00f0ff] rounded-full" />
                    Notable Projects
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
                    {exp.projects.map((project, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: index * 0.2 + idx * 0.15 }}
                        whileHover={{ scale: 1.02, y: -2 }}
                        className="glass rounded-lg sm:rounded-xl p-4 sm:p-5 border border-[#00d4ff]/20 hover:border-[#00d4ff]/40 hover:shadow-lg hover:shadow-[#00d4ff]/10 transition-all relative overflow-hidden group"
                      >
                        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-[#00d4ff]/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity" />
                        <h5 className="font-semibold text-sm sm:text-base text-[#00d4ff] mb-2 relative z-10">{project.name}</h5>
                        <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm relative z-10">{project.details}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience

