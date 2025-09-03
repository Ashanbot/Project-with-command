import { useState } from 'react'
import './App.css'
import Navbar from './Components/navbar'
import Home from './Pages/Home'

function App() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="min-h-screen w-full ">
      
      <Navbar />
      <Home />
    </div>
  )
}

export default App
