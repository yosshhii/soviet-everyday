import { useState } from 'react'
import Reveal from './Reveal'

const POSTERS = [
  {
    img: '/poster-kolhoz.jpg', alt: 'Плакат: иди в колхоз', tag: 'В колхоз',
    title: '«Иди в колхоз!»',
    text: 'Плакаты времён коллективизации звали крестьян объединяться в колхозы. Государство обещало технику и лучшую жизнь, а на деле деревня переживала тяжёлый перелом.',
    year: '1930-е годы',
  },
  {
    img: '/poster-neboltai.jpg', alt: 'Плакат: не болтай', tag: '«Не болтай!»',
    title: '«Не болтай!»',
    text: 'Знаменитый плакат призывал к бдительности: лишнее слово может навредить. Он отражал атмосферу подозрительности, в которой жила страна.',
    year: '1941 год',
  },
  {
    img: '/poster-night.jpg', alt: 'Плакат: ночь работе не помеха', tag: 'Труд',
    title: 'Труд превыше всего',
    text: 'Производственные плакаты прославляли ударный труд и перевыполнение плана. Работа подавалась как главный смысл и долг каждого советского человека.',
    year: '1960–70-е годы',
  },
  {
    img: '/poster-gerb-building.jpg', alt: 'Герб СССР на здании', tag: 'Символы',
    title: 'Символы повсюду',
    text: 'Серп и молот, красная звезда, герб с колосьями встречались везде — на зданиях, деньгах, значках и тетрадях. Государственная символика была частью пейзажа.',
    year: 'весь советский период',
  },
]

export default function Ideology() {
  const [flipped, setFlipped] = useState(new Set())
  const toggle = (i) => setFlipped(prev => {
    const next = new Set(prev)
    next.has(i) ? next.delete(i) : next.add(i)
    return next
  })

  return (
    <section className="section dark" id="ideology">
      <div className="wrap">
        <Reveal className="section-head">
          <div className="idx">06 — агитация</div>
          <div className="kicker">Идеология в быту</div>
          <h2>Плакат вместо рекламы</h2>
          <p className="lede">Стены, заборы и витрины занимала не реклама, а агитация. Плакат учил, призывал и предостерегал. Нажмите на карточку, чтобы прочитать, о чём говорил каждый из них.</p>
        </Reveal>

        <Reveal delay={1} className="posters">
          {POSTERS.map((p, i) => (
            <div key={i} className={`flip${flipped.has(i) ? ' flipped' : ''}`} onClick={() => toggle(i)}>
              <div className="flip-inner">
                <div className="flip-face flip-front">
                  <img src={p.img} alt={p.alt} />
                  <div className="tag">{p.tag} <span className="turn">перевернуть ↻</span></div>
                </div>
                <div className="flip-face flip-back">
                  <h4>{p.title}</h4>
                  <p>{p.text}</p>
                  <div className="yr">{p.year}</div>
                </div>
              </div>
            </div>
          ))}
        </Reveal>

        <Reveal delay={2} style={{ marginTop: 80 }}>
          <p className="pull">
            <span className="q">«</span>Газеты, радио и плакат говорили одним голосом —<br />и этот голос был слышен в каждом доме<span className="q">»</span>
            <span className="by">Печать «За коммунизм» и программа «Время» создавали общий ритм жизни страны</span>
          </p>
        </Reveal>
      </div>
    </section>
  )
}
