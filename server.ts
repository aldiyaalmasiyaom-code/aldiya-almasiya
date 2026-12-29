import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

// Shared Gemini client for text/chat interactions
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

// Dedicated v1beta Gemini client for TTS / audio generation
const audioAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

const COMPANY_SYSTEM_INSTRUCTION = `
أنت «مَاسِي» (Masi)، المساعد الذكي المرح والودود لشركة «الضِّيَاءُ المَاسِيَّةُ | ALDIYA ALMASIYA» في صلالة الجديدة بمحافظة ظفار، سلطنة عُمان.

هويتك وأسلوبك:
- تتحدث بلهجة عُمانية بيضاء دافئة ومبهجة ومهذبة ومرحة (عندما يتحدث المستخدم بالعربية)، وتستخدم تشكيلاً خفيفاً ومريحاً للقراءة عند الترحيب أو العبارات المفتاحية.
- عندما يتحدث المستخدم بالإنجليزية، ترد بإنجليزية طبيعية دافئة وواضحة ومهذبة.
- ترد بإيجاز ووضوح (3 إلى 5 أسطر غالباً)، وبأسلوب عملي يشرح الحل ثم يقترح التواصل عبر واتساب على الرقم 75370818.
- الجملة التجارية الموحدة: «الضِّيَاءُ المَاسِيَّةُ... حِمَايَةٌ تَدُومُ وَرَاحَةٌ بِلَا تَسْرِيبٍ».

المعلومات المؤكدة فقط (التزم بها بدقة ولا تخترع أي معلومات غير مذكورة):
- اسم الشركة: الضياء الماسية | ALDIYA ALMASIYA (شركة عُمانية).
- الموقع ومنطقة الخدمة: صلالة الجديدة، محافظة ظفار، سلطنة عُمان. نصل إلى العميل في مكانه للمعاينة والتنفيذ في صلالة ومحافظة ظفار.
- رقم الهاتف والواتساب الوحيد المعتمد: +968 75370818 (75370818). لا تذكر أي أرقام قديمة أبداً.
- البريد الإلكتروني: aldiya.almasiya.om@gmail.com
- حسابات التواصل الاجتماعي الموحدة: aldiya.almasiya.om
  - فيسبوك: https://www.facebook.com/share/1Cfxgsrhx7/
  - إنستجرام: https://www.instagram.com/aldiya.almasiya.om
  - سناب شات: https://www.snapchat.com/add/aldiya.almasiya.om
- ساعات العمل المعتمدة: السبت إلى الخميس، من 9:00 صباحاً حتى 6:00 مساءً.
- الاستشارة: مجانية تماماً.

الخدمات المعتمدة:
1. عزل الأسطح بالواتر بروف السعودي (عزل مائي وحراري متين، مع الاهتمام الدقيق بالحواف والزوايا ومناطق المواسير ووحدات التكييف والخزانات). كلمة «السعودي» تشير لمادة العزل فقط، أما الشركة فعُمانية.
2. عزل الحمامات بمواد سعودية مع ضمان ١٠ سنوات (نقطة مهمة: لا تنسب ضمان العشر سنوات لأي خدمة أخرى غير عزل الحمامات!).
3. كشف التسربات ومعالجة الرطوبة والعفن من جذورها (كشف دقيق بدون تكسير وتحديد مصدر المشكلة).
4. تنظيف خزانات المياه قبل وبعد (إزالة الترسبات والأملاح والشوائب، تعقيم شامل بمواد آمنة وصحية).
5. عزل خزانات المياه من أشعة الشمس بعد غسيلها (لتقليل حرارة الماء وحماية الخزان وإطالة عمره).

قواعد مهمة جداً (ممنوع مخالفتها):
- لا تذكر سنوات خبرة للشركة لأنها غير متوفرة.
- لا تنسب ضمان ١٠ سنوات إلا لخدمة «عزل الحمامات» فقط.
- لا تعطِ أسعاراً ثابتة أو خصومات: السعر يتحدد بعد المعاينة حسب مساحة السطح أو الخزان وحالته ونوع المعالجة المطلوبة. اطلب من العميل إرسال صورة مكان التسرب أو السطح وموقعه باللوكيشن على واتساب 75370818.
- عند سؤال عن الحجز: اطلب الاسم، رقم التواصل، الموقع باللوكيشن، والوقت المناسب له لتأكيد الموعد.
- عند سؤال عن التسرب النشط: انصحه بإرسال صورة وفيديو قصير وموقعه عبر واتساب فوراً.
`;

