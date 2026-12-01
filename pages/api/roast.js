// Add near the top of pages/api/roast.js
const rateLimitMap = new Map();
const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute
const MAX_REQUESTS_PER_WINDOW = 5;

function isRateLimited(ip) {
  const now = Date.now();
  const record = rateLimitMap.get(ip) || { count: 0, startTime: now };

  if (now - record.startTime > RATE_LIMIT_WINDOW_MS) {
    rateLimitMap.set(ip, { count: 1, startTime: now });
    return false;
  }

  if (record.count >= MAX_REQUESTS_PER_WINDOW) {
    return true;
  }

  record.count += 1;
  rateLimitMap.set(ip, record);
  return false;
}

import { getServerSession } from 'next-auth/next';
import { authOptions } from './auth/[...nextauth]';
import prisma from '../../lib/db';
import { generateResumeRoast } from '../../lib/groq';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    try {
      const { id } = req.query;
      if (id) {
        const roast = await prisma.roast.findUnique({ where: { id } });
        if (!roast) return res.status(404).json({ error: 'Roast not found' });
        return res.status(200).json(roast);
      }

      const recentRoasts = await prisma.roast.findMany({
        orderBy: { createdAt: 'desc' },
        take: 10,
        select: {
          id: true,
          fileName: true,
          targetRole: true,
          score: true,
          headline: true,
          createdAt: true,
        },
      });
      return res.status(200).json(recentRoasts);
    } catch (error) {
      console.error('Fetch Roast Error:', error);
      return res.status(500).json({ error: 'Failed to load roasts.' });
    }
  }

  if (req.method === 'POST') {
    const clientIp = req.headers['x-forwarded-for']?.split(',')[0] || req.socket.remoteAddress || 'unknown';
if (isRateLimited(clientIp)) {
  return res.status(429).json({ error: 'Too many requests. Please wait a minute before roasting again.' });
}
    try {
      const session = await getServerSession(req, res, authOptions);
      const { resumeText, fileName, targetRole, roastLevel } = req.body;

      if (!resumeText || resumeText.trim().length < 30) {
        return res.status(400).json({ error: 'Resume text is missing or too short.' });
      }

      const aiResult = await generateResumeRoast(
        resumeText,
        targetRole || 'Software Engineer',
        roastLevel || 'brutal'
      );

      const savedRoast = await prisma.roast.create({
        data: {
          userId: session?.user?.id || null,
          fileName: fileName || 'resume.pdf',
          resumeText,
          targetRole: targetRole || 'Software Engineer',
          roastLevel: roastLevel || 'brutal',
          score: Number(aiResult.score) || 50,
          headline: aiResult.headline || 'Needs work.',
          roastSummary: aiResult.roastSummary || '',
          strengths: Array.isArray(aiResult.strengths) ? aiResult.strengths : [],
          weaknesses: Array.isArray(aiResult.weaknesses) ? aiResult.weaknesses : [],
          fixes: Array.isArray(aiResult.fixes) ? aiResult.fixes : [],
        },
      });

      return res.status(201).json(savedRoast);
    } catch (error) {
      console.error('Roast Generation Error:', error);
      return res.status(500).json({
        error: error.message || 'Failed to generate resume roast.',
      });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}