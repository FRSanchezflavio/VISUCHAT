import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import type { ChatData, ForensicReport } from '@/types';
import { formatFileSize } from './mediaManager';

/**
 * Genera un reporte forense en formato PDF
 */
export function generateForensicReport(
  chatData: ChatData,
  analystName: string = 'Marcelo G. Montiel',
  caseNumber?: string
): jsPDF {
  const doc = new jsPDF();
  let yPosition = 20;

  // === PORTADA ===
  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.text('REPORTE FORENSE', 105, yPosition, { align: 'center' });

  yPosition += 10;
  doc.setFontSize(16);
  doc.text('ANÁLISIS DE CHAT DE WHATSAPP', 105, yPosition, { align: 'center' });

  yPosition += 20;
  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.text(
    `Fecha de Reporte: ${new Date().toLocaleString('es-AR')}`,
    20,
    yPosition
  );

  yPosition += 8;
  doc.text(`Analista: ${analystName}`, 20, yPosition);

  if (caseNumber) {
    yPosition += 8;
    doc.text(`Caso N°: ${caseNumber}`, 20, yPosition);
  }

  // === SECCIÓN 1: INFORMACIÓN DEL ARCHIVO ===
  yPosition += 20;
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text('1. INFORMACIÓN DEL ARCHIVO', 20, yPosition);

  yPosition += 10;
  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  doc.text(`Nombre: ${chatData.fileName}`, 20, yPosition);

  yPosition += 7;
  doc.text(`Tamaño: ${formatFileSize(chatData.fileSize)}`, 20, yPosition);

  yPosition += 10;
  doc.setFontSize(10);
  doc.text(`Hash SHA-256:`, 20, yPosition);
  yPosition += 5;
  doc.setFontSize(8);
  doc.text(chatData.hashSHA256, 20, yPosition);

  yPosition += 8;
  doc.setFontSize(10);
  doc.text(`Hash MD5: ${chatData.hashMD5}`, 20, yPosition);

  // === SECCIÓN 2: PARTICIPANTES ===
  yPosition += 15;
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text('2. PARTICIPANTES', 20, yPosition);

  yPosition += 10;
  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  chatData.participants.forEach((participant, index) => {
    if (yPosition > 270) {
      doc.addPage();
      yPosition = 20;
    }
    doc.text(`• ${participant}`, 25, yPosition);
    yPosition += 7;
  });

  // === SECCIÓN 3: ESTADÍSTICAS ===
  if (yPosition > 220) {
    doc.addPage();
    yPosition = 20;
  } else {
    yPosition += 10;
  }

  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text('3. ESTADÍSTICAS DE LA CONVERSACIÓN', 20, yPosition);

  yPosition += 10;
  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');

  doc.text(
    `Total de mensajes: ${chatData.statistics.totalMessages}`,
    20,
    yPosition
  );
  yPosition += 7;

  const startDate =
    chatData.statistics.dateRange.start.toLocaleDateString('es-AR');
  const endDate = chatData.statistics.dateRange.end.toLocaleDateString('es-AR');
  doc.text(`Período: ${startDate} - ${endDate}`, 20, yPosition);
  yPosition += 7;

  doc.text(
    `Imágenes: ${chatData.statistics.mediaByType.images}`,
    20,
    yPosition
  );
  yPosition += 7;
  doc.text(`Videos: ${chatData.statistics.mediaByType.videos}`, 20, yPosition);
  yPosition += 7;
  doc.text(`Audios: ${chatData.statistics.mediaByType.audios}`, 20, yPosition);
  yPosition += 7;
  doc.text(
    `Documentos: ${chatData.statistics.mediaByType.documents}`,
    20,
    yPosition
  );

  // === SECCIÓN 4: MENSAJES POR PARTICIPANTE ===
  yPosition += 15;
  if (yPosition > 240) {
    doc.addPage();
    yPosition = 20;
  }

  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text('4. MENSAJES POR PARTICIPANTE', 20, yPosition);
  yPosition += 10;

  const participantData = Object.entries(
    chatData.statistics.messagesByParticipant
  ).map(([name, count]) => [name, count.toString()]);

  autoTable(doc, {
    startY: yPosition,
    head: [['Participante', 'Cantidad de Mensajes']],
    body: participantData,
    theme: 'grid',
    styles: { fontSize: 10 },
    headStyles: { fillColor: [37, 211, 102] },
  });

  // === SECCIÓN 5: ARCHIVOS MULTIMEDIA ===
  doc.addPage();
  yPosition = 20;

  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text('5. ARCHIVOS MULTIMEDIA Y HASHES', 20, yPosition);
  yPosition += 10;

  if (chatData.mediaFiles.size > 0) {
    const mediaData = Array.from(chatData.mediaFiles.values()).map(file => [
      file.fileName,
      formatFileSize(file.fileSize),
      file.hash.substring(0, 32) + '...',
    ]);

    autoTable(doc, {
      startY: yPosition,
      head: [['Nombre de Archivo', 'Tamaño', 'Hash SHA-256 (parcial)']],
      body: mediaData,
      theme: 'grid',
      styles: { fontSize: 8 },
      headStyles: { fillColor: [37, 211, 102] },
      columnStyles: {
        0: { cellWidth: 60 },
        1: { cellWidth: 30 },
        2: { cellWidth: 90 },
      },
    });

    // @ts-ignore - autoTable añade lastAutoTable
    yPosition = doc.lastAutoTable.finalY + 15;
  } else {
    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    doc.text('No se cargaron archivos multimedia.', 20, yPosition);
    yPosition += 15;
  }

  // === SECCIÓN 6: DECLARACIÓN DE INTEGRIDAD ===
  if (yPosition > 220) {
    doc.addPage();
    yPosition = 20;
  }

  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text('6. DECLARACIÓN DE INTEGRIDAD', 20, yPosition);

  yPosition += 10;
  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');

  const integrityText = [
    'Los hashes criptográficos calculados (SHA-256 y MD5) garantizan que los archivos',
    'analizados no han sido modificados desde su adquisición. Cualquier alteración en',
    'los archivos originales resultaría en valores hash completamente diferentes.',
    '',
    'El algoritmo SHA-256 es ampliamente reconocido en la comunidad forense digital y',
    'cumple con los estándares internacionales para verificación de integridad de evidencia.',
  ];

  integrityText.forEach(line => {
    doc.text(line, 20, yPosition);
    yPosition += 6;
  });

  // === FIRMA ===
  yPosition += 20;
  if (yPosition > 240) {
    doc.addPage();
    yPosition = 20;
  }

  doc.setFontSize(11);
  doc.text('_________________________________________', 20, yPosition);
  yPosition += 8;
  doc.setFont('helvetica', 'bold');
  doc.text(analystName, 20, yPosition);
  yPosition += 7;
  doc.setFont('helvetica', 'normal');
  doc.text('Analista Universitario de Sistemas', 20, yPosition);
  yPosition += 7;
  doc.text('Universidad Tecnológica Nacional', 20, yPosition);
  yPosition += 7;
  doc.text('San Miguel de Tucumán, Tucumán, Argentina', 20, yPosition);

  // === FOOTER EN TODAS LAS PÁGINAS ===
  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setFont('helvetica', 'italic');
    doc.text(`Página ${i} de ${pageCount}`, 105, 290, { align: 'center' });
    doc.text(
      `Reporte generado el ${new Date().toLocaleDateString('es-AR')}`,
      105,
      295,
      { align: 'center' }
    );
  }

  return doc;
}

