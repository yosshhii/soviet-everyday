import { useState } from 'react'
import Reveal from './Reveal'

const QUIZ = [
  {
    q: 'Что такое «авоська» в советском быту?',
    opts: ['Складная сетчатая сумка для покупок', 'Талон на дефицитные товары', 'Очередь в гастроном', 'Прозвище управдома'],
    correct: 0,
    fb: 'Авоська — лёгкая сетчатая сумка, которую носили «на авось»: вдруг в магазине что-нибудь «выбросят». Помещалась в карман, а растягивалась под десяток килограммов.',
  },
  {
    q: 'Кого принимали в пионеры?',
    opts: ['Студентов вузов', 'Школьников примерно с 9–10 лет', 'Только отличников', 'Членов партии'],
    correct: 1,
    fb: 'В пионеры вступали школьники младшего и среднего возраста, обычно в третьем классе. Это был массовый этап между октябрятами и комсомолом.',
  },
  {
    q: 'Что означало слово «дефицит»?',
    opts: ['Просроченный товар', 'Товар, который трудно достать', 'Бракованная продукция', 'Импортная еда'],
    correct: 1,
    fb: 'Дефицитом называли товары, которых не хватало на всех: их «доставали» по знакомству, ловили момент, когда «выбросят» в продажу, и стояли в очередях.',
  },
  {
    q: 'Кто стал талисманом Олимпиады-80 в Москве?',
    opts: ['Медведь Миша', 'Заяц Степашка', 'Орлёнок', 'Чебурашка'],
    correct: 0,
    fb: 'Олимпийский Мишка работы художника Виктора Чижикова стал символом Игр 1980 года. На закрытии огромная надувная фигура «улетела» со стадиона — и многие плакали.',
  },
  {
    q: 'Что чаще всего висело на стене в типичной квартире?',
    opts: ['Кондиционер', 'Ковёр', 'Телевизор', 'Камин'],
    correct: 1,
    fb: 'Ковёр на стене был и украшением, и утеплителем, и звукоизоляцией в панельных домах. Достать «настоящий» ковёр считалось большой удачей.',
  },
]

function verdict(score) {
  if (score === QUIZ.length) return 'Отличник! Настоящий знаток эпохи.'
  if (score >= QUIZ.length - 2) return 'Хороший результат — вы хорошо чувствуете ту повседневность.'
  return 'Есть что повторить — пролистайте разделы ещё раз.'
}

export default function Quiz() {
  const [qIndex, setQIndex] = useState(0)
  const [qScore, setQScore] = useState(0)
  const [answered, setAnswered] = useState(false)
  const [selected, setSelected] = useState(null)
  const [done, setDone] = useState(false)

  const item = QUIZ[qIndex]

  const handleAnswer = (i) => {
    if (answered) return
    setAnswered(true)
    setSelected(i)
    if (i === item.correct) setQScore(s => s + 1)
  }

  const handleNext = () => {
    if (qIndex + 1 < QUIZ.length) {
      setQIndex(i => i + 1)
      setAnswered(false)
      setSelected(null)
    } else {
      setDone(true)
    }
  }

  const restart = () => { setQIndex(0); setQScore(0); setAnswered(false); setSelected(null); setDone(false) }

  return (
    <section className="section dark" id="quiz">
      <div className="wrap">
        <Reveal className="section-head" style={{ textAlign: 'center', marginLeft: 'auto', marginRight: 'auto' }}>
          <div className="kicker" style={{ justifyContent: 'center' }}>Проверь себя</div>
          <h2>Викторина об эпохе</h2>
          <p className="lede">Пять вопросов о советской повседневности. Сможете ли вы пройти на «отлично»?</p>
        </Reveal>

        <div className="quiz">
          {done ? (
            <div className="quiz-card quiz-result reveal in">
              <div className="score">{qScore}/{QUIZ.length}</div>
              <h3>{verdict(qScore)}</h3>
              <p style={{ color: 'var(--ink-soft)', fontStyle: 'italic' }}>
                Повседневность — это не даты и постановления, а сумки-авоськи, ковры на стенах, очереди и пионерские галстуки. Из таких мелочей и складывалась жизнь миллионов.
              </p>
              <button className="quiz-next" onClick={restart}>Пройти заново</button>
            </div>
          ) : (
            <div className="quiz-card reveal in" key={qIndex}>
              <div className="quiz-count">Вопрос {qIndex + 1} / {QUIZ.length}</div>
              <div className="quiz-q">{item.q}</div>
              <div className="quiz-opts">
                {item.opts.map((opt, i) => {
                  let cls = 'quiz-opt'
                  if (answered) {
                    if (i === item.correct) cls += ' correct'
                    else if (i === selected) cls += ' wrong'
                  }
                  return (
                    <button key={i} className={cls} disabled={answered} onClick={() => handleAnswer(i)}>
                      {opt}
                    </button>
                  )
                })}
              </div>
              {answered && <div className="quiz-fb">{item.fb}</div>}
              {answered && (
                <button className="quiz-next" onClick={handleNext}>
                  {qIndex === QUIZ.length - 1 ? 'Узнать результат' : 'Следующий вопрос →'}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
