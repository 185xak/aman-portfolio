import { useEffect, useState } from 'react';
import './RotatingRole.css';

export const ROLES = [
  'a Graphic Designer.',
  'a UI/UX Designer.',
  'a Creative Developer.',
  'an Artist.',
  'a Visual Storyteller.',
  'a Curious Creator.',
  'a Chill Guy.'
];

const TYPE_MS = 52;
const DELETE_MS = 26;
const HOLD_MS = 1650;
const GAP_MS = 320;

export default function RotatingRole({ prefix = "Hi, I'm ", phrases = ROLES }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setText(phrases[0]);
      return undefined;
    }

    let timer;
    const current = phrases[index] || '';

    if (!deleting) {
      if (text.length < current.length) {
        timer = setTimeout(() => {
          setText(current.slice(0, text.length + 1));
        }, TYPE_MS);
      } else {
        timer = setTimeout(() => setDeleting(true), HOLD_MS);
      }
    } else {
      if (text.length > 0) {
        timer = setTimeout(() => {
          setText(current.slice(0, text.length - 1));
        }, DELETE_MS);
      } else {
        timer = setTimeout(() => {
          setDeleting(false);
          setIndex(i => (i + 1) % phrases.length);
        }, GAP_MS);
      }
    }

    return () => clearTimeout(timer);
  }, [text, deleting, index, phrases]);

  return (
    <span className="rotating-role">
      <span className="rotating-role__prefix">{prefix}</span>
      <span className="rotating-role__text">{text}</span>
      <span className="rotating-role__caret" aria-hidden="true" />
    </span>
  );
}