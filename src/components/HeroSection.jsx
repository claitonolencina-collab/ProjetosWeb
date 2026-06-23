import React from 'react'
// Importando a imagem da pasta assets
import santaRitaImg from '../assets/santa-rita.png'

export default function HeroSection() {
  return (
    <section className="relative w-full min-h-[85vh] flex items-center overflow-hidden">
      
      {/* IMAGEM DE FUNDO OCUPANDO 100% */}
      <div className="absolute inset-0 z-0">
        <img 
          src={santaRitaImg} 
          alt="Fundo Santa Rita" 
          className="w-full h-full object-cover"
          /* Mantido exatamente em -50px conforme você ajustou! */
          style={{ objectPosition: 'center -50px' }}
        />
        {/* Máscara de gradiente */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#F9F6F0]/95 from-0% via-[#F9F6F0]/50 via-35% to-transparent"></div>
      </div>

      {/* CONTEÚDO */}
      <div className="relative z-10 max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-16 flex flex-col lg:flex-row items-center justify-between gap-12 w-full pt-24 md:pt-20">
        
        {/* Coluna da Esquerda: Textos, Data e Local */}
        <div className="w-full lg:w-[65%]">
          {/* Removido o font-serif daqui */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-textoEscuro leading-tight mb-4 drop-shadow-sm">
            Festa em Honra à <br />
            <span className="text-bordo whitespace-nowrap">Santa Rita de Cássia</span>
          </h2>
          
          {/* Removido o font-serif daqui */}
          <p className="text-lg md:text-xl text-textoEscuro mb-8 font-medium">
            Uma celebração de fé, união e tradição.
          </p>

          {/* Bloco de Data e Hora */}
          <div className="bg-bordo text-white inline-flex items-center gap-3 px-6 py-4 rounded-xl mb-8 shadow-md">
            <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
            <span className="font-bold text-xl">24 de Maio de 2026 — às 12h</span>
          </div>

          {/* Cartão de Localização */}
          <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg max-w-sm border border-white/50">
            <div className="flex items-start gap-3 mb-6">
              <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className="w-6 h-6 text-bordo mt-1 flex-shrink-0"><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.243-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
              <div>
                <h3 className="font-bold text-bordo text-lg mb-1">Local</h3>
                <p className="text-sm text-gray-800 leading-relaxed font-medium">
                  Paróquia Santa Rita de Cássia<br />
                  Av. Lupicínio Rodrigues, 1010<br />
                  Santa Rita, Guaíba - RS, 92708-240
                </p>
              </div>
            </div>
            {/* Botão alterado para link do Google Maps */}
            <a 
              href="https://www.google.com/maps/search/?api=1&query=Paróquia+Santa+Rita+de+Cássia,+Av.+Lupicínio+Rodrigues,+1010,+Guaíba+-+RS"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-bordo text-white text-sm font-bold py-3 px-4 rounded-xl w-full flex items-center justify-center gap-2 hover:bg-[#6A1515] transition-colors cursor-pointer"
            >
              <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.243-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
              Ver no Mapa
            </a>
          </div>
        </div>

        {/* Coluna da Direita: Frase flutuando */}
        <div className="w-full lg:w-[35%] flex justify-end mt-12 lg:mt-0">
          <div className="relative bg-white/70 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-white/50 max-w-xs mt-32 lg:mt-64">
            {/* Removido o font-serif das aspas e do texto */}
            <span className="text-6xl text-[#D4AF37] opacity-40 absolute -top-4 -left-2">"</span>
            <p className="text-xl text-textoEscuro italic relative z-10 leading-relaxed font-medium">
              Com Santa Rita, aprendemos a transformar impossíveis em milagres.
            </p>
            <div className="w-12 h-1 bg-[#D4AF37] mt-4 rounded-full"></div>
          </div>
        </div>
        
      </div>
    </section>
  )
}