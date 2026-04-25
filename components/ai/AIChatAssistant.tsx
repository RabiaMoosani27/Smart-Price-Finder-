'use client';

import axios from 'axios';
import { AnimatePresence, motion } from 'framer-motion';
import { Send, Sparkles, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { ChatMessage } from '@/types';

const SUGGESTED = [
  'Best phone under 50k?',
  'Compare iPhone vs Samsung',
  'Cheapest laptop?',
];

export function AIChatAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  const scrollToEnd = useCallback(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToEnd();
  }, [messages, typing, open, scrollToEnd]);

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed) return;
    const next: ChatMessage[] = [
      ...messages,
      { role: 'user', content: trimmed },
    ];
    setMessages(next);
    setInput('');
    setTyping(true);
    try {
      const { data } = await axios.post<{ message: ChatMessage }>('/api/ai-chat', {
        messages: next,
      });
      setMessages([...next, data.message]);
    } catch {
      setMessages([
        ...next,
        {
          role: 'assistant',
          content:
            'Network issue — baad mein try karein. Mock data se abhi compare kar sakte hain!',
        },
      ]);
    } finally {
      setTyping(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-[90] flex h-[60px] w-[60px] items-center justify-center rounded-full bg-gradient-to-br from-[#6C63FF] to-[#00D9FF] text-white shadow-lg shadow-[#6C63FF]/40 transition hover:scale-105"
        aria-label="Open AI assistant"
      >
        <Sparkles className="h-7 w-7" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[95] bg-black/50 sm:bg-transparent"
            onClick={() => setOpen(false)}
          >
            <motion.aside
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 30, opacity: 0 }}
              transition={{ type: 'spring', damping: 26 }}
              className="fixed bottom-0 right-0 flex h-[min(500px,90vh)] w-full max-w-[400px] flex-col rounded-t-2xl border border-white/10 bg-[#0c0c12] shadow-2xl sm:bottom-6 sm:right-6 sm:rounded-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <header className="flex items-center justify-between border-b border-white/10 px-4 py-3">
                <span className="font-semibold text-white">PriceHunt AI ✨</span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-lg p-1 text-[var(--text-secondary)] hover:bg-white/5 hover:text-white"
                  aria-label="Close"
                >
                  <X className="h-5 w-5" />
                </button>
              </header>

              <div className="flex-1 space-y-3 overflow-y-auto px-3 py-3">
                {messages.length === 0 && (
                  <div className="flex flex-wrap gap-2">
                    {SUGGESTED.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => send(s)}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-[var(--text-secondary)] hover:border-[#6C63FF]/40 hover:text-white"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                )}
                {messages.map((m, i) => (
                  <div
                    key={`${i}-${m.content.slice(0, 12)}`}
                    className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                        m.role === 'user'
                          ? 'bg-gradient-to-br from-[#6C63FF] to-[#5a52e0] text-white'
                          : 'glass-card border border-white/10 bg-white/5 text-white'
                      }`}
                    >
                      {m.content}
                    </div>
                  </div>
                ))}
                {typing && (
                  <div className="flex justify-start">
                    <div className="flex gap-1 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                      <span className="h-2 w-2 animate-bounce rounded-full bg-[#6C63FF]" />
                      <span
                        className="h-2 w-2 animate-bounce rounded-full bg-[#6C63FF]"
                        style={{ animationDelay: '120ms' }}
                      />
                      <span
                        className="h-2 w-2 animate-bounce rounded-full bg-[#6C63FF]"
                        style={{ animationDelay: '240ms' }}
                      />
                    </div>
                  </div>
                )}
                <div ref={endRef} />
              </div>

              <form
                className="flex gap-2 border-t border-white/10 p-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  void send(input);
                }}
              >
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Poochiye — deals, stores, tips…"
                  className="flex-1 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:border-[#6C63FF]/50"
                />
                <button
                  type="submit"
                  className="gradient-btn flex h-10 w-10 items-center justify-center rounded-xl"
                  aria-label="Send"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
