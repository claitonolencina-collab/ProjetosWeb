import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import logoImg from '../assets/logo.png'

export default function Header() {
  // Estado para controlar se o menu de celular está aberto ou fechado
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Função para fechar o menu ao clicar em um link
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-[#FAFAFA]/95 backdrop-blur-sm border-b border-gray-200 shadow-sm relative">
      <nav className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
        
        {/* Esquerda: Logo e Nome (que leva para a Home ao clicar) */}
        <Link to="/" onClick={closeMenu} className="flex items-center gap-3">
          <img 
            src={logoImg} 
            alt="Logo Paróquia Santa Rita de Cássia" 
            className="h-16 md:h-20 w-auto object-contain"
          />
          {/* Nome só aparece em telas grandes (lg) para não quebrar no tablet/celular */}
          <h1 className="text-xl font-bold text-textoEscuro hidden lg:block">
            Paróquia Santa Rita de Cássia
          </h1>
        </Link>

        {/* Direita: Menu de Navegação - Computador (hidden em telas pequenas) */}
        <div className="hidden md:flex items-center gap-6">
          <Link to="/" className="text-sm font-medium text-textoEscuro hover:text-bordo transition-colors">Início</Link>
          <Link to="/a-santa" className="text-sm font-medium text-textoEscuro hover:text-bordo transition-colors">A Santa</Link>
          <Link to="/programacao" className="text-sm font-medium text-textoEscuro hover:text-bordo transition-colors">Programação</Link>
          <Link to="/ingressos" className="text-sm font-medium text-textoEscuro hover:text-bordo transition-colors">Ingressos</Link>
          <Link to="/rifa" className="text-sm font-medium text-textoEscuro hover:text-bordo transition-colors">Rifa</Link>
          <Link to="/contato" className="text-sm font-medium text-textoEscuro hover:text-bordo transition-colors">Contato</Link>
        </div>

        {/* Botão Hambúrguer - Celular (só aparece em telas pequenas) */}
        <div className="md:hidden flex items-center">
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)} 
            className="text-textoEscuro focus:outline-none p-2"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {/* Ícone muda de hambúrguer (☰) para "X" quando aberto */}
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

      </nav>

      {/* Menu Dropdown - Celular (Abre abaixo do header) */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-xl z-50">
          <div className="flex flex-col px-6 pt-4 pb-8 space-y-4">
            <Link to="/" onClick={closeMenu} className="text-lg font-medium text-textoEscuro border-b border-gray-50 pb-2">Início</Link>
            <Link to="/a-santa" onClick={closeMenu} className="text-lg font-medium text-textoEscuro border-b border-gray-50 pb-2">A Santa</Link>
            <Link to="/programacao" onClick={closeMenu} className="text-lg font-medium text-textoEscuro border-b border-gray-50 pb-2">Programação</Link>
            <Link to="/ingressos" onClick={closeMenu} className="text-lg font-medium text-textoEscuro border-b border-gray-50 pb-2">Ingressos</Link>
            <Link to="/rifa" onClick={closeMenu} className="text-lg font-medium text-textoEscuro border-b border-gray-50 pb-2">Rifa</Link>
            <Link to="/contato" onClick={closeMenu} className="text-lg font-medium text-textoEscuro border-b border-gray-50 pb-2">Contato</Link>
          </div>
        </div>
      )}
    </header>
  )
}