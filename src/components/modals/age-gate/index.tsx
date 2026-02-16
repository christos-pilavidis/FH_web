'use client';

import { cn } from '@/src/utils/shadcn';
import { useEffect, useState } from 'react';

interface AgeGateModalProps {
  gameId: number | null;
  onClose: () => void;
}

function buildGameUrl(gameId: number, isMobile: boolean): string {
  const channel = isMobile ? 'mobile' : 'desktop';
  return `https://static-live.hacksawgaming.com/launcher/static-launcher.html?gameid=${gameId}&channel=${channel}&language=en&partner=bigwinboard&mode=demo&token=123`;
}

export function AgeGateModal({ gameId, onClose }: AgeGateModalProps) {
const [ageConfirmed, setAgeConfirmed] = useState(() => {
  if (typeof window === 'undefined') return false;
  return sessionStorage.getItem('ageConfirmed') === 'true';
});  const [isMobile, setIsMobile] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth <= 768);
  }, []);

  useEffect(() => {
    if (gameId !== null) setAgeConfirmed(false);
  }, [gameId]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  if (gameId === null) return null;

  // Age gate
  if (!ageConfirmed) {
    return (
      <div
        className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/75 backdrop-blur-sm"
        onClick={onClose}
      >
        <div
          className="relative bg-accent-900 text-white px-8 py-8 rounded-2xl w-full mx-6 max-w-sm border border-white/10 shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Message */}
          <p className="text-base font-bold text-center mb-6 leading-snug">
            Please verify that you are 18 years old or older to continue.
          </p>

          {/* Buttons */}
          <div className="flex gap-3 justify-center">
            <button
              onClick={onClose}
              className={cn(
                'px-5 py-2.5 text-sm font-semibold rounded-lg whitespace-nowrap',
                'bg-white/10 text-white',
                'hover:bg-white/20 transition-colors duration-200'
              )}
            >
              Go back
            </button>
            <button
onClick={() => {
  sessionStorage.setItem('ageConfirmed', 'true');
  setAgeConfirmed(true);
}}              className={cn(
                'px-5 py-2.5 text-sm font-semibold rounded-lg whitespace-nowrap',
                'bg-primary text-white',
                'hover:bg-primary/80 transition-colors duration-200'
              )}
            >
              I am over 18
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Game window
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <div
        className={cn(
          'relative bg-black overflow-hidden transition-all duration-300',
          isMobile
            ? 'w-full h-full rounded-none'
            : isFullscreen
              ? 'w-full h-full rounded-none'
              : 'w-[85vw] max-w-[1100px] h-[75vh] rounded-xl'
        )}
      >
        {/* Controls - only on desktop */}
        {!isMobile && (
          <div className="absolute top-3 right-3 z-10 flex gap-2">
            {/* Fullscreen toggle */}
            <button
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="w-9 h-9 flex items-center justify-center bg-black/60 hover:bg-primary text-white rounded-full transition-colors duration-200"
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
            >
              {isFullscreen ? (
                // Compress icon
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 3v3a2 2 0 0 1-2 2H3"/><path d="M21 8h-3a2 2 0 0 1-2-2V3"/>
                  <path d="M3 16h3a2 2 0 0 1 2 2v3"/><path d="M16 21v-3a2 2 0 0 1 2-2h3"/>
                </svg>
              ) : (
                // Expand icon
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 8V3h5"/><path d="M21 8V3h-5"/>
                  <path d="M3 16v5h5"/><path d="M21 16v5h-5"/>
                </svg>
              )}
            </button>

            {/* Close */}
            <button
              onClick={onClose}
              className="w-9 h-9 flex items-center justify-center bg-black/60 hover:bg-red-600 text-white rounded-full transition-colors duration-200 font-bold"
              aria-label="Close game"
            >
              ✕
            </button>
          </div>
        )}

        {/* Mobile close button */}
        {isMobile && (
          <button
            onClick={onClose}
            className="absolute top-3 right-3 z-10 w-9 h-9 flex items-center justify-center bg-black/60 hover:bg-red-600 text-white rounded-full transition-colors duration-200 font-bold"
            aria-label="Close game"
          >
            ✕
          </button>
        )}

        <iframe
          src={buildGameUrl(gameId, isMobile)}
          className="w-full h-full border-0"
          allow="fullscreen"
          title="Game Demo"
        />
      </div>
    </div>
  );
}