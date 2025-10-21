import React, { useState } from 'react'
import { motion } from 'framer-motion'

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)
  const [errors, setErrors] = useState({})

  function submit(e) {
    e.preventDefault()
    // Basic client-side validation
    const errs = {}
    if(!form.name) errs.name = 'Name is required'
    if(!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Valid email required'
    if(!form.message) errs.message = 'Message required'
    setErrors(errs)
    if(Object.keys(errs).length) return

    // Placeholder: integrate with backend/email API in production
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <div className="max-w-3xl mx-auto relative z-10">
      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-5xl font-bold neon-text drop-shadow-lg">Contact</h2>
        <p className="text-gray-300 mt-3 text-lg">
          Tell us about your project. We’ll respond within <span className="text-cyan-400 font-medium">1 business day.</span>
        </p>
      </motion.div>

      {/* FORM */}
      <motion.form
        onSubmit={submit}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="mt-8 futuristic-card p-8 rounded-2xl relative overflow-hidden backdrop-blur-md"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-600/5 to-transparent opacity-70 pointer-events-none" />

        <div className="space-y-6 relative z-10">
          {/* Name */}
          <div>
            <label className="block text-sm text-gray-200 mb-2">Name</label>
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full p-3 rounded-md bg-transparent border border-white/10 focus:border-cyan-400 outline-none transition placeholder-gray-500 text-gray-100 focus:ring-2 focus:ring-cyan-500/40"
              placeholder="Your name"
            />
            {errors.name && <div className="text-xs text-rose-400 mt-1">{errors.name}</div>}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm text-gray-200 mb-2">Email</label>
            <input
              required
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full p-3 rounded-md bg-transparent border border-white/10 focus:border-cyan-400 outline-none transition placeholder-gray-500 text-gray-100 focus:ring-2 focus:ring-cyan-500/40"
              placeholder="you@example.com"
            />
            {errors.email && <div className="text-xs text-rose-400 mt-1">{errors.email}</div>}
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm text-gray-200 mb-2">Phone (optional)</label>
            <input
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full p-3 rounded-md bg-transparent border border-white/10 focus:border-cyan-400 outline-none transition placeholder-gray-500 text-gray-100 focus:ring-2 focus:ring-cyan-500/40"
              placeholder="+1 555 555 5555"
            />
          </div>

          {/* Subject */}
          <div>
            <label className="block text-sm text-gray-200 mb-2">Subject</label>
            <input
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              className="w-full p-3 rounded-md bg-transparent border border-white/10 focus:border-cyan-400 outline-none transition placeholder-gray-500 text-gray-100 focus:ring-2 focus:ring-cyan-500/40"
              placeholder="Project inquiry, partnership, etc."
            />
          </div>

          {/* Message */}
          <div>
            <label className="block text-sm text-gray-200 mb-2">Message</label>
            <textarea
              required
              rows="6"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full p-3 rounded-md bg-transparent border border-white/10 focus:border-cyan-400 outline-none transition placeholder-gray-500 text-gray-100 focus:ring-2 focus:ring-cyan-500/40"
              placeholder="Describe your project..."
            />
            {errors.message && <div className="text-xs text-rose-400 mt-1">{errors.message}</div>}
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="px-6 py-3 rounded-md bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-semibold neon-glow transition-all"
              type="submit"
            >
              Send Message
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                setForm({ name: '', email: '', message: '' })
                setSent(false)
              }}
              className="px-6 py-3 rounded-md card-glass text-gray-200"
            >
              Reset
            </motion.button>
          </div>

          {/* Sent confirmation */}
          {sent && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-6 text-sm text-cyan-300 font-medium bg-cyan-500/10 border border-cyan-400/20 rounded-md p-3 backdrop-blur-sm"
            >
              ✅ Message sent! our team will reach out shortly.
            </motion.div>
          )}
        </div>

        {/* Neon accent line */}
        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />
      </motion.form>

      {/* Floating ambient orbs */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 14, ease: 'easeInOut' }}
        className="absolute -top-10 left-1/3 w-60 h-60 bg-cyan-500/10 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 10, ease: 'easeInOut' }}
        className="absolute bottom-0 right-1/4 w-48 h-48 bg-blue-600/10 rounded-full blur-3xl"
      />
    </div>
  )
}
