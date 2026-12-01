import formidable from 'formidable';
import { parsePDF } from '../../lib/pdfParser';

export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const form = formidable({
    maxFileSize: 5 * 1024 * 1024,
    keepExtensions: true,
  });

  try {
    const [fields, files] = await form.parse(req);
    const uploadedFile = Array.isArray(files.resume) ? files.resume[0] : files.resume;

    if (!uploadedFile) {
      return res.status(400).json({ error: 'No PDF file uploaded.' });
    }

    if (uploadedFile.mimetype !== 'application/pdf') {
      return res.status(400).json({ error: 'Only PDF files are supported.' });
    }

    const extractedText = await parsePDF(uploadedFile.filepath);

    return res.status(200).json({
      fileName: uploadedFile.originalFilename || 'resume.pdf',
      resumeText: extractedText,
    });
  } catch (error) {
    console.error('PDF Upload Error:', error);
    return res.status(500).json({
      error: error.message || 'Failed to parse uploaded PDF.',
    });
  }
}