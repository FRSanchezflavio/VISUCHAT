# 📱 Visualizador de Chat de WhatsApp

## Herramienta Forense para Análisis de Conversaciones

Aplicación web profesional para la visualización y análisis forense de conversaciones exportadas de WhatsApp, con cálculo de hashes criptográficos y generación de reportes periciales.

---

## 🎯 Características Principales

- ✅ **Carga de archivos de chat** exportados de WhatsApp (.txt)
- ✅ **Soporte multimedia completo**: imágenes, videos y audios
- ✅ **Cálculo de hashes**: SHA-256 y MD5 para integridad forense
- ✅ **Interfaz tipo WhatsApp**: visualización familiar e intuitiva
- ✅ **Panel informativo**: estadísticas detalladas y metadatos
- ✅ **Generación de reportes**: PDF profesional para documentación legal
- ✅ **100% privado**: procesamiento local, sin envío de datos a servidores
- ✅ **Verificación de integridad**: cadena de custodia digital

---

## 🚀 Instalación y Ejecución

### Prerrequisitos

- Node.js 18+ instalado
- npm o yarn como gestor de paquetes

### Instalación

```bash
# 1. Navegar al directorio del proyecto
cd VISUALIZADOR

# 2. Instalar dependencias
npm install

# 3. Iniciar servidor de desarrollo
npm run dev

# 4. Abrir en el navegador
# La aplicación se ejecutará en http://localhost:5173
```

### Compilar para Producción

```bash
# Crear build optimizado
npm run build

# Vista previa del build
npm run preview
```

---

## 📖 Guía de Uso

### 1. Exportar Chat desde WhatsApp

**En Android/iPhone:**

1. Abrir WhatsApp
2. Entrar a la conversación deseada
3. Tocar el menú (⋮) → **Más** → **Exportar chat**
4. Elegir **"Incluir archivos multimedia"**
5. Guardar el archivo `.txt` y la carpeta de medios

### 2. Cargar el Chat en el Visualizador

1. **Arrastrar y soltar** el archivo `.txt` en la primera zona de carga
2. **(Opcional)** Cargar la carpeta completa de archivos multimedia
3. Esperar el procesamiento automático

### 3. Visualizar y Analizar

- Navegar por la conversación con scroll
- Hacer clic en imágenes/videos/audios para ampliar
- Revisar el **Panel de Información** con:
  - Hashes SHA-256 y MD5
  - Lista de participantes
  - Estadísticas de mensajes
  - Archivos multimedia detectados

### 4. Generar Reporte Forense

1. Hacer clic en **"📥 Exportar Reporte Forense (PDF)"**
2. El PDF se descargará automáticamente con toda la información técnica

---

## 🔧 Estructura del Proyecto

```
VISUALIZADOR/
├── src/
│   ├── components/     # Componentes de UI (FileUpload, ChatViewer, InfoPanel)
│   ├── services/       # Lógica de negocio (parser, hashes, medios, reportes)
│   ├── types/          # Definiciones TypeScript
│   ├── App.tsx         # Componente principal
│   └── main.tsx        # Punto de entrada
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

## 🛡️ Aspectos Forenses

### Integridad de Datos

- **Hash SHA-256**: Estándar criptográfico de 256 bits
- **Hash MD5**: Verificación complementaria de 128 bits
- **Cadena de custodia**: Registro de todas las operaciones
- **Inmutabilidad**: Los archivos originales nunca se modifican

---

## 🔐 Privacidad y Seguridad

- ✅ **100% procesamiento local**: ningún dato se envía a servidores externos
- ✅ **Sin almacenamiento en la nube**: toda la información permanece en tu dispositivo
- ✅ **Sin tracking**: total privacidad del usuario
- ✅ **Código abierto**: transparencia total del funcionamiento

---

## 📊 Tecnologías Utilizadas

- **React 18** - Framework de UI
- **TypeScript** - Type safety
- **Vite** - Build tool ultrarrápido
- **crypto-js** - Cálculo de hashes criptográficos
- **jsPDF** - Generación de reportes PDF
- **date-fns** - Manejo de fechas
- **CSS Modules** - Estilos aislados

---

## 👨‍💻 Autor

**Marcelo G. Montiel**  
Analista Universitario de Sistemas  
Universidad Tecnológica Nacional  
San Miguel de Tucumán, Tucumán, Argentina

> _"Que la sabiduría no sea humillación para tu prójimo"_ - Omar Khayyam

---

## 📄 Licencia

MIT License

Copyright (c) 2025 Marcelo G. Montiel

Se concede permiso, de forma gratuita, a cualquier persona que obtenga una copia de este software.

**EL SOFTWARE SE PROPORCIONA "TAL CUAL", SIN GARANTÍA DE NINGÚN TIPO.**

---

## 🤝 Contribuciones

Las contribuciones son bienvenidas:

1. Fork del repositorio
2. Crear rama para nueva funcionalidad
3. Commit de cambios
4. Push a la rama
5. Abrir Pull Request

---

Made with ❤️ in Tucumán, Argentina 🇦🇷
