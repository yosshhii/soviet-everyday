import Reveal from './Reveal'

export default function Holidays() {
  return (
    <section className="section" id="holidays">
      <div className="wrap">
        <Reveal className="section-head">
          <div className="idx">07 — праздники</div>
          <div className="kicker">Праздники и досуг</div>
          <h2>Демонстрации, дача и телевизор</h2>
          <p className="lede">Свободное время тоже было устроено по-особому: общие праздники с флагами и шарами, отдых на даче, очередь к телевизору в дни больших трансляций.</p>
        </Reveal>
        <Reveal delay={1} className="split">
          <div className="split-media">
            <figure className="photo">
              <img src="/holiday-october.jpg" alt="Праздничное оформление к годовщине Октября" />
              <figcaption>«Слава Великому Октябрю!»</figcaption>
            </figure>
          </div>
          <div className="split-text">
            <h3>Красные дни календаря</h3>
            <div className="prose">
              <p>Главными праздниками были <strong>1 Мая</strong> и <strong>7 Ноября</strong> — годовщина Октябрьской революции. Целыми семьями шли на демонстрации с флагами, шарами и портретами, а вечером собирались за общим столом.</p>
              <p>Любимым семейным праздником оставался <strong>Новый год</strong> — с ёлкой, мандаринами, «Голубым огоньком» по телевизору и боем курантов.</p>
              <p>Летом многие уезжали на дачу или «на юг», к морю. А спортивным триумфом эпохи стала <strong>Олимпиада-80</strong> в Москве.</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
