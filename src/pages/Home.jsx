import React, { useEffect, useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { useVisibilityCounter } from '../hooks/useVisibilityCounter'

const data = [
  { name: 'Q1', value: 30 },
  { name: 'Q2', value: 55 },
  { name: 'Q3', value: 78 },
  { name: 'Q4', value: 110 },
]

export function Home() {
  // Typing animation for the hero title
  function TypeInText({ text, speed = 60 }) {
    const [out, setOut] = useState('')
    useEffect(() => {
      let i = 0
      const t = setInterval(() => {
        setOut(text.slice(0, i + 1))
        i++
        if (i >= text.length) clearInterval(t)
      }, speed)
      return () => clearInterval(t)
    }, [text, speed])
    return <span className="tryscript">{out}</span>
  }

  const analyticsRef = useRef(null)
  const { inView: analyticsInView, count: analyticsCount } = useVisibilityCounter(analyticsRef, {threshold:0.35})

  return (
    <div className="max-w-7xl mx-auto relative z-10">
      {/* HERO SECTION */}
      <section className="grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-2xl md:text-3xl font-bold leading-tight neon-text drop-shadow-lg">
            <TypeInText text={'We build future-ready software'} speed={45} />
          </h1>
          <p className="mt-5 text-gray-300 max-w-xl text-lg leading-relaxed">
            At <span className="text-cyan-400 font-semibold">Swift Software</span>, we craft intelligent,
            scalable, and visually stunning digital products. Merging <span className="text-blue-400">cutting-edge
            technology</span> with elegant designs, we shape the software of tomorrow.
          </p>

          <div className="mt-8 flex flex-wrap gap-5">
            <Link
              to="/projects"
              className="btn-ghost neon-glow hover:translate-y-[-3px] transition-transform"
            >
              Our Work
            </Link>
            <Link
              to="/contact"
              className="btn-primary neon-glow hover:scale-105 transition-transform"
            >
              Get in Touch
            </Link>
          </div>

          <motion.div
            className="mt-10 grid grid-cols-2 gap-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 1 }}
          >
            <div className="futuristic-card p-5 text-center hover:scale-105 transition-transform">
              <div className="text-sm text-gray-400">Expertise</div>
              <div className="font-semibold text-cyan-300 mt-2">Cloud-native Apps</div>
            </div>
            <div className="futuristic-card p-5 text-center hover:scale-105 transition-transform">
              <div className="text-sm text-gray-400">Speed</div>
              <div className="font-semibold text-cyan-300 mt-2">MVP to Production</div>
            </div>
          </motion.div>
        </motion.div>

        {/* RIGHT - Image and Floating Tech Cards */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
            className="w-full h-80 md:h-96 rounded-2xl overflow-hidden futuristic-card p-3 relative shimmer"
          >
            <img
              src="https://i.pinimg.com/1200x/c8/86/35/c88635788a2f0e4bc4073656742c00f6.jpg"
              alt="software development"
              className="w-full h-full object-cover rounded-xl opacity-90 hover:opacity-100 transition"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#000a1a]/70 to-transparent rounded-xl" />
          </motion.div>

          <div className="mt-5 grid grid-cols-3 gap-4">
            {[
              { title: 'Tech', desc: 'React, Node, AWS' },
              { title: 'Focus', desc: 'Scalability' },
              { title: 'Outcome', desc: 'Fast Delivery' },
            ].map((card, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                className="futuristic-card p-4 text-center text-xs"
              >
                <div className="font-semibold text-cyan-300">{card.title}</div>
                <div className="text-gray-400 mt-1">{card.desc}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* SERVICES SECTION */}
      <section className="mt-20 grid md:grid-cols-3 gap-8">
        {[
          {
            title: 'Full-stack Development',
            desc: 'From intuitive frontends to resilient backends. We engineer seamless experiences.',
          },
          {
            title: 'Cloud & DevOps',
            desc: 'Cloud-first architecture, CI/CD automation, and hyper-scalable deployments.',
          },
          {
            title: 'AI & Data Intelligence',
            desc: 'Harnessing AI, data pipelines, and ML workflows to create adaptive software.',
          },
        ].map((service, i) => (
          <motion.div
            key={i}
            className="futuristic-card p-6 rounded-2xl relative overflow-hidden group"
            whileHover={{ scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 200 }}
          >
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-r from-cyan-500/10 to-blue-600/10" />
            <h3 className="font-semibold text-xl text-cyan-300 relative z-10">
              {service.title}
            </h3>
            <p className="text-gray-400 mt-2 text-sm relative z-10">
              {service.desc}
            </p>
          </motion.div>
        ))}
      </section>

      {/* ANALYTICS / CHART SECTION */}
      <motion.section
        ref={analyticsRef}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="mt-20 futuristic-card p-8 rounded-2xl backdrop-blur-lg"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="text-sm text-gray-400 uppercase tracking-wide">Business Impact</div>
            <h3 className="text-2xl font-semibold text-cyan-300">Growth: Year-on-Year</h3>
            <p className="text-gray-400 text-sm mt-2">Continuous growth fueled by innovation, precision, and client trust.</p>

            {/* animated growth number (starts when in view) */}
            <div className="mt-4 flex items-baseline gap-3">
              <GrowthCount start={analyticsInView} trigger={analyticsCount} target={data[data.length - 1].value} />
              <div className="text-sm text-gray-400">vs previous year</div>
            </div>
          </div>

          <div style={{ width: 260, height: 140 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <XAxis dataKey="name" stroke="#0ff6ff" />
                <YAxis stroke="#0ff6ff" />
                <Tooltip
                  contentStyle={{
                    background: '#081121',
                    border: '1px solid rgba(0,255,255,0.2)',
                    borderRadius: '10px',
                  }}
                  labelStyle={{ color: '#00ffff' }}
                />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#00f6ff"
                  strokeWidth={3}
                  dot={{ r: 5, stroke: '#fff', strokeWidth: 1 }}
                  isAnimationActive={analyticsInView}
                  animationDuration={1400}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </motion.section>

      {/* TESTIMONIALS */}
      <section className="mt-12">
        <h3 className="text-xl font-semibold text-cyan-300">What clients say</h3>
        <div className="mt-6 grid md:grid-cols-3 gap-6">
          {[
            { name: 'Ava Johnson', role: 'CTO, BrightCo', text: 'Swift Software rebuilt our analytics stack, reduced latency by 70% and improved reliability.' },
            { name: 'Marcus Lee', role: 'Product Lead, Nova', text: 'They shipped a polished MVP in 6 weeks. Solid communication and forward-thinking architecture.' },
            { name: 'Priya Singh', role: 'Head of Data, Evoke', text: 'Their team integrated ML workflows perfectly into our pipeline and made it production-ready.' },
          ].map((t) => (
            <motion.div key={t.name} className="futuristic-card p-5" whileHover={{ y: -4 }}>
              <div className="text-gray-300 text-sm">“{t.text}”</div>
              <div className="mt-4 font-semibold text-cyan-300">{t.name}</div>
              <div className="text-xs text-gray-400">{t.role}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="mt-12 rounded-2xl p-6 futuristic-card flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <div className="text-sm text-gray-400 uppercase">Ready to build?</div>
          <div className="text-xl font-semibold text-cyan-300">Let’s design your next product faster.</div>
        </div>
        <div className="flex gap-3">
          <Link to="/contact" className="btn-primary neon-glow">Start a project</Link>
          <Link to="/projects" className="btn-ghost">View case studies</Link>
        </div>
      </section>
    </div>
  )
}

function GrowthCount({ start=false, trigger=0, target = 100, duration = 1200 }){
  const [value, setValue] = useState(0)
  const rafRef = useRef(null)

  useEffect(()=>{
    if(!start) { setValue(0); return }
    let startTime = performance.now()
    function anim(now){
      const t = Math.min(1, (now - startTime)/duration)
      setValue(Math.round(t * target))
      if(t < 1) rafRef.current = requestAnimationFrame(anim)
    }
    // start fresh on each trigger change
    if(rafRef.current) cancelAnimationFrame(rafRef.current)
    rafRef.current = requestAnimationFrame(anim)
    return ()=>{ if(rafRef.current) cancelAnimationFrame(rafRef.current)}
  },[start, trigger, target, duration])

  return <div className="text-3xl font-bold text-cyan-300">{value}%</div>
}
