import { motion } from 'framer-motion'
import { Heart, Shield, Compass, Zap } from 'lucide-react'

const Mission = () => {
  const values = [
    {
      icon: Heart,
      title: 'Every Pet Has a Voice',
      description: 'Your pet deserves a comprehensive identity and someone always advocating for their wellbeing.',
      color: 'from-red-500/10 to-pink-500/10',
    },
    {
      icon: Shield,
      title: 'Safety & Security First',
      description: 'Military-grade encryption protects every detail of your pet\'s life and medical history.',
      color: 'from-blue-500/10 to-cyan-500/10',
    },
    {
      icon: Compass,
      title: 'Rescue & Recovery',
      description: 'Lost pets are reunited faster. Rescue missions are powered by instant access to complete health information.',
      color: 'from-yellow-500/10 to-orange-500/10',
    },
    {
      icon: Zap,
      title: 'Emergency-Ready Always',
      description: 'When every second counts, critical medical info is available instantly to emergency responders.',
      color: 'from-purple-500/10 to-pink-500/10',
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
    <section id="mission" className="relative py-20 md:py-32 px-4 md:px-8 bg-background overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10 opacity-40">
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute bottom-10 right-10 w-96 h-96 bg-primary rounded-full mix-blend-multiply filter blur-3xl opacity-10"
        />
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: '-100px' }}
            className="inline-block mb-6"
          >
            <div className="glass rounded-full px-4 py-2 flex items-center gap-2">
              <span className="w-2 h-2 bg-secondary rounded-full"></span>
              <span className="text-sm text-primary/80 font-medium">Our Mission</span>
            </div>
          </motion.div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true, margin: '-100px' }}
              className="text-primary"
            >
              Every Pet Deserves
              <br />
            </motion.span>
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true, margin: '-100px' }}
              className="gradient-text"
            >
              A Voice, Identity, & Continuity of Care.
            </motion.span>
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true, margin: '-100px' }}
            className="text-primary/60 text-lg max-w-3xl mx-auto leading-relaxed font-medium"
          >
            We're building the future where every pet's medical history, identity, and wellbeing are protected, accessible, and never forgotten. From the moment they join your family to their final day, Petolife ensures lifelong care continuity.
          </motion.p>
        </motion.div>

        {/* Values Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16"
        >
          {values.map((value, index) => {
            const Icon = value.icon
            return (
              <motion.div
                key={index}
                variants={item}
                whileHover={{ translateY: -5 }}
                className="group"
              >
                <div className={`glass rounded-lg p-8 h-full border border-transparent hover:border-primary/20 overflow-hidden relative transition-all duration-300 shadow-sm`}>
                  {/* Background gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${value.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10`} />

                  {/* Animated glow */}
                  <motion.div
                    animate={{
                      opacity: [0.2, 0.5, 0.2],
                      scale: [0.8, 1.2, 0.8],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      delay: index * 0.3,
                    }}
                    className="absolute -top-10 -right-10 w-32 h-32 bg-primary/10 rounded-full filter blur-2xl -z-10"
                  />

                  <div className="relative z-10">
                    <motion.div
                      animate={{
                        rotate: [0, 10, 0],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        delay: index * 0.2,
                      }}
                      className="inline-flex items-center justify-center h-14 w-14 rounded-lg bg-primary/5 group-hover:bg-primary/10 transition-colors mb-4"
                    >
                      <Icon className="h-7 w-7 text-primary" />
                    </motion.div>

                    <h3 className="text-xl font-bold text-primary mb-2 transition-colors">
                      {value.title}
                    </h3>
                    <p className="text-primary/60 leading-relaxed font-medium">
                      {value.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Impact Stories */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true, margin: '-100px' }}
          className="glass rounded-lg p-8 md:p-12 border border-primary/10 bg-gradient-to-r from-primary/5 via-transparent to-secondary/5 shadow-sm"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-primary mb-8">Real Stories. Real Impact.</h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                emoji: '🐕‍🦺',
                story: 'Max',
                impact: 'A lost rescue dog was reunited with his family in 24 hours thanks to his Petolife QR code.',
              },
              {
                emoji: '⚕️',
                story: 'Dr. Chen',
                impact: 'Emergency vets saved critical time accessing vaccination and allergy info instantly during surgery.',
              },
              {
                emoji: '❤️',
                story: 'Luna\'s Family',
                impact: 'Complete medical history preserved across 3 different vets gave Luna 2 extra years of healthy life.',
              },
            ].map((story, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="p-6 rounded-lg bg-white/50 border border-primary/5 hover:border-primary/20 transition-colors shadow-sm"
              >
                <p className="text-3xl mb-3">{story.emoji}</p>
                <p className="font-bold text-primary mb-2">{story.story}</p>
                <p className="text-primary/60 text-sm leading-relaxed font-medium">{story.impact}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mt-16 text-center"
        >
          <p className="text-primary/60 mb-8 text-lg font-medium">
            Join thousands of pet parents already protecting their pet's identity.
          </p>
          <button 
            onClick={() => alert('Protecting Your Pet...')}
            className="group relative px-8 py-4 rounded-lg font-bold text-white overflow-hidden inline-flex items-center gap-2 shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-accent rounded-lg opacity-100 group-hover:opacity-90 transition-opacity duration-300"></div>
            <div className="relative flex items-center justify-center gap-2">
              Protect Your Pet Today
              <Heart className="w-4 h-4 group-hover:scale-110 transition-transform" />
            </div>
          </button>
        </motion.div>
      </div>
    </section>
  )
}

export default Mission
