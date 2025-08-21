import Question from "./Question"
import Results from "./Results"

export default function Quiz() {
  const gameOver = true

  return (
    <main>
      <Question />
      <Question />
      <Question />
      <Question />
      <Question />
      <img src="/src/assets/blobs-small.png" className="blue-blob"/>
      <img src="/src/assets/blobs2-small.png" className="yellow-blob"/>
      {gameOver ? <Results /> : <button className="check-answer-btn">Check answers</button>}
    </main>
  )
}