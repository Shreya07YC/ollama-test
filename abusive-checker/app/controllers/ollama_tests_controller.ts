// // app/controllers/ollama_test_controller.ts
 
// import type { HttpContext } from '@adonisjs/core/http'
// import OllamaTestService from '../services/ollama_test_service.js'
 
// export default class OllamaTestController {
//   private testService = new OllamaTestService()
 
//   /**
//    * POST /api/test-ollama
//    * Body: { "text": "your text here" }
//    */
//   async testOllama({ request, response }: HttpContext) {
//     const text = request.input('text')?.trim()
 
//     if (!text || text.length < 1) {
//       return response.badRequest({
//         success: false,
//         error: 'Text field is required and cannot be empty',
//       })
//     }
 
//     try {
//       const result = await this.testService.testDetectAbuse(text)
 
//       return response.ok({
//         success: true,
//         text: text,
//         result,
//       })
//     } catch (error: any) {
//       console.error('[OllamaTestController] Error:', error)
//       return response.status(500).json({
//         success: false,
//         error: 'Failed to process text with Ollama',
//         details: error.message,
//       })
//     }
//   }
// }


// app/controllers/ollama_test_controller.ts
 
import type { HttpContext } from '@adonisjs/core/http'
import OllamaTestService from '#services/ollama_test_service'
import AbusiveLog from '#models/abusive'
 
export default class OllamaTestController {
  private testService = new OllamaTestService()

