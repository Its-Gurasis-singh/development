'use client';

import { useEffect, useState } from 'react';
import { EnvelopeIntro } from '@/components/EnvelopeIntro';
import { Hero } from '@/components/Hero';
import { StorySection } from '@/components/StorySection';
import { EventsTimeline } from '@/components/EventsTimeline';
import { DressCodeStrip } from '@/components/DressCodeStrip';
import { Gallery } from '@/components/Gallery';
import { VenueSection } from '@/components/VenueSection';
import { RsvpSection, StickyWhatsAppBar } from '@/components/WhatsAppCta';
import { Footer } from '@/components/Footer';
import { ScrollProgress } from '@/components/ScrollProgress';
import { MusicToggle } from '@/components/MusicToggle';
import { ScrollTrigger } from '@/lib/gsap';

export default function Page() {
  // 'revealed' starts the hero choreography as the gates part;
  // 'introGone' unmounts the overlay and brings in the persistent chrome.
  const [revealed, setRevealed] = useState(false);
  const [introGone, setIntroGone] = useState(false);

  useEffect(() => {
    if (!introGone) return;
    // The scroll lock lifted — re-measure every ScrollTrigger against the real page.
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => window.clearTimeout(id);
  }, [introGone]);

  return (
    <>
      {!introGone && (
        <EnvelopeIntro
          onReveal={() => setRevealed(true)}
          onDone={() => setIntroGone(true)}
        />
      )}

      {introGone && (
        <>
          <ScrollProgress />
          <MusicToggle />
          <StickyWhatsAppBar />
        </>
      )}

      <main>
        <Hero revealed={revealed} />
        <StorySection />
        <EventsTimeline />
        <DressCodeStrip />
        <Gallery />
        <VenueSection />
        <RsvpSection />
      </main>

      <Footer />
    </>
  );
}
