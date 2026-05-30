import { useRef, useEffect } from 'react'
import Reveal from './Reveal'

function Counter({ count, suffix = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      const target = parseFloat(count)
      const dec = target % 1 !== 0 ? 1 : 0
      const dur = 1500
      let start = null
      const step = (ts) => {
        if (!start) start = ts
        const p = Math.min((ts - start) / dur, 1)
        const val = target * (1 - Math.pow(1 - p, 3))
        el.textContent = (dec ? val.toFixed(1) : Math.round(val).toLocaleString('ru-RU')) + suffix
        if (p < 1) requestAnimationFrame(step)
      }
      requestAnimationFrame(step)
      observer.unobserve(el)
    }, { threshold: 0.5 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [count, suffix])
  return <span ref={ref}>0</span>
}

export default function Home() {
  return (
    <section className="section alt" id="home">
      <div className="wrap">
        <Reveal className="section-head">
          <div className="idx">03 — дом</div>
          <div className="kicker">Жильё и домашний быт</div>
          <h2>Своя квартира — большое счастье</h2>
          <p className="lede">От коммуналки к отдельной «хрущёвке», от примуса к холодильнику «ЗИЛ». Дом был маленьким миром, где каждая вещь добывалась с трудом и потому ценилась.</p>
        </Reveal>

        <Reveal delay={1} className="split reverse">
          <div className="split-media">
            <figure className="photo r">
              <img src="/home-interior.jpg" alt="Интерьер советской квартиры с ковром и телефоном" />
              <figcaption>Гостиная семьи в 1970-е годы</figcaption>
            </figure>
          </div>
          <div className="split-text">
            <h3>Ковёр, стенка и хрусталь</h3>
            <div className="prose">
              <p>Типичная квартира легко узнаётся по нескольким деталям. <strong>Ковёр на стене</strong> — украшение, утеплитель и звукоизоляция сразу. <strong>«Стенка»</strong> — большой набор шкафов, где за стеклом хранили хрусталь и книги «для красоты».</p>
              <p>Телефон был редкостью и часто стоял на отдельной салфетке как ценность. Кухня размером в пять-шесть метров служила и столовой, и главным местом для душевных разговоров.</p>
              <p>Вещи берегли и чинили: <strong>выбросить исправное было немыслимо</strong>. Многое передавали «по наследству» и доставали через знакомых.</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={2} className="stats" style={{ marginTop: 70 }}>
          <div className="stat">
            <div className="num"><Counter count={5} /> м²</div>
            <div className="lbl">типичная площадь кухни в «хрущёвке»</div>
          </div>
          <div className="stat">
            <div className="num"><Counter count={2.5} /></div>
            <div className="lbl">человека в среднем на комнату</div>
          </div>
          <div className="stat">
            <div className="num"><Counter count={54} /></div>
            <div className="lbl">копеек стоил батон белого хлеба</div>
          </div>
          <div className="stat">
            <div className="num"><Counter count={1} /> канал</div>
            <div className="lbl">а позже два — вот и весь выбор ТВ</div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
