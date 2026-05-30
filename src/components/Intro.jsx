import Reveal from './Reveal'

export default function Intro() {
  return (
    <section className="section" id="intro">
      <div className="wrap">
        <div className="split narrow-text">
          <Reveal className="split-text">
            <div className="section-head" style={{ marginBottom: 28 }}>
              <div className="kicker">Что такое повседневность</div>
              <h2>Жизнь между лозунгом и кухней</h2>
            </div>
            <div className="prose">
              <p>Когда говорят об СССР, чаще всего вспоминают политику: революцию, войну, космос, генсеков. Но рядом с большой историей всегда шла другая — <strong>история обычного дня</strong>. Как люди жили, что ели, во что одевались, как отдыхали и воспитывали детей.</p>
              <p>Советская повседневность была устроена особенно. Государство стремилось управлять не только заводами, но и бытом: оно решало, какие квартиры строить, какие товары выпускать, как проводить досуг и даже о чём мечтать. И всё же люди наполняли эти рамки собственной, живой жизнью.</p>
              <p>Этот проект — попытка увидеть эпоху <strong>глазами обычного человека</strong>: через предметы, улицы, магазины, дворы и праздники.</p>
            </div>
          </Reveal>
          <Reveal delay={1} className="split-media">
            <figure className="photo r">
              <img src="/city-mir-trud-may.jpg" alt="Городская улица с лозунгом «Мир. Труд. Май»" />
              <figcaption>«Мир · Труд · Май» — улица перед праздником</figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
