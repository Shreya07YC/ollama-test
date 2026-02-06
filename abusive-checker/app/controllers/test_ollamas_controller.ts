import type { HttpContext } from '@adonisjs/core/http'
import TestOllamaService from '#services/test_ollama_service'
// import { checkAbuseValidator } from '#validators/check_abuse_validator'
import { checkAbuseValidator } from '#validators/check_abuse'

export default class OllamaController {
  async check({ request, response }: HttpContext) {
    const payload = await request.validateUsing(checkAbuseValidator)

    const service = new TestOllamaService()
    const result = await service.checkAbuse({
      text: payload.text,
      language: payload.language,
    })

    return response.created({
      status: 'success',
      message: 'Text analyzed and saved',
      data: {
        text: payload.text,
        is_abusive: result.is_abusive,
        processing_time_ms: result.processing_time_ms,
        ollama_summary: result.ollama_response?.summary || null,
        detected_language: result.ollama_response?.detectedLanguage || payload.language,
      },
    })
  }
}