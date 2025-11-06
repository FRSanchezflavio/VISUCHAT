import React, { useState, useCallback } from 'react';
import styles from './FileUpload.module.css';

interface FileUploadProps {
  onChatFileLoad: (file: File) => void;
  onMediaFilesLoad: (files: FileList) => void;
  isLoading?: boolean;
}

export const FileUpload: React.FC<FileUploadProps> = ({
  onChatFileLoad,
  onMediaFilesLoad,
  isLoading = false,
}) => {
  const [chatDragActive, setChatDragActive] = useState(false);
  const [mediaDragActive, setMediaDragActive] = useState(false);
  const [chatFileName, setChatFileName] = useState<string | null>(null);
  const [mediaFilesCount, setMediaFilesCount] = useState<number>(0);

  // Manejadores para drag & drop del archivo de chat
  const handleChatDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setChatDragActive(true);
    } else if (e.type === 'dragleave') {
      setChatDragActive(false);
    }
  }, []);

  const handleChatDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setChatDragActive(false);

      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        const file = e.dataTransfer.files[0];
        if (file.name.endsWith('.txt')) {
          setChatFileName(file.name);
          onChatFileLoad(file);
        } else {
          alert('Por favor, selecciona un archivo .txt de WhatsApp');
        }
      }
    },
    [onChatFileLoad]
  );

  const handleChatFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files[0]) {
        const file = e.target.files[0];
        if (file.name.endsWith('.txt')) {
          setChatFileName(file.name);
          onChatFileLoad(file);
        } else {
          alert('Por favor, selecciona un archivo .txt de WhatsApp');
        }
      }
    },
    [onChatFileLoad]
  );

  // Manejadores para drag & drop de archivos multimedia
  const handleMediaDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setMediaDragActive(true);
    } else if (e.type === 'dragleave') {
      setMediaDragActive(false);
    }
  }, []);

  const handleMediaDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setMediaDragActive(false);

      if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        setMediaFilesCount(e.dataTransfer.files.length);
        onMediaFilesLoad(e.dataTransfer.files);
      }
    },
    [onMediaFilesLoad]
  );

  const handleMediaFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files.length > 0) {
        setMediaFilesCount(e.target.files.length);
        onMediaFilesLoad(e.target.files);
      }
    },
    [onMediaFilesLoad]
  );

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>📱 Visualizador de Chat de WhatsApp</h2>
      <p className={styles.subtitle}>
        Herramienta Forense para Análisis de Conversaciones
      </p>

      {/* Zona de carga del archivo de chat */}
      <div className={styles.uploadSection}>
        <label className={styles.label}>
          📄 Carga tu archivo de chat de WhatsApp (.txt)
        </label>
        <div
          className={`${styles.dropzone} ${
            chatDragActive ? styles.active : ''
          } ${isLoading ? styles.disabled : ''}`}
          onDragEnter={handleChatDrag}
          onDragLeave={handleChatDrag}
          onDragOver={handleChatDrag}
          onDrop={handleChatDrop}
          onClick={() => {
            if (!isLoading) {
              document.getElementById('chatFileInput')?.click();
            }
          }}
        >
          <input
            id="chatFileInput"
            type="file"
            accept=".txt"
            onChange={handleChatFileInput}
            style={{ display: 'none' }}
            disabled={isLoading}
          />
          <div className={styles.dropzoneContent}>
            <span className={styles.icon}>🗂️</span>
            {chatFileName ? (
              <>
                <p className={styles.fileName}>✓ {chatFileName}</p>
                <p className={styles.hint}>Haz clic para cambiar el archivo</p>
              </>
            ) : (
              <>
                <p className={styles.mainText}>Arrastra y suelta aquí</p>
                <p className={styles.secondaryText}>
                  o haz clic para seleccionar
                </p>
                <p className={styles.limits}>
                  Límite: 200MB por archivo • Formato aceptado: TXT
                </p>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Zona de carga de archivos multimedia */}
      <div className={styles.uploadSection}>
        <label className={styles.label}>
          📁 Carga los archivos multimedia (opcional)
        </label>
        <div
          className={`${styles.dropzone} ${styles.mediaDropzone} ${
            mediaDragActive ? styles.active : ''
          } ${isLoading ? styles.disabled : ''}`}
          onDragEnter={handleMediaDrag}
          onDragLeave={handleMediaDrag}
          onDragOver={handleMediaDrag}
          onDrop={handleMediaDrop}
          onClick={() => {
            if (!isLoading) {
              document.getElementById('mediaFileInput')?.click();
            }
          }}
        >
          <input
            id="mediaFileInput"
            type="file"
            multiple
            accept="image/*,video/*,audio/*"
            onChange={handleMediaFileInput}
            style={{ display: 'none' }}
            disabled={isLoading}
            // @ts-ignore
            webkitdirectory=""
            directory=""
          />
          <div className={styles.dropzoneContent}>
            <span className={styles.icon}>🖼️🎥🎵</span>
            {mediaFilesCount > 0 ? (
              <>
                <p className={styles.fileName}>
                  ✓ {mediaFilesCount} archivo{mediaFilesCount > 1 ? 's' : ''}{' '}
                  cargado
                  {mediaFilesCount > 1 ? 's' : ''}
                </p>
                <p className={styles.hint}>
                  Haz clic para cambiar los archivos
                </p>
              </>
            ) : (
              <>
                <p className={styles.mainText}>Archivos multimedia</p>
                <p className={styles.secondaryText}>
                  (Opcional - Imágenes, Videos, Audios)
                </p>
                <p className={styles.limits}>
                  Selecciona toda la carpeta de medios exportados
                </p>
              </>
            )}
          </div>
        </div>
      </div>

      {isLoading && (
        <div className={styles.loadingMessage}>
          <div className={styles.spinner}></div>
          <p>Procesando archivos...</p>
        </div>
      )}
    </div>
  );
};
