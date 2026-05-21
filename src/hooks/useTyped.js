/* =========================================================
   useTyped.js  –  Typewriter animation hook
   ========================================================= */
import { useState, useEffect } from 'react';

/**
 * @param {string[]} words   – list of phrases to cycle through
 * @param {number}   speed   – typing speed (ms per character)
 * @param {number}   pause   – pause at end of word (ms)
 */
export function useTyped(words, speed = 90, pause = 1600) {
  const [display, setDisplay]   = useState('');
  const [wordIdx, setWordIdx]   = useState(0);
  const [charIdx, setCharIdx]   = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx];
    const delay   = deleting ? speed / 2 : speed;

    const timer = setTimeout(() => {
      if (!deleting && charIdx < current.length) {
        setDisplay(current.slice(0, charIdx + 1));
        setCharIdx(c => c + 1);
      } else if (!deleting && charIdx === current.length) {
        // reached end of word → wait, then start deleting
        setTimeout(() => setDeleting(true), pause);
      } else if (deleting && charIdx > 0) {
        setDisplay(current.slice(0, charIdx - 1));
        setCharIdx(c => c - 1);
      } else {
        // finished deleting → move to next word
        setDeleting(false);
        setWordIdx(w => (w + 1) % words.length);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [charIdx, deleting, wordIdx, words, speed, pause]);

  return display;
}
