import { useState, useEffect } from 'react'
import Reveal from './Reveal'

const ITEMS = [
  { src: '/city-tram-highrise.jpg',   alt: 'Трамвай и высотки',      caption: 'Трамвай у новых высотных домов',          gcap: 'Город · трамвай'     },
  { src: '/pioneer-buglers.jpg',      alt: 'Пионеры-горнисты',       caption: 'Пионеры-горнисты на параде',              gcap: 'Пионеры · горн'      },
  { src: '/food-icecream.jpg',        alt: 'Мороженое',              caption: 'Продавщицы мороженого на улице',          gcap: 'Еда · мороженое'     },
  { src: '/child-kindergarten.jpg',   alt: 'Детский сад',            caption: 'Детский сад: занятие с детьми',           gcap: 'Детство · сад'       },
  { src: '/city-blossom.jpg',         alt: 'Весна в городе',         caption: 'Цветущие деревья на городской улице',     gcap: 'Город · весна'       },
  { src: '/pioneer-camp.jpg',         alt: 'Пионерлагерь',           caption: 'Пионерский лагерь летом',                 gcap: 'Пионеры · лагерь'    },
  { src: '/press-newspaper.jpg',      alt: 'Советская газета',       caption: 'Газета «За коммунизм»',                   gcap: 'Печать · газета'     },
  { src: '/poster-gerb-building.jpg', alt: 'Герб на здании',         caption: 'Герб СССР на фасаде здания',              gcap: 'Символы · герб'      },
  { src: '/city-mir-trud-may.jpg',    alt: 'Мир труд май',           caption: 'Праздничная улица «Мир. Труд. Май»',      gcap: 'Праздник · 1 Мая'   },
]

export default function Gallery() {
  const [lbIndex, setLbIndex] = useState(null)
  const isOpen = lbIndex !== null

  const prev = () => setLbIndex(i => (i - 1 + ITEMS.length) % ITEMS.length)
  const next = () => setLbIndex(i => (i + 1) % ITEMS.length)
  const close = () => setLbIndex(null)

  useEffect(() => {
    const handler = (e) => {
      if (!isOpen) return
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [isOpen])

  return (
    <>
      <section className="section alt" id="gallery">
        <div className="wrap">
          <Reveal className="section-head">
            <div className="idx">08 — архив</div>
            <div className="kicker">Фотогалерея</div>
            <h2>Листая семейный альбом</h2>
            <p className="lede">Несколько кадров эпохи. Нажмите на любой снимок, чтобы рассмотреть его крупнее, — листайте стрелками ← →.</p>
          </Reveal>
          <Reveal delay={1} className="gallery">
            {ITEMS.map((item, i) => (
              <figure key={i} onClick={() => setLbIndex(i)}>
                <img src={item.src} alt={item.alt} />
                <div className="gcap">{item.gcap}</div>
              </figure>
            ))}
          </Reveal>
        </div>
      </section>

      <div id="lightbox" className={isOpen ? 'open' : ''} onClick={(e) => { if (e.target.id === 'lightbox') close() }}>
        <span className="lb-close" onClick={close}>×</span>
        <span className="lb-nav lb-prev" onClick={(e) => { e.stopPropagation(); prev() }}>‹</span>
        {isOpen && <img src={ITEMS[lbIndex].src} alt={ITEMS[lbIndex].alt} />}
        <span className="lb-nav lb-next" onClick={(e) => { e.stopPropagation(); next() }}>›</span>
        <div className="lb-cap">{isOpen ? ITEMS[lbIndex].caption : ''}</div>
      </div>
    </>
  )
}
