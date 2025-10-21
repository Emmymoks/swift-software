import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const projects = [
  {
    title: 'Nimbus: Scalable Collaboration',
    desc: 'A real-time collaboration platform supporting millions of concurrent users with sharded presence and conflict-free CRDT-based docs.',
    img: 'https://i.pinimg.com/1200x/29/36/ae/2936ae1e36e4c7913a0906c0e09d8673.jpg',
    badges: ['Realtime', 'CRDT', 'WebSockets', 'Scalable'],
  },
  {
    title: 'PulseAI Analytics',
    desc: 'Data-pipeline and dashboard delivering near real-time insights powered by streaming ETL and ML models.',
    img: 'https://i.pinimg.com/1200x/76/57/ef/7657ef76a127fafd81063d83deb7714e.jpg',
    badges: ['Data', 'ML', 'Streaming'],
  },
  {
    title: 'EdgeOps Platform',
    desc: 'Edge-deployment manager enabling low-latency microservices across global points-of-presence.',
    img: 'https://i.pinimg.com/1200x/94/80/f9/9480f90a265c95ddeb30bdad9b49fdc8.jpg',
    badges: ['K8s', 'Edge', 'Observability'],
  },
]

export function Projects() {
  const [modal, setModal] = useState({ open: false, title: '', body: '' })

  function openModal(title, body) {
    setModal({ open: true, title, body })
  }

  function closeModal() {
    setModal({ open: false, title: '', body: '' })
  }

  return (
    <div className="max-w-7xl mx-auto relative z-10">
      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-bold neon-text drop-shadow-lg">Selected Projects</h2>
        <p className="text-gray-300 mt-4 text-lg max-w-2xl mx-auto leading-relaxed">
          Case studies featuring next-gen architecture, real-time scalability, and AI-driven innovation.
        </p>
      </motion.div>

      {/* PROJECT GRID */}
      <div className="grid md:grid-cols-3 gap-8">
        {[...projects,
          { title: 'Aurora Sync', desc: 'A secure file-sync solution optimized for edge devices and offline-first workflows.', img: 'https://i.pinimg.com/1200x/3c/55/aa/3c55aac6d5c50d35e3f0191776756910.jpg', badges: ['Sync', 'Edge', 'Offline'] },
          { title: 'Beacon Payments', desc: 'PCI-compliant payments platform with fraud prevention and seamless integrations.', img: 'https://i.pinimg.com/1200x/85/e7/43/85e743c89ecb01b1a97086429eabfc63.jpg', badges: ['Payments', 'Security'] },
        ].map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.8 }}
            whileHover={{ scale: 1.03, y: -6 }}
            className="relative group rounded-2xl overflow-hidden card-glass p-5 hover:shadow-[0_0_25px_rgba(15,246,255,0.1)] transition-all"
          >
            {/* Project Image */}
            <div className="relative w-full h-40 overflow-hidden rounded-xl shimmer">
              <img
                src={p.img}
                alt={p.title}
                className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#001322]/80 to-transparent" />
            </div>

            {/* Text Content */}
            <div className="mt-4">
              <h3 className="text-xl font-semibold text-cyan-300">{p.title}</h3>
              <p className="text-gray-400 text-sm mt-2 leading-relaxed">{p.desc}</p>
            </div>

            {/* Badges */}
            <div className="mt-3 flex flex-wrap gap-2">
              {p.badges.map((b) => (
                <span
                  key={b}
                  className="text-xs px-3 py-1 rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-600/20 border border-cyan-400/20 text-cyan-300 backdrop-blur-sm hover:scale-105 transition-transform"
                >
                  {b}
                </span>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="mt-5 flex flex-wrap gap-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={() => openModal(p.title, p.desc)}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-semibold neon-glow hover:brightness-110 transition"
              >
                Read case study
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={() => openModal(p.title + ' — Architecture', 'Architecture details for ' + p.title)}
                className="px-4 py-2 rounded-xl card-glass hover:scale-105 transition"
              >
                View architecture
              </motion.button>
            </div>

            {/* Glow Line */}
            <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          </motion.div>
        ))}
      </div>

      {/* FAQ */}
      <section className="mt-12">
        <h4 className="text-lg font-semibold text-cyan-300">Frequently asked</h4>
        <div className="mt-4 grid md:grid-cols-2 gap-4">
          {[
            { q: 'How long to build an MVP?', a: 'Typically 6-12 weeks depending on scope. We prioritize essential features for fast feedback.' },
            { q: 'Do you work with existing teams?', a: 'Yes, we integrate with in-house teams and provide fractional engineering leadership.' },
          ].map((f) => (
            <div key={f.q} className="p-4 futuristic-card">
              <div className="font-semibold text-cyan-300">{f.q}</div>
              <div className="text-sm text-gray-300 mt-2">{f.a}</div>
            </div>
          ))}
        </div>
      </section>
      {/* MODAL */}
      <AnimatePresence>
        {modal.open && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div onClick={closeModal} className="absolute inset-0 bg-black/70 backdrop-blur-sm cursor-pointer" />
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 max-w-lg w-full card-glass p-8 rounded-2xl border border-cyan-500/10 shadow-xl"
            >
              <div className="flex items-start justify-between">
                <h3 className="text-xl font-semibold text-cyan-300">{modal.title}</h3>
                <button
                  onClick={closeModal}
                  className="text-gray-400 hover:text-cyan-300 transition text-sm font-medium"
                >
                  ✕
                </button>
              </div>
              <p className="text-gray-300 mt-4 leading-relaxed">{modal.body}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FLOATING BACKGROUND ORBS */}
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ repeat: Infinity, duration: 14, ease: 'easeInOut' }}
        className="absolute top-20 right-10 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 12, ease: 'easeInOut' }}
        className="absolute bottom-10 left-10 w-32 h-32 bg-blue-600/10 rounded-full blur-3xl"
      />
    </div>
  )
}
