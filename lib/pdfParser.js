import fs from 'fs';
import pdf from 'pdf-parse';

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export async function extractTextFromPDF(file) {
  if (!file || !file.filepath) {
    throw new Error('No PDF file uploaded.');
  }

  try {
    if (file.mimetype && file.mimetype !== 'application/pdf') {
      throw new Error('Invalid file type. Only PDF files are allowed.');
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      throw new Error('File exceeds the 5 MB size limit.');
    }

    const dataBuffer = fs.readFileSync(file.filepath);
    const parsed = await pdf(dataBuffer);

    if (!parsed.text || parsed.text.trim().length < 50) {
      throw new Error('Could not extract enough readable text from this PDF.');
    }

    return parsed.text;
  } finally {
    // Always clean up temp files on serverless/Vercel instances
    if (file.filepath && fs.existsSync(file.filepath)) {
      fs.unlinkSync(file.filepath);
    }
  }
}