# ETS InfoPlus - Plataforma Digital Integral

## 📋 Descripción

ETS InfoPlus es una plataforma web completa sobre educación, prevención y orientación en enfermedades de transmisión sexual. Desarrollada con HTML5, CSS3 y JavaScript vanilla para máxima compatibilidad y facilidad de despliegue.

## 🎯 Características

✅ **5 Páginas Principales**
- Inicio (index.html)
- Educación (pages/educacion.html)
- Autoevaluación (pages/autoevaluacion.html)
- Clínicas (pages/clinicas.html)
- Contacto (pages/contacto.html)

✅ **Contenido Educativo**
- Información sobre 6 ETS principales
- Síntomas, causas, tratamiento y prevención
- Consejos de prevención general

✅ **Herramientas Interactivas**
- Autoevaluación de síntomas con análisis de riesgo
- Búsqueda y localización de clínicas
- Formulario de contacto funcional

✅ **Diseño Responsivo**
- Optimizado para móvil, tablet y escritorio
- Interfaz moderna y profesional
- Navegación intuitiva

✅ **Imágenes Integradas**
- 8 imágenes educativas de alta calidad
- Rutas relativas correctamente configuradas

## 📁 Estructura de Carpetas

```
ets-infoplus-html/
├── index.html              ← Página de inicio
├── pages/
│   ├── educacion.html      ← Centro educativo
│   ├── autoevaluacion.html ← Herramienta de síntomas
│   ├── clinicas.html       ← Localización de clínicas
│   └── contacto.html       ← Formulario de contacto
├── css/
│   └── styles.css          ← Estilos principales
├── js/
│   └── main.js             ← Funcionalidad JavaScript
├── images/                 ← Imágenes educativas
│   ├── jcY5tbE9VBIE.png
│   ├── 4AgdpZhqacfW.jpg
│   ├── UWkA9tesf7ee.jpg
│   ├── wsO1D1zfsTcy.jpg
│   ├── 8xILMhrVZD7v.jpg
│   ├── xzHb1qJXJbRB.jpg
│   ├── 16gUWxjy40bM.jpg
│   └── Lo6a9aOazBKW.jpg
└── README.md               ← Este archivo
```

## 🚀 Cómo Usar

### Opción 1: Abrir Localmente
1. Descarga o clona el proyecto
2. Abre `index.html` en tu navegador web
3. ¡Listo! La plataforma está funcionando

### Opción 2: Usar un Servidor Local (Recomendado)

**Con Python 3:**
```bash
cd ets-infoplus-html
python -m http.server 8000
```
Luego abre: `http://localhost:8000`

**Con Node.js (http-server):**
```bash
npm install -g http-server
cd ets-infoplus-html
http-server
```

**Con PHP:**
```bash
cd ets-infoplus-html
php -S localhost:8000
```

## 🌐 Despliegue en GitHub Pages

### Paso 1: Crear Repositorio
```bash
git init
git add .
git commit -m "Initial commit: ETS InfoPlus HTML version"
git branch -M main
git remote add origin https://github.com/tu-usuario/ets-infoplus-html.git
git push -u origin main
```

### Paso 2: Habilitar GitHub Pages
1. Ve a tu repositorio en GitHub
2. Settings → Pages
3. Source: Deploy from a branch
4. Branch: main / (root)
5. Guarda los cambios

Tu sitio estará disponible en: `https://tu-usuario.github.io/ets-infoplus-html`

## 🚀 Despliegue en Netlify

### Opción A: Conexión con GitHub
1. Ve a [netlify.com](https://netlify.com)
2. "New site from Git"
3. Selecciona GitHub y tu repositorio
4. Build command: (dejar vacío)
5. Publish directory: . (punto)
6. Deploy

### Opción B: Drag & Drop
1. Ve a [netlify.com](https://netlify.com)
2. Arrastra la carpeta `ets-infoplus-html` al área de drop
3. ¡Listo! Tu sitio está en línea

## 📱 Páginas y Funcionalidades

### Inicio (index.html)
- Presentación general de la plataforma
- Acceso rápido a todas las secciones
- Estadísticas y servicios principales

### Educación (pages/educacion.html)
- Información sobre 6 ETS:
  - Clamidia
  - Gonorrea
  - Sífilis
  - VIH/SIDA
  - VPH
  - Herpes
- Tabs interactivos para cambiar entre ETS
- Consejos de prevención
- Recursos descargables

### Autoevaluación (pages/autoevaluacion.html)
- 15 síntomas seleccionables
- Análisis automático de riesgo (bajo/moderado/alto)
- Recomendaciones personalizadas
- Próximos pasos según el nivel de riesgo

### Clínicas (pages/clinicas.html)
- 6 clínicas especializadas
- Búsqueda en tiempo real
- Información de contacto
- Horarios y servicios
- Enlaces a Google Maps
- Botones para llamar directamente

### Contacto (pages/contacto.html)
- Formulario de contacto funcional
- Información de contacto directo
- Preguntas frecuentes
- Soporte y ayuda

## 🎨 Personalización

### Cambiar Colores
Edita las variables CSS en `css/styles.css`:
```css
:root {
  --primary-color: #1e40af;      /* Azul principal */
  --secondary-color: #dc2626;    /* Rojo secundario */
  --text-dark: #1f2937;          /* Texto oscuro */
  /* ... más variables */
}
```

### Cambiar Contenido
- Edita el HTML directamente en los archivos `.html`
- Las rutas relativas funcionan correctamente
- Las imágenes están en la carpeta `images/`

### Agregar Más Clínicas
En `pages/clinicas.html`, copia un bloque de clínica y modifica:
```html
<div class="clinic-card card">
  <!-- Copia y modifica aquí -->
</div>
```

## 🔒 Privacidad y Seguridad

- ✅ Toda la información se procesa en el navegador del cliente
- ✅ No se almacenan datos personales en servidores
- ✅ HTTPS automático en GitHub Pages y Netlify
- ✅ Cumple con estándares de privacidad

## 📞 Información de Contacto

**Email:** info@etsinfopluss.com  
**Teléfono:** +57 1 2345678  
**Ubicación:** Medellín, Colombia

## 👥 Autores

- Juan Jose Restrepo Alvarez
- Joseph Alexander Morales Cardona
- Emanuel Granados Pulgarin
- Samuel Torres Atehortua
- Jacobo Morales Londoño

**Modalidad:** Prototipo

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo licencia MIT.

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Diseño responsivo y moderno
- **JavaScript Vanilla**: Funcionalidad interactiva
- **Sin dependencias externas**: Máxima compatibilidad

## ✅ Checklist de Verificación

- [x] Todas las páginas funcionan correctamente
- [x] Las imágenes se cargan correctamente
- [x] La navegación funciona en todas las páginas
- [x] Los formularios funcionan
- [x] El diseño es responsivo
- [x] Los tabs son interactivos
- [x] La búsqueda de clínicas funciona
- [x] Los enlaces externos funcionan
- [x] Rutas relativas correctas

## 🚀 Próximos Pasos

1. Personaliza el contenido con tu información
2. Agrega más clínicas según sea necesario
3. Integra con un backend si necesitas guardar datos
4. Implementa análisis con Google Analytics
5. Configura un dominio personalizado

## 📞 Soporte

Si encuentras problemas:
1. Verifica que todos los archivos estén en su lugar
2. Asegúrate de usar un servidor local (no abrir directamente)
3. Revisa la consola del navegador (F12) para errores
4. Verifica las rutas de las imágenes
5. Contacta al equipo de desarrollo

---

**¡Gracias por usar ETS InfoPlus!**

Última actualización: Octubre 2024

