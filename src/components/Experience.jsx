import { motion } from 'framer-motion'
import { Briefcase, Calendar } from 'lucide-react'
import { useIntersectionObserver } from '../hooks/useIntersectionObserver'
import { experience } from '../data/portfolio'

const Experience = () => {
  const { ref, hasIntersected } = useIntersectionObserver()

  return (
    <section id="experience" ref={ref} className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={hasIntersected ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            My <span className="gradient-text">Experience</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-accent-400 mx-auto rounded-full" />
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 to-accent-400" />

          <div className="space-y-12">
            {experience.map((exp, index) => (
              <ExperienceCard
                key={index}
                experience={exp}
                index={index}
                shouldAnimate={hasIntersected}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

const ExperienceCard = ({ experience, index, shouldAnimate }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={shouldAnimate ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      className="relative flex items-start gap-6"
    >
      {/* Timeline dot */}
      <motion.div
        initial={{ scale: 0 }}
        animate={shouldAnimate ? { scale: 1 } : {}}
        transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
        className="relative z-10 w-16 h-16 bg-gradient-to-r from-primary-500 to-accent-400 rounded-full flex items-center justify-center shadow-lg"
      >
        <Briefcase size={24} className="text-white" />
      </motion.div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={shouldAnimate ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: index * 0.2 + 0.1 }}
        className="flex-1 glass-effect rounded-2xl p-6 card-hover"
      >
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
          <Calendar size={16} />
          <span>{experience.duration}</span>
        </div>
        
        <h3 className="text-xl font-semibold text-white mb-1">
          {experience.title}
        </h3>
        
        <p className="text-primary-400 font-medium mb-3">
          {experience.company}
        </p>
        
        <p className="text-gray-300 leading-relaxed">
          {experience.description}
        </p>
      </motion.div>
    </motion.div>
  )
}

export default Experience