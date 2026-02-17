// Utility to call Gemini LLM API for fraud detection
// Uses Node.js built-in https module (no external dependencies)
// Set GEMINI_API_KEY in your environment

import { Gemini } from '@google/gemini-cli';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

const gemini = new Gemini({ apiKey: GEMINI_API_KEY });

export async function checkFraudWithGemini(transaction) {
  if (!GEMINI_API_KEY) {
    throw new Error('GEMINI_API_KEY not set in environment');
  }

  const prompt = `You are a fraud detection AI. Given the following transaction details, respond with ONLY 'FRAUD' or 'SAFE'.\nTransaction: ${JSON.stringify(transaction)}`;

  const response = await gemini.generate({
    model: 'gemini-pro',
    prompt,
    stream: false
  });

  const text = typeof response === 'string' ? response : response?.text || '';
  if (/FRAUD/i.test(text)) return 'FRAUD';
  return 'SAFE';
}
