import React, { useState, useEffect } from 'react'
import { Routes, Route, Link, NavLink } from 'react-router-dom'
import { Home } from './pages/Home'
import { Services } from './pages/Services'
import { Projects } from './pages/Projects'
import { About } from './pages/About'
import { Contact } from './pages/Contact'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import ChatWidget from './components/ChatWidget'

function App() {
  const [open, setOpen] = useState(false)
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // close on Escape
  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // framer-motion variants for staggered nav items
  const menuVariants = {
    open: { opacity: 1, y: 0, transition: { staggerChildren: 0.08, delayChildren: 0.06 } },
    closed: { opacity: 0, y: -6 },
  }
  const linkVariants = {
    open: { opacity: 1, y: 0, transition: { duration: 0.28, ease: 'easeOut' } },
    closed: { opacity: 0, y: -10, transition: { duration: 0.18 } },
  }

  return (
    <div className="min-h-screen flex flex-col text-white">
      {/* --- NEW FUTURISTIC DIGITAL BACKGROUND --- */}
      <div className="site-bg" aria-hidden>
        {/* Falling data ribbons (matrix-like) */}
        <div className="site-bg__ribbons" />

        {/* Hex/circuit subtle overlay (SVG pattern) */}
        <div className="site-bg__circuit" />

        {/* Horizontal scanline sweep */}
        <div className="site-bg__scanlines" />

        {/* Floating orbs / soft glows for depth */}
        <div className="site-bg__glow site-bg__glow--1" />
        <div className="site-bg__glow site-bg__glow--2" />

        {/* Tiny drifting particles */}
        <div className="site-bg__particles" />

        {/* faint gridlines for structure */}
        <div className="site-bg__gridlines" />
      </div>

      {/* --- NAVBAR --- */}
      <motion.nav
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-4 left-4 right-4 z-50 rounded-2xl p-4 flex items-center justify-between backdrop-blur-lg
          ${scrollY > 30 ? 'bg-[#050b19]/80 shadow-lg' : 'bg-transparent'}
        `}
      >
        <Link to="/" className="flex items-center gap-3">
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ repeat: Infinity, duration: 20, ease: 'linear' }}
            className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center shadow-lg"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M3 12h18" stroke="#001217" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M12 3v18" stroke="#001217" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.div>
          <div>
            <div className="text-white font-semibold tracking-wide">Swift Software</div>
            <div className="text-xs text-cyan-300 -mt-1">Innovating the Future</div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {['Home', 'Services', 'Projects', 'About', 'Contact'].map((label) => (
            <NavLink
              key={label}
              to={label === 'Home' ? '/' : `/${label.toLowerCase()}`}
              className={({ isActive }) =>
                isActive
                  ? 'text-cyan-400 font-semibold border-b border-cyan-400 pb-1 transition-all'
                  : 'text-gray-300 hover:text-white transition-colors'
              }
            >
              {label}
            </NavLink>
          ))}
        </div>

        {/* Mobile Menu Button (toggles) */}
        <div className="md:hidden">
          <button
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="p-2 rounded-md bg-white/10 hover:bg-white/20 flex items-center justify-center"
          >
            {/* crossfade icons for futuristic feel */}
            <motion.span initial={false} animate={{ opacity: open ? 0 : 1, scale: open ? 0.9 : 1 }} transition={{ duration: 0.18 }}>
              <Menu />
            </motion.span>
            <motion.span initial={false} animate={{ opacity: open ? 1 : 0, scale: open ? 1 : 0.9 }} transition={{ duration: 0.18 }} className="absolute">
              <X />
            </motion.span>
          </button>
        </div>
      </motion.nav>

      {/* --- MOBILE NAV OVERLAY --- */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-40 bg-[#050b19]/95 backdrop-blur-2xl flex items-center justify-center"
          >
            <motion.nav initial="closed" animate="open" exit="closed" variants={menuVariants} className="flex flex-col items-center gap-6">
              {['Home', 'Services', 'Projects', 'About', 'Contact'].map((label) => (
                <motion.div key={label} variants={linkVariants} className="w-full flex justify-center">
                  <NavLink
                    to={label === 'Home' ? '/' : `/${label.toLowerCase()}`}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `${isActive ? 'text-cyan-400 font-semibold' : 'text-gray-200 hover:text-cyan-300'} text-2xl md:text-3xl px-6 py-2 rounded-lg text-center block`
                    }
                  >
                    {label}
                  </NavLink>
                </motion.div>
              ))}
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- MAIN CONTENT --- */}
      <motion.main
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex-1 pt-36 px-6 md:px-12 pb-12 relative z-10"
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </motion.main>

      {/* --- FOOTER --- */}
      <footer className="relative z-10 text-center py-6 text-gray-400 text-sm border-t border-white/5">
        © {new Date().getFullYear()} Swift Software.
      </footer>

      {/* Chat widget mounted globally so it floats above all pages */}
      <ChatWidget />
    </div>
  )
}

export default App
