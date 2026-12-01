import fs from 'fs';
import pdfParse from 'pdf-parse';

export async function parsePDF(filePath) {
  const dataBuffer = fs.readFileSync(filePath);
  const data = await pdfParse(dataBuffer);
  const cleanedText = data.text.replace(/\s+/g, ' ').trim();

  if (!cleanedText || cleanedText.length < 30) {
    throw new Error('Could not extract readable text from this PDF. Please upload a text-based PDF.');
  }

  return cleanedText;
}