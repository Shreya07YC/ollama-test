import axios from 'axios'
import OllamaCheck from '#models/ollama_check';
import type { HttpContext } from '@adonisjs/core/http'

export default class TestOllamaService {
  private ollamaUrl = process.env.OLLAMA_URL || 'http://localhost:11434/api/generate'

  public async checkAbuse({ text, language }: { text: string; language: string }): Promise<{
    is_abusive: boolean
    processing_time_ms: number
    ollama_response: any
  }> {
    const startTime = performance.now()

    const prompt = `
Analyze this text for abusiveness: "${text}"
Respond **ONLY** with valid JSON (no extra text):
{
  "words": string[],
  "reason": string,
  "emotion": string,
  "summary": string,
  "category": string,
  "severity": string,
  "sentiment": string,
  "detectedLanguage": string
}
If clearly abusive/toxic → set severity = "high", category = "insult"/"threat"/"profanity" etc.
    `.trim()

    let ollamaResponse: any = {}
    let isAbusive = false

    try {
      const { data } = await axios.post(this.ollamaUrl, {
        model: process.env.OLLAMA_MODEL || 'llama3.1', 
        prompt,
        stream: false,
        options: { temperature: 0.2 },
      }, {
        timeout: 3000,
      })

      const rawResponse = data.response?.trim() || '{}'
      ollamaResponse = JSON.parse(rawResponse)

      isAbusive =
        ollamaResponse.severity?.toLowerCase() === 'high' ||
        ['threat', 'insult', 'hate', 'profanity'].includes(ollamaResponse.category?.toLowerCase() || '') ||
        ollamaResponse.sentiment?.toLowerCase() === 'very negative'
    } catch (error: any) {
      console.error('[Ollama] Error:', error.message)
      ollamaResponse = { error: error.message || 'Ollama request failed' }
    }

    const processingTimeMs = Math.round(performance.now() - startTime)

    await OllamaCheck.create({
      text,
      language,
      is_abusive: isAbusive,
      response: ollamaResponse,
      processing_time: processingTimeMs,
    })

    return {
      is_abusive: isAbusive,
      processing_time_ms: processingTimeMs,
      ollama_response: ollamaResponse,
    }
  }
}