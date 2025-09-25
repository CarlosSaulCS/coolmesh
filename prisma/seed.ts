import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  const count = await prisma.blogPost.count()
  if (count === 0) {
    await prisma.blogPost.createMany({
      data: [
        { slug: 'bienvenido', title: 'Bienvenido a CoolMesh', excerpt: 'Nuestra misión: confort con baja energía.', content: 'Contenido de ejemplo', published: true },
        { slug: 'pruebas-puebla', title: 'Pruebas en Puebla', excerpt: 'Resultados iniciales y aprendizajes.', content: 'Contenido de ejemplo', published: true },
      ],
    })
  }
}

main().finally(async () => {
  await prisma.$disconnect()
})
