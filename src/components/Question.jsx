import { Fragment } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { randomizeArray } from "../utils/randomize.js"
import clsx from 'clsx'

export default function Question(props) {
  const allAnswers = [...props.incorrectAnswers, props.correctAnswer]
  const randomAnswers = randomizeArray(allAnswers)

  const radioElements = randomAnswers.map(answer => {
    let classes = null

    if (props.guess) {
      classes = clsx({
        wrong: true,
        correct: props.correctAnswer === answer,
        badguess: answer === props.guess && props.incorrectAnswers.includes(answer)
      }) 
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