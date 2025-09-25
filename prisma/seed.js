const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
  const count = await prisma.blogPost.count()
  if (count === 0) {
    await prisma.blogPost.createMany({
      data: [
        { 
          slug: 'bienvenido-coolmesh', 
          title: 'Bienvenido a CoolMesh: El Futuro del Enfriamiento Sustentable', 
          excerpt: 'Descubre cómo la tecnología solar puede transformar el confort de tu hogar con zero emisiones y máximo ahorro energético.', 
          content: `
            <h2>Una Nueva Era en Enfriamiento Doméstico</h2>
            <p>En CoolMesh creemos que el confort no debe comprometer nuestro planeta. Por eso hemos desarrollado la primera solución de enfriamiento evaporativo solar específicamente diseñada para el clima mexicano.</p>
            
            <h3>Nuestra Misión</h3>
            <p>Democratizar el acceso a tecnologías de enfriamiento sustentables, reduciendo el consumo energético doméstico hasta en un 90% comparado con aires acondicionados tradicionales.</p>
            
            <h3>¿Por Qué CoolMesh?</h3>
            <ul>
              <li><strong>Zero Emisiones:</strong> Funciona 100% con energía solar</li>
              <li><strong>Ahorro Real:</strong> Reduce costos de electricidad hasta 95%</li>
              <li><strong>Fácil Instalación:</strong> Se monta en cualquier ventana estándar</li>
              <li><strong>Mantenimiento Mínimo:</strong> Limpieza semanal del cartucho</li>
            </ul>
            
            <p>Únete a la revolución del enfriamiento inteligente. El futuro es sustentable, y comienza hoy con CoolMesh.</p>
          `, 
          published: true 
        },
        { 
          slug: 'pruebas-piloto-puebla', 
          title: 'Resultados Exitosos de Nuestras Pruebas Piloto en Puebla', 
          excerpt: 'Los primeros usuarios de CoolMesh en Puebla reportan hasta 12°C de enfriamiento y 85% de ahorro energético durante el verano 2024.', 
          content: `
            <h2>Datos Reales, Resultados Comprobados</h2>
            <p>Durante los meses de abril a agosto de 2024, instalamos 15 unidades CoolMesh en hogares de Puebla para validar nuestras promesas de rendimiento.</p>
            
            <h3>Resultados Destacados</h3>
            <div class="bg-blue-50 p-6 rounded-lg my-4">
              <h4>Enfriamiento Promedio: <span class="text-blue-600 font-bold">9.2°C</span></h4>
              <p>Reducción de temperatura interior medida con termómetros calibrados</p>
              
              <h4>Ahorro Energético: <span class="text-green-600 font-bold">87%</span></h4>
              <p>Comparado con aires acondicionados convencionales de ventana</p>
              
              <h4>Satisfacción del Cliente: <span class="text-purple-600 font-bold">4.8/5</span></h4>
              <p>Promedio de calificaciones en encuesta post-instalación</p>
            </div>
            
            <h3>Testimonios Reales</h3>
            <blockquote class="border-l-4 border-blue-500 pl-4 italic my-4">
              "No puedo creer la diferencia. Mi recibo de luz bajó de $800 a $120 pesos en julio, y mi casa se siente fresca todo el día."
              <footer class="text-sm text-gray-600 mt-2">- María G., Col. La Paz, Puebla</footer>
            </blockquote>
            
            <blockquote class="border-l-4 border-green-500 pl-4 italic my-4">
              "La instalación fue súper fácil, y el ruido es prácticamente inexistente. Es perfecta para mi oficina en casa."
              <footer class="text-sm text-gray-600 mt-2">- Carlos R., Angelópolis, Puebla</footer>
            </blockquote>
            
            <h3>Próximos Pasos</h3>
            <p>Con base en estos resultados exitosos, estamos escalando la producción para hacer CoolMesh disponible a nivel nacional. Si vives en clima seco o semiseco, CoolMesh puede transformar tu experiencia de confort doméstico.</p>
            
            <p><strong>¿Listo para ser parte de la revolución del enfriamiento sustentable?</strong></p>
          `, 
          published: true 
        },
        { 
          slug: 'tecnologia-evaporativa-explicada', 
          title: 'Cómo Funciona la Tecnología de Enfriamiento Evaporativo', 
          excerpt: 'Una guía técnica pero accesible sobre los principios físicos detrás de CoolMesh y por qué es tan efectiva en México.', 
          content: `
            <h2>La Ciencia Detrás del Confort</h2>
            <p>El enfriamiento evaporativo no es nuevo - es el mismo principio que usa nuestro cuerpo al sudar. Pero en CoolMesh, lo hemos perfeccionado para el hogar mexicano.</p>
            
            <h3>El Proceso Paso a Paso</h3>
            <ol class="space-y-4">
              <li><strong>Captación Solar:</strong> Nuestro panel monocristalino de 20W convierte luz solar en electricidad limpia las 24 horas que hay sol disponible.</li>
              
              <li><strong>Distribución Inteligente:</strong> Un sistema de microgoteo controlado por sensores mantiene húmedo nuestro núcleo de celulosa honeycomb.</li>
              
              <li><strong>Intercambio Térmico:</strong> El aire caliente exterior pasa por el medio húmedo, cediendo su calor para evaporar el agua.</li>
              
              <li><strong>Aire Fresco:</strong> El aire resultante sale hasta 15°C más fresco, con la humedad ideal para el confort humano.</li>
            </ol>
            
            <h3>¿Por Qué Funciona Mejor en México?</h3>
            <p>México tiene condiciones climáticas ideales para enfriamiento evaporativo:</p>
            
            <ul class="space-y-2">
              <li><strong>Humedad Relativa Moderada:</strong> En ciudades como Puebla, CDMX, y Guadalajara (40-60% HR), el potencial de evaporación es óptimo.</li>
              <li><strong>Abundante Energía Solar:</strong> México recibe 4.5-6.5 kWh/m²/día de radiación solar.</li>
              <li><strong>Temperaturas Diurnas Altas:</strong> Mayor diferencial térmico = mayor enfriamiento.</li>
            </ul>
            
            <h3>Ventajas vs Aire Acondicionado</h3>
            <div class="overflow-x-auto">
              <table class="min-w-full bg-white border border-gray-300">
                <thead class="bg-gray-50">
                  <tr>
                    <th class="px-4 py-2 border-b">Característica</th>
                    <th class="px-4 py-2 border-b">CoolMesh</th>
                    <th class="px-4 py-2 border-b">Aire Acondicionado</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td class="px-4 py-2 border-b">Consumo energético</td>
                    <td class="px-4 py-2 border-b text-green-600">≤20W (solar)</td>
                    <td class="px-4 py-2 border-b text-red-600">1,200-2,500W</td>
                  </tr>
                  <tr>
                    <td class="px-4 py-2 border-b">Costo operación mensual</td>
                    <td class="px-4 py-2 border-b text-green-600">$0-50</td>
                    <td class="px-4 py-2 border-b text-red-600">$800-2,000</td>
                  </tr>
                  <tr>
                    <td class="px-4 py-2 border-b">Impacto ambiental</td>
                    <td class="px-4 py-2 border-b text-green-600">Zero emisiones</td>
                    <td class="px-4 py-2 border-b text-red-600">Alto (CO₂ + refrigerantes)</td>
                  </tr>
                  <tr>
                    <td class="px-4 py-2 border-b">Instalación</td>
                    <td class="px-4 py-2 border-b text-green-600">DIY, 30 minutos</td>
                    <td class="px-4 py-2 border-b text-orange-600">Profesional requerida</td>
                  </tr>
                </tbody>
              </table>
            </div>
            
            <h3>¿Es CoolMesh para Ti?</h3>
            <p>CoolMesh es ideal si:</p>
            <ul>
              <li>Vives en clima seco o semiseco (la mayoría de México)</li>
              <li>Buscas reducir dramáticamente tu factura eléctrica</li>
              <li>Te importa el impacto ambiental</li>
              <li>Quieres una solución de instalación simple</li>
            </ul>
            
            <p class="bg-yellow-50 border border-yellow-200 p-4 rounded-lg mt-6">
              <strong>¿Curioso por saber más?</strong> Agenda una demostración virtual gratuita donde te explicamos cómo CoolMesh puede transformar el confort de tu hogar específico.
            </p>
          `, 
          published: true 
        }
      ],
    })
    console.log('✅ Blog posts creados exitosamente')
  } else {
    console.log('📝 Blog posts ya existen, omitiendo seed')
  }
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
