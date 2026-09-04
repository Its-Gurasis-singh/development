'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

type SynthRefs = {
  ctx: AudioContext;
  master: GainNode;
  stop: () => void;
};

/**
 * Ambient background music with zero shipped assets required.
 *
 * If /audio/ambient.mp3 exists it is used (drop your own track in there).
 * If it does not, we synthesise a soft four-note drone with the Web Audio API
 * so the toggle still does something pleasant out of the box.
 */
export function useAmbientAudio(src = '/audio/ambient.mp3') {
  const [playing, setPlaying] = useState(false);
  const [usingSynth, setUsingSynth] = useState(false);
  const elementRef = useRef<HTMLAudioElement | null>(null);
  const synthRef = useRef<SynthRefs | null>(null);

  const stopSynth = useCallback(() => {
    const synth = synthRef.current;
    if (!synth) return;
    synthRef.current = null;
    const { ctx, master, stop } = synth;
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.4);
    window.setTimeout(() => {
      stop();
      void ctx.close().catch(() => undefined);
    }, 1400);
  }, []);

  const startSynth = useCallback(() => {
    const Ctor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctor) return false;

    const ctx = new Ctor();
    const master = ctx.createGain();
    master.gain.value = 0.0001;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 900;
    filter.Q.value = 0.6;

    filter.connect(master);
    master.connect(ctx.destination);

    // A quiet, consonant pad — root, fifth, octave, and a high shimmer.
    const voices = [
      { freq: 146.83, gain: 0.5, tremolo: 0.07 },
      { freq: 220.0, gain: 0.34, tremolo: 0.11 },
      { freq: 293.66, gain: 0.26, tremolo: 0.09 },
      { freq: 440.0, gain: 0.12, tremolo: 0.13 },
    ];

    const disposers: Array<() => void> = [];

    voices.forEach(({ freq, gain, tremolo }, index) => {
      const osc = ctx.createOscillator();
      osc.type = index === 3 ? 'sine' : 'triangle';
      osc.frequency.value = freq;
      osc.detune.value = index * 3;

      const voiceGain = ctx.createGain();
      voiceGain.gain.value = gain;

      const lfo = ctx.createOscillator();
      lfo.frequency.value = tremolo;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = gain * 0.45;
      lfo.connect(lfoGain);
      lfoGain.connect(voiceGain.gain);

      osc.connect(voiceGain);
      voiceGain.connect(filter);
      osc.start();
      lfo.start();

      disposers.push(() => {
        try {
          osc.stop();
          lfo.stop();
        } catch {
          /* already stopped */
        }
      });
    });

    master.gain.setTargetAtTime(0.06, ctx.currentTime, 1.2);
    synthRef.current = { ctx, master, stop: () => disposers.forEach((fn) => fn()) };
    void ctx.resume().catch(() => undefined);
    return true;
  }, []);

  const toggle = useCallback(async () => {
    if (playing) {
      elementRef.current?.pause();
      stopSynth();
      setPlaying(false);
      return;
    }

    if (!usingSynth) {
      if (!elementRef.current) {
        const audio = new Audio(src);
        audio.loop = true;
        audio.preload = 'none';
        audio.volume = 0.32;
        elementRef.current = audio;
      }
      try {
        await elementRef.current.play();
        setPlaying(true);
        return;
      } catch {
        // No file (or autoplay refused the element) — fall through to the synth.
        elementRef.current = null;
        setUsingSynth(true);
      }
    }

    if (startSynth()) setPlaying(true);
  }, [playing, src, startSynth, stopSynth, usingSynth]);

  useEffect(
    () => () => {
      elementRef.current?.pause();
      elementRef.current = null;
      stopSynth();
    },
    [stopSynth],
  );

  return { playing, toggle, usingSynth };
}
