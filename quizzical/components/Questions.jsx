import he from "he"

function Questions(props) {
  return (
    <div className="question-container">

      <h2 className="question-title">{he.decode(props.question)}</h2>
      
      <div className="answers-list">
        {props.answers.map((answer, i) => {
          
          let id = ""
          if (props.showResults) {
            if (answer === props.correctAnswer) {
              id = "correct"    
            } else if (props.selectedAnswer === answer) {
              id = "incorrect"  
            } else {
              id = "dimmed"     
            }
          }

          return (
            <button 
              key={i} 
              id={id} 
              className={`answer-btn ${props.selectedAnswer === answer ? "selected" : ""}`}
              onClick={() => props.holdAnswer(props.id, answer)}
              disabled={props.showResults}
            >
              {he.decode(answer)}
            </button>
          )
        })}
      </div>

      <hr className="divider" />
    </div>
  )
}

export default Questions