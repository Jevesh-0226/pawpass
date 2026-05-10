import { useState, useEffect } from 'react'
import { motion, useSpring, useTransform, animate } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'

const Counter = ({ target, duration = 2 }) => {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const controls = animate(0, target, {
      duration: duration,
      onUpdate: (value) => setCount(value.toFixed(target % 1 === 0 ? 0 : 1)),
    })
    return () => controls.stop()
  }, [target, duration])

  return <span>{count}</span>
}

const Hero = () => {
  const FloatingCard = ({ delay, icon: Icon, text, position }) => (
    <motion.div
      initial={{ y: 0, opacity: 0 }}
      animate={{ y: [-10, 10, -10], opacity: 1 }}
      transition={{
        y: { repeat: Infinity, duration: 4, delay },
        opacity: { delay: 0.3 },
      }}
      className={`absolute ${position} glass rounded-lg p-4 w-48 pointer-events-none hidden md:block border-primary/20 shadow-lg`}
    >
      <div className="flex items-center gap-2 text-sm text-primary font-bold">
        <Icon className="w-4 h-4 text-secondary" />
        <span>{text}</span>
      </div>
    </motion.div>
  )

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-20 px-4 md:px-8">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          animate={{
            background: [
              'radial-gradient(circle at 20% 50%, rgba(15, 77, 62, 0.2) 0%, transparent 50%)',
              'radial-gradient(circle at 80% 50%, rgba(125, 179, 66, 0.2) 0%, transparent 50%)',
              'radial-gradient(circle at 20% 50%, rgba(15, 77, 62, 0.2) 0%, transparent 50%)',
            ],
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute inset-0"
        />
        <motion.div
          animate={{
            background: [
              'radial-gradient(circle at 80% 20%, rgba(168, 214, 114, 0.1) 0%, transparent 50%)',
              'radial-gradient(circle at 20% 80%, rgba(15, 77, 62, 0.1) 0%, transparent 50%)',
              'radial-gradient(circle at 80% 20%, rgba(168, 214, 114, 0.1) 0%, transparent 50%)',
            ],
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute inset-0"
        />
      </div>

      {/* Grid Background */}
      <div className="absolute inset-0 -z-10 opacity-5">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M 50 0 L 0 0 0 50" fill="none" stroke="currentColor" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" className="text-primary" />
        </svg>
      </div>

      {/* Floating Cards */}
      <FloatingCard
        delay={0}
        icon={Sparkles}
        text="Pet Health Secure"
        position="top-20 left-5 md:left-10"
      />
      <FloatingCard
        delay={0.5}
        icon={Sparkles}
        text="Vet Connected"
        position="top-40 right-5 md:right-10"
      />
      <FloatingCard
        delay={1}
        icon={Sparkles}
        text="Emergency Ready"
        position="bottom-20 left-5 md:left-20"
      />

      {/* Main Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-block mb-8"
        >
          <div className="glass rounded-full px-4 py-2 flex items-center gap-2 mx-auto">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
            <span className="text-sm text-primary font-bold">Welcome to Petolife</span>
          </div>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
        >
          <span className="gradient-text">One Identity.</span>
          <br />
          <span className="text-primary">A Lifetime of Care.</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-xl text-primary mb-12 max-w-2xl mx-auto leading-relaxed font-semibold"
        >
          Petolife creates a unified digital identity for pets — connecting pet parents and veterinarians through trusted health records, emergency access, and lifelong care.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col md:flex-row gap-4 justify-center mb-16"
        >
          <button 
            onClick={() => document.getElementById('dashboard')?.scrollIntoView({ behavior: 'smooth' })}
            className="group relative px-8 py-4 rounded-lg font-semibold text-white overflow-hidden shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all duration-300"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-accent rounded-lg opacity-100 group-hover:opacity-90 transition-opacity duration-300"></div>
            <div className="relative flex items-center justify-center gap-2">
              Create Pet Identity
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </button>

          <button 
            onClick={() => document.getElementById('dashboard')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 rounded-lg font-semibold text-primary border border-primary/20 glass hover:border-primary/50 hover:bg-primary/5 transition-all duration-300"
          >
            Explore Demo
          </button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-3 gap-4 md:gap-8 text-center"
        >
          {[
            { number: 10000, label: 'Pets Protected', suffix: '+' },
            { number: 500, label: 'Vets Connected', suffix: '+' },
            { number: 99.9, label: 'Uptime', suffix: '%' },
          ].map((stat, i) => (
            <div key={i}>
              <p className="text-2xl md:text-3xl font-bold text-primary">
                <Counter target={stat.number} />
                {stat.suffix}
              </p>
              <p className="text-sm text-primary mt-1 font-bold">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
