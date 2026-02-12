import { useState, useEffect } from 'react'
import Start from '../components/Start'
import Questions from '../components/Questions'
function App() {

  const [isStart, setStart] = useState(false)
  const [questions, setQuestions] = useState([])
  const [showResults , setShowResults] = useState(false)
  const [score,setScore] = useState(0)

  function startGame() {
      setStart(true)
  }
useEffect(() => {
    if (isStart) {
      fetch("https://opentdb.com/api.php?amount=5")
        .then(res => res.json())
        .then(data => {
          setQuestions(data.results.map((q, index) => {
            const allAnswers = [...q.incorrect_answers, q.correct_answer]
            return {
              id: index, // Basit bir ID
              question: q.question,
              correctAnswer: q.correct_answer,
              allAnswers: allAnswers.sort(() => Math.random() - 0.5),
              selectedAnswer: "" 
            }
          }))
        })
    }
  }, [isStart])


  function holdAnswer(questionId, answer) {
    if(!showResults) {

      setQuestions(prev => prev.map(q => 
        q.id === questionId ? {...q, selectedAnswer: answer} : q
      ))
    }
  }

  function checkAnswers() { 
      if(showResults) {
        setStart(false)
        setQuestions([])
        setShowResults(false)
        setScore(0)
      } else {
        let count = 0
        questions.forEach(q => {
          if(q.selectedAnswer === q.correctAnswer) {
            count++
          }
        })
        setScore(count)
        setShowResults(true)
      }
   }

  return (
      <main className='app-container'>
        <div className='content-wrapper'>
          {isStart ? (
            <div className="quiz-container">
              {questions.map(q => (
                <Questions 
                  key={q.id}
                  id={q.id}
                  question={q.question}
                  answers={q.allAnswers}
                  correctAnswer={q.correctAnswer}
                  selectedAnswer={q.selectedAnswer}
                  showResults={showResults}
                  holdAnswer={holdAnswer}
                />
              ))}
             <div className="footer-container">
              {showResults && (
                <p className="score-text">
                  You scored {score}/5 correct answers
                </p>
              )}
              <button className="check-btn" onClick={checkAnswers}>
                {showResults ? "Play Again" : "Check Answers"}
              </button>
            </div>
          </div>
        ) : (
          <Start start={startGame}/> 
        )}
      </div>
      </main>
  )
}

export default App
