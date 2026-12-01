import Groq from 'groq-sdk';

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

async function getAvailableModel() {
  const modelsList = await groq.models.list();
  const models = modelsList.data || [];

  // Prefer Llama or Qwen text-generation models, skip Whisper audio/guard models
  const preferred = models.find(
    (m) =>
      !m.id.includes('whisper') &&
      !m.id.includes('guard') &&
      !m.id.includes('tts') &&
      (m.id.includes('llama') || m.id.includes('qwen') || m.id.includes('mixtral') || m.id.includes('gemma'))
  );

  return preferred ? preferred.id : models[0]?.id || 'llama-3.3-70b-versatile';
}

export async function generateResumeRoast(resumeText, targetRole = 'General Role', roastLevel = 'brutal') {
  const toneInstruction =
    roastLevel === 'brutal'
      ? 'Be brutally honest, witty, and razor-sharp like a sarcastic senior tech recruiter who has read 10,000 bad resumes today, while still giving genuinely helpful career advice.'
      : 'Be constructive, direct, and encouraging like a senior hiring manager coaching a promising candidate.';

  const prompt = `
You are an expert technical recruiter and career coach. Analyze the following resume for the target role of "${targetRole}".
${toneInstruction}

Return ONLY valid JSON (no markdown code blocks, no extra commentary) matching this exact structure:
{
  "score": <number between 0 and 100>,
  "headline": "<one punchy, memorable 1-sentence roast verdict>",
  "roastSummary": "<a 3-4 sentence critique evaluating impact, formatting, metrics, and ATS readiness>",
  "strengths": ["<specific strength 1>", "<specific strength 2>", "<specific strength 3>"],
  "weaknesses": ["<specific flaw/cliche 1>", "<specific flaw/cliche 2>", "<specific flaw/cliche 3>"],
  "fixes": ["<actionable rewrite or fix 1>", "<actionable rewrite or fix 2>", "<actionable rewrite or fix 3>"]
}

Resume Content:
"""
${resumeText.slice(0, 12000)}
"""
`;

  const activeModel = await getAvailableModel();

  const completion = await groq.chat.completions.create({
    model: activeModel,
    messages: [
      {
        role: 'system',
        content: 'You output strictly valid JSON objects with no markdown formatting.',
      },
      {
        role: 'user',
        content: prompt,
      },
    ],
    temperature: 0.7,
    response_format: { type: 'json_object' },
  });

  const rawContent = completion.choices[0]?.message?.content;
  if (!rawContent) {
    throw new Error('Empty response received from Groq AI.');
  }

  return JSON.parse(rawContent);
}