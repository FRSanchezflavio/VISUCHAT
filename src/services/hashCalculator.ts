import CryptoJS from 'crypto-js';

/**
 * Calcula los hashes SHA-256 y MD5 de un archivo
 */
export async function calculateHashes(
  file: File | Blob
): Promise<{ sha256: string; md5: string }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = e => {
      try {
        const arrayBuffer = e.target?.result as ArrayBuffer;
        const wordArray = CryptoJS.lib.WordArray.create(arrayBuffer);

        const sha256 = CryptoJS.SHA256(wordArray).toString();
        const md5 = CryptoJS.MD5(wordArray).toString();

        resolve({ sha256, md5 });
      } catch (error) {
        reject(error);
      }
    };

    reader.onerror = () => {
      reject(new Error('Error al leer el archivo para calcular hash'));
    };

    reader.readAsArrayBuffer(file);
  });
}

/**
 * Calcula solo el hash SHA-256 de un archivo
 */
export async function calculateSHA256(file: File | Blob): Promise<string> {
  const { sha256 } = await calculateHashes(file);
  return sha256;
}

/**
 * Calcula solo el hash MD5 de un archivo
 */
export async function calculateMD5(file: File | Blob): Promise<string> {
  const { md5 } = await calculateHashes(file);
  return md5;
}

/**
 * Verifica la integridad de un archivo comparando hashes
 */
export async function verifyIntegrity(
  file: File | Blob,
  expectedSHA256: string,
  expectedMD5?: string
): Promise<{ valid: boolean; sha256Match: boolean; md5Match?: boolean }> {
  const { sha256, md5 } = await calculateHashes(file);

  const sha256Match = sha256.toLowerCase() === expectedSHA256.toLowerCase();
  const md5Match = expectedMD5
    ? md5.toLowerCase() === expectedMD5.toLowerCase()
    : undefined;

  return {
    valid: sha256Match && (md5Match === undefined || md5Match),
    sha256Match,
    md5Match,
  };
}

/**
 * Calcula hashes de múltiples archivos en paralelo
 */
export async function calculateMultipleHashes(
  files: File[]
): Promise<Map<string, { sha256: string; md5: string }>> {
  const hashPromises = files.map(async file => {
    const hashes = await calculateHashes(file);
    return [file.name, hashes] as const;
  });

  const results = await Promise.all(hashPromises);
  return new Map(results);
}
