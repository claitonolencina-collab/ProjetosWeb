import React from 'react'

// Importe as imagens da sua pasta assets
// Dê os nomes corretos conforme os arquivos que você salvou lá
import infanciaImg from '../assets/santa-infancia.png' 
import religiosaImg from '../assets/santa-religiosa.png'

export default function SantaPage() {
  return (
    <div className="bg-[#FAFAFA] min-h-screen">
      {/* 1. Banner Superior */}
      <section className="bg-bordo text-white py-20 px-8 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">Santa Rita de Cássia</h1>
        <p className="text-xl md:text-2xl opacity-90 italic max-w-2xl mx-auto">
          "A Santa dos Impossíveis e das Causas Desesperadas"
        </p>
      </section>

      {/* 2. Conteúdo Principal */}
      <main className="max-w-4xl mx-auto px-8 py-16">
        
        {/* Bloco de História em Capítulos */}
        <div className="space-y-16">
          
          {/* Capítulo 1 */}
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="w-full md:w-1/3">
              <img 
                src={infanciaImg} 
                alt="Infância de Santa Rita" 
                className="w-full h-64 object-cover rounded-3xl shadow-sm"
              />
            </div>
            <div className="w-full md:w-2/3">
              <h2 className="text-2xl font-bold text-bordo mb-4">O Início de uma Vida de Fé</h2>
              <p className="text-gray-600 leading-relaxed text-lg">
                Nascida em Roccaporena, Itália, Rita sempre demonstrou um desejo profundo de se dedicar a Deus. Mesmo diante dos desafios de sua época, sua vida foi marcada pela oração, pela mansidão e por um coração aberto aos necessitados.
              </p>
            </div>
          </div>

          {/* Citação em destaque */}
          <div className="bg-white border-l-4 border-bordo p-8 rounded-r-2xl shadow-sm italic text-gray-700 text-lg">
            "A paciência é a virtude que nos permite suportar as dificuldades com amor, transformando a dor em um degrau para o Céu."
          </div>

          {/* Capítulo 2 */}
          <div className="flex flex-col md:flex-row-reverse gap-8 items-center">
            <div className="w-full md:w-1/3">
              <img 
                src={religiosaImg} 
                alt="Vida Religiosa de Santa Rita" 
                className="w-full h-64 object-cover rounded-3xl shadow-sm"
              />
            </div>
            <div className="w-full md:w-2/3">
              <h2 className="text-2xl font-bold text-bordo mb-4">A Mulher de Oração e Perdão</h2>
              <p className="text-gray-600 leading-relaxed text-lg">
                Sua jornada foi de superação constante. Ao enfrentar as dores do luto e das divisões familiares, Rita escolheu o caminho do perdão. Esse testemunho de paz tornou-se sua marca registrada, guiando-a ao convento, onde serviu com total entrega.
              </p>
            </div>
          </div>
        </div>

        {/* 3. Galeria de Virtudes (Grid visual) */}
        <section className="mt-20">
          <h2 className="text-3xl font-bold text-center text-textoEscuro mb-12">O Legado de Santa Rita</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "Perdão", icon: "🕊️" },
              { title: "Paciência", icon: "⏳" },
              { title: "Caridade", icon: "❤️" }
            ].map((item, index) => (
              <div key={index} className="bg-white p-8 rounded-3xl text-center shadow-sm border border-gray-100 hover:border-bordo transition-colors">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="font-bold text-xl">{item.title}</h3>
              </div>
            ))}
          </div>
        </section>

      </main>
    </div>
  )
}