import { embed } from 'ai';
import { google } from '@ai-sdk/google';

/**
 * Generate embedding using Vercel AI SDK with Google's Gemini model
 */
export async function generateEmbedding(text: string): Promise<number[]> {
  const { embedding } = await embed({
    model:google.embedding("gemini-embedding-001"),
    value: text,
  });
  
  return embedding;
}