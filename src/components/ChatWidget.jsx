import React, { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// Lightweight local fallback replies. Only attempt network calls when a runtime key is present.
function simpleReply(input) {
  const q = input.trim().toLowerCase()
  if (!q) return "Hi, ask me anything about Swift Software, our services, or how we build products."
  if (q.includes('pricing') || q.includes('cost')) return 'Pricing depends on scope. We typically start with a discovery call to estimate.'
  if (q.includes('tech') || q.includes('stack')) return 'We commonly use React, Node.js, and cloud providers like AWS/GCP/Azure.'
  if (q.includes('ai') || q.includes('ml')) return 'We integrate ML models and build data pipelines to serve production workloads.'
  if (q.includes('projects') || q.includes('work')) return 'See our Projects page for case studies and outcomes.'
  if (q.includes('hire') || q.includes('team')) return 'We staff small cross-functional teams: engineers, designers, and product leads.'
  return "I can help with high-level questions. For proposals, please use the Contact page or provide an API key to enable richer AI responses."
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    { id: 1, from: 'bot', text: 'Hi, I am Swift Assist. Ask me about services, projects, or technical choices.' },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const listRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    if (open && inputRef.current) inputRef.current.focus()
  }, [open])

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    const el = listRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [messages, open])

  async function sendMessage(text) {
    const trimmed = (text || '').trim()
    if (!trimmed) return
    const id = Date.now()
    setMessages((m) => [...m, { id, from: 'user', text: trimmed }])
    setInput('')
    setLoading(true)

    // Local fallback reply
    let reply = simpleReply(trimmed)

    // Optional remote call if runtime key is present
    try {
      if (typeof window !== 'undefined' && window.__OPENAI_API_KEY) {
        const key = window.__OPENAI_API_KEY
        const res = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
          body: JSON.stringify({ model: 'gpt-3.5-turbo', messages: [{ role: 'user', content: trimmed }], max_tokens: 250 }),
        })
        if (res.ok) {
          const json = await res.json()
          const txt = json?.choices?.[0]?.message?.content
          if (txt) reply = txt
        }
      }
    } catch (e) {
      // fallback to local reply on any error
      // eslint-disable-next-line no-console
      console.warn('ChatWidget remote call failed', e)
    }

    setMessages((m) => [...m, { id: id + 1, from: 'bot', text: reply }])
    setLoading(false)
  }

  return (
    <div>
      {/* Floating button */}
      <div className="fixed bottom-6 right-6 z-[9999]"> 
        <AnimatePresence>
          {open ? (
            <motion.button
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="w-14 h-14 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 shadow-lg flex items-center justify-center text-black font-semibold"
            >
              ✕
            </motion.button>
          ) : (
            <motion.button
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={() => setOpen(true)}
              aria-label="Open chat"
              className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 shadow-2xl flex items-center justify-center text-white font-semibold"
            >
              AI
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.aside
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.15 }}
            className="fixed bottom-24 right-6 z-[9999] w-80 max-w-[92vw] bg-[#07101a]/95 border border-cyan-400/10 backdrop-blur-lg rounded-2xl overflow-hidden"
            role="dialog"
            aria-label="AI chat"
          >
            <div className="p-3 border-b border-white/5 flex items-center justify-between">
              <div className="font-semibold text-cyan-300">Swift Assist</div>
              <div className="text-xs text-gray-400">Local helper</div>
            </div>

            <div ref={listRef} className="h-56 overflow-auto p-3 space-y-3 text-sm">
              {messages.map((m) => (
                <div key={m.id} className={`flex ${m.from === 'bot' ? 'justify-start' : 'justify-end'}`}>
                  <div className={`px-3 py-2 rounded-xl max-w-[82%] ${m.from === 'bot' ? 'bg-gray-900 text-gray-200' : 'bg-cyan-300 text-black'}`}>
                    {m.text}
                  </div>
                </div>
              ))}
              {loading && <div className="text-xs text-gray-400">Swift Assist typing…</div>}
            </div>

            <div className="p-3 border-t border-white/5 bg-gradient-to-t from-transparent to-black/20">
              <form
                onSubmit={(e) => {
                  e.preventDefault(); sendMessage(input)
                }}
                className="flex gap-2"
              >
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask a question..."
                  className="flex-1 px-3 py-2 rounded-xl bg-[#081221] text-sm placeholder:text-gray-400"
                />
                <button type="submit" className="px-3 py-2 rounded-xl bg-cyan-400 text-black font-semibold">Send</button>
              </form>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  )
}
