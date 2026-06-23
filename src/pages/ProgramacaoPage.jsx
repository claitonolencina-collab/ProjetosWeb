import React from 'react'

export default function ProgramacaoPage() {
  const cronograma = [
    { hora: "08:00", evento: "Alvorada Festiva", descricao: "Início das celebrações com repique de sinos." },
    { hora: "10:00", evento: "Missa Solene", descricao: "Missa celebrada pelo nosso Pároco." },
    { hora: "12:00", evento: "Almoço Comunitário", descricao: "Buffet livre com churrasco e música ao vivo." },
    { hora: "14:30", evento: "Jogos e Brincadeiras", descricao: "Atividades recreativas para todas as idades." },
    { hora: "16:00", evento: "Sorteio da Rifa", descricao: "Grande sorteio da Ação entre Amigos." },
    { hora: "18:00", evento: "Encerramento", descricao: "Bênção final e despedida." }
  ]

  return (
    <div className="bg-[#FAFAFA] min-h-screen py-16">
      <div className="max-w-3xl mx-auto px-8">
        
        {/* Título */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-textoEscuro mb-4">Programação do Dia</h1>
          <p className="text-gray-600 font-medium">Confira os horários e prepare-se para este dia especial.</p>
        </div>

        {/* Timeline */}
        <div className="space-y-8">
          {cronograma.map((item, index) => (
            <div key={index} className="flex gap-6 group">
              {/* Linha e Bolinha */}
              <div className="flex flex-col items-center">
                <div className="w-4 h-4 rounded-full bg-bordo group-hover:scale-125 transition-transform"></div>
                <div className="w-0.5 h-full bg-gray-200 mt-2"></div>
              </div>

              {/* Conteúdo */}
              <div className="pb-8">
                <span className="text-bordo font-bold text-lg">{item.hora}</span>
                <h3 className="text-xl font-bold text-textoEscuro mt-1">{item.evento}</h3>
                <p className="text-gray-600 font-medium mt-1">{item.descricao}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Botão de destaque */}
        <div className="mt-12 text-center">
          <button className="bg-bordo text-white font-bold py-4 px-8 rounded-2xl hover:bg-[#6A1515] transition-colors shadow-lg">
            Baixar Programação em PDF
          </button>
        </div>

      </div>
    </div>
  )
}