/**
 * Tipo de mensaje de WhatsApp
 */
export type MessageType =
  | 'text'
  | 'image'
  | 'video'
  | 'audio'
  | 'system'
  | 'call'
  | 'document'
  | 'location'
  | 'contact'
  | 'sticker'
  | 'deleted';

/**
 * Archivo multimedia asociado a un mensaje
 */
export interface MediaFile {
  fileName: string;
  filePath: string;
  fileSize: number;
  mimeType: string;
  hash: string;
  blob?: Blob;
  thumbnail?: string;
  duration?: number; // para audio/video en segundos
  dimensions?: {
    width: number;
    height: number;
  };
}

/**
 * Mensaje individual del chat
 */
export interface Message {
  id: string;
  timestamp: Date;
  sender: string;
  content: string;
  type: MessageType;
  mediaFile?: MediaFile;
  isOwn: boolean;
}

/**
 * Estadísticas del chat
 */
export interface ChatStatistics {
  totalMessages: number;
  messagesByParticipant: Record<string, number>;
  mediaByType: {
    images: number;
    videos: number;
    audios: number;
    documents: number;
  };
  dateRange: {
    start: Date;
    end: Date;
  };
}

/**
 * Información de hash de un archivo
 */
export interface FileHash {
  sha256: string;
  md5: string;
}

/**
 * Datos completos del chat
 */
export interface ChatData {
  fileName: string;
  fileSize: number;
  hashSHA256: string;
  hashMD5: string;
  participants: string[];
  messages: Message[];
  mediaFiles: Map<string, MediaFile>;
  statistics: ChatStatistics;
  loadedAt: Date;
}

/**
 * Reporte de integridad
 */
export interface IntegrityReport {
  timestamp: Date;
  totalFiles: number;
  verified: boolean;
  details: Map<string, boolean>;
}

/**
 * Cadena de custodia digital
 */
export interface CustodyChain {
  acquisitionTimestamp: Date;
  originalHashes: {
    chatFile: FileHash;
    mediaFiles: Map<string, FileHash>;
  };
  operations: Array<{
    timestamp: Date;
    operation: string;
    user: string;
    affectedFiles: string[];
  }>;
  verificationLog: Array<{
    timestamp: Date;
    verified: boolean;
    hashesMatch: boolean;
  }>;
}

/**
 * Reporte forense
 */
export interface ForensicReport {
  metadata: {
    reportDate: Date;
    analystName: string;
    caseNumber?: string;
  };
  chatFile: {
    fileName: string;
    fileSize: number;
    hashSHA256: string;
    hashMD5: string;
  };
  participants: string[];
  statistics: ChatStatistics;
  mediaFiles: Array<{
    fileName: string;
    fileType: string;
    fileSize: number;
    hashSHA256: string;
    hashMD5: string;
    associatedMessageId: string;
    timestamp: Date;
  }>;
}

/**
 * Estado de carga de archivos
 */
export interface LoadingState {
  isLoading: boolean;
  progress: number;
  message: string;
  error?: string;
}
