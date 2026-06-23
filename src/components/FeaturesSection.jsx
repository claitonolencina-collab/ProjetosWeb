import React from 'react'
import { Link } from 'react-router-dom'

// Importando as imagens
import sorteioImg from '../assets/sorteio.png'
import jogosImg from '../assets/jogos.png'
import musicaImg from '../assets/musica.png'
import docesImg from '../assets/doces.png'

export default function FeaturesSection() {
  // Configuração do WhatsApp
  const numeroWhatsApp = "555134022524"; // Coloque o número real aqui
  const mensagemIngressos = encodeURI("Olá! Gostaria de saber mais sobre os Ingressos para a Festa de Santa Rita.");

  return (
    <section className="max-w-7xl mx-auto px-8 py-12 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
      
      {/* Cartão 1: Ingressos */}
      <div className="bg-white rounded-3xl p-8 shadow-sm flex flex-col border border-gray-100">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-red-100 text-bordo rounded-full flex items-center justify-center text-xl">
            🎟️
          </div>
          <h2 className="text-2xl font-bold text-textoEscuro">Ingressos</h2>
        </div>

        <div className="flex flex-col gap-6 flex-1">
          <div className="flex justify-between items-start border-b border-gray-100 pb-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xl">🍗</span>
                <h3 className="font-bold text-bordo">Ingresso no Local</h3>
              </div>
              <ul className="text-xs text-gray-500 space-y-1 font-medium">
                <li>Para idade a partir de 13 anos</li>
                <li>Crianças até 7 anos não pagam</li>
                <li>Buffet livre com churrasco</li>
                <li>(3 porções de carne por ingresso)</li>
              </ul>
            </div>
            <span className="font-bold text-bordo text-lg">R$ 40,00</span>
          </div>

          <div className="flex justify-between items-start">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xl">🥡</span>
                <h3 className="font-bold text-textoEscuro">Ingresso para Levar</h3>
              </div>
              <ul className="text-xs text-gray-500 space-y-1 font-medium">
                <li>Churrasco de gado (espeto)</li>
                <li>Arroz e salada</li>
              </ul>
            </div>
            <span className="font-bold text-bordo text-lg">R$ 70,00</span>
          </div>
        </div>

        {/* Link para o WhatsApp */}
        <a 
          href={`https://wa.me/${numeroWhatsApp}?text=${mensagemIngressos}`}
          target="_blank" 
          rel="noopener noreferrer"
          className="mt-8 bg-bordo text-white font-bold py-3 px-4 rounded-xl w-full flex items-center justify-center gap-2 hover:bg-[#6A1515] transition-colors"
        >
          <svg fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.888-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.347-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.876 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" /></svg>
          Comprar via WhatsApp
        </a>
      </div>

      {/* Cartão 2: Rifa */}
      <div className="bg-white rounded-3xl p-8 shadow-sm flex flex-col items-center text-center border border-gray-100">
        <div className="flex items-center gap-3 mb-6 self-start">
          <div className="w-10 h-10 bg-red-100 text-bordo rounded-full flex items-center justify-center text-xl">
            🎁
          </div>
          <h2 className="text-2xl font-bold text-textoEscuro">Rifa</h2>
        </div>

        <h3 className="font-bold text-bordo text-lg mb-2">Ação entre Amigos</h3>
        <p className="text-xs text-gray-500 mb-6 font-medium">
          O sorteio acontecerá durante a Festa em<br /> honra à Santa Rita de Cássia.
        </p>

        <div className="w-full h-32 mb-4 flex items-center justify-center">
           <img src={sorteioImg} alt="Sorteio" className="h-full object-contain drop-shadow-md" />
        </div>

        <div className="border border-bordo text-bordo font-bold py-2 px-6 rounded-full mb-6 mt-auto">
          Rifa: R$ 5,00
        </div>
        
        {/* Navega para a página da Rifa */}
        <Link to="/rifa" className="mt-4 bg-bordo text-white font-bold py-3 px-4 rounded-xl w-full text-center hover:bg-[#6A1515] transition-colors block">
          Ver Prêmios e Comprar
        </Link>
      </div>

      {/* Cartão 3: Programação */}
      <div className="bg-white rounded-3xl p-8 shadow-sm flex flex-col border border-gray-100">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-red-100 text-bordo rounded-full flex items-center justify-center text-xl">
            📅
          </div>
          <h2 className="text-2xl font-bold text-textoEscuro">Programação da Tarde</h2>
        </div>

        <p className="text-sm text-gray-600 mb-8 leading-relaxed font-medium">
          Jogos e brincadeiras, doces e salgados, sorteio da rifa e domingueira com música ao vivo!
        </p>

        <div className="grid grid-cols-4 gap-2 mb-8">
          <div className="flex flex-col items-center gap-2 hover:-translate-y-1 transition-transform cursor-pointer">
            <img src={jogosImg} alt="Jogos" className="w-14 h-14 object-cover rounded-full border-2 border-transparent hover:border-bordo shadow-md" />
            <span className="text-[10px] font-bold text-textoEscuro">Jogos</span>
          </div>
          <div className="flex flex-col items-center gap-2 hover:-translate-y-1 transition-transform cursor-pointer">
            <img src={musicaImg} alt="Música" className="w-14 h-14 object-cover rounded-full border-2 border-transparent hover:border-bordo shadow-md" />
            <span className="text-[10px] font-bold text-textoEscuro text-center leading-tight">Música ao Vivo</span>
          </div>
          <div className="flex flex-col items-center gap-2 hover:-translate-y-1 transition-transform cursor-pointer">
            <img src={docesImg} alt="Doces" className="w-14 h-14 object-cover rounded-full border-2 border-transparent hover:border-bordo shadow-md" />
            <span className="text-[10px] font-bold text-textoEscuro text-center leading-tight">Doces</span>
          </div>
          <div className="flex flex-col items-center gap-2 hover:-translate-y-1 transition-transform cursor-pointer">
            <img src={sorteioImg} alt="Sorteio" className="w-14 h-14 object-cover rounded-full border-2 border-transparent hover:border-bordo shadow-md" />
            <span className="text-[10px] font-bold text-textoEscuro">Sorteio</span>
          </div>
        </div>

        {/* Navega para a página de Programação */}
        <Link to="/programacao" className="mt-auto bg-bordo text-white text-center font-bold py-3 px-4 rounded-xl w-full hover:bg-[#6A1515] transition-colors block">
          Ver programação completa
        </Link>
      </div>

    </section>
  )
}