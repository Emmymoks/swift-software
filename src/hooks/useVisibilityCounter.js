import { useState, useEffect } from 'react'

// Observes an element and returns { inView, count }
// count increments each time the element becomes visible (entering viewport)
export function useVisibilityCounter(ref, options = { threshold: 0.35 }){
  const [inView, setInView] = useState(false)
  const [count, setCount] = useState(0)

  useEffect(()=>{
    if(!ref || !ref.current) return
    const node = ref.current
    const obs = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{
        if(e.isIntersecting){
          setInView(true)
          setCount(c=>c+1)
        } else {
          setInView(false)
        }
      })
    }, options)
    obs.observe(node)
    return ()=> obs.disconnect()
  }, [ref.current])

  return { inView, count }
}
