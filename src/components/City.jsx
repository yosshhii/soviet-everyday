import Reveal from './Reveal'

export default function City() {
  return (
    <>
      <section className="section" id="city">
        <div className="wrap">
          <Reveal className="section-head">
            <div className="idx">02 — улица</div>
            <div className="kicker">Город и транспорт</div>
            <h2>Улица как общая комната</h2>
            <p className="lede">Советский город жил на виду. Главным транспортом были трамвай, троллейбус и автобус, а двор и улица заменяли то, что сегодня мы ищем в кафе и торговых центрах.</p>
          </Reveal>
          <Reveal delay={1} className="split">
            <div className="split-media">
              <figure className="photo">
                <img src="/city-crowd.jpg" alt="Оживлённая улица советского города с прохожими" />
                <figcaption>Будний день в центре города</figcaption>
              </figure>
            </div>
            <div className="split-text">
              <h3>Пешком, на трамвае, в очереди</h3>
              <div className="prose">
                <p>Личный автомобиль был роскошью, поэтому город принадлежал пешеходам и общественному транспорту. За пять копеек можно было проехать на метро, за три — на трамвае.</p>
                <p>Улицы украшали <strong>лозунги и транспаранты</strong>: «Мир. Труд. Май», «Слава КПСС», призывы к новым трудовым победам. Реклама товаров почти отсутствовала — её место занимала агитация.</p>
                <p>Очередь была отдельным городским институтом: в ней знакомились, обменивались новостями и узнавали, где что «выбросили».</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="band" style={{ backgroundImage: "url('/city-nevsky.jpg')" }}>
        <Reveal className="wrap band-cap">
          <h2>«Широка страна<br />моя родная»</h2>
          <p>Проспекты строили нарочно широкими — для парадов, демонстраций и ощущения простора большой страны.</p>
        </Reveal>
      </section>
    </>
  )
}
