import React from 'react'
import { Route, BrowserRouter as Router, Routes  } from 'react-router-dom'
import Navbar from './components/Navbar'

const App = () => {
  return (
    <div>
      <Router>
        <Navbar/>
        <Routes>
          <Route path='/' element={<Home/>} />
          
        </Routes>
      </Router>
    </div>
  )
}

export default App
