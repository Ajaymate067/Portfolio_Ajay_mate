import { useEffect, useRef } from 'react';
import HackerCanvas from '@/components/ui/HackerCanvas';
import GhostCursors from '@/components/ui/GhostCursors';
import TerminalWindow, { type TerminalWindowData } from '@/components/ui/TerminalWindow';
import { useEffects } from '@/context/EffectsContext';

const terminalWindows: TerminalWindowData[] = [
  {
    id: 'sys-core',
    className: 'terminal-window-1',
    title: 'root@ajay:~$ ./status',
    lines: [
      'root@ajay:~$ initializing system',
      'establishing secure connection...',
      'auth token verified',
      'loading developer profile',
      '192.168.1.24 -> connected',
      '[ACCESS GRANTED]',
    ],
  },
  {
    id: 'ml-graphs',
    className: 'terminal-window-2',
    title: 'ml // training.log',
    lines: [
      '[DNN] tuning local weights',
      'epoch 04/12 // loss: 0.017',
      'feature map: stable',
      'model checkpoint saved',
      'inference latency: 18ms',
    ],
  },
  {
    id: 'secure-net',
    className: 'terminal-window-3',
    title: 'network // diagnostics',
    lines: [
      'packet trace detected',
      'TLS 1.3 // route verified',
      '192.168.1.24 -> connected',
      'latency: 18ms // stable',
      'heartbeat acknowledged',
    ],
  },
  {
    id: 'code-build',
    className: 'terminal-window-4',
    title: 'build // compile.sh',
    lines: [
      'git fetch origin main',
      'npm run build',
      'checking TypeScript...',
      'bundle optimized // 431kb',
      'deploy status: success',
    ],
  },
];

export default function HackerBackground() {
  const { effectsEnabled } = useEffects();
  const backgroundRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = backgroundRef.current;
    if (!root || !effectsEnabled) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (reducedMotion.matches || !finePointer.matches) return;

    const panels = Array.from(root.querySelectorAll<HTMLElement>('.terminal-window'));
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let frameId = 0;
    let running = false;

    const update = () => {
      current.x += (target.x - current.x) * 0.08;
      current.y += (target.y - current.y) * 0.08;

      panels.forEach((panel, index) => {
        const depth = 0.25 + (index % 3) * 0.16;
        panel.style.translate = `${current.x * depth}px ${current.y * depth}px`;
      });

      if (Math.abs(target.x - current.x) > 0.1 || Math.abs(target.y - current.y) > 0.1) {
        frameId = window.requestAnimationFrame(update);
      } else {
        running = false;
      }
    };

    const handlePointerMove = (event: MouseEvent) => {
      target.x = (event.clientX / window.innerWidth - 0.5) * -18;
      target.y = (event.clientY / window.innerHeight - 0.5) * -14;
      if (!running) {
        running = true;
        frameId = window.requestAnimationFrame(update);
      }
    };

    const reset = () => {
      target.x = 0;
      target.y = 0;
      if (!running) {
        running = true;
        frameId = window.requestAnimationFrame(update);
      }
    };

    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    window.addEventListener('blur', reset);
    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('blur', reset);
    };
  }, [effectsEnabled]);

  if (!effectsEnabled) return null;

  return (
    <div
      ref={backgroundRef}
      className="hacker-background fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    >
      <HackerCanvas />
      <div className="absolute inset-0 bg-tech-grid opacity-60 pointer-events-none" />
      <div className="ambient-glow ambient-glow-top" />
      <div className="ambient-glow ambient-glow-bottom" />

      <div className="terminal-window-layer">
        {terminalWindows.map((windowData) => (
          <TerminalWindow
            key={windowData.id}
            windowData={windowData}
          />
        ))}
      </div>

      <GhostCursors />
      <div className="background-scanline" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/35 via-[#080808]/46 to-[#080808]/56 pointer-events-none" />

      <div className="hidden lg:block absolute top-24 left-8 text-[10px] font-mono text-[#AAA6A3]/30 tracking-widest select-none">
        + SYS.GRID // 32.091 // LAT.N
      </div>
      <div className="hidden lg:block absolute top-24 right-8 text-[10px] font-mono text-[#AAA6A3]/30 tracking-widest select-none">
        EDITION // 2026.01 +
      </div>

      <div className="hidden xl:block absolute top-0 bottom-0 left-[5%] w-[1px] bg-[#292629]/30" />
      <div className="hidden xl:block absolute top-0 bottom-0 right-[5%] w-[1px] bg-[#292629]/30" />
    </div>
  );
}
