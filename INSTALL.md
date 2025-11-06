# Instrucciones de Instalación y Desarrollo

## 📦 Instalación Paso a Paso

### 1. Verificar Prerequisitos

Antes de comenzar, asegúrate de tener instalado:

```bash
# Verificar Node.js (debe ser v18 o superior)
node --version

# Verificar npm
npm --version
```

Si no tienes Node.js instalado, descárgalo desde: https://nodejs.org/

### 2. Instalar Dependencias

Abre una terminal en la carpeta del proyecto y ejecuta:

```bash
npm install
```

Este comando instalará todas las dependencias necesarias:

- React y React DOM
- TypeScript
- Vite
- crypto-js (para hashes)
- jsPDF (para reportes)
- date-fns (para fechas)
- Y todas las dependencias de desarrollo

### 3. Iniciar en Modo Desarrollo

```bash
npm run dev
```

La aplicación se abrirá automáticamente en tu navegador en `http://localhost:5173`

### 4. Compilar para Producción

```bash
npm run build
```

Los archivos compilados estarán en la carpeta `dist/`

### 5. Vista Previa del Build de Producción

```bash
npm run preview
```

## 🔧 Scripts Disponibles

- `npm run dev` - Inicia servidor de desarrollo con hot reload
- `npm run build` - Compila para producción
- `npm run preview` - Vista previa del build de producción
- `npm run lint` - Ejecuta el linter para verificar el código

## 🐛 Solución de Problemas Comunes

### Error: "Cannot find module"

**Solución:**

```bash
rm -rf node_modules
rm package-lock.json
npm install
```

### Error: "Port 5173 is already in use"

**Solución:**

- Cierra otras instancias de Vite
- O cambia el puerto en `vite.config.ts`

### Error de TypeScript

**Solución:**

```bash
# Verificar configuración de TypeScript
npx tsc --noEmit
```

### Errores de dependencias

**Solución:**

```bash
# Limpiar caché de npm
npm cache clean --force

# Reinstalar
npm install
```

## 📱 Estructura de Archivos Generados

```
dist/
├── assets/
│   ├── index-[hash].js      # JavaScript compilado
│   └── index-[hash].css     # CSS compilado
└── index.html               # HTML principal
```

## 🚀 Despliegue

### Opción 1: Vercel

1. Instalar Vercel CLI:

```bash
npm install -g vercel
```

2. Desplegar:

```bash
vercel --prod
```

### Opción 2: Netlify

1. Instalar Netlify CLI:

```bash
npm install -g netlify-cli
```

2. Desplegar:

```bash
npm run build
netlify deploy --prod --dir=dist
```

### Opción 3: GitHub Pages

1. Agregar en `vite.config.ts`:

```typescript
base: '/nombre-repositorio/'
```

2. Build y deploy:

```bash
npm run build
# Subir carpeta dist/ a GitHub Pages
```

## 💡 Consejos de Desarrollo

1. **Hot Reload**: Los cambios se reflejan automáticamente en desarrollo
2. **TypeScript**: El editor mostrará errores en tiempo real
3. **CSS Modules**: Los estilos están aislados por componente
4. **Console**: Abre las DevTools para ver logs y errores

## 📚 Recursos Adicionales

- [Documentación de React](https://react.dev/)
- [Documentación de Vite](https://vitejs.dev/)
- [Documentación de TypeScript](https://www.typescriptlang.org/)
- [Guía de CSS Modules](https://github.com/css-modules/css-modules)

## ⚡ Optimizaciones

El proyecto ya incluye:

- ✅ Code splitting automático
- ✅ Tree shaking
- ✅ Minificación de código
- ✅ Optimización de imágenes
- ✅ Lazy loading de componentes

## 🔐 Seguridad

- No hay secrets ni API keys necesarias
- Todo el procesamiento es local
- No se envían datos a servidores externos
- Los archivos se procesan en el navegador

## 📊 Tamaño del Bundle

Build de producción aproximado:

- JavaScript: ~200-300 KB (gzipped)
- CSS: ~20-30 KB (gzipped)
- Total: ~220-330 KB

## 🎨 Personalización

Para personalizar colores y estilos, edita:

- `src/App.css` - Estilos globales
- `src/components/*/[Component].module.css` - Estilos por componente

## 📝 Notas

- El proyecto usa ESLint para mantener código limpio
- TypeScript está configurado en modo estricto
- Los errores de compilación bloquean el build (intencional)
