import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import { useIntersectionObserver } from '../hooks/useIntersectionObserver'
import { testimonials } from '../data/portfolio'

const Testimonials = () => {
  const { ref, hasIntersected } = useIntersectionObserver()

  return (
    <section id="testimonials" ref={ref} className="py-20 px-6 bg-black/20">
      <div className="max-w-6xl mx-auto">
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

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={index}
              testimonial={testimonial}
              index={index}
              shouldAnimate={hasIntersected}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

const TestimonialCard = ({ testimonial, index, shouldAnimate }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={shouldAnimate ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      className="glass-effect rounded-2xl p-8 card-hover group relative overflow-hidden"
    >
      {/* Background decoration */}
      <motion.div
        initial={{ scale: 0, rotate: -45 }}
        animate={shouldAnimate ? { scale: 1, rotate: 0 } : {}}
        transition={{ duration: 1, delay: index * 0.2 + 0.5 }}
        className="absolute top-4 right-4 w-16 h-16 bg-gradient-to-r from-primary-500/20 to-accent-400/20 rounded-full flex items-center justify-center"
      >
        <Quote size={24} className="text-primary-400" />
      </motion.div>

      <div className="relative z-10">
        {/* Quote */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={shouldAnimate ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: index * 0.2 + 0.3 }}
          className="text-gray-300 text-lg leading-relaxed mb-6 italic"
        >
          "{testimonial.text}"
        </motion.p>

        {/* Author */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={shouldAnimate ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: index * 0.2 + 0.5 }}
          className="flex items-center gap-4"
        >
          <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-accent-400 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-lg">
              {testimonial.author.split(' ').map(name => name[0]).join('')}
            </span>
          </div>
          <div>
            <p className="text-white font-medium">{testimonial.author}</p>
            <div className="flex gap-1 mt-1">
              {[...Array(5)].map((_, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={shouldAnimate ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.3, delay: index * 0.2 + 0.7 + i * 0.1 }}
                  className="text-accent-400 text-sm"
                >
                  ⭐
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default Testimonials