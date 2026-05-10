import { motion } from 'framer-motion'
import { Github, Twitter, Linkedin, Mail, ExternalLink } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    Product: ['Features', 'Pricing', 'Security', 'Roadmap'],
    Company: ['About', 'Blog', 'Careers', 'Press'],
    Resources: ['Documentation', 'API Docs', 'Support', 'Contact'],
    Legal: ['Privacy', 'Terms', 'Cookies', 'Compliance'],
  }

  const socialLinks = [
    { icon: Github, label: 'GitHub', href: '#' },
    { icon: Twitter, label: 'Twitter', href: '#' },
    { icon: Linkedin, label: 'LinkedIn', href: '#' },
    { icon: Mail, label: 'Email', href: '#' },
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

  const item = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0 },
  }

  return (
    <footer className="relative bg-dark-950 border-t border-primary/10 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10 opacity-30">
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
          className="absolute bottom-0 right-0 w-96 h-96 bg-primary rounded-full mix-blend-multiply filter blur-3xl opacity-10"
        />
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="px-4 md:px-8 py-16 md:py-24">
          {/* Top Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16 pb-16 border-b border-primary/10">
            {/* Brand Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="mb-6">
                <div className="flex items-center gap-3 mb-4">
                  <img src="/src/assets/logo.png" alt="Petolife Logo" className="w-10 h-10 object-contain" />
                <h3 className="text-3xl font-bold text-white">
                    Petolife
                  </h3>
                </div>
                <p className="text-secondary font-bold">
                  One Identity. A Lifetime of Care.
                </p>
              </div>
              <p className="text-white max-w-sm leading-relaxed mb-6 font-bold">
                Petolife is a unified pet identity platform that helps pet parents and veterinarians manage comprehensive digital profiles for lifelong healthcare continuity.
              </p>

              {/* Newsletter Signup */}
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-2 rounded-lg bg-white border border-primary/20 text-primary placeholder-primary/40 focus:outline-none focus:border-primary/50 transition-colors"
                />
                <button 
                  onClick={() => alert('Subscription successful!')}
                  className="px-4 py-2 rounded-lg bg-primary hover:bg-primary/90 text-white font-medium transition-all shadow-md shadow-primary/20"
                >
                  Subscribe
                </button>
              </div>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col justify-between"
            >
              <div>
                <h4 className="text-lg font-bold text-white mb-6">Connect With Us</h4>
                <div className="flex gap-4">
                  {socialLinks.map((social, i) => {
                    const Icon = social.icon
                    return (
                      <motion.a
                        key={i}
                        href={social.href}
                        whileHover={{ scale: 1.1, translateY: -3 }}
                        className="w-12 h-12 rounded-lg glass border border-white/10 flex items-center justify-center text-white hover:bg-white/5 transition-all shadow-sm"
                        aria-label={social.label}
                      >
                        <Icon className="w-5 h-5" />
                      </motion.a>
                    )
                  })}
                </div>
              </div>

              {/* Quick Stats */}
              <div className="space-y-2">
                <p className="text-sm text-white font-bold">Built for the modern pet parent</p>
                <div className="flex gap-4">
                  <span className="text-sm">
                    <span className="text-secondary font-bold">10K+</span>
                    <span className="text-white font-bold ml-1"> Pets</span>
                  </span>
                  <span className="text-sm">
                    <span className="text-secondary font-bold">500+</span>
                    <span className="text-white font-bold ml-1"> Vets</span>
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Links Grid */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16 pb-16 border-b border-primary/10"
          >
            {Object.entries(footerLinks).map(([category, links]) => (
              <motion.div key={category} variants={item}>
                <h5 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">
                  {category}
                </h5>
                <ul className="space-y-2">
                  {links.map((link, i) => (
                    <li key={i}>
                      <a
                        href="#"
                        className="text-white hover:text-secondary transition-colors text-sm font-bold flex items-center gap-1 group"
                      >
                        {link}
                        <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>

          {/* Bottom Section */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row items-center justify-between gap-8"
          >
            <div className="text-center md:text-left text-sm text-white font-bold">
              <p>
                © {currentYear} Petolife. Built by pet lovers, for pet lovers.
              </p>
              <p className="mt-1">
                Making pet identity and healthcare accessible to everyone.
              </p>
            </div>

            {/* Status Indicator */}
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="flex items-center gap-2 px-4 py-2 rounded-full glass border border-secondary/30 bg-white/10 shadow-lg"
            >
              <div className="w-2 h-2 bg-secondary rounded-full animate-pulse shadow-[0_0_10px_rgba(125,179,66,0.8)]" />
              <span className="text-sm text-white font-bold tracking-wider">System Operational</span>
            </motion.div>

            {/* Language/Region (optional) */}
            <button 
              onClick={() => alert('Language selection feature coming soon!')}
              className="text-sm text-white hover:text-secondary transition-colors font-bold"
            >
              English (US)
            </button>
          </motion.div>
        </div>
      </div>

      {/* Subtle animated line at top */}
      <motion.div
        animate={{
          backgroundPosition: ['0% 0%', '100% 0%', '0% 0%'],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
        }}
        style={{
          backgroundImage: 'linear-gradient(90deg, transparent, rgba(99, 102, 241, 0.5), transparent)',
          backgroundSize: '200% 100%',
        }}
        className="absolute top-0 left-0 right-0 h-px"
      />
    </footer>
  )
}

export default Footer
