import React, { useState, useCallback } from 'react';
import { FileUpload } from './components/FileUpload/FileUpload';
import { ChatViewer } from './components/ChatViewer/ChatViewer';
import { InfoPanel } from './components/InfoPanel/InfoPanel';
import type { ChatData, Message, LoadingState } from './types';
import {
  parseWhatsAppChat,
  identifyParticipants,
  markOwnMessages,
  calculateStatistics,
} from './services/chatParser';
import { calculateHashes } from './services/hashCalculator';
import {
  loadMediaFiles,
  associateMediaWithMessages,
} from './services/mediaManager';
import './App.css';

function App() {
  const [chatData, setChatData] = useState<ChatData | null>(null);
  const [loadingState, setLoadingState] = useState<LoadingState>({
    isLoading: false,
    progress: 0,
    message: '',
  });
  const [reversed, setReversed] = useState(false);

  const handleChatFileLoad = useCallback(async (file: File) => {
    try {
      setLoadingState({
        isLoading: true,
        progress: 25,
        message: 'Leyendo archivo de chat...',
      });

      // Leer el archivo de texto
      const text = await file.text();

      setLoadingState({
        isLoading: true,
        progress: 40,
        message: 'Calculando hashes...',
      });

      // Calcular hashes del archivo
      const { sha256, md5 } = await calculateHashes(file);

      setLoadingState({
        isLoading: true,
        progress: 60,
        message: 'Parseando mensajes...',
      });

      // Parsear el chat
      let messages = parseWhatsAppChat(text);
      const participants = identifyParticipants(messages);
      messages = markOwnMessages(messages);

      setLoadingState({
        isLoading: true,
        progress: 80,
        message: 'Calculando estadísticas...',
      });

      // Calcular estadísticas
      const statistics = calculateStatistics(messages);

      setLoadingState({
        isLoading: true,
        progress: 100,
        message: 'Completado',
      });

      // Crear el objeto de datos del chat
      const data: ChatData = {
        fileName: file.name,
        fileSize: file.size,
        hashSHA256: sha256,
        hashMD5: md5,
        participants,
        messages,
        mediaFiles: new Map(),
        statistics,
        loadedAt: new Date(),
      };

      setChatData(data);

      // Reset loading state
      setTimeout(() => {
        setLoadingState({
          isLoading: false,
          progress: 0,
          message: '',
        });
      }, 500);
    } catch (error) {
      console.error('Error al procesar el archivo de chat:', error);
      setLoadingState({
        isLoading: false,
        progress: 0,
        message: '',
        error:
          'Error al procesar el archivo. Verifica que sea un archivo de chat de WhatsApp válido.',
      });
      alert(
        'Error al procesar el archivo. Verifica que sea un archivo de chat de WhatsApp válido.'
      );
    }
  }, []);

  const handleMediaFilesLoad = useCallback(
    async (files: FileList) => {
      if (!chatData) {
        alert('Primero debes cargar el archivo de chat de texto.');
        return;
      }

      try {
        setLoadingState({
          isLoading: true,
          progress: 0,
          message: 'Cargando archivos multimedia...',
        });

        // Cargar archivos multimedia
        const mediaFiles = await loadMediaFiles(files, progress => {
          setLoadingState({
            isLoading: true,
            progress: Math.round(progress),
            message: `Procesando archivos multimedia... ${Math.round(
              progress
            )}%`,
          });
        });

        // Asociar archivos multimedia con mensajes
        const updatedMessages = associateMediaWithMessages(
          chatData.messages,
          mediaFiles
        );

        // Recalcular estadísticas
        const statistics = calculateStatistics(updatedMessages);

        // Actualizar chatData
        setChatData({
          ...chatData,
          messages: updatedMessages,
          mediaFiles,
          statistics,
        });

        setLoadingState({
          isLoading: false,
          progress: 0,
          message: '',
        });

        alert(
          `✓ ${mediaFiles.size} archivo(s) multimedia cargado(s) exitosamente.`
        );
      } catch (error) {
        console.error('Error al cargar archivos multimedia:', error);
        setLoadingState({
          isLoading: false,
          progress: 0,
          message: '',
          error: 'Error al procesar archivos multimedia.',
        });
        alert('Error al procesar archivos multimedia.');
      }
    },
    [chatData]
  );

  const handleMediaClick = useCallback((message: Message) => {
    // Por ahora solo mostramos un alert. En una versión completa, esto abriría un modal.
    if (message.mediaFile) {
      alert(
        `Archivo multimedia: ${message.mediaFile.fileName}\nTipo: ${
          message.type
        }\nHash: ${message.mediaFile.hash || 'No disponible'}`
      );
    }
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1 className="App-title">📱 Visualizador de Chat de WhatsApp</h1>
        <p className="App-subtitle">
          Herramienta Forense para Análisis de Conversaciones
        </p>
      </header>

      <main className="App-main">
        {!chatData ? (
          <FileUpload
            onChatFileLoad={handleChatFileLoad}
            onMediaFilesLoad={handleMediaFilesLoad}
            isLoading={loadingState.isLoading}
          />
        ) : (
          <>
            <div className="App-controls">
              <button
                onClick={() => setReversed(!reversed)}
                className="control-button"
              >
                🔄 {reversed ? 'Orden Original' : 'Invertir Orden'}
              </button>
              <button
                onClick={() => {
                  setChatData(null);
                  setReversed(false);
                }}
                className="control-button secondary"
              >
                📄 Cargar Nuevo Chat
              </button>
            </div>

            <InfoPanel chatData={chatData} />

            <ChatViewer
              messages={chatData.messages}
              onMediaClick={handleMediaClick}
              reversed={reversed}
            />
          </>
        )}

        {loadingState.isLoading && (
          <div className="loading-overlay">
            <div className="loading-content">
              <div className="spinner"></div>
              <p>{loadingState.message}</p>
              {loadingState.progress > 0 && (
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${loadingState.progress}%` }}
                  ></div>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      <footer className="App-footer">
        <div className="footer-content">
          <p className="footer-title">Diseñado por Marcelo G. Montiel</p>
          <p>Analista Universitario de Sistemas</p>
          <p>Universidad Tecnológica Nacional</p>
          <p>San Miguel de Tucumán, Tucumán, Argentina</p>
          <p className="footer-quote">
            "Que la sabiduría no sea humillación para tu prójimo" - Omar Khayyam
          </p>
          <p className="footer-copyright">
            © 2025 - Código abierto bajo licencia MIT
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
