import { useRef, useEffect } from 'react'

export default function ProgressBar() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    const onScroll = () => {
      const h = document.documentElement
      el.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + '%'
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return <div id="progress" ref={ref} />
}
