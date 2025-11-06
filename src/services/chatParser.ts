import type { Message, MessageType, MediaFile } from '@/types';

/**
 * Expresión regular para parsear mensajes de WhatsApp
 * Soporta formatos: [dd/mm/yyyy HH:MM] o [d/m/yy H:MM]
 */
const WHATSAPP_REGEX =
  /\[?(\d{1,2}\/\d{1,2}\/\d{2,4})[,\s]+(\d{1,2}:\d{2}(?::\d{2})?(?:\s?[AP]M)?)\]?\s?-?\s?([^:]+?):\s?(.+)/;

/**
 * Patrones para detectar archivos multimedia en el texto
 */
const MEDIA_PATTERNS = {
  image: /IMG-(\d{8})-WA(\d{4})\.(jpg|jpeg|png|gif|webp)/i,
  video: /VID-(\d{8})-WA(\d{4})\.(mp4|3gp|mov|avi|webm)/i,
  audio: /(AUD|PTT)-(\d{8})-WA(\d{4})\.(opus|mp3|m4a|ogg|aac|amr)/i,
};

/**
 * Genera un ID único para un mensaje
 */
function generateMessageId(): string {
  return `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Parsea una fecha en formato de WhatsApp
 */
function parseDate(dateStr: string, timeStr: string): Date {
  try {
    // Manejar formato de 12 horas (AM/PM)
    let cleanTime = timeStr.trim();
    let hours = 0;
    let minutes = 0;
    let seconds = 0;

    if (cleanTime.includes('AM') || cleanTime.includes('PM')) {
      const isPM = cleanTime.includes('PM');
      cleanTime = cleanTime.replace(/\s?(AM|PM)/i, '');
      const timeParts = cleanTime.split(':').map(Number);
      hours = timeParts[0];
      minutes = timeParts[1] || 0;
      seconds = timeParts[2] || 0;

      if (isPM && hours !== 12) hours += 12;
      if (!isPM && hours === 12) hours = 0;
    } else {
      const timeParts = cleanTime.split(':').map(Number);
      hours = timeParts[0];
      minutes = timeParts[1] || 0;
      seconds = timeParts[2] || 0;
    }

    // Parsear fecha (dd/mm/yyyy o d/m/yy)
    const dateParts = dateStr.split('/').map(Number);
    let day = dateParts[0];
    let month = dateParts[1] - 1; // JavaScript usa meses 0-11
    let year = dateParts[2];

    // Si el año es de 2 dígitos, convertir a 4 dígitos
    if (year < 100) {
      year += year < 50 ? 2000 : 1900;
    }

    return new Date(year, month, day, hours, minutes, seconds);
  } catch (error) {
    console.error('Error parseando fecha:', dateStr, timeStr, error);
    return new Date();
  }
}

/**
 * Detecta el tipo de mensaje basado en su contenido
 */
function detectMessageType(content: string): MessageType {
  const lowerContent = content.toLowerCase();

  if (
    lowerContent.includes('[imagen omitida]') ||
    lowerContent.includes('image omitted')
  ) {
    return 'image';
  }
  if (
    lowerContent.includes('[video omitido]') ||
    lowerContent.includes('video omitted')
  ) {
    return 'video';
  }
  if (
    lowerContent.includes('[audio omitido]') ||
    lowerContent.includes('audio omitted')
  ) {
    return 'audio';
  }
  if (
    lowerContent.includes('[sticker omitido]') ||
    lowerContent.includes('sticker omitted')
  ) {
    return 'sticker';
  }
  if (
    lowerContent.includes('[documento omitido]') ||
    lowerContent.includes('document omitted')
  ) {
    return 'document';
  }
  if (
    lowerContent.includes('[ubicación omitida]') ||
    lowerContent.includes('location omitted')
  ) {
    return 'location';
  }
  if (
    lowerContent.includes('[contacto omitido]') ||
    lowerContent.includes('contact omitted')
  ) {
    return 'contact';
  }
  if (
    lowerContent.includes('llamó') ||
    lowerContent.includes('called') ||
    lowerContent.includes('missed call')
  ) {
    return 'call';
  }
  if (
    lowerContent.includes('eliminó este mensaje') ||
    lowerContent.includes('deleted this message')
  ) {
    return 'deleted';
  }

  // Detectar patrones de archivos multimedia
  for (const pattern of Object.values(MEDIA_PATTERNS)) {
    if (pattern.test(content)) {
      if (MEDIA_PATTERNS.image.test(content)) return 'image';
      if (MEDIA_PATTERNS.video.test(content)) return 'video';
      if (MEDIA_PATTERNS.audio.test(content)) return 'audio';
    }
  }

  return 'text';
}

/**
 * Detecta información de archivo multimedia en el contenido
 */
function detectMediaFile(content: string): Partial<MediaFile> | null {
  for (const [type, pattern] of Object.entries(MEDIA_PATTERNS)) {
    const match = content.match(pattern);
    if (match) {
      return {
        fileName: match[0],
        filePath: match[0],
        mimeType: getMimeType(type as 'image' | 'video' | 'audio'),
        fileSize: 0,
        hash: '',
      };
    }
  }
  return null;
}

/**
 * Obtiene el tipo MIME basado en el tipo de archivo
 */
function getMimeType(type: 'image' | 'video' | 'audio'): string {
  const mimeTypes = {
    image: 'image/jpeg',
    video: 'video/mp4',
    audio: 'audio/opus',
  };
  return mimeTypes[type];
}

/**
 * Parsea el archivo de texto del chat de WhatsApp
 */
export function parseWhatsAppChat(text: string): Message[] {
  const lines = text.split('\n');
  const messages: Message[] = [];
  let currentMessage: Message | null = null;

  for (const line of lines) {
    const trimmedLine = line.trim();
    if (!trimmedLine) continue;

    const match = trimmedLine.match(WHATSAPP_REGEX);

    if (match) {
      // Si hay un mensaje previo, guardarlo
      if (currentMessage) {
        messages.push(currentMessage);
      }

      const [, date, time, sender, content] = match;

      const messageType = detectMessageType(content);
      const mediaInfo = detectMediaFile(content);

      currentMessage = {
        id: generateMessageId(),
        timestamp: parseDate(date, time),
        sender: sender.trim(),
        content: content.trim(),
        type: messageType,
        mediaFile: mediaInfo as MediaFile | undefined,
        isOwn: false, // Se actualizará después según el análisis de participantes
      };
    } else if (currentMessage) {
      // Continuación de mensaje multilínea
      currentMessage.content += '\n' + trimmedLine;
    }
  }

  // Agregar el último mensaje
  if (currentMessage) {
    messages.push(currentMessage);
  }

  return messages;
}

/**
 * Identifica los participantes únicos del chat
 */
export function identifyParticipants(messages: Message[]): string[] {
  const participants = new Set<string>();
  messages.forEach(msg => {
    if (msg.type !== 'system') {
      participants.add(msg.sender);
    }
  });
  return Array.from(participants);
}

/**
 * Marca mensajes como propios basado en un criterio
 * (Por defecto, el primer participante se considera "propio")
 */
export function markOwnMessages(
  messages: Message[],
  ownIdentifier?: string
): Message[] {
  const participants = identifyParticipants(messages);
  const own = ownIdentifier || participants[0];

  return messages.map(msg => ({
    ...msg,
    isOwn: msg.sender === own,
  }));
}

/**
 * Calcula estadísticas del chat
 */
export function calculateStatistics(messages: Message[]) {
  const stats = {
    totalMessages: messages.length,
    messagesByParticipant: {} as Record<string, number>,
    mediaByType: {
      images: 0,
      videos: 0,
      audios: 0,
      documents: 0,
    },
    dateRange: {
      start: messages[0]?.timestamp || new Date(),
      end: messages[messages.length - 1]?.timestamp || new Date(),
    },
  };

  messages.forEach(msg => {
    // Contar mensajes por participante
    stats.messagesByParticipant[msg.sender] =
      (stats.messagesByParticipant[msg.sender] || 0) + 1;

    // Contar tipos de multimedia
    switch (msg.type) {
      case 'image':
        stats.mediaByType.images++;
        break;
      case 'video':
        stats.mediaByType.videos++;
        break;
      case 'audio':
        stats.mediaByType.audios++;
        break;
      case 'document':
        stats.mediaByType.documents++;
        break;
    }
  });

  return stats;
}
