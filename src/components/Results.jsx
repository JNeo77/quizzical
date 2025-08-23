export default function Results(props) {
  return (
    <section className="results-container">
      <p className="results">You scored {props.correct}/5 correct answers</p>
      <button className="play-again-btn" onClick={props.playAgain}>Play again</button>
    </section>
  )
}