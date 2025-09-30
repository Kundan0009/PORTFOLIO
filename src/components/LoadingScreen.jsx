import { motion } from 'framer-motion'

const LoadingScreen = () => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900"
    >
      <div className="text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold gradient-text mb-4">
            Loading Portfolio...
          </h1>
          <p className="text-gray-400">Preparing something amazing</p>
        </motion.div>

        <div className="loading-dots">
          <div></div>
          <div></div>
          <div></div>
          <div></div>
        </div>

        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ duration: 2, ease: 'easeInOut' }}
          className="mt-8 h-1 bg-gradient-to-r from-primary-500 to-accent-400 rounded-full max-w-xs mx-auto"
        />
      </div>
    </motion.div>
  )
}

export default LoadingScreen