import Reveal from './Reveal'

export default function Childhood() {
  return (
    <>
      <section className="section alt" id="childhood">
        <div className="wrap">
          <Reveal className="section-head">
            <div className="idx">05 — детство</div>
            <div className="kicker">Детство, двор и школа</div>
            <h2>Детство во дворе</h2>
            <p className="lede">Детей растило не только государство, но и двор. С утра — детский сад или школа с октябрятской звёздочкой, после уроков — игры на улице до самой темноты.</p>
          </Reveal>
          <Reveal delay={1} className="split reverse">
            <div className="split-media">
              <figure className="photo r">
                <img src="/child-courtyard.jpg" alt="Дети играют во дворе" />
                <figcaption>Дворовые игры после уроков</figcaption>
              </figure>
            </div>
            <div className="split-text">
              <h3>«Гуляй до темноты»</h3>
              <div className="prose">
                <p>Двор был целым миром: классики, прятки, «казаки-разбойники», футбол консервной банкой. Ключ от квартиры висел на шее на шнурке, а звали домой из окна — на ужин.</p>
                <p>В детском саду детей учили жить в коллективе: <strong>тихий час, манная каша, утренники</strong> к праздникам. Игрушки были простыми, но любимыми — от деревянной пирамидки до Чебурашки.</p>
                <p>С первого класса ребёнок становился <strong>октябрёнком</strong>, носил звёздочку с портретом маленького Ленина и готовился вступить в пионеры.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="band" style={{ backgroundImage: "url('/pioneer-parade.jpg')" }}>
        <Reveal className="wrap band-cap">
          <h2>«Будь готов!<br />Всегда готов!»</h2>
          <p>Пионерская организация объединяла почти всех школьников страны: галстук, горн, барабан, костры в лагере и летние смены в «Артеке».</p>
        </Reveal>
      </section>
    </>
  )
}
