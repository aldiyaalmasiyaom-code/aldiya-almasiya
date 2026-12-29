/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { TrustBar } from './components/TrustBar';
import { ServicesSection } from './components/ServicesSection';
import { WhyUsSection } from './components/WhyUsSection';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { WorkStepsSection } from './components/WorkStepsSection';
import { QuickWhatsAppSection } from './components/QuickWhatsAppSection';
import { TestimonialsEmptySection } from './components/TestimonialsEmptySection';
import { FaqSection } from './components/FaqSection';
import { ConsultationFormSection } from './components/ConsultationFormSection';
import { ContactFooterSection } from './components/ContactFooterSection';
import { FloatingActions } from './components/FloatingActions';
import { MasiAssistant } from './components/MasiAssistant';

function AppShell() {
  const { lang, t } = useLanguage();
  const [masiOpen, setMasiOpen] = useState(false);
  const [isPlayingWelcome, setIsPlayingWelcome] = useState(false);
  const [welcomeError, setWelcomeError] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const handlePlayWelcome = async () => {
    if (isPlayingWelcome && audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsPlayingWelcome(false);
      return;
    }

    setWelcomeError(null);
    setIsPlayingWelcome(true);

    try {
      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: 'welcome', lang }),
      });
      const data = await res.json();
      if (!res.ok || !data.audioBase64) {
        throw new Error(
          data.error ||
            t({
              ar: 'تعذر تشغيل الترحيب الصوتي حالياً.',
              en: 'Could not play the welcome audio right now.',
            })
        );
      }

      if (audioRef.current) {
        audioRef.current.pause();
      }
      const audio = new Audio(`data:${data.mimeType || 'audio/wav'};base64,${data.audioBase64}`);
      audioRef.current = audio;
      audio.onended = () => setIsPlayingWelcome(false);
      audio.onerror = () => {
        setIsPlayingWelcome(false);
        setWelcomeError(t({ ar: 'تعذر تشغيل الملف الصوتي.', en: 'Audio playback error.' }));
      };
      await audio.play();
    } catch (err) {
      setIsPlayingWelcome(false);
      setWelcomeError(
        err instanceof Error
          ? err.message
          : t({ ar: 'تعذر تشغيل الترحيب الصوتي.', en: 'Could not play welcome voice.' })
      );
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#0B3C7A] overflow-x-clip">
      <Header />
      <main>
        <HeroSection
          onOpenMasi={() => setMasiOpen(true)}
          onPlayWelcome={handlePlayWelcome}
          isPlayingWelcome={isPlayingWelcome}
        />
        <TrustBar />
        <ServicesSection />
        <WhyUsSection />
        <BeforeAfterSection />
        <WorkStepsSection />
        <QuickWhatsAppSection />
        <TestimonialsEmptySection />
        <FaqSection />
        <ConsultationFormSection />
      </main>
      <ContactFooterSection />
      <FloatingActions />
      <MasiAssistant
        open={masiOpen}
        onOpenChange={setMasiOpen}
        isPlayingWelcome={isPlayingWelcome}
        onPlayWelcome={handlePlayWelcome}
        welcomeError={welcomeError}
      />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppShell />
    </LanguageProvider>
  );
}
