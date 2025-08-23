import { Fragment } from 'react'
import { v4 as uuidv4 } from 'uuid'

export default function Question(props) {

  const radioElements = props.allAnswers.map(answer => {
    let classes = null

    if (props.guess) {
      if (props.correctAnswer === answer) {
        classes = 'correct'
      } else if (answer === props.guess && props.incorrectAnswers.includes(answer)) {
        classes = 'badguess'
      } else {
        classes = 'wrong'
      }
    }

    return (
      <Fragment key={uuidv4()}>
        <input type="radio"
          className="answer-btn"
          value={answer}
          id={answer} 
          name={props.id}
          disabled={props.isDisabled}
        />
        <label className={classes} htmlFor={answer}>{answer}</label>
      </Fragment>
    )
  })
    
  return (
    <section className="question-answer">
      <p className="question">{props.question}</p>
      <div className="answer-group">
        {radioElements}
      </div>
    </section>
  )
}