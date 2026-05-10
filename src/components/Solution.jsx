import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Book, Syringe, QrCode, Network, Shield, Sparkles, ArrowRight } from 'lucide-react'

const SolutionCard = ({ feature, index }) => {
  const [isExpanded, setIsExpanded] = useState(false)
  const Icon = feature.icon

  return (
    <motion.div
      whileHover={{ translateY: -5 }}
      className="group h-full cursor-pointer"
      onClick={() => setIsExpanded(!isExpanded)}
    >
      <div className={`relative glass rounded-lg p-8 h-full overflow-hidden border border-transparent hover:border-primary/20 transition-all duration-300 shadow-sm ${isExpanded ? 'ring-2 ring-primary/20' : ''}`}>
        {/* Background gradient on hover */}
        <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300 -z-10`} />

        <div className="relative z-10">
          <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/5 group-hover:bg-primary/10 transition-colors mb-4">
            <Icon className="h-6 w-6 text-primary group-hover:text-secondary transition-colors" />
          </div>

          <h3 className="text-xl font-bold text-primary mb-2 transition-colors">
            {feature.title}
          </h3>
          <p className="text-primary text-sm leading-relaxed font-bold">
            {feature.description}
          </p>

          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-4 pt-4 border-t border-primary/10"
              >
                <p className="text-sm text-primary font-medium italic">
                  Additional details about {feature.title.toLowerCase()} for the demo.
                </p>
                <button className="mt-2 text-secondary font-bold text-xs flex items-center gap-1">
                  Learn More <ArrowRight className="w-3 h-3" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
          
          {!isExpanded && (
            <p className="text-[10px] text-primary/40 mt-4 font-bold uppercase tracking-wider">Click to learn more</p>
          )}
        </div>
      </div>
    </motion.div>
  )
}

const Solution = () => {
  const features = [
    {
      icon: Book,
      title: 'Digital Pet Passport',
      description: 'Complete lifetime identity record accessible anywhere, anytime.',
      gradient: 'from-primary/10 to-secondary/10',
    },
    {
      icon: Syringe,
      title: 'Vaccination Timeline',
      description: 'Automatic tracking of all vaccinations with reminders and certificates.',
      gradient: 'from-secondary/10 to-accent/10',
    },
    {
      icon: QrCode,
      title: 'Smart QR Identity',
      description: 'Instant access to pet information through a unique QR code.',
      gradient: 'from-accent/10 to-primary/10',
    },
    {
      icon: Network,
      title: 'Vet Connectivity',
      description: 'Direct integration with veterinary networks for seamless collaboration.',
      gradient: 'from-primary/10 to-accent/10',
    },
    {
      icon: Shield,
      title: 'Emergency Medical Access',
      description: 'Instant emergency contact and medical history access for responders.',
      gradient: 'from-secondary/10 to-primary/10',
    },
    {
      icon: Sparkles,
      title: 'AI Health Insights',
      description: 'Predictive health analytics and personalized wellness recommendations.',
      gradient: 'from-primary/20 to-secondary/20',
    },
  ]

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  }

  return (
    <section id="features" className="relative py-20 md:py-32 px-4 md:px-8 bg-white">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10 opacity-20">
        <motion.div
          animate={{ x: [0, 50, 0] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-1/2 right-0 w-96 h-96 bg-primary rounded-full mix-blend-multiply filter blur-3xl opacity-10"
        />
        <motion.div
          animate={{ x: [0, -50, 0] }}
          transition={{ duration: 12, repeat: Infinity }}
          className="absolute bottom-0 left-0 w-96 h-96 bg-secondary rounded-full mix-blend-multiply filter blur-3xl opacity-10"
        />
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: '-100px' }}
            className="inline-block mb-6"
          >
            <div className="glass rounded-full px-4 py-2 flex items-center gap-2">
              <span className="w-2 h-2 bg-primary rounded-full"></span>
              <span className="text-sm text-primary font-bold">The Solution</span>
            </div>
          </motion.div>

          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Unified Pet Identity Protocol</span>
          </h2>
          <p className="text-primary text-lg max-w-2xl mx-auto font-bold">
            A single, secure digital identity that connects every aspect of a pet's life and care.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
        >
          {features.map((feature, index) => (
            <SolutionCard key={index} feature={feature} index={index} />
          ))}
        </motion.div>

        {/* Call-to-action banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true, margin: '-100px' }}
          className="glass rounded-lg p-8 md:p-12 text-center border border-primary/10 bg-gradient-to-r from-primary/5 via-transparent to-secondary/5"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-primary mb-4">
            Everything Your Pet's Identity Needs
          </h3>
          <p className="text-primary text-lg mb-8 font-bold">
            Secure, centralized, and accessible whenever your pet needs care — from routine checkups to emergency situations.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default Solution
