import React from 'react'
import { Routes, Route } from 'react-router-dom'

import Agence from './pages/Agence.jsx'
import Home from './pages/Home.jsx'
import Projects from './pages/Projects.jsx'


const App = () => {
  return (
    <>
      <div className='text-white'>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/agence" element={<Agence />} />
        <Route path="/projects" element={<Projects />} />
      </Routes>
    </div>
    </>
  )
}

export default App
