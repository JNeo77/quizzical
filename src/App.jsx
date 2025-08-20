import { useState, useEffect } from 'react'
import Intro from './components/Intro'
import Quiz from './components/Quiz'

export default function App() {
  const [isStarted, setIsStarted] = useState(false)

  console.log(isStarted)

  function startQuiz() {
    setIsStarted(prevIsStarted => !prevIsStarted)
  }

  return (
    <>
      { isStarted ? <Quiz /> : <Intro start={startQuiz} /> }
    </>
  )
}