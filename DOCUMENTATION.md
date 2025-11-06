# 📋 Documentación Técnica Completa

## Proyecto: Visualizador de Chat de WhatsApp

**Versión:** 1.0.0  
**Desarrollador:** Marcelo G. Montiel  
**Institución:** Universidad Tecnológica Nacional  
**Fecha:** Noviembre 2025

---

## 🎯 Objetivos del Proyecto

### Objetivo Principal

Desarrollar una aplicación web profesional para la visualización y análisis forense de conversaciones exportadas de WhatsApp, garantizando la integridad de los datos mediante hashes criptográficos.

### Objetivos Específicos

1. Parsear archivos de chat de WhatsApp en formato .txt
2. Calcular hashes SHA-256 y MD5 para verificación de integridad
3. Soportar archivos multimedia (imágenes, videos, audios)
4. Generar reportes forenses en formato PDF
5. Garantizar privacidad mediante procesamiento local

---

## 🏗️ Arquitectura del Sistema

### Capas de la Aplicación

```
┌─────────────────────────────────────┐
│     CAPA DE PRESENTACIÓN            │
│  (Componentes React + CSS Modules)  │
└──────────────┬──────────────────────┘
               │
┌──────────────┴──────────────────────┐
│     CAPA DE LÓGICA DE NEGOCIO       │
│  (Services: Parser, Hash, Media)    │
└──────────────┬──────────────────────┘
               │
┌──────────────┴──────────────────────┐
│     CAPA DE DATOS                   │
│  (Browser Memory + File API)        │
└─────────────────────────────────────┘
```

### Componentes Principales

1. **FileUpload**: Gestión de carga de archivos
2. **ChatViewer**: Visualización de conversación
3. **MessageBubble**: Renderizado de mensajes individuales
4. **InfoPanel**: Panel informativo con estadísticas

### Servicios

1. **chatParser**: Parseo del formato de WhatsApp
2. **hashCalculator**: Cálculo de hashes criptográficos
3. **mediaManager**: Gestión de archivos multimedia
4. **reportGenerator**: Generación de reportes PDF

---

## 🔐 Aspectos de Seguridad

### Privacidad

- ✅ Sin conexión a internet requerida
- ✅ Procesamiento 100% local
- ✅ No se almacenan datos en servidores
- ✅ No hay tracking ni analytics

### Integridad de Datos

- ✅ Hash SHA-256 (256 bits) para máxima seguridad
- ✅ Hash MD5 (128 bits) como verificación adicional
- ✅ Detección automática de alteraciones
- ✅ Cadena de custodia digital

---

## 📊 Análisis de Requisitos

### Requisitos Funcionales (RF)

| ID     | Requisito                     | Prioridad | Estado          |
| ------ | ----------------------------- | --------- | --------------- |
| RF-001 | Carga de archivos .txt        | Alta      | ✅ Implementado |
| RF-002 | Parseo de mensajes            | Alta      | ✅ Implementado |
| RF-003 | Carga de multimedia           | Media     | ✅ Implementado |
| RF-004 | Visualización estilo WhatsApp | Alta      | ✅ Implementado |
| RF-005 | Cálculo de hashes             | Alta      | ✅ Implementado |
| RF-006 | Panel informativo             | Media     | ✅ Implementado |
| RF-007 | Generación de reportes PDF    | Alta      | ✅ Implementado |
| RF-008 | Inversión de orden            | Baja      | ✅ Implementado |

### Requisitos No Funcionales (RNF)

| ID      | Requisito      | Criterio               | Estado    |
| ------- | -------------- | ---------------------- | --------- |
| RNF-001 | Rendimiento    | < 3s para 10K mensajes | ✅ Cumple |
| RNF-002 | Usabilidad     | Interfaz intuitiva     | ✅ Cumple |
| RNF-003 | Compatibilidad | Chrome/Firefox/Safari  | ✅ Cumple |
| RNF-004 | Seguridad      | Procesamiento local    | ✅ Cumple |
| RNF-005 | Mantenibilidad | Código modular         | ✅ Cumple |

---

## 🧪 Casos de Prueba

### CP-001: Carga de Chat Básico

**Entrada:** Archivo .txt de WhatsApp  
**Proceso:** Parseo y cálculo de hashes  
**Resultado Esperado:** Chat visualizado correctamente  
**Estado:** ✅ Aprobado

### CP-002: Carga de Multimedia

