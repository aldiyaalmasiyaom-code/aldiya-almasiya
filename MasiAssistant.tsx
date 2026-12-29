import React, { useEffect, useRef, useState } from 'react';
import {
  Loader2,
  Send,
  Sparkles,
  Square,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { COMPANY, buildWhatsAppUrl } from '../data/siteContent';
import { useLanguage } from '../context/LanguageContext';
import { WhatsAppIcon } from './BrandGraphics';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

interface MasiAssistantProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  isPlayingWelcome: boolean;
  onPlayWelcome: () => void;
  welcomeError: string | null;
}

const SUGGESTIONS = {
  ar: [
    'شُو خَدَمَاتْ الضِّيَاءِ المَاسِيَّةِ؟',
    'ضَمَانُ ١٠ سَنَوَاتٍ يَشْمَلُ أَيَّ خِدْمَةٍ؟',
    'كَيْفَ تَتِمُّ خِدْمَةُ تَنْظِيفِ وَعَزْلِ الخَزَّانِ؟',
    'كَيْفَ يَتَحَدَّدُ السِّعْرُ وَكَيْفَ أَحْجِزُ؟',
  ],
  en: [
    'What services do you offer?',
    'Which service has the 10-year warranty?',
    'Tell me about tank cleaning & sun insulation',
    'How is pricing determined & how do I book?',
  ],
} as const;

