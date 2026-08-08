import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react'
import { useIntersectionObserver } from '../hooks/useIntersectionObserver'
import { testimonials } from '../data/portfolio'

const Testimonials = () => {
  const { ref, hasIntersected } = useIntersectionObserver()
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)

  const prev = () => {
    setDirection(-1)
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const next = () => {
    setDirection(1)
    setCurrent((prev) => (prev + 1) % testimonials.length)
  }

  const variants = {
    enter: (dir) => ({ opacity: 0, x: dir > 0 ? 100 : -100 }),
    center: { opacity: 1, x: 0 },
    exit: (dir) => ({ opacity: 0, x: dir > 0 ? -100 : 100 })
  }

  return (
    <section id="testimonials" ref={ref} className="py-20 px-6 bg-black/20">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={hasIntersected ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            What <span className="gradient-text">People Say</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-accent-400 mx-auto rounded-full" />
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            Feedback from colleagues and clients I've worked with
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={hasIntersected ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          {/* Card */}
          <div className="glass-effect rounded-2xl p-10 min-h-[260px] flex flex-col justify-between overflow-hidden">
            <div className="absolute top-6 right-6 w-14 h-14 bg-gradient-to-r from-primary-500/20 to-accent-400/20 rounded-full flex items-center justify-center">
              <Quote size={22} className="text-primary-400" />
            </div>

            <AnimatePresence custom={direction} mode="wait">
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                <p className="text-gray-300 text-lg leading-relaxed italic">
                  "{testimonials[current].text}"
                </p>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-accent-400 rounded-full flex items-center justify-center shrink-0">
                    <span className="text-white font-bold text-lg">
                      {testimonials[current].author.split(' ').map(n => n[0]).join('').slice(0, 2)}
                    </span>
                  </div>
                  <div>
                    <p className="text-white font-medium">{testimonials[current].author}</p>
                    <div className="flex gap-1 mt-1">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="text-accent-400 text-sm">⭐</span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <button
              onClick={prev}
              className="p-3 bg-gray-800/80 border border-gray-700 rounded-full hover:bg-gray-700 transition-all duration-300"
            >
              <ChevronLeft size={20} className="text-white" />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i) }}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    i === current ? 'bg-primary-500 w-6' : 'bg-gray-600 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="p-3 bg-gray-800/80 border border-gray-700 rounded-full hover:bg-gray-700 transition-all duration-300"
            >
              <ChevronRight size={20} className="text-white" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Testimonials
