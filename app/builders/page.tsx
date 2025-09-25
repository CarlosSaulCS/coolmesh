export default function Partners() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent mb-6">
            Partners Comerciales
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Únete a la revolución del enfriamiento sostenible. CoolMesh busca distribuidores, 
            instaladores y socios estratégicos para llevar nuestra innovación a mercados globales.
          </p>
        </div>

        {/* Partnership Opportunities */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
            <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mb-6">
              <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Distribuidores Regionales</h3>
            <p className="text-gray-600 leading-relaxed">
              Buscan distribuidores exclusivos para diferentes regiones. Acceso a tecnología 
              patentada, soporte técnico completo y márgenes atractivos en mercado en crecimiento.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
            <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mb-6">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Instaladores Certificados</h3>
            <p className="text-gray-600 leading-relaxed">
              Programa de certificación para instaladores profesionales. Capacitación técnica, 
              herramientas especializadas y respaldo de marca reconocida en climatización sostenible.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
            <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mb-6">
              <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Inversores Estratégicos</h3>
            <p className="text-gray-600 leading-relaxed">
              Oportunidades de inversión en tecnología disruptiva con patentes en proceso. 
              Mercado global de climatización valorado en miles de millones.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
            <div className="bg-orange-100 rounded-full w-16 h-16 flex items-center justify-center mb-6">
              <svg className="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Socios Tecnológicos</h3>
            <p className="text-gray-600 leading-relaxed">
              Colaboraciones con empresas de construcción, arquitectos y desarrolladores 
              inmobiliarios para integrar CoolMesh en proyectos de gran escala.
            </p>
          </div>
        </div>

        {/* Benefits Section */}
        <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-3xl p-12 mb-16">
          <h2 className="text-3xl font-bold text-center mb-8 text-gray-900">¿Por qué ser Partner de CoolMesh?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-600 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">1</span>
              </div>
              <h3 className="font-bold text-lg mb-2">Tecnología Patentada</h3>
              <p className="text-gray-600">Acceso exclusivo a innovación protegida por propiedad intelectual</p>
            </div>
            <div className="text-center">
              <div className="bg-green-600 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">2</span>
              </div>
              <h3 className="font-bold text-lg mb-2">Mercado en Crecimiento</h3>
              <p className="text-gray-600">Climatización sostenible con demanda global creciente</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-600 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">3</span>
              </div>
              <h3 className="font-bold text-lg mb-2">Soporte Completo</h3>
              <p className="text-gray-600">Capacitación, marketing y respaldo técnico continuo</p>
            </div>
          </div>
        </div>

        {/* Contact CTA */}
        <div className="bg-white rounded-2xl p-8 shadow-lg text-center border border-gray-100">
          <h2 className="text-3xl font-bold mb-4 text-gray-900">¿Interesado en ser Partner?</h2>
          <p className="text-gray-600 mb-8 text-lg">
            Contáctanos para conocer más sobre oportunidades de colaboración y 
            cómo puedes formar parte del futuro de la climatización sostenible.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="bg-gradient-to-r from-blue-600 to-green-600 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105"
            >
              Contactar Ahora
            </a>
            <a
              href="mailto:partners@coolmesh.com"
              className="border-2 border-gray-300 text-gray-700 px-8 py-3 rounded-full font-semibold hover:border-blue-500 hover:text-blue-600 transition-colors"
            >
              partners@coolmesh.com
            </a>
          </div>
        </div>
      </div>
    </main>
  )
}
