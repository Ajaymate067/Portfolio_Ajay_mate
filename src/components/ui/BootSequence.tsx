import React, { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, Volume2, VolumeX } from 'lucide-react';

const bootLines = [
  '> INITIALIZING SYSTEM...',
  '> LOADING AJAY_MATE.EXE',
  '> VERIFYING ACCESS...',
  '> ESTABLISHING CONNECTION...',
  '> ACCESS GRANTED',
];

export default function BootSequence() {
  const [visible, setVisible] = useState(false);
  const [typedLines, setTypedLines] = useState<string[]>(Array(bootLines.length).fill(''));
  const [accessGranted, setAccessGranted] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [soundError, setSoundError] = useState(false);
  const timersRef = useRef<number[]>([]);
  const audioContextRef = useRef<AudioContext | null>(null);
  const soundEnabledRef = useRef(false);
  const sirenRef = useRef<{ oscillator: OscillatorNode; gain: GainNode } | null>(null);
  const sirenTimerRef = useRef<number | null>(null);

  const stopSiren = () => {
    if (sirenTimerRef.current !== null) {
      window.clearTimeout(sirenTimerRef.current);
      sirenTimerRef.current = null;
    }

    const siren = sirenRef.current;
    const context = audioContextRef.current;
    sirenRef.current = null;
    if (!siren || !context || context.state !== 'running') return;

    const now = context.currentTime;
    siren.gain.gain.cancelScheduledValues(now);
    siren.gain.gain.setTargetAtTime(0.0001, now, 0.025);
    siren.oscillator.stop(now + 0.1);
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (window.sessionStorage.getItem('ajay_portfolio_intro_seen') === 'true') return;
    setVisible(true);

    const lastLineIndex = bootLines.length - 1;
    bootLines.forEach((line, index) => {
      const baseDelay = 900 + index * 480;
      for (let charIndex = 1; charIndex <= line.length; charIndex += 1) {
        timersRef.current.push(window.setTimeout(() => {
          setTypedLines((previous) => {
            const next = [...previous];
            next[index] = line.slice(0, charIndex);
            return next;
          });
          if (index === lastLineIndex && charIndex === line.length) {
            setAccessGranted(true);
            playAccessSiren();
            timersRef.current.push(window.setTimeout(() => {
              setVisible(false);
              window.sessionStorage.setItem('ajay_portfolio_intro_seen', 'true');
            }, 3000));
          }
        }, baseDelay + charIndex * 25));
      }
    });

    return () => {
      timersRef.current.forEach(window.clearTimeout);
      timersRef.current = [];
      stopSiren();
      void audioContextRef.current?.close();
      audioContextRef.current = null;
    };
  }, []);

  const playAccessSiren = () => {
    const context = audioContextRef.current;
    if (!soundEnabledRef.current || !context || context.state !== 'running') return;
    stopSiren();

    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const compressor = context.createDynamicsCompressor();
    const startTime = context.currentTime;
    const duration = 2.9;

    oscillator.type = 'triangle';
    oscillator.frequency.setValueAtTime(520, startTime);
    for (let sweep = 0; sweep < 7; sweep += 1) {
      const nextFrequency = sweep % 2 === 0 ? 1080 : 520;
      oscillator.frequency.exponentialRampToValueAtTime(nextFrequency, startTime + (sweep + 1) * 0.4);
    }

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(1, startTime + 0.08);
    gain.gain.setValueAtTime(1, startTime + duration - 0.14);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    compressor.threshold.setValueAtTime(-2, startTime);
    compressor.knee.setValueAtTime(0, startTime);
    compressor.ratio.setValueAtTime(16, startTime);
    compressor.attack.setValueAtTime(0.003, startTime);
    compressor.release.setValueAtTime(0.08, startTime);

    oscillator.connect(gain);
    gain.connect(compressor);
    compressor.connect(context.destination);
    sirenRef.current = { oscillator, gain };
    oscillator.onended = () => {
      oscillator.disconnect();
      gain.disconnect();
      compressor.disconnect();
      if (sirenRef.current?.oscillator === oscillator) {
        sirenRef.current = null;
      }
    };
    oscillator.start(startTime);
    oscillator.stop(startTime + duration + 0.02);
    sirenTimerRef.current = window.setTimeout(() => {
      sirenTimerRef.current = null;
      if (sirenRef.current?.oscillator === oscillator) {
        sirenRef.current = null;
      }
    }, duration * 1000 + 100);
  };

  const toggleSound = async () => {
    if (soundEnabled) {
      soundEnabledRef.current = false;
      stopSiren();
      setSoundEnabled(false);
      return;
    }

    const AudioContextConstructor = window.AudioContext;
    if (!AudioContextConstructor) {
      setSoundError(true);
      return;
    }

    const context = audioContextRef.current ?? new AudioContextConstructor();
    audioContextRef.current = context;
    try {
      await context.resume();
      const enabled = context.state === 'running';
      soundEnabledRef.current = enabled;
      setSoundEnabled(enabled);
      setSoundError(!enabled);
      if (enabled && accessGranted) playAccessSiren();
    } catch {
      soundEnabledRef.current = false;
      setSoundEnabled(false);
      setSoundError(true);
    }
  };

  const enterPortfolio = () => {
    timersRef.current.forEach(window.clearTimeout);
    timersRef.current = [];
    stopSiren();
    window.sessionStorage.setItem('ajay_portfolio_intro_seen', 'true');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="boot-screen" role="dialog" aria-live="polite" aria-modal="false" aria-label="Ajay Mate portfolio introduction">
      <div className="boot-overlay" aria-hidden="true" />
      <div className="boot-welcome">
        <button
          type="button"
          className="welcome-logo-button"
          onClick={enterPortfolio}
          aria-label="Enter Ajay Mate's portfolio"
        >
          <span className="welcome-logo-frame" aria-hidden="true">
            <span className="welcome-logo-grid" />
            <span className="welcome-logo-initials">A<span>M</span></span>
            <span className="welcome-logo-index">AM / 01</span>
            <span className="welcome-logo-spark" />
          </span>
          <span className="welcome-logo-hint">CLICK TO ENTER</span>
        </button>

        <div className="welcome-copy">
          <div className="boot-header">
            <span className="boot-dot red" />
            <span className="boot-dot amber" />
            <span className="boot-dot green" />
            <span className="boot-title">AJAY MATE // PERSONAL PORTFOLIO</span>
          </div>

          <p className="welcome-kicker">WELCOME TO MY DIGITAL SPACE</p>
          <h1 className="welcome-name">AJAY <span>MATE</span><i>.</i></h1>
          <p className="welcome-role">FIRST-YEAR CSE STUDENT <span>//</span> AI &amp; ML</p>

          <div className="boot-content" aria-label="System startup">
            {bootLines.map((line, index) => {
              const isActive = typedLines[index].length > 0 && typedLines[index] !== line;
              return (
                <div key={line} className="boot-line-wrap">
                  <span className="boot-line-text">{typedLines[index] || ''}</span>
                  {isActive || (index === bootLines.length - 1 && typedLines[index] === line) ? (
                    <span className="boot-cursor" aria-hidden="true" />
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>

        <div className="welcome-corner-label" aria-hidden="true">PORTFOLIO / 2026</div>

        <div className="boot-actions">
          <button
            type="button"
            className="boot-sound-toggle"
            onClick={() => void toggleSound()}
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? 'Turn intro siren off' : 'Enable intro siren'}
          >
            {soundEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            <span>{soundError ? 'SOUND UNAVAILABLE' : soundEnabled ? 'SIREN ON' : 'ENABLE SIREN'}</span>
          </button>
          <button type="button" className="boot-skip" onClick={enterPortfolio}>
            <span>Skip intro</span>
            <ArrowDownRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {accessGranted && (
        <div className="access-granted-screen" role="status" aria-live="assertive">
          <div className="access-granted-content">
            <span className="access-granted-kicker">IDENTITY VERIFIED // AJAY MATE</span>
            <span className="access-granted-title">ACCESS GRANTED</span>
            <span className="access-granted-subtitle">WELCOME TO THE SYSTEM</span>
          </div>
        </div>
      )}
    </div>
  );
}
