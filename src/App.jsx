import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import Recommend from './pages/Recommend'
import Popular from './pages/Popular'
import Write from './pages/Write'
import Help from './pages/Help'
import { AppContainer } from './styles/GlobalStyles'

function App() {
  return (
    <Router>
      <AppContainer>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/recommend" element={<Recommend />} />
          <Route path="/popular" element={<Popular />} />
          <Route path="/write" element={<Write />} />
          <Route path="/help" element={<Help />} />
        </Routes>
      </AppContainer>
    </Router>
  )
}

export default App

