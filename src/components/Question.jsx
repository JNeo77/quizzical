export default function Question() {
  return (
    <section className="question-answer">
      <p className="question">How would one say goodbye in Spanish?</p>
      <div className="answer-group">
        <input type="radio" className="answer-btn" id="first" name="answer-q1" />
        <label htmlFor="first">Adiós</label>

        <input type="radio" className="answer-btn" id="second" name="answer-q1" />
        <label htmlFor="second">Hola</label>

        <input type="radio" className="answer-btn" id="third" name="answer-q1" />
        <label htmlFor="third">Aur Revoir</label>
        
        <input type="radio" className="answer-btn" id="fourth" name="answer-q1" />
        <label htmlFor="fourth">Salir</label>
      </div>
    </section>
  )
}