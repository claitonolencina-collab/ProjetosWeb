import React from 'react'

export default function IngressosPage() {
  // Configuração do WhatsApp
  const numeroWhatsApp = "555134022524"; // Coloque o número real aqui (com 55 e DDD)
  const mensagemLocal = encodeURI("Olá! Gostaria de adquirir o Ingresso no Local (R$ 40,00) para a Festa de Santa Rita.");
  const mensagemLevar = encodeURI("Olá! Gostaria de adquirir o Ingresso para Levar (R$ 70,00) para a Festa de Santa Rita.");

  return (
    <div className="bg-white min-h-screen py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-bordo mb-12">Ingressos</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          
          {/* Card 1 */}
          <div className="border-2 border-bordo rounded-3xl p-8 flex flex-col">
            <h2 className="text-2xl font-bold text-bordo mb-4">🍗 Ingresso no Local</h2>
            <div className="flex-grow">
              <p className="text-4xl font-bold text-bordo mb-4">R$ 40,00</p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Para idade a partir de 13 anos<br/>
                Crianças até 7 anos não pagam<br/>
                Buffet livre com churrasco<br/>
                (3 porções de carne por ingresso)
              </p>
            </div>
            {/* Transformado em Link <a> */}
            <a 
              href={`https://wa.me/${numeroWhatsApp}?text=${mensagemLocal}`}
              target="_blank" 
              rel="noopener noreferrer"
              className="mt-auto w-full bg-bordo text-white text-center font-bold py-3 rounded-lg hover:bg-[#6A1515] transition-colors block"
            >
              Comprar via WhatsApp
            </a>
          </div>

          {/* Card 2 */}
          <div className="border-2 border-bordo rounded-3xl p-8 flex flex-col">
            <h2 className="text-2xl font-bold text-bordo mb-4">🥡 Ingresso para Levar</h2>
            <div className="flex-grow">
              <p className="text-4xl font-bold text-bordo mb-4">R$ 70,00</p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Churrasco de gado (espeto)<br/>
                Arroz e salada
              </p>
            </div>
            {/* Transformado em Link <a> */}
            <a 
              href={`https://wa.me/${numeroWhatsApp}?text=${mensagemLevar}`}
              target="_blank" 
              rel="noopener noreferrer"
              className="mt-auto w-full bg-bordo text-white text-center font-bold py-3 rounded-lg hover:bg-[#6A1515] transition-colors block"
            >
              Comprar via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}