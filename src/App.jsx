import React from 'react'
import Navbar1 from './component/navbar1'
import Home from './Pages/home' 
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Candidates from './Pages/candidates'
import Result from './Pages/result'
import Signup from './Pages/signup'
import Vote from './Pages/vote'



const App = () => {
  return (
    <BrowserRouter>
      <Navbar1/>
     
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/candidates" element={<Candidates/>} />
        <Route path="/result" element={<Result/>} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/vote" element={<Vote/>} />
       
      </Routes>
    </BrowserRouter>
  )
}

export default App

