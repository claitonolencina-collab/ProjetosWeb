import React from 'react'
import sorteioImg from '../assets/sorteio.png'

export default function RifaPage() {
  const premios = ["1º Prêmio: R$ 2.000", "2º Prêmio: R$ 1.000", "3º Prêmio: R$ 1.000", "4º Prêmio: 1 Kit Churrasco"];
  
  // Configuração do WhatsApp
  const numeroWhatsApp = "555134022524";
  const mensagemRifa = encodeURI("Olá! Gostaria de comprar números para a Rifa da Festa de Santa Rita.");

  return (
    <div className="bg-white min-h-screen py-16 px-4 text-center">
      <h1 className="text-4xl font-bold text-bordo mb-4">Ação entre Amigos</h1>
      <p className="text-gray-600 mb-12">O sorteio acontecerá durante a Festa em honra à Santa Rita de Cássia.</p>
      
      <div className="max-w-xl mx-auto h-64 mb-8 flex items-center justify-center">
        <img 
          src={sorteioImg} 
          alt="Sorteio" 
          className="h-full object-contain drop-shadow-lg" 
        />
      </div>

      <div className="bg-bordo text-white font-bold py-3 px-8 rounded-xl inline-block mb-12">
        Rifa: R$ 5,00
      </div>

      <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        {premios.map((premio, i) => (
          <div key={i} className="border border-gray-200 rounded-xl p-4 shadow-sm bg-gray-50">
            <p className="font-bold text-gray-700 text-sm">{premio.split(":")[0]}</p>
            <p className="font-bold text-bordo">{premio.split(":")[1]}</p>
          </div>
        ))}
      </div>
      
      <a 
        href={`https://wa.me/${numeroWhatsApp}?text=${mensagemRifa}`}
        target="_blank" 
        rel="noopener noreferrer"
        className="inline-block bg-bordo text-white font-bold py-4 px-12 rounded-lg hover:bg-[#6A1515] transition-colors"
      >
        Comprar Rifa via WhatsApp
      </a>
    </div>
  )
}