/**
 * Descarga el reporte PDF
 */
export function downloadReport(
  doc: jsPDF,
  fileName: string = 'reporte_forense.pdf'
): void {
  doc.save(fileName);
}

/**
 * Exporta los hashes de todos los archivos a un archivo de texto
 */
export function exportHashesAsText(chatData: ChatData): string {
  let hashText = '='.repeat(80) + '\n';
  hashText += 'HASHES CRIPTOGRÁFICOS - EVIDENCIA DIGITAL\n';
  hashText += '='.repeat(80) + '\n\n';

  hashText += `Fecha de generación: ${new Date().toLocaleString('es-AR')}\n`;
  hashText += `Analista: Marcelo G. Montiel\n\n`;

  hashText += '-'.repeat(80) + '\n';
  hashText += 'ARCHIVO DE CHAT\n';
  hashText += '-'.repeat(80) + '\n';
  hashText += `Nombre: ${chatData.fileName}\n`;
  hashText += `Tamaño: ${formatFileSize(chatData.fileSize)}\n`;
  hashText += `SHA-256: ${chatData.hashSHA256}\n`;
  hashText += `MD5: ${chatData.hashMD5}\n\n`;

  if (chatData.mediaFiles.size > 0) {
    hashText += '-'.repeat(80) + '\n';
    hashText += 'ARCHIVOS MULTIMEDIA\n';
    hashText += '-'.repeat(80) + '\n\n';

    Array.from(chatData.mediaFiles.values()).forEach((file, index) => {
      hashText += `[${index + 1}] ${file.fileName}\n`;
      hashText += `    Tamaño: ${formatFileSize(file.fileSize)}\n`;
      hashText += `    SHA-256: ${file.hash}\n`;
      hashText += `    Tipo MIME: ${file.mimeType}\n\n`;
    });
  }

  hashText += '='.repeat(80) + '\n';
  hashText += 'FIN DEL REPORTE DE HASHES\n';
  hashText += '='.repeat(80) + '\n';

  return hashText;
}

/**
 * Descarga los hashes como archivo de texto
 */
export function downloadHashesFile(
  chatData: ChatData,
  fileName: string = 'hashes.txt'
): void {
  const hashText = exportHashesAsText(chatData);
  const blob = new Blob([hashText], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
}
