import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import SantaPage from './pages/SantaPage'
import ProgramacaoPage from './pages/ProgramacaoPage'
import IngressosPage from './pages/IngressosPage'
import RifaPage from './pages/RifaPage'
import ContatoPage from './pages/ContatoPage'

export default function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/a-santa" element={<SantaPage />} />
            <Route path="/programacao" element={<ProgramacaoPage />} />
            <Route path="/ingressos" element={<IngressosPage />} />
            <Route path="/rifa" element={<RifaPage />} />
            <Route path="/contato" element={<ContatoPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}