export function MasiAssistant({
  open,
  onOpenChange,
  isPlayingWelcome,
  onPlayWelcome,
  welcomeError,
}: MasiAssistantProps) {
  const { lang, t, isRtl } = useLanguage();
  const [showWelcomeToast, setShowWelcomeToast] = useState(true);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'greeting',
      role: 'assistant',
      text: t({
        ar: 'يَا هَلَا وَسَهْلَا بِكَ فِي الضِّيَاءِ المَاسِيَّةِ! أَنَا «مَاسِي»، مُسَاعِدُكَ الذَّكِيُّ مِنْ صَلَالَةَ الجَدِيدَةِ. السَّقْفُ يَبْكِي أَوْ عِنْدَكَ تَسْرِيبٌ أَوْ خَزَّانٌ يَحْتَاجُ عِنَايَةً؟ اسْأَلْنِي وَأَنَا حَاضِرٌ!',
        en: 'Welcome to Aldiya Almasiya! I am Masi, your smart assistant from New Salalah, Dhofar. Roof leaking, damp walls, bathroom sealing, or tank cleaning? Ask me anything!',
      }),
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [ttsLoadingId, setTtsLoadingId] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const replyAudioRef = useRef<HTMLAudioElement | null>(null);

  // Sync initial greeting when language changes if conversation hasn't started yet
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === 'greeting') {
        return [
          {
            id: 'greeting',
            role: 'assistant',
            text:
              lang === 'en'
                ? 'Welcome to Aldiya Almasiya! I am Masi, your smart assistant from New Salalah, Dhofar. Roof leaking, damp walls, bathroom sealing, or tank cleaning? Ask me anything!'
                : 'يَا هَلَا وَسَهْلَا بِكَ فِي الضِّيَاءِ المَاسِيَّةِ! أَنَا «مَاسِي»، مُسَاعِدُكَ الذَّكِيُّ مِنْ صَلَالَةَ الجَدِيدَةِ. السَّقْفُ يَبْكِي أَوْ عِنْدَكَ تَسْرِيبٌ أَوْ خَزَّانٌ يَحْتَاجُ عِنَايَةً؟ اسْأَلْنِي وَأَنَا حَاضِرٌ!',
          },
        ];
      }
      return prev;
    });
  }, [lang]);

  useEffect(() => {
    if (open) {
      setShowWelcomeToast(false);
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [open, messages, loading]);

  useEffect(() => {
    return () => {
      if (replyAudioRef.current) {
        replyAudioRef.current.pause();
        replyAudioRef.current = null;
      }
    };
  }, []);

  const stopReplyAudio = () => {
    if (replyAudioRef.current) {
      replyAudioRef.current.pause();
      replyAudioRef.current = null;
    }
    setSpeakingId(null);
  };

  const speakMessage = async (msg: ChatMessage) => {
    if (speakingId === msg.id) {
      stopReplyAudio();
      return;
    }
    stopReplyAudio();
    setTtsLoadingId(msg.id);
    setErrorMsg(null);

    try {
      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: msg.id === 'greeting' ? 'welcome' : 'custom',
          lang,
          text: msg.text,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.audioBase64) {
        throw new Error(data.error || t({ ar: 'تعذر تشغيل الصوت الآن.', en: 'Could not play voice right now.' }));
      }
      const audio = new Audio(`data:${data.mimeType || 'audio/wav'};base64,${data.audioBase64}`);
      replyAudioRef.current = audio;
      setSpeakingId(msg.id);
      audio.onended = () => setSpeakingId(null);
      audio.onerror = () => setSpeakingId(null);
      await audio.play();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : t({ ar: 'تعذر تشغيل الصوت.', en: 'Voice playback failed.' }));
      setSpeakingId(null);
    } finally {
      setTtsLoadingId(null);
    }
  };

  const sendMessage = async (textOverride?: string) => {
    const trimmed = (textOverride ?? input).trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    if (!textOverride) setInput('');
    setLoading(true);
    setErrorMsg(null);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lang,
          messages: nextHistory.map((m) => ({ role: m.role, text: m.text })),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.reply) {
        throw new Error(
          data.error ||
            t({
              ar: 'تعذر الحصول على رد الآن. يرجى المحاولة أو التواصل عبر واتساب 75370818.',
              en: 'Could not get a reply right now. Please try again or contact WhatsApp 75370818.',
            })
        );
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: String(data.reply),
        },
      ]);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : t({ ar: 'حدث خطأ غير متوقع.', en: 'Unexpected error occurred.' })
      );
    } finally {
      setLoading(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage();
  };

  const waFallback = buildWhatsAppUrl(
    t({
      ar: 'السلام عليكم، كنت أتحدث مع المساعد ماسي وأود استكمال الطلب عبر واتساب.',
      en: 'Hello, I was chatting with Masi AI and would like to continue on WhatsApp.',
    })
  );

  return (
    <>
      {/* Joyful Welcome Toast on arrival inviting Omani greeting voice + chat */}
      {showWelcomeToast && !open && (
        <div
          className="fixed bottom-[132px] right-4 md:bottom-24 md:right-6 z-40 w-[290px] sm:w-[320px] rounded-[1.5rem] bg-white/98 backdrop-blur-md shadow-[0_20px_50px_-14px_rgba(11,60,122,0.34)] ring-1 ring-[#C9A44C]/55 p-4"
          role="dialog"
          aria-label={t({ ar: 'ترحيب ماسي', en: 'Masi Welcome' })}
        >
          <button
            type="button"
            onClick={() => setShowWelcomeToast(false)}
            aria-label={t({ ar: 'إخفاء الترحيب', en: 'Dismiss welcome' })}
            className="absolute top-2.5 end-2.5 w-7 h-7 rounded-full hover:bg-[#EAF6FF] text-[#4A6585] flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-full gradient-brand-joy text-[#E8CF82] flex items-center justify-center shrink-0 ring-2 ring-[#E8CF82]/60 shadow">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="min-w-0 pe-5">
              <p className="font-display font-black text-sm text-[#0B3C7A]">
                {t({ ar: 'يَا هَلَا! أَنَا «مَاسِي»', en: 'Hi! I’m Masi!' })}
              </p>
              <p className="text-xs text-[#4A6585] mt-0.5 leading-relaxed">
                {t({
                  ar: 'اسْمَعْ تَرْحِيبَنَا بِاللَّهْجَةِ العُمَانِيَّةِ أَوْ اسْأَلْنِي عَنِ العَزْلِ وَالخَزَّانَاتِ!',
                  en: 'Listen to our Omani welcome voice or ask me about insulation & tanks!',
                })}
              </p>
            </div>
          </div>

          {welcomeError && (
            <p className="mt-2 text-[11px] font-semibold text-red-600">{welcomeError}</p>
          )}

          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={onPlayWelcome}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full gradient-brand-joy text-white text-xs font-bold min-h-[36px] shadow-sm hover:opacity-95 transition-opacity"
            >
              {isPlayingWelcome ? (
                <VolumeX className="w-3.5 h-3.5 text-[#E8CF82]" />
              ) : (
                <Volume2 className="w-3.5 h-3.5 text-[#E8CF82]" />
              )}
              <span>
                {isPlayingWelcome
                  ? t({ ar: 'إِيقَافٌ', en: 'Stop' })
                  : t({ ar: 'صَوْتٌ عُمَانِيٌّ', en: 'Voice' })}
              </span>
            </button>
            <button
              type="button"
              onClick={() => onOpenChange(true)}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-[#EAF6FF] hover:bg-[#DFF2FF] text-[#0B3C7A] text-xs font-bold min-h-[36px] transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C9A44C]" />
              <span>{t({ ar: 'كَلِّمْنِي', en: 'Chat' })}</span>
            </button>
          </div>
        </div>
      )}

      {/* Floating Masi Launcher Button (bottom-right) */}
      <button
        type="button"
        onClick={() => onOpenChange(!open)}
        aria-label={open ? t({ ar: 'إغلاق ماسي', en: 'Close Masi' }) : t({ ar: 'افتح مساعد ماسي الذكي', en: 'Open Masi AI' })}
        className={`fixed bottom-[76px] right-4 md:bottom-6 md:right-6 z-50 inline-flex items-center gap-2.5 px-4 sm:px-5 py-3 rounded-full gradient-brand-joy text-white font-display font-extrabold text-sm shadow-[0_16px_36px_-8px_rgba(11,60,122,0.7)] ring-2 ring-[#E8CF82]/85 transition-transform duration-200 hover:-translate-y-1 min-h-[52px] ${
          !open ? 'animate-mascot-bob' : ''
        }`}
      >
        {open ? (
          <X className="w-5 h-5 text-[#E8CF82]" />
        ) : (
          <Sparkles className="w-5 h-5 text-[#E8CF82]" />
        )}
        <span>{open ? t({ ar: 'إغلاق', en: 'Close' }) : t({ ar: 'مَاسِي الذَّكِيُّ', en: 'Masi AI' })}</span>
      </button>

      {/* Interactive Chat Panel */}
      {open && (
        <div
          className="fixed inset-x-3 bottom-[136px] sm:inset-x-auto sm:end-6 sm:bottom-24 z-50 sm:w-[400px] max-h-[70vh] rounded-[1.85rem] bg-white shadow-[0_28px_72px_-16px_rgba(11,60,122,0.42)] ring-2 ring-[#CBE9F8] flex flex-col overflow-hidden"
          role="dialog"
          aria-label={t({ ar: 'المساعد الذكي ماسي', en: 'Masi AI Assistant' })}
        >
          {/* Header */}
          <div className="gradient-brand-joy px-5 py-4 text-white flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-full bg-white/15 ring-2 ring-[#E8CF82]/75 flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5 text-[#E8CF82]" />
              </div>
              <div className="min-w-0">
                <p className="font-display font-black text-base leading-tight truncate">
                  {t({ ar: 'مَاسِي — الضِّيَاءُ المَاسِيَّةُ', en: 'Masi — Aldiya Almasiya' })}
                </p>
                <p className="text-[11px] text-[#DFF2FF] truncate">
                  {t({ ar: 'مُسَاعِدُكَ العُمَانِيُّ الذَّكِيُّ', en: 'Your Smart Omani Assistant' })}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={onPlayWelcome}
                title={t({ ar: 'تشغيل الترحيب الصوتي العماني', en: 'Play Omani Welcome Voice' })}
                className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors"
                aria-label={t({ ar: 'تشغيل الترحيب الصوتي', en: 'Play welcome voice' })}
              >
                {isPlayingWelcome ? (
                  <Square className="w-3.5 h-3.5 text-[#E8CF82] fill-[#E8CF82]" />
                ) : (
                  <Volume2 className="w-4 h-4 text-[#E8CF82]" />
                )}
              </button>
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors"
                aria-label={t({ ar: 'إغلاق', en: 'Close' })}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F6FBFF]">
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                      isUser
                        ? 'bg-[#0B3C7A] text-white rounded-ee-sm'
                        : 'bg-white text-[#102A49] ring-1 ring-[#CBE9F8] shadow-sm rounded-es-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                  {!isUser && (
                    <button
                      type="button"
                      onClick={() => speakMessage(msg)}
                      disabled={ttsLoadingId === msg.id}
                      className="mt-1 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold text-[#1476C6] hover:bg-[#DFF2FF] transition-colors"
                    >
                      {ttsLoadingId === msg.id ? (
                        <Loader2 className="w-3 h-3 animate-spin" />
                      ) : speakingId === msg.id ? (
                        <Square className="w-3 h-3 fill-current" />
                      ) : (
                        <Volume2 className="w-3 h-3" />
                      )}
                      <span>
                        {speakingId === msg.id
                          ? t({ ar: 'إيقاف الصوت', en: 'Stop voice' })
                          : t({ ar: 'اسمع الرد', en: 'Listen' })}
                      </span>
                    </button>
                  )}
                </div>
              );
            })}

            {loading && (
              <div className="flex items-start">
                <div className="rounded-2xl bg-white ring-1 ring-[#CBE9F8] px-4 py-2.5 text-sm text-[#1476C6] inline-flex items-center gap-2 shadow-sm">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>{t({ ar: 'مَاسِي يَكْتُبُ الرَّدَّ...', en: 'Masi is typing...' })}</span>
                </div>
              </div>
            )}

            {errorMsg && (
              <div className="rounded-xl bg-red-50 ring-1 ring-red-200 px-3.5 py-2.5 text-xs font-semibold text-red-700">
                {errorMsg}
              </div>
            )}

            {/* Quick Suggestion Chips */}
            {messages.length <= 2 && !loading && (
              <div className="pt-2 flex flex-wrap gap-1.5">
                {SUGGESTIONS[lang].map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => sendMessage(chip)}
                    className="px-3 py-1.5 rounded-full bg-white hover:bg-[#DFF2FF] text-[#0B3C7A] text-xs font-bold ring-1 ring-[#1476C6]/20 transition-colors text-start"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          {/* WhatsApp Handoff Strip */}
          <div className="px-4 py-2 bg-[#EAF6FF] border-t border-[#CBE9F8] flex items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-[#0B3C7A] truncate">
              {t({ ar: 'تريد حجزاً فورياً؟', en: 'Need instant booking?' })}
            </span>
            <a
              href={waFallback}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#15803D] hover:bg-[#166534] text-white font-bold whitespace-nowrap"
            >
              <WhatsAppIcon className="w-3.5 h-3.5" />
              <span dir="ltr">{COMPANY.phoneDisplay}</span>
            </a>
          </div>

          {/* Input */}
          <form onSubmit={handleFormSubmit} className="p-3 bg-white border-t border-[#DFF2FF] flex items-center gap-2 shrink-0">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t({
                ar: 'اكتب سؤالك لماسي هنا...',
                en: 'Ask Masi a question...',
              })}
              className={`flex-1 px-4 py-2.5 rounded-full bg-[#F4FAFF] text-sm text-[#0B3C7A] placeholder:text-[#4A6585]/70 ring-1 ring-[#1476C6]/20 focus:ring-2 focus:ring-[#1476C6] outline-none min-h-[44px] ${
                isRtl ? 'text-right' : 'text-left'
              }`}
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              aria-label={t({ ar: 'إرسال', en: 'Send' })}
              className="w-11 h-11 rounded-full gradient-brand-joy text-white flex items-center justify-center shrink-0 disabled:opacity-45 shadow-sm transition-transform hover:scale-105"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
