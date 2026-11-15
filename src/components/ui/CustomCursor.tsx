import React, { useEffect, useState } from 'react';
import { useEffects } from '@/context/EffectsContext';

export default function CustomCursor() {
  const { effectsEnabled } = useEffects();
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!effectsEnabled || typeof window === 'undefined') return;

    const media = window.matchMedia('(pointer: fine)');
    if (!media.matches) return;

    const handleMove = (event: MouseEvent) => {
      setPosition({ x: event.clientX, y: event.clientY });
      setVisible(true);
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseleave', handleLeave);
    };
  }, [effectsEnabled]);

  if (!effectsEnabled || !visible) return null;

  return (
    <div className="custom-cursor-layer" aria-hidden="true">
      <div
        className="custom-cursor-ring"
        style={{ transform: `translate(${position.x}px, ${position.y}px)` }}
      />
      <div
        className="custom-cursor-dot"
        style={{ transform: `translate(${position.x}px, ${position.y}px)` }}
      />
    </div>
  );
}
