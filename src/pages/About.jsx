import React from 'react'
import { motion } from 'framer-motion'

export function About() {
  return (
    <div className="max-w-5xl mx-auto relative z-10 py-8 md:py-12 px-4 sm:px-6">
      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-8 md:mb-12"
      >
        <h2 className="text-5xl font-bold neon-text drop-shadow-lg">About Swift Software</h2>
        <p className="text-gray-300 mt-4 text-lg max-w-2xl mx-auto leading-relaxed">
          Founded by engineers with deep infrastructure and product experience, Swift Software is focused on
          building resilient systems with delightful user experiences.  
          We believe in small, cross-functional teams that merge design and engineering for maximum impact.
        </p>
      </motion.div>

      {/* COMPANY TIMELINE */}
  <section className="mt-8 md:mt-12 max-w-4xl mx-auto px-0 sm:px-0">
        <h4 className="text-lg font-semibold text-cyan-300 mb-4">Company timeline</h4>
        <div className="space-y-4 text-sm text-gray-300">
          <div><strong>2021</strong> — Company founded by former platform engineers.</div>
          <div><strong>2022</strong> — Launched first major product and expanded to 10+ customers.</div>
          <div><strong>2024</strong> — Grew engineering team and started offering AI integration services.</div>
        </div>
      </section>

      {/* ADVISORS & TEAM */}
  <section className="mt-10 md:mt-12">
        <h4 className="text-lg font-semibold text-cyan-300 mb-4">Leadership & Advisors</h4>
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { name: 'Ravi Patel', title: 'CEO', img: 'https://i.pinimg.com/1200x/55/7b/6e/557b6e7778cb373917235cac26ab8638.jpg' },
            { name: 'Diane Wu', title: 'CTO', img: 'https://i.pinimg.com/1200x/72/bb/85/72bb8585fb7ef2b7710df3e22f507757.jpg' },
            { name: 'Elena Gomez', title: 'Head of Design', img: 'https://i.pinimg.com/1200x/c4/ac/15/c4ac15867e611ba89098574989c4b894.jpg' },
          ].map((m) => (
            <div key={m.name} className="futuristic-card p-4 text-center">
              <img src={m.img} alt={`${m.name} portrait`} className="w-20 h-20 rounded-full object-cover mx-auto mb-3" />
              <div className="font-semibold text-cyan-300">{m.name}</div>
              <div className="text-sm text-gray-300">{m.title}</div>
            </div>
          ))}
        </div>
      </section>

      {/* MISSION + VALUES */}
  <section className="mt-10 md:mt-12 grid md:grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          whileHover={{ scale: 1.02, y: -4 }}
          className="futuristic-card p-8 rounded-2xl relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-60" />
          <h4 className="text-xl font-semibold text-cyan-300 mb-3">Mission</h4>
          <p className="text-gray-300 leading-relaxed relative z-10">
            Accelerate companies with modern engineering, intuitive product design, and trusted delivery
            practices that scale with your vision.
          </p>
          <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          whileHover={{ scale: 1.02, y: -4 }}
          className="futuristic-card p-8 rounded-2xl relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-tl from-blue-500/5 to-transparent opacity-60" />
          <h4 className="text-xl font-semibold text-cyan-300 mb-3">Values</h4>
          <ul className="text-gray-300 mt-2 space-y-2 relative z-10">
            <li>• Customer-centric innovation</li>
            <li>• Engineering excellence</li>
            <li>• Radical transparency</li>
            <li>• Continuous learning and experimentation</li>
          </ul>
          <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-blue-400/40 to-transparent" />
        </motion.div>
      </section>

      {/* TEAM SNAPSHOT */}
      <motion.section
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1 }}
        className="mt-10 md:mt-12 futuristic-card p-8 rounded-2xl relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-cyan-600/5 to-transparent opacity-60" />
        <h4 className="text-xl font-semibold text-cyan-300 mb-3 relative z-10">Team Snapshot</h4>
        <p className="text-gray-300 relative z-10 leading-relaxed max-w-2xl">
          Our distributed team blends software engineers, designers, and product managers across backend,
          frontend, cloud, and AI disciplines.  
          We push the boundaries of what’s possible with creativity, precision, and collaboration.
        </p>

        {/* Animated team orbs */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 relative z-10">
          {['Backend', 'Frontend', 'Cloud', 'AI/ML'].map((role, i) => (
            <motion.div
              key={role}
              whileHover={{ scale: 1.06, rotate: 1 }}
              className="p-4 rounded-xl bg-gradient-to-br from-cyan-400/10 to-blue-500/10 border border-cyan-500/20 text-center text-sm text-gray-200 backdrop-blur-sm"
            >
              <div className="font-semibold text-cyan-300">{role}</div>
            </motion.div>
          ))}
        </div>

        {/* Neon grid line accent */}
        <div className="absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />
      </motion.section>

      {/* FLOATING BACKGROUND LIGHTS */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 16, ease: 'easeInOut' }}
        className="absolute -top-10 left-1/3 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 12, ease: 'easeInOut' }}
        className="absolute bottom-0 right-1/4 w-48 h-48 bg-blue-600/10 rounded-full blur-3xl"
      />
    </div>
  )
}
