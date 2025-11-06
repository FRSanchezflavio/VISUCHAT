import React from 'react';
import type { ChatData } from '@/types';
import { formatFileSize } from '@/services/mediaManager';
import {
  generateForensicReport,
  downloadReport,
  downloadHashesFile,
} from '@/services/reportGenerator';
import styles from './InfoPanel.module.css';

interface InfoPanelProps {
  chatData: ChatData | null;
}

export const InfoPanel: React.FC<InfoPanelProps> = ({ chatData }) => {
  if (!chatData) {
    return null;
  }

  const handleExportReport = () => {
    const doc = generateForensicReport(chatData);
    const fileName = `reporte_forense_${chatData.fileName.replace(
      '.txt',
      ''
    )}_${new Date().toISOString().split('T')[0]}.pdf`;
    downloadReport(doc, fileName);
  };

  const handleExportHashes = () => {
    const fileName = `hashes_${chatData.fileName.replace('.txt', '')}_${
      new Date().toISOString().split('T')[0]
    }.txt`;
    downloadHashesFile(chatData, fileName);
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('es-AR', {
      day: 'numeric',
      month: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>
        📊 Información y Hashes del Archivo Cargado
      </h3>

      <div className={styles.section}>
        <div className={styles.infoRow}>
          <span className={styles.label}>Nombre:</span>
          <span className={styles.value}>{chatData.fileName}</span>
        </div>

        <div className={styles.infoRow}>
          <span className={styles.label}>Tamaño:</span>
          <span className={styles.value}>
            {formatFileSize(chatData.fileSize)}
          </span>
        </div>

        <div className={styles.hashRow}>
          <span className={styles.label}>Hash SHA-256:</span>
          <span className={styles.hash}>{chatData.hashSHA256}</span>
        </div>

        <div className={styles.hashRow}>
          <span className={styles.label}>Hash MD5:</span>
          <span className={styles.hash}>{chatData.hashMD5}</span>
        </div>
      </div>

      <div className={styles.section}>
        <div className={styles.sectionTitle}>👥 Participantes</div>
        <ul className={styles.participantList}>
          {chatData.participants.map((participant, index) => (
            <li key={index} className={styles.participant}>
              {participant}
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.section}>
        <div className={styles.sectionTitle}>📈 Estadísticas</div>
        <div className={styles.stats}>
          <div className={styles.statItem}>
            <span className={styles.statLabel}>💬 Total mensajes:</span>
            <span className={styles.statValue}>
              {chatData.statistics.totalMessages}
            </span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statLabel}>📅 Período:</span>
            <span className={styles.statValue}>
              {formatDate(chatData.statistics.dateRange.start)} -{' '}
              {formatDate(chatData.statistics.dateRange.end)}
            </span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statLabel}>🖼️ Imágenes:</span>
            <span className={styles.statValue}>
              {chatData.statistics.mediaByType.images}
            </span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statLabel}>🎥 Videos:</span>
            <span className={styles.statValue}>
              {chatData.statistics.mediaByType.videos}
            </span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statLabel}>🎵 Audios:</span>
            <span className={styles.statValue}>
              {chatData.statistics.mediaByType.audios}
            </span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statLabel}>📄 Documentos:</span>
            <span className={styles.statValue}>
              {chatData.statistics.mediaByType.documents}
            </span>
          </div>
        </div>
      </div>

      <div className={styles.section}>
        <div className={styles.sectionTitle}>💬 Mensajes por Participante</div>
        <div className={styles.messagesByParticipant}>
          {Object.entries(chatData.statistics.messagesByParticipant).map(
            ([participant, count]) => (
              <div key={participant} className={styles.participantStat}>
                <span className={styles.participantName}>{participant}</span>
                <span className={styles.participantCount}>
                  {count} mensajes
                </span>
              </div>
            )
          )}
        </div>
      </div>

      <div className={styles.actions}>
        <button onClick={handleExportReport} className={styles.primaryButton}>
          📥 Exportar Reporte Forense (PDF)
        </button>
        <button onClick={handleExportHashes} className={styles.secondaryButton}>
          📋 Exportar Listado de Hashes (TXT)
        </button>
      </div>
    </div>
  );
};
