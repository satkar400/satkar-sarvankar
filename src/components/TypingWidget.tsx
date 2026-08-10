import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const WORDS = [
  'LLM Fine-Tuning',
  'RAG Orchestration',
  'Guardrail Systems',
  'Model Distillation',
  'Agentic Workflows',
  'Vector Embeddings',
];

export default function TypingWidget() {
  const [index, setIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  const tick = useCallback(() => {
    const current = WORDS[index];
    if (!deleting) {
      if (charIndex < current.length) {
        setCharIndex((c) => c + 1);
      } else {
        setTimeout(() => setDeleting(true), 2000);
      }
    } else {
      if (charIndex > 0) {
        setCharIndex((c) => c - 1);
      } else {
        setDeleting(false);
        setIndex((i) => (i + 1) % WORDS.length);
      }
    }
  }, [index, charIndex, deleting]);

  useEffect(() => {
    const speed = deleting ? 30 : 60;
    const timer = setTimeout(tick, speed);
    return () => clearTimeout(timer);
  }, [tick, deleting]);

  return (
    <span className="inline-flex items-baseline">
      <span className="text-gradient-alt text-xl font-semibold sm:text-2xl">
        {WORDS[index].slice(0, charIndex)}
      </span>
      <span className="ml-0.5 inline-block h-[1em] w-[2px] bg-neon-cyan animate-typing-cursor" />
    </span>
  );
}
