import React from 'react';
import type { Message } from '@/types';
import { formatDuration } from '@/services/mediaManager';
import styles from './MessageBubble.module.css';

interface MessageBubbleProps {
  message: Message;
  onMediaClick?: () => void;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({
  message,
  onMediaClick,
}) => {
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('es-AR', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const renderMediaContent = () => {
    if (!message.mediaFile) return null;

    switch (message.type) {
      case 'image':
        return (
          <div className={styles.mediaContainer} onClick={onMediaClick}>
            {message.mediaFile.thumbnail ? (
              <img
                src={message.mediaFile.thumbnail}
                alt={message.mediaFile.fileName}
                className={styles.imageThumbnail}
              />
            ) : (
              <div className={styles.mediaPlaceholder}>
                <span className={styles.mediaIcon}>🖼️</span>
                <span className={styles.mediaText}>[Imagen]</span>
                <span className={styles.fileName}>
                  {message.mediaFile.fileName}
                </span>
              </div>
            )}
            {message.mediaFile.dimensions && (
              <div className={styles.mediaInfo}>
                📏 {message.mediaFile.dimensions.width}x
                {message.mediaFile.dimensions.height}
                {message.mediaFile.fileSize > 0 &&
                  ` • ${formatFileSize(message.mediaFile.fileSize)}`}
              </div>
            )}
          </div>
        );

      case 'video':
        return (
          <div className={styles.mediaContainer} onClick={onMediaClick}>
            <div className={styles.mediaPlaceholder}>
              <span className={styles.mediaIcon}>🎥</span>
              <span className={styles.mediaText}>[Video]</span>
              <span className={styles.fileName}>
                {message.mediaFile.fileName}
              </span>
              {message.mediaFile.duration && (
                <span className={styles.duration}>
                  📹 {formatDuration(message.mediaFile.duration)}
                  {message.mediaFile.fileSize > 0 &&
                    ` • ${formatFileSize(message.mediaFile.fileSize)}`}
                </span>
              )}
            </div>
          </div>
        );

      case 'audio':
        return (
          <div className={styles.mediaContainer} onClick={onMediaClick}>
            <div className={styles.audioPlaceholder}>
              <span className={styles.mediaIcon}>🎵</span>
              <span className={styles.mediaText}>[Nota de voz]</span>
              {message.mediaFile.duration && (
                <span className={styles.duration}>
                  {formatDuration(message.mediaFile.duration)}
                </span>
              )}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
  };

  return (
    <div
      className={`${styles.messageWrapper} ${
        message.isOwn ? styles.own : styles.other
      }`}
    >
      <div className={styles.messageContainer}>
        {!message.isOwn && (
          <div className={styles.sender}>{message.sender}</div>
        )}

        {renderMediaContent()}

        {message.type === 'text' && (
          <div className={styles.content}>{message.content}</div>
        )}

        <div className={styles.timestamp}>{formatTime(message.timestamp)}</div>
      </div>
    </div>
  );
};
