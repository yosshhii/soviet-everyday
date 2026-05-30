import { useRef, useEffect } from 'react'

export default function Reveal({ as: Tag = 'div', children, delay, className = '', style }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('in')
          observer.unobserve(el)
        }
      },
      { threshold: 0.14 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  const cls = ['reveal', delay != null && `d${delay}`, className].filter(Boolean).join(' ')
  return <Tag ref={ref} className={cls} style={style}>{children}</Tag>
}
