import Reveal from './Reveal'

export default function Food() {
  return (
    <section className="section" id="food">
      <div className="wrap">
        <Reveal className="section-head">
          <div className="idx">04 — магазины</div>
          <div className="kicker">Еда, магазины, дефицит</div>
          <h2>«Достать», а не «купить»</h2>
          <p className="lede">В советской торговле главным словом было не «купить», а «достать». Прилавки гастрономов выглядели нарядно, но самое нужное часто пряталось «под прилавком».</p>
        </Reveal>
        <Reveal delay={1} className="split">
          <div className="split-media">
            <figure className="photo">
              <img src="/food-gastronom.jpg" alt="Прилавок советского гастронома" />
              <figcaption>Гастроном — витрина изобилия</figcaption>
            </figure>
          </div>
          <div className="split-text">
            <h3>Очередь, авоська и «блат»</h3>
            <div className="prose">
              <p>За продуктами ходили с <strong>авоськой</strong> — сетчатой сумкой, которую брали «на авось»: вдруг что-то «выбросят» в продажу. Увидев очередь, человек сначала вставал в неё, а уже потом спрашивал, за чем стоят.</p>
              <p>Дефицитом могло стать что угодно: мясо, апельсины, хорошие книги, импортные сапоги. Спасал <strong>«блат»</strong> — полезные знакомства среди продавцов и завскладами.</p>
              <p>При этом мороженое, газировка из автомата и чёрный хлеб были дёшевы и доступны каждому — и остались тёплым воспоминанием целого поколения.</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
