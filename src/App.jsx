import { useState } from 'react'
import Intro from './components/Intro'
import Quiz from './components/Quiz'

export default function App() {
  const [isStarted, setIsStarted] = useState(false)

  function startQuiz() {
    setIsStarted(prevIsStarted => !prevIsStarted)
  }

  return (
    <>
      { isStarted ? <Quiz /> : <Intro start={startQuiz} /> }
    </>
  )
}