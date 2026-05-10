import { motion } from 'framer-motion'
import QRCode from 'qrcode.react'
import { Heart, Activity, Syringe, AlertCircle, Phone, Mail, MapPin, Check, ChevronRight } from 'lucide-react'

const DashboardPreview = () => {
  return (
    <section id="dashboard" className="relative py-20 md:py-32 px-4 md:px-8 bg-background overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10 opacity-30">
        <motion.div
          animate={{ y: [0, -30, 0] }}
          transition={{ duration: 12, repeat: Infinity }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary rounded-full mix-blend-multiply filter blur-3xl opacity-10"
        />
        <motion.div
          animate={{ y: [0, 30, 0] }}
          transition={{ duration: 14, repeat: Infinity }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary rounded-full mix-blend-multiply filter blur-3xl opacity-10"
        />
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-primary">Experience the Dashboard</span>
          </h2>
          <p className="text-primary/60 text-lg max-w-2xl mx-auto font-medium">
            A beautiful, intuitive interface designed for pet parents and veterinarians.
          </p>
        </motion.div>

        {/* Dashboard Container */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
          className="relative"
        >
          {/* Glow Effect */}
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-primary/10 to-secondary/10 rounded-2xl blur-3xl opacity-30" />

          <div className="glass-dark rounded-2xl overflow-hidden border border-primary/20 shadow-xl">
            {/* Dashboard Header */}
            <div className="p-6 md:p-8 border-b border-primary/10 bg-gradient-to-r from-primary/5 to-transparent">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img src="/src/assets/logo.png" alt="Petolife Logo" className="w-8 h-8 object-contain" />
                  <div>
                    <h3 className="text-xl font-bold text-primary mb-0">Petolife Dashboard</h3>
                    <p className="text-sm text-primary/60 font-medium">Luna's Pet Profile</p>
                  </div>
                </div>
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-3 h-3 bg-secondary rounded-full shadow-[0_0_10px_rgba(125,179,66,0.5)]"
                />
              </div>
            </div>

            {/* Dashboard Content Grid */}
            <div className="p-6 md:p-8">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Main Pet Profile */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Pet Card */}
                  <motion.div
                    whileHover={{ translateY: -4 }}
                    className="glass rounded-lg p-6 border border-primary/10 overflow-hidden group shadow-sm"
                  >
                    <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                      {/* Pet Avatar */}
                      <div className="relative flex-shrink-0">
                        <motion.div
                          animate={{ rotate: [0, 5, -5, 0] }}
                          transition={{ duration: 4, repeat: Infinity }}
                          className="w-24 h-24 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-4xl shadow-inner"
                        >
                          🐕
                        </motion.div>
                        <motion.div
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="absolute -bottom-2 -right-2 w-6 h-6 bg-secondary rounded-full border-2 border-white"
                        />
                      </div>

                      {/* Pet Info */}
                      <div className="flex-1">
                        <h4 className="text-2xl font-bold text-primary mb-1">Luna</h4>
                        <p className="text-primary/60 mb-4 font-medium">Golden Retriever • 3 years old • Female</p>
                        <div className="flex flex-wrap gap-2">
                          {['Healthy', 'Vaccinated', 'Registered'].map((badge, i) => (
                            <span key={i} className="inline-flex items-center gap-1 text-xs px-3 py-1 rounded-full bg-secondary/10 text-secondary font-bold border border-secondary/20">
                              <Check className="w-3 h-3" />
                              {badge}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* Health Metrics */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                      { icon: Heart, label: 'Health Score', value: '95%', color: 'text-primary', detail: 'Based on last checkup' },
                      { icon: Activity, label: 'Activity Level', value: 'High', color: 'text-secondary', detail: 'Active today' },
                      { icon: Syringe, label: 'Vaccinated', value: 'Up to Date', color: 'text-accent', detail: 'Next due in 3 months' },
                    ].map((metric, i) => {
                      const Icon = metric.icon
                      return (
                        <motion.div
                          key={i}
                          whileHover={{ 
                            translateY: -5,
                            scale: 1.02,
                            backgroundColor: 'rgba(15, 77, 62, 0.05)'
                          }}
                          className="glass rounded-lg p-4 border border-primary/5 shadow-sm cursor-pointer transition-colors group"
                          onClick={() => alert(`Detail: ${metric.detail}`)}
                        >
                          <div className="flex items-center gap-3 mb-3">
                            <Icon className={`w-5 h-5 ${metric.color} group-hover:scale-110 transition-transform`} />
                            <span className="text-sm text-primary font-bold">{metric.label}</span>
                          </div>
                          <p className="text-xl font-bold text-primary">{metric.value}</p>
                        </motion.div>
                      )
                    })}
                  </div>

                  {/* Vaccination Timeline */}
                  <motion.div
                    className="glass rounded-lg p-6 border border-primary/10 shadow-sm"
                  >
                    <h5 className="text-lg font-bold text-primary mb-4 flex items-center gap-2">
                      <Syringe className="w-5 h-5 text-secondary" />
                      Vaccination Timeline
                    </h5>
                    <div className="space-y-3">
                      {[
                        { vaccine: 'DHPP', date: 'Mar 15, 2024', status: 'completed' },
                        { vaccine: 'Rabies', date: 'Mar 15, 2024', status: 'completed' },
                        { vaccine: 'Bordetella', date: 'Jun 15, 2024', status: 'upcoming' },
                      ].map((vac, i) => (
                        <motion.div 
                          key={i} 
                          whileHover={{ x: 5 }}
                          className="flex items-center justify-between p-3 rounded-lg bg-primary/5 border border-primary/5 cursor-pointer hover:bg-primary/10 transition-colors"
                          onClick={() => alert(`${vac.vaccine} details...`)}
                        >
                          <div className="flex items-center gap-3">
                            <motion.div
                              animate={{ scale: [1, 1.1, 1] }}
                              transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                              className={`w-3 h-3 rounded-full ${vac.status === 'completed' ? 'bg-secondary' : 'bg-accent'}`}
                            />
                            <div>
                              <p className="text-sm font-bold text-primary">{vac.vaccine}</p>
                              <p className="text-xs text-primary font-bold">{vac.date}</p>
                            </div>
                          </div>
                          <span className={`text-xs px-2 py-1 rounded-full font-bold ${vac.status === 'completed' ? 'bg-secondary/10 text-secondary' : 'bg-accent/10 text-accent'}`}>
                            {vac.status === 'completed' ? 'Done' : 'Upcoming'}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </div>

                {/* Right Column - Emergency & QR */}
                <div className="space-y-6">
                  {/* Emergency Contact */}
                  <motion.div
                    whileHover={{ translateY: -4 }}
                    className="glass rounded-lg p-6 border border-primary/10 bg-gradient-to-b from-primary/5 to-transparent shadow-sm"
                  >
                    <h5 className="text-lg font-bold text-primary mb-4 flex items-center gap-2">
                      <AlertCircle className="w-5 h-5 text-secondary" />
                      Emergency Info
                    </h5>
                    <div className="space-y-3">
                      <div>
                        <p className="text-xs text-primary/50 mb-1 font-bold uppercase tracking-wider">Owner Contact</p>
                        <div className="flex items-center gap-2 text-sm text-primary font-bold">
                          <Phone className="w-4 h-4 text-secondary" />
                          +1 (555) 123-4567
                        </div>
                      </div>
                      <div>
                        <p className="text-xs text-primary/50 mb-1 font-bold uppercase tracking-wider">Veterinarian</p>
                        <div className="flex items-center gap-2 text-sm text-primary font-bold">
                          <Mail className="w-4 h-4 text-secondary" />
                          Dr. Smith Clinic
                        </div>
                      </div>
                      <div>
                        <p className="text-xs text-primary/50 mb-1 font-bold uppercase tracking-wider">Location</p>
                        <div className="flex items-center gap-2 text-sm text-primary font-bold">
                          <MapPin className="w-4 h-4 text-secondary" />
                          San Francisco, CA
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* QR Code Card */}
                  <motion.div
                    whileHover={{ 
                      translateY: -4,
                      boxShadow: '0 10px 30px rgba(15, 77, 62, 0.1)'
                    }}
                    className="glass rounded-lg p-6 border border-primary/10 flex flex-col items-center shadow-sm cursor-pointer group"
                    onClick={() => alert('Opening full ID profile...')}
                  >
                    <h5 className="text-lg font-bold text-primary mb-4 group-hover:text-secondary transition-colors">Pet ID QR Code</h5>
                    <motion.div
                      animate={{ rotate: [0, 2, -2, 0], scale: [1, 1.02, 1] }}
                      transition={{ duration: 4, repeat: Infinity }}
                      className="mb-4 p-4 rounded-lg bg-white shadow-inner group-hover:shadow-md transition-shadow"
                    >
                      <QRCode value="https://petolife.com/luna" size={128} level="H" includeMargin={false} />
                    </motion.div>
                    <p className="text-xs text-primary font-bold text-center">
                      Scan to access Luna's instant profile
                    </p>
                  </motion.div>

                  {/* Recent Activity */}
                  <motion.div
                    className="glass rounded-lg p-6 border border-primary/10 shadow-sm"
                  >
                    <h5 className="text-lg font-bold text-primary mb-4">Recent Activity</h5>
                    <div className="space-y-2">
                      {[
                        'Wellness checkup completed',
                        'Vaccination record updated',
                        'Vet accessed profile',
                      ].map((activity, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          whileHover={{ x: 5, color: '#7DB342' }}
                          transition={{ delay: i * 0.1 }}
                          viewport={{ once: true }}
                          className="flex items-center gap-2 text-sm text-primary font-bold pb-2 border-b border-primary/5 last:border-b-0 cursor-pointer"
                          onClick={() => alert(`Activity Log: ${activity}`)}
                        >
                          <div className="w-2 h-2 bg-secondary rounded-full" />
                          {activity}
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Feature highlights below dashboard */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-12"
        >
          {[
            { title: '📱 Mobile First', desc: 'Access pet info anytime, anywhere' },
            { title: '🔒 Bank-Level Security', desc: 'Secure and encrypted data' },
            { title: '⚡ Real-time Sync', desc: 'Updates instantly across all devices' },
          ].map((feature, i) => (
            <motion.div
              key={i}
              whileHover={{ translateY: -2 }}
              className="glass rounded-lg p-6 border border-primary/5 text-center shadow-sm"
            >
              <p className="text-2xl mb-2">{feature.title.split(' ')[0]}</p>
              <p className="font-bold text-primary mb-1">{feature.title.split(' ').slice(1).join(' ')}</p>
              <p className="text-sm text-primary/60 font-medium">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default DashboardPreview
