import router from '@adonisjs/core/services/router'
import OllamaController from '#controllers/test_ollamas_controller'
import OllamaTestController from '#controllers/ollama_tests_controller'

// router.group(() => {
//   router.post('/test-ollama', [OllamaController, 'check'])
// }).prefix('api')


router.post('/test-ollama', [OllamaTestController, 'testOllama'])


router.post('/test-ollama-bulk', [OllamaTestController, 'testBulk100'])
 