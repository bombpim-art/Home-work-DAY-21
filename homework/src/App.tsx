import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Bg from './Bg'
import Water from './Water'


function App() {
  const [count, setCount] = useState(0)

  
  

  return (

    <div className="App">
      <h1 style={{ color: 'gray' }}>ควรดื่มน้ำวันละเท่าไร</h1>
      <Water />
      <Bg></Bg> 
      </div>
  
  )
}
export default App
