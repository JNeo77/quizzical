import { useState, useEffect } from "react"
import { v4 as uuidv4 } from 'uuid'
import { decode } from "html-entities"
import { randomizeArray } from "../utils/randomize.js"
import Question from "./Question"
import Results from "./Results"

export default function Quiz() {
  // State values
  const [triviaData, setTriviaData] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [isQuizOver, setIsQuizOver] = useState(false)
  const [replay, setReplay] = useState(false)

  // Derived values
  const correctAnswers = triviaData.length === 0 ? [] : triviaData.map(obj => obj.correct_answer)
  const correctGuessCount = triviaData.filter(data => correctAnswers.includes(data.guess)).length

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('https://opentdb.com/api.php?amount=5&difficulty=easy&type=multiple')
        const data = await response.json()
        setTriviaData(data.results.map(result => {
            return {
              question: decode(result.question),
              correct_answer: decode(result.correct_answer),
              incorrect_answers: result.incorrect_answers.map(answer => decode(answer)),
              randomized_answers: randomizeArray(
                [...result.incorrect_answers.map(answer => decode(answer)),decode(result.correct_answer)]
              ), 
              id: uuidv4(),
              isDisabled: false,
              guess: null
            }
          })
        )
      } catch (error) {
        console.error('Error fetching data:', error)
      } finally {
        setIsLoading(isLoading => !isLoading)
      }
    }

    fetchData()
  }, [replay])

  function questionElements() {
    return triviaData.map(triviaObj => {

      const { question, 
              correct_answer, 
              incorrect_answers, 
              id, 
              isDisabled, 
              guess, 
              randomized_answers } = triviaObj      

      return <Question 
                key={id}
                id={id}
                question={question}
                correctAnswer={correct_answer}
                incorrectAnswers={incorrect_answers}
                allAnswers={randomized_answers}
                disabled={isDisabled}
                guess={guess}
              />
    })
  }

  function handleAnswers(data) {

    const guesses = triviaData.map(obj => {
       return data.get(obj.id)
      })

    setTriviaData(prevTrivia => prevTrivia.map((obj, idx) => {
      
      return {
        ...obj,
        guess: guesses[idx],
        isDisabled: true
      }
    }))
    setIsQuizOver(prev => !prev)
  }

  function playAgain() {
    setIsLoading(isLoading => !isLoading)
    setIsQuizOver(prev => !prev)
    setReplay(prevReplay => !prevReplay)
  }

  return (
      <main>
        {
          isLoading ? <h1>Loading...</h1> : 
            <form action={handleAnswers}>
              {questionElements()}
              {!isQuizOver && <button className="check-answer-btn">Check answers</button>}
            </form> 
        }
        {isQuizOver && <Results correct={correctGuessCount} playAgain={playAgain}/>}
        <img src="/src/assets/blobs-small.png" className="blue-blob"/>
        <img src="/src/assets/blobs2-small.png" className="yellow-blob"/>
      </main>
    )
}