
import { HomePage } from './pages/HomePage.jsx'

import './App.css'
import { Routes, Route } from "react-router-dom"

function App() {
 
  return (
    <Routes>
      <Route path='/' element={<HomePage/>} />
      <Route path='checkout' element={<div>Test checkout page</div>} />
    </Routes>
  )
}

export default App