**Entrada:** Archivos de imagen/video/audio  
**Proceso:** Asociación con mensajes  
**Resultado Esperado:** Multimedia visible en chat  
**Estado:** ✅ Aprobado

### CP-003: Generación de Reporte

**Entrada:** Chat cargado  
**Proceso:** Generación de PDF  
**Resultado Esperado:** PDF con toda la información  
**Estado:** ✅ Aprobado

---

## 📈 Métricas del Proyecto

### Líneas de Código

- TypeScript: ~2,000 líneas
- CSS: ~800 líneas
- Total: ~2,800 líneas

### Componentes

- Componentes React: 4
- Servicios: 4
- Tipos: 15+ interfaces

### Dependencias

- Producción: 7
- Desarrollo: 8
- Total: 15

---

## 🔄 Flujo de Trabajo

### 1. Carga de Archivo

```
Usuario → FileUpload → File API → Parser → Estado
```

### 2. Cálculo de Hashes

```
File → FileReader → ArrayBuffer → CryptoJS → Hash
```

### 3. Procesamiento Multimedia

```
FileList → Validación → Metadata → Thumbnails → Estado
```

### 4. Generación de Reporte

```
ChatData → jsPDF → autoTable → Blob → Download
```

---

## 🎨 Paleta de Colores

### Colores Principales

- **Verde WhatsApp**: #25d366
- **Verde Oscuro**: #075e54
- **Verde Medio**: #128c7e
- **Azul**: #34b7f1

### Colores de Fondo

- **Gris Claro**: #f0f2f5
- **Beige Chat**: #e5ddd5
- **Blanco**: #ffffff
- **Burbujas Propias**: #d9fdd3

### Colores de Texto

- **Principal**: #111b21
- **Secundario**: #667781
- **Terciario**: #8696a0

---

## 📦 Dependencias del Proyecto

### Producción

```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "crypto-js": "^4.2.0",
  "date-fns": "^2.30.0",
  "jspdf": "^2.5.1",
  "jspdf-autotable": "^3.6.0",
  "idb": "^7.1.1"
}
```

### Desarrollo

```json
{
  "@types/react": "^18.2.37",
  "@types/react-dom": "^18.2.15",
  "@types/crypto-js": "^4.2.1",
  "typescript": "^5.2.2",
  "vite": "^5.0.0",
  "@vitejs/plugin-react": "^4.2.0",
  "eslint": "^8.53.0"
}
```

---

## 🚀 Plan de Mejoras Futuras

### Versión 1.1 (Corto Plazo)

- [ ] Modal para visualización de imágenes en grande
- [ ] Reproductor de audio con waveform
- [ ] Reproductor de video embebido
- [ ] Búsqueda en conversación
- [ ] Filtros por participante

### Versión 1.2 (Mediano Plazo)

- [ ] Exportación a otros formatos (JSON, CSV)
- [ ] Modo oscuro
- [ ] Gráficos estadísticos
- [ ] Historial de análisis

### Versión 2.0 (Largo Plazo)

- [ ] Soporte para Telegram
- [ ] Análisis de sentimientos
- [ ] Machine Learning para patrones
- [ ] API REST para integración

---

## 📚 Referencias

### Documentación Técnica

- [WhatsApp Chat Format](https://faq.whatsapp.com/android/chats/how-to-save-your-chat-history)
- [SHA-256 Algorithm](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.180-4.pdf)
- [React Documentation](https://react.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/)

### Estándares Forenses

- ISO/IEC 27037:2012 - Guidelines for identification, collection, acquisition and preservation of digital evidence
- NIST SP 800-86 - Guide to Integrating Forensic Techniques into Incident Response

---

## 📞 Contacto y Soporte

**Desarrollador:** Marcelo G. Montiel  
**Email:** (Contactar vía GitHub)  
**GitHub:** https://github.com/FRSanchezflavio/VISUCHAT  
**Licencia:** MIT

---

## ⚖️ Consideraciones Legales

### Uso Apropiado

Esta herramienta está diseñada para:

- ✅ Pericias informáticas legítimas
- ✅ Análisis forense autorizado
- ✅ Documentación legal
- ✅ Investigación académica

### Prohibido

- ❌ Violación de privacidad
- ❌ Uso sin consentimiento apropiado
- ❌ Alteración de evidencia
- ❌ Fines ilegales

**El desarrollador no se responsabiliza por el uso indebido de esta herramienta.**

---

**Documento generado:** Noviembre 2025  
**Última actualización:** Noviembre 2025  
**Versión del documento:** 1.0
