export default function Intro(props) {
  return (
    <main>
      <h1>Quizzical</h1>
      <p>Some description if needed</p>
      <button onClick={props.start}>Start quiz</button>
    </main> 
  )
  
}