import ollama from 'ollama'
import AbusiveLog from '#models/abusive'
 
export default class OllamaTestService {
  private model = 'llama3'  
 
  async testDetectAbuse(text: string): Promise<{
    isAbusive: boolean
    detectedLanguage: string
    severity?: string
    sentiment?: string
    emotion?: string
    category?: string
    summary?: string
    reason?: string
    words?: string[]
    processingTime: number
  }> {
    const startTime = performance.now()
 
    try {
      const prompt = `
You are an advanced AI system for content moderation and sentiment analysis.
 
Your tasks:
1. Automatically detect the language(s) of the given text.
2. Determine if the text contains abusive, hateful, threatening, or profane language.
3. Perform sentiment analysis on the sentence.
4. Generate a short neutral summary of the sentence.
5. Classify the sentiment into a clear category.
6. Support ALL Indian languages (any script), English, and mixed-language text
   (e.g. Hinglish, Tanglish, Marathi-English, code-mixed text).
 
--------------------------------
Language Detection Rules:
- Use ISO language codes where possible
  (e.g. en, hi, mr, ta, te, kn, bn, gu, pa, ml, od, as).
- If more than one language is present, return "mixed".
- If the language cannot be confidently identified, return "unknown".
 
--------------------------------
Abusive Word Detection Rules:
- Detect abusive, hateful, threatening, or profane language.
- Normalize obfuscated words (e.g., mad@rch0d → madarchod).
- Return exact or normalized abusive words.
- If no abusive words are found, return an empty array [].
 
--------------------------------
Sentiment Analysis Rules:
- Determine overall sentiment: positive, negative, or neutral.
- Identify dominant emotion if applicable
  (joy, anger, sadness, fear, disgust, calm, frustration).
- Classify sentiment category based on meaning and intent.
 
Sentiment Categories:
- praise
- complaint
- frustration
- anger
- sadness
- happiness
- neutral_statement
- motivation
- threat
- abusive
 
--------------------------------
Respond ONLY in valid JSON format:
 
{
  "abusive": true | false,
  "language": "auto-detected ISO code | mixed | unknown",
  "severity": "low | medium | high",
  "sentiment": "positive | negative | neutral",
  "emotion": "joy | anger | sadness | fear | disgust | calm | frustration | unknown",
  "category": "praise | complaint | frustration | anger | sadness | happiness | neutral_statement | motivation | threat | abusive",
  "summary": "short neutral summary of the sentence",
  "reason": "short, clear explanation",
  "words": ["list", "of", "detected", "abusive", "words"]
}
 
--------------------------------
Text:
"${text}"
`
 
      const response = await ollama.generate({
        model: this.model,
        prompt: prompt.replace("${text}", text),
        format: 'json',
        options: {
          temperature: 0.0,
          top_p: 0.9,
          top_k: 40,
          num_predict: 300,
        },
        stream: false,
      })
 
      let raw = response.response.trim()
      raw = raw.replace(/^```json\s*/, '').replace(/```$/, '').trim()
 
      let result
      try {
        result = JSON.parse(raw)
      } catch (parseErr) {
        console.warn('JSON parse failed:', text.substring(0, 80), 'Raw:', raw.substring(0, 200))
        throw new Error('Invalid JSON response from Ollama')
      }
 
      const endTime = performance.now()
      const processingTime = Number(((endTime - startTime) / 1000).toFixed(3))
 
      const fullResult = {
        isAbusive: !!result.abusive,
        detectedLanguage: result.language || 'unknown',
        severity: result.severity || 'low',
        sentiment: result.sentiment || 'neutral',
        emotion: result.emotion || 'unknown',
        category: result.category || 'neutral_statement',
        summary: result.summary || 'N/A',
        reason: result.reason || 'No clear abusive intent detected',
        words: result.words || [],
        processingTime,
      }
 
      await AbusiveLog.create({
        text: text.substring(0, 1000),
        language: fullResult.detectedLanguage,
        isAbusive: fullResult.isAbusive,
        response: result,
        processingTime,
      })
 
      console.log(`[OllamaTest] Saved: "${text.substring(0, 50)}..." → abusive: ${fullResult.isAbusive}, time: ${processingTime}s`)
 
      return fullResult
    } catch (error: any) {
      const endTime = performance.now()
      const processingTime = Number(((endTime - startTime) / 1000).toFixed(3))
 
      console.error('[OllamaTest] Error:', error.message)
 
      const fallback = {
        isAbusive: false,
        detectedLanguage: 'unknown',
        severity: 'low',
        sentiment: 'neutral',
        emotion: 'unknown',
        category: 'neutral_statement',
        summary: 'Error during Ollama processing',
        reason: error.message || 'Ollama failed',
        words: [],
        processingTime,
      }
 
      await AbusiveLog.create({
        text: text.substring(0, 1000),
        language: fallback.detectedLanguage,
        isAbusive: fallback.isAbusive,
        response: { error: error.message },
        processingTime,
      })
 
      return fallback
    }
  }
}
 