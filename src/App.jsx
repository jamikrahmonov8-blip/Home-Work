import { useState } from 'react'
import './App.css'
import { Header } from './page/Header.jsx'
function App() {
  const [count, setCount] = useState(0)
  return (
    <>
    <Header button="Take a scoring test"/>
    </>
  )
}

export default App
