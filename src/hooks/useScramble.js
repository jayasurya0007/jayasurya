import { useCallback, useEffect, useRef, useState } from 'react';

const GLYPHS = '0123456789ABCDEF#$%*@/\\';

/**
 * Provides a crisp cipher-decode scramble animation when triggered on hover.
 */
export function useScramble(text) {
  const [displayText, setDisplayText] = useState(text);
  const timerRef = useRef(null);

  useEffect(() => {
    setDisplayText(text);
    return () => {
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
      }
    };
  }, [text]);

  const trigger = useCallback(() => {
    let iteration = 0;
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
    }

    timerRef.current = window.setInterval(() => {
      setDisplayText(
        text
          .split('')
          .map((char, index) => {
            if (char === ' ') return ' ';
            if (index < iteration) return text[index];
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join('')
      );

      iteration += 0.6;
      if (iteration >= text.length) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
        setDisplayText(text);
      }
    }, 20);
  }, [text]);

  return { displayText, trigger };
}
