# Instrucciones para agregar imágenes reales a CoolMesh

## 📁 Ubicación de las imágenes
Las imágenes deben guardarse en: `C:\Users\carlo\OneDrive\Documentos\coolmesh\public\images\`

## 🖼️ Imágenes requeridas:

### 1. **family-coolmesh-real.jpg**
- **Archivo original**: La imagen de la familia real en el sofá con CoolMesh en la ventana
- **Ubicación**: `public/images/family-coolmesh-real.jpg`
- **Descripción**: Familia feliz (padres + 2 hijos) en sofá beige, CoolMesh visible en ventana con flechas azules
- **Uso en el sitio**: Sección Hero principal y sección "CoolMesh en tu hogar"
- **Dimensiones recomendadas**: 1200x800px

### 2. **coolmesh-concept-diagram.jpg**
- **Archivo original**: El diagrama conceptual con árboles y familia estilizada
- **Ubicación**: `public/images/coolmesh-concept-diagram.jpg`
- **Descripción**: Vista conceptual con árboles verdes, CoolMesh central, familia simplificada, flechas azules, indicadores -8°C y 10W
- **Uso en el sitio**: Sección "Cómo funciona" (diagrama técnico)
- **Dimensiones recomendadas**: 800x600px

## ⚡ Pasos para implementar:

1. **Guardar las imágenes**:
   - Toma la imagen de la familia real → guárdala como `family-coolmesh-real.jpg`
   - Toma el diagrama conceptual → guárdalo como `coolmesh-concept-diagram.jpg`

2. **Colocar en la carpeta correcta**:
   - Ambas imágenes van en `public/images/`

3. **El sitio web ya está configurado**:
   - Las rutas están actualizadas para usar estas imágenes
   - Se mostrarán automáticamente una vez que coloques los archivos

## 🔄 Verificación:
Una vez que hayas colocado las imágenes, visita http://localhost:3000 y verás:
- Hero: Imagen real de la familia
- Sección producto: Imagen real de la familia  
- Sección técnica: Diagrama conceptual

## 📝 Notas:
- Formato recomendado: JPG (menor tamaño) o PNG (mayor calidad)
- Las imágenes se optimizarán automáticamente con Next.js
- Si las imágenes no aparecen, verifica que los nombres coincidan exactamente