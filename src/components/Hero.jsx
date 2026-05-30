import Star from './Star'

export default function Hero() {
  return (
    <header id="hero">
      <div className="hero-bg" />
      <div className="wrap hero-inner">
        <div className="hero-eyebrow"><Star size="20px" color="var(--red)" /> Итоговый проект по истории</div>
        <h1>Советская<br /><span className="accent">повседневность</span></h1>
        <p className="hero-sub">
          Как выглядела обычная жизнь в СССР: от ковра на стене и очереди в гастроном до пионерского галстука и Олимпийского Мишки. История не про вождей и съезды, а про миллионы простых дней.
        </p>
        <div className="hero-meta">
          <div><div className="num">1922–1991</div><div className="lbl">годы существования СССР</div></div>
          <div><div className="num">15</div><div className="lbl">союзных республик</div></div>
          <div><div className="num">≈ 293 млн</div><div className="lbl">человек к 1991 году</div></div>
        </div>
      </div>
      <div className="scroll-cue">Листайте вниз<span className="arrow" /></div>
    </header>
  )
}
