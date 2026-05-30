import Star from './Star'

export default function FooterSection() {
  return (
    <footer id="footer">
      <div className="wrap">
        <div style={{ display: 'flex', justifyContent: 'center' }}><Star size="30px" /></div>
        <h3>Большая история<br />из маленьких дней</h3>
        <p>Советская повседневность ушла, но осталась в памяти, фотографиях и вещах. Понять её — значит понять, как жили и что чувствовали миллионы людей за строчками учебника.</p>
        <div className="fmeta">Итоговый проект по истории · {new Date().getFullYear()}</div>
      </div>
    </footer>
  )
}
