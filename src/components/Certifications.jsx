import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Award, CheckCircle, Clock, X } from 'lucide-react'
import { useIntersectionObserver } from '../hooks/useIntersectionObserver'
import { certifications } from '../data/portfolio'

const Certifications = () => {
  const { ref, hasIntersected } = useIntersectionObserver()
  const [selectedCert, setSelectedCert] = useState(null)

  return (
    <section id="certifications" ref={ref} className="py-20 px-6 bg-black/20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={hasIntersected ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            My <span className="gradient-text">Certifications</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-accent-400 mx-auto rounded-full" />
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            Professional certifications that validate my expertise
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certifications.map((cert, index) => (
            <CertificationCard
              key={index}
              certification={cert}
              index={index}
              shouldAnimate={hasIntersected}
              onClick={() => cert.clickable && setSelectedCert(cert)}
            />
          ))}
        </div>

        {/* Certificate Modal */}
        <AnimatePresence>
          {selectedCert && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedCert(null)}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="relative max-w-4xl max-h-[90vh] bg-gray-900 rounded-2xl overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setSelectedCert(null)}
                  className="absolute top-4 right-4 z-10 p-2 bg-black/50 rounded-full hover:bg-black/70 transition-colors"
                >
                  <X size={20} className="text-white" />
                </button>
                <img
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  className="w-full h-full object-contain"
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

const CertificationCard = ({ certification, index, shouldAnimate, onClick }) => {
  const isCompleted = certification.status === 'Completed'

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={shouldAnimate ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      className={`glass-effect rounded-2xl p-6 text-center card-hover group relative overflow-hidden ${
        certification.clickable ? 'cursor-pointer' : ''
      }`}
      onClick={onClick}
    >
      {/* Background glow effect */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={shouldAnimate ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: index * 0.2 + 0.5 }}
        className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-accent-400/10 rounded-2xl"
      />

      <div className="relative z-10">
        {/* Icon */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={shouldAnimate ? { scale: 1, rotate: 0 } : {}}
          transition={{ duration: 0.8, delay: index * 0.2 + 0.3 }}
          className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-primary-500 to-accent-400 rounded-full flex items-center justify-center"
        >
          <Award size={32} className="text-white" />
        </motion.div>

        {/* Title */}
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          animate={shouldAnimate ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: index * 0.2 + 0.4 }}
          className="text-xl font-semibold text-white mb-3 group-hover:gradient-text transition-all duration-300"
        >
          {certification.title}
        </motion.h3>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={shouldAnimate ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: index * 0.2 + 0.5 }}
          className="text-gray-400 text-sm leading-relaxed mb-4"
        >
          {certification.description}
        </motion.p>

        {/* Status */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={shouldAnimate ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: index * 0.2 + 0.6 }}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${
            isCompleted
              ? 'bg-green-500/20 text-green-400 border border-green-500/30'
              : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
          }`}
        >
          {isCompleted ? (
            <CheckCircle size={16} />
          ) : (
            <Clock size={16} />
          )}
          {certification.status}
        </motion.div>
      </div>
    </motion.div>
  )
}

export default Certifications