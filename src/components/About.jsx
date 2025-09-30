import { motion } from 'framer-motion'
import { Download } from 'lucide-react'
import { useIntersectionObserver, useCountUp } from '../hooks/useIntersectionObserver'
import { personalInfo, stats } from '../data/portfolio'

const About = () => {
  const { ref, hasIntersected } = useIntersectionObserver()

  return (
    <section id="about" ref={ref} className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={hasIntersected ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-accent-400 mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={hasIntersected ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-semibold gradient-text">Who I Am</h3>
            <p className="text-gray-300 leading-relaxed text-lg">
              I'm Kundan Kumar, a Computer Science undergrad at JNTUK with a strong focus on AWS Cloud and full-stack development. I specialize in building real-time applications using modern tools like Docker, Kubernetes, MongoDB, and React, and have completed over 50+ web projects.
            </p>
            <p className="text-gray-400 leading-relaxed">
              My passion lies in creating scalable, efficient solutions that solve real-world problems. I'm constantly learning new technologies and best practices to stay at the forefront of web development and cloud computing.
            </p>
            
            <motion.a
              href={personalInfo.resume}
              download
              className="btn-primary inline-flex group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Download size={20} className="mr-2 group-hover:translate-y-1 transition-transform" />
              Download Resume
            </motion.a>
          </motion.div>

          {/* Right Content - Stats */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={hasIntersected ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, index) => (
              <StatCard
                key={index}
                stat={stat}
                delay={index * 0.1}
                shouldStart={hasIntersected}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

const StatCard = ({ stat, delay, shouldStart }) => {
  const count = useCountUp(stat.number, 2000, shouldStart)

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      animate={shouldStart ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, delay }}
      className="glass-effect rounded-2xl p-6 text-center card-hover group"
    >
      <motion.div
        className="text-4xl font-bold gradient-text mb-2"
        animate={shouldStart ? { scale: [1, 1.1, 1] } : {}}
        transition={{ duration: 0.5, delay: delay + 0.5 }}
      >
        {count}{stat.number === 100 ? '%' : '+'}
      </motion.div>
      <p className="text-gray-400 text-sm leading-tight whitespace-pre-line group-hover:text-gray-300 transition-colors">
        {stat.label}
      </p>
    </motion.div>
  )
}

export default About