import { motion } from 'framer-motion'
import { Home, User, Award, Briefcase, Code, MessageCircle, Mail } from 'lucide-react'

const Navigation = ({ activeSection }) => {
  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'about', icon: User, label: 'About' },
    { id: 'skills', icon: Code, label: 'Skills' },
    { id: 'experience', icon: Briefcase, label: 'Experience' },
    { id: 'certifications', icon: Award, label: 'Certifications' },
    { id: 'portfolio', icon: Briefcase, label: 'Portfolio' },
    { id: 'testimonials', icon: MessageCircle, label: 'Testimonials' },
    { id: 'contact', icon: Mail, label: 'Contact' },
  ]

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <motion.nav
      initial={{ x: 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="fixed right-4 z-50 flex flex-col gap-2"
      style={{ top: '50%', transform: 'translateY(-50%)' }}
    >
      {navItems.map((item) => {
        const Icon = item.icon
        const isActive = activeSection === item.id

        return (
          <motion.button
            key={item.id}
            onClick={() => scrollToSection(item.id)}
            className={`group relative p-2 rounded-full transition-all duration-300 ${
              isActive
                ? 'bg-gradient-to-r from-primary-500 to-accent-400 shadow-lg shadow-primary-500/25'
                : 'bg-gray-800/80 backdrop-blur-md border border-gray-700 hover:bg-gray-700'
            }`}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            title={item.label}
          >
            <Icon 
              size={16} 
              className={`transition-colors duration-300 ${
                isActive ? 'text-white' : 'text-gray-300 group-hover:text-white'
              }`} 
            />
            
            {/* Tooltip */}
            <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-2 py-1 bg-gray-900 text-white text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
              {item.label}
            </div>
          </motion.button>
        )
      })}
    </motion.nav>
  )
}

export default Navigation