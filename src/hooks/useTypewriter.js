import { useEffect, useState } from 'react';

/**
 * Cycles through an array of strings with a smooth typewriter + backspace effect.
 */
export function useTypewriter(phrases, typingSpeed = 55, deletingSpeed = 30, pauseMs = 1800) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[phraseIndex] || '';
    let delay = isDeleting ? deletingSpeed : typingSpeed;

    if (!isDeleting && charCount === current.length) {
      delay = pauseMs;
    } else if (isDeleting && charCount === 0) {
      delay = 280;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && charCount < current.length) {
        setCharCount((c) => c + 1);
      } else if (!isDeleting && charCount === current.length) {
        setIsDeleting(true);
      } else if (isDeleting && charCount > 0) {
        setCharCount((c) => c - 1);
      } else {
        setIsDeleting(false);
        setPhraseIndex((idx) => (idx + 1) % phrases.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [phrases, phraseIndex, charCount, isDeleting, typingSpeed, deletingSpeed, pauseMs]);

  return (phrases[phraseIndex] || '').slice(0, charCount);
}
