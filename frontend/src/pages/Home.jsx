import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiTool, FiShield, FiClock, FiStar, FiArrowRight, FiCheckCircle } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

const services = [
  { icon: '🖥️', title: 'Screen Repair', desc: 'Cracked screens replaced with genuine parts.' },
  { icon: '🔋', title: 'Battery Replacement', desc: 'Restore your laptop to full battery life.' },
  { icon: '⌨️', title: 'Keyboard Repair', desc: 'Stuck keys, spills, full replacement.' },
  { icon: '💾', title: 'Data Recovery', desc: 'Recover lost files fast and securely.' },
  { icon: '🦠', title: 'Virus Removal', desc: 'Malware removal and system protection.' },
  { icon: '⚙️', title: 'Hardware Upgrade', desc: 'RAM, SSD, and component upgrades.' },
];

const stats = [
  { value: '5000+', label: 'Devices Repaired' },
  { value: '98%', label: 'Satisfaction Rate' },
  { value: '24hr', label: 'Avg. Turnaround' },
  { value: '10+', label: 'Expert Technicians' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

export default function Home() {
  const { user } = useAuth();

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden min-h-[90vh] flex items-center">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary-600/20 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-primary-800/20 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }}>
            <span className="inline-block bg-primary-900/60 border border-primary-500/30 text-primary-400 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
              🛠️ Professional Laptop Repairs
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.7 }}
            className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight"
          >
            Your Laptop,{' '}
            <span className="bg-gradient-to-r from-primary-400 via-primary-300 to-blue-300 bg-clip-text text-transparent">
              Fixed Fast.
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7 }}
            className="text-gray-400 text-xl max-w-2xl mx-auto mb-10"
          >
            Expert laptop repair and maintenance at your fingertips. Book a service, track progress, and get your device back in top shape.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.7 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link to={user ? '/book-service' : '/register'} className="btn-primary flex items-center gap-2 justify-center text-lg px-8 py-3.5">
              Book a Service <FiArrowRight />
            </Link>
            {!user && (
              <Link to="/login" className="btn-outline flex items-center gap-2 justify-center text-lg px-8 py-3.5">
                Sign In
              </Link>
            )}
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.7 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 max-w-3xl mx-auto"
          >
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-3xl font-bold text-primary-400">{s.value}</div>
                <div className="text-gray-500 text-sm mt-1">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-14">
          <h2 className="text-4xl font-bold mb-4">Our Services</h2>
          <p className="text-gray-400 text-lg">Comprehensive repair solutions for all laptop brands and models.</p>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div key={s.title} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="card hover:scale-105 group cursor-default">
              <div className="text-4xl mb-4">{s.icon}</div>
              <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-primary-400 transition-colors">{s.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why ByteFix */}
      <section className="bg-white/3 border-y border-white/10 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Why Choose ByteFix?</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <FiShield size={28} />, title: 'Trusted Experts', desc: 'Certified technicians with years of experience.' },
              { icon: <FiClock size={28} />, title: 'Quick Turnaround', desc: 'Most repairs completed within 24 hours.' },
              { icon: <FiStar size={28} />, title: 'Quality Guarantee', desc: '90-day warranty on all repairs.' },
            ].map((f, i) => (
              <motion.div key={f.title} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="card text-center">
                <div className="w-14 h-14 rounded-2xl bg-primary-900/60 border border-primary-500/30 flex items-center justify-center text-primary-400 mx-auto mb-4">{f.icon}</div>
                <h3 className="text-lg font-semibold text-white mb-2">{f.title}</h3>
                <p className="text-gray-400 text-sm">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
          className="card max-w-3xl mx-auto bg-gradient-to-br from-primary-900/40 to-dark-100 border-primary-500/20">
          <h2 className="text-3xl font-bold mb-4">Ready to fix your laptop?</h2>
          <p className="text-gray-400 mb-8">Book a service request now and our expert team will get back to you promptly.</p>
          <Link to={user ? '/book-service' : '/register'} className="btn-primary inline-flex items-center gap-2 text-lg px-8 py-3.5">
            Get Started <FiArrowRight />
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
