import Clock from "./components/Clock"
import { useState } from "react"
import './App.css'

const App = () => {
  const [ismounted, setIsmounted] = useState(true)

  const onToggleClock = () => {
    setIsmounted(prevIsmounted => !prevIsmounted)
  }



  return (
    <div className='app-container'>
      <button type="button" className="toggle-btn" onClick={onToggleClock}>
        {ismounted ? "Hide Clock" : "Show Clock"}
      </button>
      {ismounted && <Clock/>}
      
      
    </div>
  )
}


export default App
