import React from 'react'
import { motion } from 'framer-motion'

const services = [
  {
    title: 'Custom Web Applications',
    img: 'https://i.pinimg.com/1200x/6b/d6/51/6bd651f9c7460950c39a64a777239250.jpg',
    bullets: ['React + Vite frontends', 'Node/Express or Fastify APIs', 'Type-safe architectures'],
  },
  {
    title: 'Mobile & Cross-platform',
    img: 'https://i.pinimg.com/1200x/91/6b/4b/916b4bd44f429ba9d69e3976d778ae2d.jpg',
    bullets: ['React Native', 'Progressive Web Apps', 'Performance tuning'],
  },
  {
    title: 'Cloud-native Systems',
    img: 'https://i.pinimg.com/1200x/61/cc/d6/61ccd6392fb7bb3d7e791c5afae77aaa.jpg',
    bullets: ['AWS, GCP, Azure', 'Kubernetes & Serverless', 'Monitoring & Infra as Code'],
  },
  {
    title: 'AI Integration',
    img: 'https://i.pinimg.com/1200x/d6/e7/34/d6e73462ddd1fc4e919ec81134ed344d.jpg',
    bullets: ['NLP features', 'Recommendation systems', 'Model deployment'],
  },
]

export function Services() {
  return (
    <div className="max-w-7xl mx-auto relative z-10">
      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12"
      >
        <h2 className="text-5xl font-bold neon-text drop-shadow-lg">Our Services</h2>
        <p className="text-gray-300 mt-4 text-lg max-w-2xl mx-auto leading-relaxed">
          Comprehensive end-to-end software solutions. From ideation to deployment, built with
          precision, creativity, and futuristic scalability.
        </p>
      </motion.div>

      {/* SERVICE CARDS */}
      <div className="grid md:grid-cols-2 gap-10">
        {services.map((s, idx) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1, duration: 0.8 }}
            whileHover={{ scale: 1.03 }}
            className="relative group futuristic-card rounded-2xl overflow-hidden p-5 flex gap-5 backdrop-blur-md"
          >
            {/* SERVICE IMAGE */}
            <motion.div
              className="relative w-32 h-24 overflow-hidden rounded-xl flex-shrink-0"
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 200 }}
            >
              <img
                src={s.img}
                alt={s.title}
                className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#001322]/70 to-transparent" />
            </motion.div>

            {/* SERVICE INFO */}
            <div className="flex flex-col justify-center">
              <h3 className="text-xl font-semibold text-cyan-300">{s.title}</h3>
              <ul className="text-gray-400 text-sm mt-2 space-y-1">
                {s.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-2">
                    <span className="text-cyan-400">▹</span> {b}
                  </li>
                ))}
              </ul>
            </div>

            {/* Animated Glow on Hover */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-blue-500/5 to-cyan-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
          </motion.div>
        ))}
      </div>

      {/* DELIVERY MODEL SECTION */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 1 }}
        className="mt-16 futuristic-card p-8 rounded-2xl backdrop-blur-lg relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-700/10 opacity-30" />
        <div className="relative z-10">
          <h3 className="text-2xl font-semibold text-cyan-300">Our Delivery Model</h3>
          <p className="text-gray-400 mt-3 leading-relaxed max-w-3xl">
            We ensure transparency and velocity in every project. Our workflow integrates CI/CD pipelines,
            automated testing, and agile practices to deliver production-grade systems that is faster and safer.
          </p>

          <motion.div
            className="mt-6 flex flex-wrap gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {['Agile', 'TDD', 'Pair programming', 'Security-first', 'CI/CD'].map((tag) => (
              <span
                key={tag}
                className="px-4 py-1.5 rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-600/20 border border-cyan-400/20 text-xs text-cyan-300 backdrop-blur-sm hover:scale-105 transition-transform"
              >
                {tag}
              </span>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* QUICK FAQ + CTA */}
      <section className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="futuristic-card p-6">
          <h4 className="font-semibold text-cyan-300">Quick Questions</h4>
          <div className="mt-3 text-sm text-gray-300">
            <div className="mb-2"><strong>How fast can you start?</strong> We can onboard and start scoping within 1-2 weeks.</div>
            <div><strong>Do you offer fixed-price?</strong> We prefer outcome-based milestones; fixed-price can be discussed for clearly scoped work.</div>
          </div>
        </div>

        <div className="futuristic-card p-6 flex flex-col justify-between">
          <div>
            <h4 className="font-semibold text-cyan-300">Interested in a case study?</h4>
            <p className="text-sm text-gray-300 mt-2">We can share a tailored case study that aligns with your industry and goals.</p>
          </div>
          <div className="mt-4">
            <a href="/projects" className="btn-ghost">Request case study</a>
          </div>
        </div>
      </section>
      {/* FLOATING BACKGROUND ELEMENTS */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 10, ease: 'easeInOut' }}
        className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 12, ease: 'easeInOut' }}
        className="absolute bottom-10 left-0 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl"
      />
    </div>
  )
}
