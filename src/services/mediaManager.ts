import type { MediaFile } from '@/types';
import { calculateHashes } from './hashCalculator';

/**
 * Carga archivos multimedia y genera información completa
 */
export async function loadMediaFiles(
  files: FileList | File[],
  onProgress?: (progress: number) => void
): Promise<Map<string, MediaFile>> {
  const mediaMap = new Map<string, MediaFile>();
  const fileArray = Array.from(files);
  const total = fileArray.length;

  for (let i = 0; i < fileArray.length; i++) {
    const file = fileArray[i];

    try {
      const mediaFile = await processMediaFile(file);
      mediaMap.set(file.name, mediaFile);

      if (onProgress) {
        onProgress(((i + 1) / total) * 100);
      }
    } catch (error) {
      console.error(`Error procesando archivo ${file.name}:`, error);
    }
  }

  return mediaMap;
}

/**
 * Procesa un archivo multimedia individual
 */
async function processMediaFile(file: File): Promise<MediaFile> {
  const { sha256, md5 } = await calculateHashes(file);
  const blob = new Blob([await file.arrayBuffer()], { type: file.type });

  // Generar thumbnail para imágenes
  let thumbnail: string | undefined;
  if (file.type.startsWith('image/')) {
    thumbnail = await generateThumbnail(file);
  }

  // Extraer metadatos
  const metadata = await extractMetadata(file);

  return {
    fileName: file.name,
    filePath: file.name,
    fileSize: file.size,
    mimeType: file.type,
    hash: sha256,
    blob,
    thumbnail,
    ...metadata,
  };
}

/**
 * Genera un thumbnail de una imagen
 */
export async function generateThumbnail(
  imageFile: File,
  maxWidth: number = 300
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = e => {
      const img = new Image();

      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ratio = maxWidth / img.width;
        canvas.width = maxWidth;
        canvas.height = img.height * ratio;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('No se pudo obtener contexto del canvas'));
          return;
        }

        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.7));
      };

      img.onerror = () => {
        reject(new Error('Error al cargar imagen para thumbnail'));
      };

      img.src = e.target?.result as string;
    };

    reader.onerror = () => {
      reject(new Error('Error al leer archivo de imagen'));
    };

    reader.readAsDataURL(imageFile);
  });
}

/**
 * Extrae metadatos de archivos multimedia
 */
async function extractMetadata(file: File): Promise<{
  dimensions?: { width: number; height: number };
  duration?: number;
}> {
  if (file.type.startsWith('image/')) {
    return { dimensions: await getImageDimensions(file) };
  } else if (file.type.startsWith('video/')) {
    return await getVideoMetadata(file);
  } else if (file.type.startsWith('audio/')) {
    return { duration: await getAudioDuration(file) };
  }

  return {};
}

/**
 * Obtiene dimensiones de una imagen
 */
async function getImageDimensions(
  file: File
): Promise<{ width: number; height: number }> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);

    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve({ width: img.width, height: img.height });
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Error al cargar imagen'));
    };

    img.src = url;
  });
}

/**
 * Obtiene metadatos de video
 */
async function getVideoMetadata(file: File): Promise<{
  dimensions: { width: number; height: number };
  duration: number;
}> {
  return new Promise((resolve, reject) => {
    const video = document.createElement('video');
    const url = URL.createObjectURL(file);

    video.preload = 'metadata';

    video.onloadedmetadata = () => {
      URL.revokeObjectURL(url);
      resolve({
        dimensions: {
          width: video.videoWidth,
          height: video.videoHeight,
        },
        duration: video.duration,
      });
    };

    video.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Error al cargar video'));
    };

    video.src = url;
  });
}

/**
 * Obtiene duración de audio
 */
async function getAudioDuration(file: File): Promise<number> {
  return new Promise((resolve, reject) => {
    const audio = new Audio();
    const url = URL.createObjectURL(file);

    audio.preload = 'metadata';

    audio.onloadedmetadata = () => {
      URL.revokeObjectURL(url);
      resolve(audio.duration);
    };

    audio.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Error al cargar audio'));
    };

    audio.src = url;
  });
}

/**
 * Formatea el tamaño de archivo a formato legible
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
}

/**
 * Formatea la duración en segundos a mm:ss
 */
export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

/**
 * Asocia archivos multimedia con mensajes
 */
export function associateMediaWithMessages(
  messages: any[],
  mediaFiles: Map<string, MediaFile>
): any[] {
  return messages.map(message => {
    if (message.mediaFile && message.mediaFile.fileName) {
      const mediaFile = mediaFiles.get(message.mediaFile.fileName);
      if (mediaFile) {
        return {
          ...message,
          mediaFile: {
            ...message.mediaFile,
            ...mediaFile,
          },
        };
      }
    }
    return message;
  });
}
