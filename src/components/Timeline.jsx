import { useState } from 'react'
import Reveal from './Reveal'

const EPOCHS = [
  {
    id: 't30', label: '1930-е', year: '30-е',
    title: 'Индустриализация и коммуналки',
    img: '/poster-kolhoz.jpg', alt: 'Агитационный плакат призывает идти в колхоз',
    caption: 'Агитплакат: «Иди, товарищ, к нам в колхоз!»',
    body: [
      'Страна строит заводы и переезжает в города. Жильё — это <strong>коммунальные квартиры</strong>: одна кухня и один коридор на несколько семей. Карточная система, очереди, агитплакаты на каждом углу.',
      'Повседневность подчинена лозунгу: работать больше, жить скромнее, верить в светлое будущее.',
    ],
  },
  {
    id: 't50', label: '1950-е', year: '50-е',
    title: 'Послевоенное восстановление',
    img: '/city-tverskaya.jpg', alt: 'Центральная улица советского города 1950-х',
    caption: 'Центральная улица большого города',
    body: [
      'Города отстраиваются заново, появляются парадные «сталинские» дома и широкие проспекты. Жизнь постепенно налаживается, в магазинах — больше товаров.',
      'Это время <strong>надежды и порядка</strong>: чистые улицы, духовые оркестры в парках, первые телевизоры в избранных семьях.',
    ],
  },
  {
    id: 't60', label: '1960-е', year: '60-е',
    title: 'Оттепель и «хрущёвки»',
    img: '/city-tram-highrise.jpg', alt: 'Трамвай и новые высотные дома',
    caption: 'Новые кварталы и трамвайные линии',
    body: [
      'Главное событие быта — <strong>отдельная квартира</strong>. Миллионы семей переезжают из коммуналок в новые пятиэтажки. Пусть маленькие, зато свои.',
      'Космос, кино, бардовская песня, транзисторные приёмники. Молодёжь мечтает, спорит и верит в будущее.',
    ],
  },
  {
    id: 't70', label: '1970-е', year: '70-е',
    title: '«Застой» и уютный быт',
    img: '/home-interior.jpg', alt: 'Типичный интерьер советской квартиры 1970-х',
    caption: 'Типичная гостиная: ковёр, торшер, телефон',
    body: [
      'Эпоха стабильности и <strong>дефицита</strong>. Главные ценности — стенка с хрусталём, ковёр на стене, цветной телевизор и дача. Достать что-то «по блату» — обычное дело.',
      'Жизнь спокойная и предсказуемая: работа, очереди, программа «Время» в девять вечера.',
    ],
  },
  {
    id: 't80', label: '1980-е', year: '80-е',
    title: 'Олимпиада, перестройка, перемены',
    img: '/holiday-mishka.jpg', alt: 'Олимпийский Мишка — талисман Игр 1980 года',
    caption: 'Олимпийский Мишка — символ Игр-80',
    body: [
      'В 1980-м Москва принимает <strong>Олимпиаду</strong>, и вся страна провожает в небо Мишку. Во второй половине десятилетия начинается перестройка — гласность, кооперативы, новые надежды и тревоги.',
      'Привычный уклад жизни подходит к концу: впереди — другая эпоха.',
    ],
  },
]

export default function Timeline() {
  const [active, setActive] = useState('t30')
  const cur = EPOCHS.find(e => e.id === active)

  return (
    <section className="section alt" id="epoch">
      <div className="wrap">
        <Reveal className="section-head">
          <div className="idx">01 — лента времени</div>
          <div className="kicker">Эпоха по десятилетиям</div>
          <h2>Повседневность менялась</h2>
          <p className="lede">Жизнь рабочего 1930-х и инженера 1970-х — это две разные страны. Выберите десятилетие, чтобы увидеть, чем оно запомнилось.</p>
        </Reveal>

        <Reveal delay={1} className="timeline-wrap">
          <div className="tl-track" role="tablist">
            {EPOCHS.map(e => (
              <button
                key={e.id}
                className={`tl-btn${active === e.id ? ' active' : ''}`}
                onClick={() => setActive(e.id)}
              >
                {e.label}
              </button>
            ))}
          </div>
          <div className="tl-panel active" key={active}>
            <div>
              <div className="tl-year">{cur.year}</div>
              <h3>{cur.title}</h3>
              <div className="prose">
                {cur.body.map((p, i) => (
                  <p key={i} dangerouslySetInnerHTML={{ __html: p }} />
                ))}
              </div>
            </div>
            <figure className="photo tl-photo">
              <img src={cur.img} alt={cur.alt} />
              <figcaption>{cur.caption}</figcaption>
            </figure>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
