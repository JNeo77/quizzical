export default function Intro(props) {
  return (
    <main className="intro">
      <h1>Quizzical</h1>
      <p>Some description if needed</p>
      <img src="/src/assets/blobs.png" className="blue-blob"/>
      <img src="/src/assets/blobs2.png" className="yellow-blob"/>
      <button onClick={props.start}>Start quiz</button>
    </main> 
  )
  
}