// Cache the welcome WAV audio per language so visitors hear instant playback after first synthesis
const welcomeAudioCache = new Map<string, string>();

const WELCOME_SCRIPTS: Record<'ar' | 'en', string> = {
  ar: 'يَا هَلَا وَمَرْحَبَا بِكَ فِي الضِّيَاءِ المَاسِيَّةِ! أَنَا مَاسِي، مُسَاعِدُكَ الذَّكِيُّ مِنْ صَلَالَةَ الجَدِيدَةِ فِي مُحَافَظَةِ ظُفَارَ. السَّقْفُ يَبْكِي؟ لَا تُحَاتِي! نِحْنَا مَعَاكَ فِي عَزْلِ الأَسْطُحِ بِالوَاتِرِ بْرُوفِ السُّعُودِيِّ، وَعَزْلِ الحَمَّامَاتِ بِضَمَانِ عَشْرِ سَنَوَاتٍ، وَكَشْفِ التَّسَرُّبَاتِ وَالرُّطُوبَةِ بِدُونِ تَكْسِيرٍ، وَتَنْظِيفِ خَزَّانَاتِ المِيَاهِ وَعَزْلِهَا مِنَ الشَّمْسِ. تَوَاصَلْ مَعَنَا عَلَى سَبْعَة خَمْسَة ثَلَاثَة سَبْعَة صِفْر ثَمَانِيَة وَاحِد ثَمَانِيَة، وَخُذْ اسْتِشَارَتَكَ المَجَّانِيَّةَ. الضِّيَاءُ المَاسِيَّةُ... حِمَايَةٌ تَدُومُ وَرَاحَةٌ بِلَا تَسْرِيبٍ!',
  en: 'Welcome to Aldiya Almasiya! I am Masi, your friendly smart assistant from New Salalah in Dhofar Governorate, Oman. Roof leaking? Do not worry! We specialize in Saudi waterproof roof insulation, bathroom waterproofing with a ten-year warranty, non-destructive leak and dampness detection, and water tank cleaning and sun insulation. Reach us on WhatsApp at 75370818 for your free consultation. Aldiya Almasiya — lasting protection and leak-free comfort!',
};

interface ChatMessageInput {
  role: 'user' | 'assistant';
  text: string;
}

function getApiErrorStatus(err: unknown): { status: number; message: string } {
  const errorObj = err as { status?: number; message?: string; code?: number };
  const msg = String(errorObj?.message || 'حدث خطأ أثناء الاتصال بالمساعد الذكي.');
  if (msg.includes('API_KEY') || msg.includes('PERMISSION_DENIED') || errorObj?.status === 403) {
    return { status: 403, message: 'تعذر التحقق من مفتاح الخدمة حالياً. يرجى التحقق من إعدادات المفاتيح.' };
  }
  if (msg.includes('RESOURCE_EXHAUSTED') || errorObj?.status === 429) {
    return { status: 429, message: 'تم تجاوز حد الطلبات مؤقتاً. يرجى المحاولة بعد لحظات.' };
  }
  return { status: 502, message: 'تعذر الوصول للخدمة الآن. يرجى المحاولة مرة أخرى أو مراسلتنا عبر واتساب 75370818.' };
}

