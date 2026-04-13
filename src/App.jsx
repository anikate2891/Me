import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Agence from './pages/Agence.jsx'
import Home from './pages/Home.jsx'
import Projects from './pages/Projects.jsx'

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/agence" element={<Agence />} />
        <Route path="/projects" element={<Projects />} />
      </Routes>
    </>
  )
}

export default App
