import React from 'react';
import type { Message } from '@/types';
import { MessageBubble } from './MessageBubble';
import styles from './ChatViewer.module.css';

interface ChatViewerProps {
  messages: Message[];
  onMediaClick?: (message: Message) => void;
  reversed?: boolean;
}

export const ChatViewer: React.FC<ChatViewerProps> = ({
  messages,
  onMediaClick,
  reversed = false,
}) => {
  const displayMessages = reversed ? [...messages].reverse() : messages;

  if (messages.length === 0) {
    return (
      <div className={styles.emptyState}>
        <p>No hay mensajes para mostrar</p>
        <p className={styles.hint}>Carga un archivo de chat para comenzar</p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      {/* Header tipo WhatsApp */}
      <div className={styles.header}>
        <div className={styles.encryption}>
          <span className={styles.lockIcon}>🔒</span>
          <span className={styles.encryptionText}>
            Los mensajes y las llamadas están cifrados de extremo a extremo.
          </span>
        </div>
      </div>

      {/* Área de mensajes */}
      <div className={styles.messagesArea}>
        {displayMessages.map(message => (
          <MessageBubble
            key={message.id}
            message={message}
            onMediaClick={() => onMediaClick?.(message)}
          />
        ))}
      </div>
    </div>
  );
};
