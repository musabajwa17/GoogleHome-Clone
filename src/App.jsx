import { useState } from 'react'
import ChromeWindow from "./components/chrome-window"
import './App.css'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <ChromeWindow />
    </>
  )
}

export default App
