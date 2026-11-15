import { useEffect, useState } from 'react';

export interface TerminalWindowData {
  id: string;
  className: string;
  title: string;
  lines: string[];
}

interface TerminalWindowProps {
  windowData: TerminalWindowData;
}

export default function TerminalWindow({ windowData }: TerminalWindowProps) {
  const [lines, setLines] = useState<string[]>(windowData.lines.slice(0, 4));
  const [activeLine, setActiveLine] = useState('');
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setReducedMotion(preference.matches);

    updatePreference();
    preference.addEventListener('change', updatePreference);
    return () => preference.removeEventListener('change', updatePreference);
  }, []);

  useEffect(() => {
    if (reducedMotion || windowData.lines.length === 0) {
      setLines(windowData.lines.slice(0, 4));
      setActiveLine('');
      return;
    }

    let lineIndex = 0;
    let characterIndex = 0;
    let timeoutId = 0;
    const typeNextCharacter = () => {
      const nextLine = windowData.lines[lineIndex % windowData.lines.length];
      characterIndex += 1;
      setActiveLine(nextLine.slice(0, characterIndex));

      if (characterIndex >= nextLine.length) {
        setLines((previous) => [...previous.slice(-3), nextLine]);
        setActiveLine('');
        lineIndex += 1;
        characterIndex = 0;
        timeoutId = window.setTimeout(() => {
          typeNextCharacter();
        }, 950 + (lineIndex % 3) * 240);
        return;
      }

      timeoutId = window.setTimeout(typeNextCharacter, 22 + (characterIndex % 4) * 7);
    };

    timeoutId = window.setTimeout(typeNextCharacter, 450 + Math.random() * 650);
    return () => window.clearTimeout(timeoutId);
  }, [reducedMotion, windowData]);

  return (
    <div className={`terminal-window ${windowData.className}`}>
      <div className="terminal-topbar">
        <div className="terminal-dots">
          <span className="terminal-dot red" />
          <span className="terminal-dot amber" />
          <span className="terminal-dot green" />
        </div>
        <span className="terminal-title">{windowData.title}</span>
        <span className="terminal-live-indicator">LIVE</span>
      </div>
      <div className="terminal-body">
        {lines.map((line, index) => (
          <div
            key={`${windowData.id}-${line}-${index}`}
            className={`terminal-line ${index === 0 ? 'terminal-line-oldest' : ''}`}
          >
            {line}
          </div>
        ))}
        {activeLine && (
          <div className="terminal-line terminal-line-active">
            {activeLine}
            <span className="terminal-typing-cursor" />
          </div>
        )}
        {!activeLine && <span className="terminal-typing-cursor terminal-idle-cursor" />}
      </div>
      <div className="terminal-progress" />
    </div>
  );
}
