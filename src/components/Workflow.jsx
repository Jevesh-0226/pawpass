import { motion } from 'framer-motion'
import { UserPlus, Network, FileText, ArrowRight } from 'lucide-react'

const Workflow = () => {
  const steps = [
    {
      number: '1',
      icon: UserPlus,
      title: 'Register Pet',
      description: 'Create a comprehensive digital profile for your pet with basic information, health history, and emergency contacts.',
      features: ['Basic info', 'Medical history', 'Photos', 'Contacts'],
    },
    {
      number: '2',
      icon: Network,
      title: 'Connect Veterinarian',
      description: 'Invite your trusted veterinarians to collaborate and update your pet\'s health records in real-time.',
      features: ['Add vets', 'Share records', 'Get updates', 'Consult online'],
    },
    {
      number: '3',
      icon: FileText,
      title: 'Access Lifetime Records',
      description: 'Have complete medical continuity available instantly—from adoption to emergency care to end-of-life support.',
      features: ['Full history', 'Export records', 'Emergency access', 'AI insights'],
    },
  ]

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  }

  return (
    <section id="workflow" className="relative py-20 md:py-32 px-4 md:px-8 bg-white">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10 opacity-20">
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 border border-primary/10 rounded-full"
        />
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">How It Works</span>
          </h2>
          <p className="text-primary/60 text-lg max-w-2xl mx-auto font-medium">
            Simple steps to get your pet's lifetime care journey started.
          </p>
        </motion.div>

        {/* Steps */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="space-y-8 mb-16"
        >
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <motion.div
                key={index}
                variants={item}
              >
                <div className="flex flex-col lg:flex-row gap-8">
                  {/* Left - Step Card */}
                  <div className="lg:w-1/3 flex-shrink-0">
                    <motion.div
                      whileHover={{ translateX: 10 }}
                      className="glass rounded-lg p-8 border border-primary/10 h-full relative overflow-hidden group shadow-sm"
                    >
                      {/* Step background gradient */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${
                        index === 0 ? 'from-primary/5 to-transparent' :
                        index === 1 ? 'from-secondary/5 to-transparent' :
                        'from-accent/5 to-transparent'
                      } opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10`} />

                      {/* Step Number */}
                      <motion.div
                        animate={{
                          scale: [1, 1.1, 1],
                          rotate: [0, 5, -5, 0],
                        }}
                        transition={{
                          duration: 4,
                          repeat: Infinity,
                          delay: index * 0.2,
                        }}
                        className="inline-flex items-center justify-center w-14 h-14 rounded-lg bg-gradient-to-br from-primary to-secondary text-white text-2xl font-bold mb-6"
                      >
                        {step.number}
                      </motion.div>

                      <div className="relative z-10">
                        <h3 className="text-2xl font-bold text-primary mb-2">
                          {step.title}
                        </h3>
                        <p className="text-primary mb-6 leading-relaxed font-bold">
                          {step.description}
                        </p>

                        {/* Features list */}
                        <div className="space-y-2">
                          {step.features.map((feature, i) => (
                            <div key={i} className="flex items-center gap-2">
                              <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
                              <span className="text-sm text-primary/70 font-bold">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  </div>

                  {/* Right - Timeline */}
                  <div className="lg:w-2/3 relative">
                    {/* Vertical timeline line */}
                    {index < steps.length - 1 && (
                      <motion.div
                        initial={{ scaleY: 0 }}
                        whileInView={{ scaleY: 1 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        viewport={{ once: true }}
                        className="absolute left-4 top-full h-20 w-0.5 bg-gradient-to-b from-primary/30 to-transparent origin-top hidden lg:block"
                      />
                    )}

                    {/* Content */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                      viewport={{ once: true }}
                      className="glass rounded-lg p-8 border border-primary/5 shadow-sm"
                    >
                      <h4 className="text-lg font-bold text-primary mb-4">
                        Benefits of Step {index + 1}
                      </h4>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {index === 0 && (
                          <>
                            <div className="flex gap-3">
                              <div className="flex-shrink-0 w-5 h-5 rounded-full bg-secondary/20 flex items-center justify-center text-secondary text-sm font-bold">✓</div>
                              <div>
                                <p className="font-bold text-primary text-sm">Never lose records</p>
                                <p className="text-primary/40 text-xs font-bold">Cloud-backed safety</p>
                              </div>
                            </div>
                            <div className="flex gap-3">
                              <div className="flex-shrink-0 w-5 h-5 rounded-full bg-secondary/20 flex items-center justify-center text-secondary text-sm font-bold">✓</div>
                              <div>
                                <p className="font-bold text-primary text-sm">One unified view</p>
                                <p className="text-primary/40 text-xs font-bold">All info in one place</p>
                              </div>
                            </div>
                          </>
                        )}

                        {index === 1 && (
                          <>
                            <div className="flex gap-3">
                              <div className="flex-shrink-0 w-5 h-5 rounded-full bg-secondary/20 flex items-center justify-center text-secondary text-sm font-bold">✓</div>
                              <div>
                                <p className="font-bold text-primary text-sm">Seamless collaboration</p>
                                <p className="text-primary/40 text-xs font-bold">Vets stay informed</p>
                              </div>
                            </div>
                            <div className="flex gap-3">
                              <div className="flex-shrink-0 w-5 h-5 rounded-full bg-secondary/20 flex items-center justify-center text-secondary text-sm font-bold">✓</div>
                              <div>
                                <p className="font-bold text-primary text-sm">Real-time updates</p>
                                <p className="text-primary/40 text-xs font-bold">Instant notifications</p>
                              </div>
                            </div>
                          </>
                        )}

                        {index === 2 && (
                          <>
                            <div className="flex gap-3">
                              <div className="flex-shrink-0 w-5 h-5 rounded-full bg-secondary/20 flex items-center justify-center text-secondary text-sm font-bold">✓</div>
                              <div>
                                <p className="font-bold text-primary text-sm">Medical continuity</p>
                                <p className="text-primary/40 text-xs font-bold">Full care history</p>
                              </div>
                            </div>
                            <div className="flex gap-3">
                              <div className="flex-shrink-0 w-5 h-5 rounded-full bg-secondary/20 flex items-center justify-center text-secondary text-sm font-bold">✓</div>
                              <div>
                                <p className="font-bold text-primary text-sm">Emergency ready</p>
                                <p className="text-primary/40 text-xs font-bold">Instant access when needed</p>
                              </div>
                            </div>
                          </>
                        )}
                      </div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Call to action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center"
        >
          <button 
            onClick={() => alert('Getting Started...')}
            className="group relative px-8 py-4 rounded-lg font-bold text-white overflow-hidden inline-flex items-center gap-2 shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-accent rounded-lg opacity-100 group-hover:opacity-90 transition-opacity duration-300"></div>
            <div className="relative flex items-center justify-center gap-2">
              Get Started Today
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </button>
        </motion.div>
      </div>
    </section>
  )
}

export default Workflow
