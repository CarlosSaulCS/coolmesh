import { prisma } from '@/lib/db'
import Link from 'next/link'

export default async function Blog() {
  const posts = await prisma.blogPost.findMany({ 
    where: { published: true }, 
    orderBy: { createdAt: 'desc' } 
  })

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 via-green-500 to-blue-700">
        <div className="max-w-6xl mx-auto px-4 py-16 text-center text-white">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Blog CoolMesh
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-3xl mx-auto leading-relaxed">
            Descubre los últimos avances en tecnología de enfriamiento sostenible, 
            casos de éxito reales y guías técnicas de nuestros expertos.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <div className="bg-white/20 backdrop-blur-sm rounded-full px-6 py-3 border border-white/30">
              <span className="text-sm font-medium">🌡️ Tecnología</span>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-full px-6 py-3 border border-white/30">
              <span className="text-sm font-medium">📊 Casos de Éxito</span>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-full px-6 py-3 border border-white/30">
              <span className="text-sm font-medium">💡 Guías</span>
            </div>
          </div>
        </div>
      </div>

      {/* Blog Content */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        {posts.length === 0 ? (
          <div className="text-center py-16">
            <div className="bg-white rounded-2xl p-12 shadow-lg border border-gray-100">
              <div className="text-6xl mb-6">📝</div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                ¡Contenido en Camino!
              </h2>
              <p className="text-gray-600 text-lg">
                Estamos preparando artículos increíbles sobre tecnología, pruebas reales y guías técnicas. 
                Muy pronto tendrás acceso a todo nuestro conocimiento sobre enfriamiento sostenible.
              </p>
            </div>
          </div>
        ) : (
          <>
            {/* Featured Post */}
            {posts.length > 0 && (
              <div className="mb-16">
                <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                  Artículo Destacado
                </h2>
                <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
                  <div className="md:flex">
                    <div className="md:w-1/2 bg-gradient-to-br from-blue-500 to-green-500 p-12 text-white">
                      <div className="flex items-center mb-4">
                        <div className="bg-white/20 rounded-full px-3 py-1 text-sm font-medium">
                          Destacado
                        </div>
                      </div>
                      <h3 className="text-3xl font-bold mb-4 leading-tight">
                        {posts[0].title}
                      </h3>
                      <p className="text-xl opacity-90 mb-6 leading-relaxed">
                        {posts[0].excerpt}
                      </p>
                      <Link
                        href={`/blog/${posts[0].slug}`}
                        className="inline-flex items-center bg-white text-blue-600 px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
                      >
                        Leer Artículo
                        <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </Link>
                    </div>
                    <div className="md:w-1/2 p-12">
                      <div className="h-full flex flex-col justify-center">
                        <div className="space-y-6">
                          <div className="flex items-center text-gray-600">
                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            {new Date(posts[0].createdAt).toLocaleDateString('es-ES', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })}
                          </div>
                          <div className="flex items-center text-gray-600">
                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            5 min de lectura
                          </div>
                          <div className="space-y-3">
                            <h4 className="font-semibold text-gray-900">En este artículo:</h4>
                            <div className="flex flex-wrap gap-2">
                              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">Tecnología</span>
                              <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">Sostenibilidad</span>
                              <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">Innovación</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* All Posts Grid */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                Todos los Artículos
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {posts.map((post, index) => (
                  <article key={post.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden group hover:scale-105">
                    <div className="h-48 bg-gradient-to-br from-blue-400 via-green-400 to-blue-500 relative overflow-hidden">
                      <div className="absolute inset-0 bg-black/20"></div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="flex items-center justify-between">
                          <span className="bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-xs font-medium">
                            {index === 0 ? 'Destacado' : index === 1 ? 'Tendencia' : 'Nuevo'}
                          </span>
                          <div className="text-white text-sm">
                            {new Date(post.createdAt).toLocaleDateString('es-ES', {
                              month: 'short',
                              day: 'numeric'
                            })}
                          </div>
                        </div>
                      </div>
                      <div className="absolute top-4 right-4 opacity-20 group-hover:opacity-40 transition-opacity">
                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight group-hover:text-blue-600 transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-gray-600 mb-4 leading-relaxed line-clamp-3">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-sm text-gray-500">
                          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          {Math.ceil(Math.random() * 7 + 3)} min
                        </div>
                        <Link
                          href={`/blog/${post.slug}`}
                          className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-800 transition-colors"
                        >
                          Leer más
                          <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Newsletter Subscription */}
            <div className="mt-16">
              <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-3xl p-12 text-white text-center">
                <h2 className="text-3xl font-bold mb-4">
                  ¿Te gustaría recibir nuestros artículos?
                </h2>
                <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
                  Suscríbete a nuestro newsletter y recibe las últimas novedades sobre 
                  tecnología de enfriamiento sostenible directamente en tu email.
                </p>
                <Link
                  href="/#newsletter"
                  className="inline-flex items-center bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
                >
                  Suscribirme Ahora
                  <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </Link>
              </div>
            </div>
          </>
        )}
      </div>
    </main>
  )
}
