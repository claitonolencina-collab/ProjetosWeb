import React from 'react'

export default function ContatoPage() {
  return (
    <div className="bg-[#FAFAFA] min-h-screen py-16 px-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-bordo mb-12">Contato</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Informações */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-bordo mb-6">Secretaria Paroquial</h2>
            <div className="space-y-4">
              <p className="text-gray-600 font-medium">📍 Av. Lupicínio Rodrigues, 1010</p>
              <p className="text-gray-600 font-medium">✉️ secretaria@santarita.com.br</p>
              <p className="text-gray-600 font-medium">📞 (51)  3402-2524</p>
            </div>
          </div>

          {/* Horários */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-bordo mb-6">Horário de Atendimento</h2>
            <div className="space-y-2 text-gray-600 font-medium">
              <p>Segunda a Sexta: 08h às 18h</p>
              <p>Sábado: 08h às 12h</p>
              <p className="text-sm italic pt-2">*Fechado aos domingos</p>
            </div>
          </div>
        </div>

        {/* Mapa Incorporado */}
        <div className="bg-white p-2 rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3452.1580543679456!2d-51.33550712367253!3d-30.089659433376006!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95197fc44ccc5b05%3A0xed016f2b453dc6e7!2sAv.%20Lupic%C3%ADnio%20Rodrigues%2C%201010%20-%20Santa%20Rita%2C%20Gua%C3%ADba%20-%20RS%2C%2092708-240!5e0!3m2!1spt-BR!2sbr!4v1781550403379!5m2!1spt-BR!2sbr" 
            width="100%" 
            height="450" 
            style={{ border: 0, borderRadius: '1.5rem' }} 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Localização da Paróquia"
          ></iframe>
        </div>
      </div>
    </div>
  )
}