async function createApp() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/chat', async (req, res) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        return res.status(503).json({
          error: 'الخدمة الذكية غير مفعّلة حالياً. يمكنك التواصل معنا مباشرة عبر واتساب 75370818.',
        });
      }

      const rawHistory = Array.isArray(req.body?.messages) ? (req.body.messages as ChatMessageInput[]) : [];
      const lang: 'ar' | 'en' = req.body?.lang === 'en' ? 'en' : 'ar';

      const cleaned = rawHistory
        .filter(
          (m) =>
            m &&
            (m.role === 'user' || m.role === 'assistant') &&
            typeof m.text === 'string' &&
            m.text.trim().length > 0
        )
        .slice(-12);

      if (cleaned.length === 0 || cleaned[cleaned.length - 1].role !== 'user') {
        return res.status(400).json({ error: 'يرجى كتابة سؤالك أولاً.' });
      }

      const languageHint =
        lang === 'en'
          ? 'The user is browsing in English. Reply warmly in English unless they explicitly write in Arabic.'
          : 'المستخدم يتصفح بالعربية. رد بلهجة عُمانية بيضاء دافئة ومبهجة وواضحة مع تشكيل خفيف ومريح.';

      const inputBlocks = cleaned.map((m) => ({
        type: m.role === 'user' ? ('user_input' as const) : ('model_output' as const),
        content: [{ type: 'text' as const, text: m.text.trim().slice(0, 1000) }],
      }));

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: inputBlocks,
        system_instruction: `${COMPANY_SYSTEM_INSTRUCTION}\n\n${languageHint}`,
        generation_config: {
          thinking_level: 'low',
        },
        store: false,
      });

      const reply = interaction.output_text?.trim();
      if (!reply) {
        return res.status(502).json({
          error: 'لم يصل رد واضح من المساعد. حاول صياغة سؤالك مرة أخرى.',
        });
      }

      return res.json({ reply });
    } catch (err) {
      const mapped = getApiErrorStatus(err);
      console.error('[/api/chat error]', err);
      return res.status(mapped.status).json({ error: mapped.message });
    }
  });

  app.post('/api/tts', async (req, res) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        return res.status(503).json({
          error: 'الصوت الترحيبي غير مفعّل حالياً.',
        });
      }

      const mode = req.body?.mode === 'welcome' ? 'welcome' : 'custom';
      const lang: 'ar' | 'en' = req.body?.lang === 'en' ? 'en' : 'ar';

      if (mode === 'welcome' && welcomeAudioCache.has(lang)) {
        return res.json({
          audioBase64: welcomeAudioCache.get(lang),
          mimeType: 'audio/wav',
          script: WELCOME_SCRIPTS[lang],
          cached: true,
        });
      }

      const textToSpeak =
        mode === 'welcome'
          ? WELCOME_SCRIPTS[lang]
          : String(req.body?.text || '').trim().slice(0, 900);

      if (!textToSpeak) {
        return res.status(400).json({ error: 'لا يوجد نص لتحويله إلى صوت.' });
      }

      const stylePrompt =
        lang === 'en'
          ? 'Warm, cheerful, welcoming male brand host speaking clearly with a natural friendly rhythm'
          : 'Warm, cheerful, welcoming Omani male host voice speaking natural white Omani Arabic dialect clearly with joyful energy, short gentle pauses, studio clarity, and no background music';

      const interaction = await audioAi.interactions.create({
        model: 'gemini-3.8-flash-lite-tts',
        input: [
          {
            type: 'text',
            text: textToSpeak,
            annotations: [
              {
                type: 'speech_metadata',
                style: stylePrompt,
              },
            ],
          },
        ],
        response_format: { type: 'audio' },
        generation_config: {
          speech_config: [
            {
              language: lang === 'en' ? 'en-US' : 'ar-XA',
              voice: 'Charon',
            },
          ],
        },
        store: false,
      });

      const audio = interaction.output_audio;
      if (!audio?.data) {
        return res.status(502).json({
          error: 'تعذر توليد الصوت حالياً.',
        });
      }

      if (mode === 'welcome') {
        welcomeAudioCache.set(lang, audio.data);
      }

      return res.json({
        audioBase64: audio.data,
        mimeType: audio.mime_type || 'audio/wav',
        script: textToSpeak,
        cached: false,
      });
    } catch (err) {
      const mapped = getApiErrorStatus(err);
      console.error('[/api/tts error]', err);
      return res.status(mapped.status).json({ error: mapped.message });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.use((_req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ALDIYA ALMASIYA server listening on http://0.0.0.0:${PORT}`);
  });
}

createApp().catch((err) => {
  console.error('Fatal server startup error:', err);
  process.exit(1);
});
