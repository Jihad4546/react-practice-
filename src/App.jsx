
import './App.css'
import Bullen from './bullen'
import Users from './user'

function App() {
 function buttonClick (){
  alert('tor e diya kisu hbo na')
 }
  return (
    <>
    <Users></Users>
   <h1>Vite + React</h1>
   <button onClick={buttonClick}>Click Me</button>
   <Bullen></Bullen>
    </>
  )
}

export default App