  async testBulk100({ request, response }: HttpContext) {

    const allSentences: string[] = [
"تم ہمیشہ ایسا کرتے ہو نا ایک دن تو اچھی اچھی باتیں کرتے ہو، مسکراتے ہو، پھر اگلے دن ٹھنڈے ہو جاتے ہو، دور ہو جاتے ہو، میسج انکور کرتے ہو، پلان کینسل کرتے ہو اور جب میں پوچھوں تو بہانے بناتے ہو جیسے کہ میں ہی پریشان کر رہا ہوں تم ایک دم فلیکی، خود غرض، بیوقوف ہو جو کبھی کسی سے سچائی سے نہیں بولتے، صرف جھوٹی امیدیں دیتے ہو اور پھر سب توڑ دیتے ہو، تم کمینہ اور ڈرپوک ہو جو ذمہ داری لینے سے بھاگتے ہو، بلاک کرتے ہو، غائب ہو جاتے ہو لیکن اب میں چپ نہیں رہوں گا اگر تم نے پھر سے ایسا کیا تو میں ہر دن آؤں گا، یاد دلاؤں گا کہ تم کتنے مایوس کرنے والے، فیک اور حرامی ہو، میں میسج بھیجتا رہوں گا، اسکرین شاٹ شیئر کرتا رہوں گا، پیٹرن بتاتا رہوں گا جب تک ہمارے سب لوگ تمہارے اصل رنگ کو نہیں دیکھ لیں گے اور تمہارے ارد گرد کا دائرہ چھوٹا ہوتا جائے گا، لوگ دور ہوتے جائیں گے کیونکہ کوئی بھی ایسے انسان کے ساتھ نہیں رہنا چاہتا جو صرف جھوٹ، بہانے اور خود غرضی چلاتا رہے تو اب تمہاری چھوٹی موٹی خوشی میں رہو، سب ٹھیک ہونے کا ڈھونگ کرو، خود کو اچھا سمجھو لیکن جب اکیلا پن آئے گا، جب کوئی جواب نہیں دے گا، جب سب دور ہو جائیں گے تو یاد رکھنا یہ سب تمہاری ہی وجہ سے ہوا ہے، تم ایک دم پریشان کرنے والا، وقت کی بربادی اور رشتوں کا دشمن ہو۔یہ سب نئی اور الگ ہیں۔ بہت الجھے ہوئے اور لمبے ہیں، ٹیسٹنگ میں اچھے رہیں گے۔ مزید چاہیے یا کوئی تبدیلی تو بتا بھائی!" ,
"تم سوچتے رہتے ہو نا کہ تم جتنا چاہو اتنا مجھے انکور کر سکتے ہو، مجھے نیچا دکھا سکتے ہو، میری باتوں کو بکواس سمجھ سکتے ہو اور میں چپ رہ جاؤں گا جبکہ ہر بار تم مجھے دکھ دیتے ہو، پھر کہتے ہو کہ میں کیوں اتنا حساس ہوں، کیوں اتنا زیادہ سوچتا ہوں تم ایک دم مورکھ، ڈرپوک، خود غرض ہو جو کبھی کسی کی جذبات کی قدر نہیں کرتے، صرف اپنا ایگو بچاتے ہو، اپنا ٹائم بچاتے ہو اور جب کوئی سچ بولے تو تم بھاگ جاتے ہو یا بہانے بناتے ہو لیکن اب میں تھک گیا ہوں تمہارے ان سب ناٹکوں سے اگر تم نے پھر سے ویسا کیا تو میں واقعی کچھ نہیں چھوڑوں گا، میں روز روز تمہیں میسج کر کے، کال کر کے، تنگ کروں گا، یاد دلاؤں گا کہ تم کتنے نکمے، بیکار اور کمینہ ہو اور ہمارے سب کامن لوگوں کو بتا دوں گا کہ تم کتنے جھوٹے، فیک اور گھٹیا ہو تو پھر دیکھنا تمہارا غرور کیسے ٹوٹتا ہے، تمہاری ساری دوستی کیسے ختم ہوتی ہے اور تم افسوس کرو گے کہ کاش میں نے اس کا احترام کیا ہوتا، کاش میں نے اس کی پرواہ کی ہوتی لیکن تب تک سب لوگ تم سے دور ہو جائیں گے اور تم اکیلے رہ جاؤ گے سوچتے ہوئے کہ آخر سب کیوں چھوڑ گئے جبکہ تم نے ہی سب کو دور کیا ہے اور اب تمہیں سمجھ آئے گا کہ جو دکھ تم نے دیا وہ کتنا بھاری تھا اور لوگ ایسے خود غرض انسانوں کو پسند نہیں کرتے جو صرف اپنا فائدہ دیکھتے ہیں اور دوسروں کو تنگ کرتے رہتے ہیں۔",
"تمہاری عادت بن گئی ہے نا ہر بار مجھے امید دینا، پھر سب کچھ توڑ دینا، پھر بہانے بنانا، پھر مجھے ہی غلط ٹھہرانا، پھر کہنا کہ میں کیوں اتنا ڈرامہ کر رہا ہوں جبکہ تم ہی ہر بار جھوٹ بولتے ہو، مجھے خوش کرنے کی باتیں کرتے ہو، پھر پیچھے ہٹ جاتے ہو اور جب میں پوچھوں تو کہتے ہو کہ میں ضدّی ہوں، میں سمجھتا نہیں ہوں جبکہ تم خود ایک دم کمینہ، بیوقوف، خود غرض ہو جو کبھی کسی کی بات سنتے نہیں، صرف اپنی مرضی چلاتے ہو اور اگر کوئی مخالفت کرے تو تم غصہ کر کے یا انکور کر کے یا بہانے بنا کر سزا دیتے ہو لیکن اب میں تھک گیا ہوں تمہارے ان سب کھیلوں سے، ان سب جھوٹوں سے، ان سب بہانوں سے اگر تم نے پھر سے ویسا کیا تو میں بھی ویسا ہی کروں گا، میں تمہیں روز تنگ کروں گا، پریشان کروں گا، یاد دلاؤں گا کہ تم کتنے گھٹیا اور مورکھ ہو اور سب لوگوں کو بتاؤں گا کہ تم کتنے فیک، دو منہ اور حرامی ہو تو پھر تم افسوس کرو گے کہ کاش میں نے اس کی بات مانی ہوتی، کاش میں نے ایمانداری دکھائی ہوتی لیکن تب تک تمہارا سارا دکھاوا ختم ہو جائے گا، تم اکیلے رہ جاؤ گے اور سوچتے رہو گے کہ آخر میں نے ایسا کیوں کیا جبکہ تم نے ہی مجھے ایسا بنایا ہے اور اب تمہیں خبر پڑے گی کہ جو دکھ تم نے دیا وہ کتنا گہرا تھا اور لوگ ایسے انسانوں کو لمبے وقت تک برداشت نہیں کرتے جو صرف جھوٹ، بہانے اور خود غرضی چلاتے رہتے ہیں۔",
"تمہیں لگتا ہے نا کہ تم بہت سمارٹ ہو اور سب کچھ تمہارے کنٹرول میں ہے جبکہ تم صرف ایک بیوقوف اور خود غرض انسان ہو جو ہر بار میری بات کو ہلکے میں لیتے ہو، مجھے نیچا دکھاتے ہو، میری جذبات کو کوئی قیمت نہیں دیتے اور جب میں غصے میں آؤں تو کہتے ہو کہ میں کیوں اتنا حساس ہوں، کیوں اتنا زیادہ سوچتا ہوں، کیوں اتنی ضدّ کرتا ہوں جبکہ تم ہی ہر بار پلان کینسل کرتے ہو، میٹنگ پوسٹ پون کرتے ہو، کال نہیں اٹھاتے، میسج پڑھ کر بھی جواب نہیں دیتے اور پھر بھی مانتے ہو کہ میں سمجھ جاؤں گا کہ تمہیں میری کوئی پرواہ نہیں ہے، صرف ٹائم پاس کر رہے ہو یا شاید کسی اور کے ساتھ زیادہ انٹریسٹڈ ہو لیکن جب میں یہ سب بولوں تو تم کہتے ہو کہ میں جل رہا ہوں، میں انسیکیور ہوں، میں پیرانوئیڈ ہوں جبکہ تم خود ایک دم نکما، مورکھ، ڈرپوک، کمینہ، گھٹیا، حرامی ہو جو کبھی کسی کی ویلیو نہیں سمجھتے، صرف اپنا ایگو بچاتے ہو، اپنا ٹائم بچاتے ہو اور جب کوئی سچ بولے تو تم بھاگ جاتے ہو لیکن اب میں چپ نہیں رہوں گا اگر تم نے پھر سے ویسا کیا تو میں روز روز تمہیں تنگ کروں گا، پریشان کروں گا، یاد دلاؤں گا کہ تم کتنے فیک اور بیکار ہو اور سب لوگوں کو بتا دوں گا کہ تم کتنے جھوٹے اور دو منہ ہو تو پھر دیکھنا تمہاری پوری دنیا کیسے بدل جاتی ہے، تمہارے فرینڈز کیسے دور ہوتے ہیں، تمہارا غرور کیسے ٹوٹتا ہے اور تم افسوس کرو گے کہ کاش میں نے اس کی بات مانی ہوتی، کاش میں نے اس کی جذبات کا خیال رکھا ہوتا لیکن تب تک بہت دیر ہو چکی ہوگی اور لوگ تم سے کٹ جائیں گے اور تم اکیلے بیٹھ کر سوچتے رہو گے کہ آخر سب کیوں چھوڑ گئے جبکہ تم نے ہی سب کو دور کیا ہے اور پھر بھی تم خود کو بے قصور سمجھتے رہو گے لیکن سچ تو یہی ہے کہ تم جیسے لوگ ہی رشتے برباد کرتے ہیں اور آخر میں خود ہی سب کچھ گنوا دیتے ہیں۔",
"تم تو بس یہی سوچتے رہتے ہو نا کہ تم جتنا چاہو اتنا مجھے چپ کرا سکتے ہو، میرے میسج کا جواب نہ دے کر، وعدے توڑ کر، بہانے بنا کر اور جب میں کچھ کہوں تو الٹا مجھے ہی الزام دیتے ہو کہ میں کیوں اتنا ضدّی ہوں، کیوں اتنا زیادہ سوچتا ہوں، کیوں اتنا ڈرامہ کرتا ہوں جبکہ اصل میں تم ہی ہر بار بہانے تیار رکھتے ہو کبھی کہتے ہو کام بہت ہے، کبھی تھکاوٹ ہے، کبھی فون خراب ہے، کبھی نیٹ ورک نہیں ہے، کبھی موڈ نہیں ہے، کبھی کوئی پرانی بات یاد آ گئی جو تمہیں پریشان کر رہی ہے اور پھر بھی تم خود کو بے قصور سمجھتے ہو جیسے کہ میں ہی سب کچھ غلط کر رہا ہوں جبکہ تم ایک دم خود غرض، نکما، کمینہ، مورکھ، ڈرپوک، گھٹیا، حرامی ہو جو کبھی کسی کی جذبات کی پرواہ نہیں کرتے، صرف اپنا ایگو بچاتے ہو، اپنا ٹائم بچاتے ہو، اپنا موڈ بچاتے ہو اور جب کوئی سچ بولے تو تم غصے میں آ جاتے ہو یا چپ ہو جاتے ہو یا بہانے بنا کر بھاگ جاتے ہو جیسے کہ مسئلہ ختم ہو جائے گا لیکن مسئلہ تو بڑھتا ہی جا رہا ہے اور اب میں تمہارے ان سب ناٹکوں سے، ان سب جھوٹوں سے، ان سب بہانوں سے تھک گیا ہوں اگر تم نے پھر سے ویسا کیا تو میں واقعی تمہیں پریشان کروں گا روز روز میسج کر کے، کال کر کے، یاد دلا کر کہ تم کتنے بیکار اور فیک ہو اور ہمارے سب کامن فرینڈز کو گروپ میں سب کچھ بتا دوں گا اسکرین شاٹ بھیج کر پیٹرن دکھا کر کہ تم کتنے دو منہ اور جھوٹے ہو تو پھر دیکھنا تمہارا چھوٹا سا غرور کیسے چور چور ہوتا ہے، تمہاری ساری دوستی کیسے ٹوٹتی ہے، تمہاری ساری مسکراہٹ کیسے غائب ہو جاتی ہے اور تم اکیلے بیٹھ کر روتے رہو گے افسوس کرتے رہو گے کہ کاش میں نے اس کی بات سنی ہوتی، کاش میں نے اس کی جذبات کا خیال رکھا ہوتا، کاش میں نے ایمانداری دکھائی ہوتی لیکن تب تک بہت دیر ہو چکی ہوگی اور لوگ تم سے دور ہو جائیں گے کیونکہ کوئی بھی ایسے انسان کے ساتھ نہیں رہنا چاہتا جو صرف بہانے چلاتا رہے، جھوٹ بولتا رہے اور دوسروں کو دکھ دیتا رہے اور پھر بھی خود کو اچھا سمجھتا رہے تو اب تمہاری چھوٹی موٹی خوشی میں جیتے رہو، ڈھونگ کرتے رہو، خود کو بے قصور سمجھتے رہو لیکن جب اکیلا پن آئے گا، جب کوئی میسج کا جواب نہیں دے گا، جب سب لوگ تمہیں اویوڈ کریں گے تو یاد رکھنا یہ سب تمہاری ہی وجہ سے ہوا ہے تم ایک دم وقت کی بربادی اور رشتوں کا دشمن ہو۔"    ];
 
    const start = Number(request.input('start', 0))
    const count = Math.min(Number(request.input('count', allSentences.length)), allSentences.length)
 
    const sentencesToTest = allSentences.slice(start, start + count)
 
    if (sentencesToTest.length === 0) {
      return response.badRequest({ error: 'No sentences in selected range' })
    }
 
    const summary = {
      total_tested: sentencesToTest.length,
      successful: 0,
      failed: 0,
      abusive_detected: 0,
      total_time: 0,
      min_time: Infinity,
      max_time: 0,
      average_time: 0,
    }
 
    const dbEntries: AbusiveLog[] = []  
 
    console.log(`[Bulk-100] Starting ${sentencesToTest.length} sentences test...`)
 
    for (const [idx, text] of sentencesToTest.entries()) {
      const sentenceNumber = start + idx + 1
      console.log(`[${sentenceNumber}/${allSentences.length}] Processing...`)
 
      try {
        const result = await this.testService.testDetectAbuse(text)
 
        summary.successful++
        summary.total_time += result.processingTime
        summary.abusive_detected += result.isAbusive ? 1 : 0
 
        if (result.processingTime < summary.min_time) summary.min_time = result.processingTime
        if (result.processingTime > summary.max_time) summary.max_time = result.processingTime
 
        dbEntries.push(await AbusiveLog.query().where('text', 'like', `%${text.substring(0, 50)}%`).orderBy('id', 'desc').firstOrFail())
      } catch (err: any) {
        summary.failed++
 
        await AbusiveLog.create({
          text: text.substring(0, 1000),
          language: 'unknown',
          isAbusive: false,
          response: { error: err.message || 'Processing failed' },
          processingTime: 0,
        })
 
        console.error(`[${sentenceNumber}] Failed: ${err.message}`)
      }
 
      await new Promise(r => setTimeout(r, 300))
    }
 
    if (summary.successful > 0) {
      summary.average_time = Number((summary.total_time / summary.successful).toFixed(3))
      summary.min_time = Number(summary.min_time.toFixed(3))
      summary.max_time = Number(summary.max_time.toFixed(3))
      summary.total_time = Number(summary.total_time.toFixed(2))
    } else {
      summary.average_time = 0
      summary.min_time = 0
      summary.max_time = 0
    }
 
    return response.ok({
      success: true,
      summary,
      message: 'All results saved in DB table: abusive_logs',
      note: 'Check DB for full details (id, text, is_abusive, response JSON, processing_time)',
      db_count_estimate: summary.successful + summary.failed,
    })
  }
 
  async testOllama({ request, response }: HttpContext) {
    const text = request.input('text')?.trim()
 
    if (!text) {
      return response.badRequest({ error: 'Text is required' })
    }
 
    try {
      const result = await this.testService.testDetectAbuse(text)
      return response.ok({
        success: true,
        text_preview: text.substring(0, 80) + '...',
        result,
      })
    } catch (error: any) {
      return response.status(500).json({
        success: false,
        error: 'Failed to process single text',
        details: error.message,
      })
    }
  }
}
 
 