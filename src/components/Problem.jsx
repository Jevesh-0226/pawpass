import { motion } from 'framer-motion'
import { AlertCircle, Zap, Map, FileX } from 'lucide-react'

const Problem = () => {
  const problems = [
    {
      icon: FileX,
      title: 'Lost Vaccination History',
      description: 'Pet medical records scattered across different clinics and devices, easy to lose.',
      color: 'from-primary/20 to-primary/5',
    },
    {
      icon: Zap,
      title: 'Emergency Treatment Delays',
      description: 'Critical health information unavailable when pets need emergency care most.',
      color: 'from-secondary/20 to-secondary/5',
    },
    {
      icon: Map,
      title: 'Disconnected Vet Records',
      description: 'Each veterinarian maintains separate records, limiting continuity of care.',
      color: 'from-accent/20 to-accent/5',
    },
    {
      icon: AlertCircle,
      title: 'Medical Continuity Lost',
      description: 'Adoption history, previous treatments, and health patterns disappear.',
      color: 'from-primary/10 to-secondary/10',
    },
  ]

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  }

  return (
    <section className="relative py-20 md:py-32 px-4 md:px-8 bg-gradient-to-b from-background to-white">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10 opacity-30">
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-10 left-10 w-96 h-96 bg-primary rounded-full mix-blend-multiply filter blur-3xl opacity-10"
        />
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">The Problem:</span>
            <br />
            <span className="text-primary">Fragmented Pet Care</span>
          </h2>
          <p className="text-primary/60 text-lg max-w-2xl mx-auto font-medium">
            Pet parents and vets struggle with disconnected systems, losing critical health information and continuity of care.
          </p>
        </motion.div>

        {/* Problem Cards */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12"
        >
          {problems.map((problem, index) => {
            const Icon = problem.icon
            return (
              <motion.div
                key={index}
                variants={item}
                className="group relative"
              >
                <div className={`glass rounded-lg p-8 h-full hover:border-primary/30 transition-all duration-300 overflow-hidden shadow-sm`}>
                  {/* Animated background gradient on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${problem.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300 -z-10`} />

                  <div className="flex items-start gap-4 relative z-10">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/5 group-hover:bg-primary/10 transition-colors shadow-inner">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-primary mb-2">
                        {problem.title}
                      </h3>
                      <p className="text-primary/60 text-sm leading-relaxed font-medium">
                        {problem.description}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Impact Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true, margin: '-100px' }}
          className="glass rounded-lg p-8 md:p-12 border border-primary/10 bg-gradient-to-r from-primary/5 to-transparent"
        >
          <p className="text-lg text-primary/70 leading-relaxed font-medium">
            <span className="font-bold text-primary">The Result?</span> Delayed treatments, lost medical history, and pets without a voice when they need one most. Pet parents spend hours coordinating records. Vets lack crucial context. Rescue missions go unsolved because pet information is scattered across systems that don't communicate.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default Problem
