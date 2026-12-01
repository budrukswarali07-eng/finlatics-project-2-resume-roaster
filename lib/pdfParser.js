import fs from 'fs';
import pdf from 'pdf-parse';

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export async function parsePDF(fileOrPath) {
  const filepath = typeof fileOrPath === 'string' ? fileOrPath : fileOrPath?.filepath;

  if (!filepath) {
    throw new Error('No PDF file uploaded.');
  }

  try {
    if (typeof fileOrPath === 'object') {
      if (fileOrPath.mimetype && fileOrPath.mimetype !== 'application/pdf') {
        throw new Error('Invalid file type. Only PDF files are allowed.');
      }
      if (fileOrPath.size && fileOrPath.size > MAX_FILE_SIZE_BYTES) {
        throw new Error('File exceeds the 5 MB size limit.');
      }
    }

    const stats = fs.statSync(filepath);
    if (stats.size > MAX_FILE_SIZE_BYTES) {
      throw new Error('File exceeds the 5 MB size limit.');
    }

    const dataBuffer = fs.readFileSync(filepath);
    const parsed = await pdf(dataBuffer);

    if (!parsed.text || parsed.text.trim().length < 50) {
      throw new Error('Could not extract enough readable text from this PDF.');
    }

    return parsed.text;
  } finally {
    if (filepath && fs.existsSync(filepath)) {
      fs.unlinkSync(filepath);
    }
  }
}

export const extractTextFromPDF = parsePDF;
export default parsePDF;