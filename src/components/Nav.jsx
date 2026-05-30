import { useRef, useEffect } from 'react'
import Star from './Star'

const LINKS = [
  ['#intro', 'Введение'],
  ['#epoch', 'Десятилетия'],
  ['#city', 'Город'],
  ['#home', 'Дом'],
  ['#food', 'Магазины'],
  ['#childhood', 'Детство'],
  ['#ideology', 'Плакаты'],
  ['#holidays', 'Праздники'],
  ['#gallery', 'Галерея'],
  ['#quiz', 'Викторина'],
]

export default function Nav() {
  const navRef = useRef(null)
  useEffect(() => {
    const nav = navRef.current
    const anchors = [...nav.querySelectorAll('a')]
    const sections = anchors.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean)

    const onScroll = () => {
      const top = document.documentElement.scrollTop
      nav.classList.toggle('solid', top > 80)
      if (top < 300) anchors.forEach(a => a.classList.remove('active'))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const id = '#' + e.target.id
          anchors.forEach(a => a.classList.toggle('active', a.getAttribute('href') === id))
        }
      })
    }, { rootMargin: '-45% 0px -50% 0px' })
    sections.forEach(s => io.observe(s))

    return () => { window.removeEventListener('scroll', onScroll); io.disconnect() }
  }, [])

  return (
    <nav id="nav" ref={navRef}>
      <div className="nav-brand"><Star size="16px" /> Советская повседневность</div>
      <ul className="nav-links">
        {LINKS.map(([href, label]) => (
          <li key={href}><a href={href}>{label}</a></li>
        ))}
      </ul>
    </nav>
  )
}
