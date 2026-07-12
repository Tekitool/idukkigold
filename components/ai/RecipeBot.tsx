'use client'

import { useState, useRef, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

const WELCOME_MESSAGE: Message = {
  role: 'assistant',
  content: "Hi! Tell me what ingredients you have and I'll create a ROASTICOCO recipe just for you. 🍛",
}

// Minimal SpeechRecognition type shims — the Web Speech API isn't part of
// TypeScript's stdlib yet, but it is available in Chromium-based browsers.
type SpeechRecognitionLike = {
  continuous: boolean
  interimResults: boolean
  lang: string
  onstart: (() => void) | null
  onend: (() => void) | null
  onresult: ((event: SpeechRecognitionResultLike) => void) | null
  onerror: ((event: { error: string }) => void) | null
  start: () => void
  stop: () => void
}

interface SpeechRecognitionResultLike {
  results: ArrayLike<ArrayLike<{ transcript: string }>>
}

type SpeechRecognitionCtor = new () => SpeechRecognitionLike

declare global {
  interface Window {
    SpeechRecognition?: SpeechRecognitionCtor
    webkitSpeechRecognition?: SpeechRecognitionCtor
  }
}

export default function RecipeBot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([WELCOME_MESSAGE])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isListening, setIsListening] = useState(false)

  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null)

  // Scroll to bottom when messages update
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  // Focus input when panel opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 300)
    }
  }, [isOpen])

  async function sendMessage(text: string) {
    const trimmed = text.trim()
    if (!trimmed || isLoading) return

    const userMessage: Message = { role: 'user', content: trimmed }
    const updatedMessages = [...messages, userMessage]

    setMessages(updatedMessages)
    setInput('')
    setIsLoading(true)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: updatedMessages.map((m) => ({ role: m.role, content: m.content })),
        }),
      })

      const data = await res.json()
      const assistantMessage: Message = {
        role: 'assistant',
        content: data.message || 'Sorry, I had trouble responding. Please try again!',
      }
      setMessages((prev) => [...prev, assistantMessage])
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: 'Sorry, I had trouble connecting. Please try again!',
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage(input)
    }
  }

  function startListening() {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition

    if (!SpeechRecognition) return

    try {
      const recognition = new SpeechRecognition()
      recognition.continuous = false
      recognition.interimResults = false
      recognition.lang = 'en-US'

      recognition.onstart = () => setIsListening(true)
      recognition.onend = () => setIsListening(false)

      recognition.onresult = (event: SpeechRecognitionResultLike) => {
        const transcript = event.results[0]?.[0]?.transcript ?? ''
        if (transcript) setInput(transcript)
      }

      recognition.onerror = () => {
        setIsListening(false)
      }

      recognitionRef.current = recognition
      recognition.start()
    } catch {
      setIsListening(false)
    }
  }

  function stopListening() {
    recognitionRef.current?.stop()
    setIsListening(false)
  }

  function toggleMic() {
    if (isListening) {
      stopListening()
    } else {
      startListening()
    }
  }

  return (
    <>
      <style>{`
        /* ── Trigger button ──
           Standard chat-widget placement: pinned to the bottom-right corner
           (like Intercom/Crisp). Sitting low keeps it clear of hero CTAs and
           the footer newsletter — content scrolls past it naturally. */
        .recipebot-trigger {
          position: fixed;
          bottom: calc(24px + env(safe-area-inset-bottom, 0px));
          right: 24px;
          z-index: 40; /* below header (50) + mobile drawer (49) */
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 14px 22px;
          background: var(--brand-mahogany);
          border: 1px solid var(--brand-copper);
          border-radius: 999px;
          color: var(--brand-cream);
          font-family: var(--font-dm-sans), sans-serif;
          font-size: 15px;
          font-weight: 500;
          cursor: pointer;
          box-shadow: 0 4px 24px rgba(0,0,0,0.4);
          transition: transform 180ms cubic-bezier(0.34,1.56,0.64,1), box-shadow 200ms ease, border-color 200ms ease;
        }

        .recipebot-trigger:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 32px rgba(0,0,0,0.5);
          border-color: var(--brand-gold);
        }

        .recipebot-trigger:focus-visible {
          outline: 2px solid var(--brand-gold);
          outline-offset: 4px;
        }

        /* Pulsing ring animation */
        .recipebot-trigger::before {
          content: '';
          position: absolute;
          inset: -4px;
          border-radius: 999px;
          border: 2px solid var(--brand-copper);
          animation: recipebotPulse 2.4s ease-out infinite;
          pointer-events: none;
        }

        @keyframes recipebotPulse {
          0%   { opacity: 0.7; transform: scale(1); }
          70%  { opacity: 0; transform: scale(1.18); }
          100% { opacity: 0; transform: scale(1.18); }
        }

        /* ── Chat panel ──
           Sits above the trigger; max-height shrunk so the upper edge of
           the panel still clears the fixed header at the top of the page. */
        .recipebot-panel {
          position: fixed;
          bottom: calc(88px + env(safe-area-inset-bottom, 0px));
          right: 24px;
          z-index: 40;
          width: 380px;
          max-width: calc(100vw - 32px);
          max-height: min(600px, calc(100dvh - 170px));
          background: var(--brand-mahogany);
          border: 1px solid var(--brand-copper);
          border-radius: 16px;
          box-shadow: var(--shadow-lg, 0 20px 60px rgba(0,0,0,0.6));
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        /* ── Header ── */
        .recipebot-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 20px;
          background: rgba(255,255,255,0.03);
          border-bottom: 1px solid rgba(181, 98, 42, 0.2);
          flex-shrink: 0;
        }

        .recipebot-header-info {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .recipebot-title {
          font-family: var(--font-erode), Georgia, serif;
          font-size: 22px;
          font-weight: 700;
          color: var(--brand-gold);
          line-height: 1.2;
        }

        .recipebot-subtitle {
          font-family: var(--font-dm-sans), sans-serif;
          font-size: 12px;
          color: var(--brand-muted);
        }

        .recipebot-close {
          background: none;
          border: none;
          color: var(--brand-muted);
          cursor: pointer;
          padding: 6px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: color 200ms ease, background-color 200ms ease;
          line-height: 1;
          font-size: 20px;
        }

        .recipebot-close:hover {
          color: var(--brand-cream);
          background: rgba(255,255,255,0.06);
        }

        .recipebot-close:focus-visible {
          outline: 2px solid var(--brand-gold);
          outline-offset: 2px;
        }

        /* ── Messages area ── */
        .recipebot-messages {
          flex: 1;
          overflow-y: auto;
          padding: 16px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          scroll-behavior: smooth;
        }

        .recipebot-messages::-webkit-scrollbar {
          width: 4px;
        }
        .recipebot-messages::-webkit-scrollbar-track {
          background: transparent;
        }
        .recipebot-messages::-webkit-scrollbar-thumb {
          background: rgba(181,98,42,0.3);
          border-radius: 2px;
        }

        /* ── Message bubbles ── */
        .recipebot-msg {
          display: flex;
          max-width: 88%;
        }

        .recipebot-msg--user {
          align-self: flex-end;
          justify-content: flex-end;
        }

        .recipebot-msg--assistant {
          align-self: flex-start;
        }

        .recipebot-bubble {
          padding: 10px 14px;
          border-radius: 14px;
          font-family: var(--font-dm-sans), sans-serif;
          font-size: 14px;
          line-height: 1.6;
          white-space: pre-wrap;
        }

        .recipebot-bubble--user {
          background: var(--brand-gold);
          color: var(--brand-espresso);
          border-bottom-right-radius: 4px;
        }

        .recipebot-bubble--assistant {
          background: var(--surface-floating, rgba(255,255,255,0.06));
          color: var(--brand-cream);
          border: 1px solid rgba(181,98,42,0.2);
          border-bottom-left-radius: 4px;
        }

        /* ── Loading dots ── */
        .recipebot-loading {
          display: flex;
          align-items: center;
          gap: 5px;
          padding: 12px 14px;
          background: var(--surface-floating, rgba(255,255,255,0.06));
          border: 1px solid rgba(181,98,42,0.2);
          border-radius: 14px;
          border-bottom-left-radius: 4px;
          align-self: flex-start;
        }

        .recipebot-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--brand-copper);
          animation: recipebotDot 1.2s ease-in-out infinite;
        }

        .recipebot-dot:nth-child(2) { animation-delay: 0.2s; }
        .recipebot-dot:nth-child(3) { animation-delay: 0.4s; }

        @keyframes recipebotDot {
          0%, 80%, 100% { opacity: 0.3; transform: scale(0.8); }
          40%            { opacity: 1;   transform: scale(1.1); }
        }

        /* ── Input area ── */
        .recipebot-input-area {
          padding: 12px 16px;
          border-top: 1px solid rgba(181,98,42,0.2);
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(0,0,0,0.1);
          flex-shrink: 0;
        }

        .recipebot-input {
          flex: 1;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(181,98,42,0.25);
          border-radius: 10px;
          padding: 10px 14px;
          color: var(--brand-cream);
          font-family: var(--font-dm-sans), sans-serif;
          font-size: 14px;
          outline: none;
          transition: border-color 200ms ease;
          min-width: 0;
        }

        .recipebot-input::placeholder {
          color: var(--brand-muted);
        }

        .recipebot-input:focus {
          border-color: var(--brand-copper);
        }

        .recipebot-icon-btn {
          flex-shrink: 0;
          width: 38px;
          height: 38px;
          border-radius: 10px;
          border: 1px solid rgba(181,98,42,0.3);
          background: none;
          color: var(--brand-muted);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: color 200ms ease, background-color 200ms ease, border-color 200ms ease;
        }

        .recipebot-icon-btn:hover:not(:disabled) {
          color: var(--brand-cream);
          background: rgba(255,255,255,0.06);
          border-color: var(--brand-copper);
        }

        .recipebot-icon-btn:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }

        .recipebot-icon-btn:focus-visible {
          outline: 2px solid var(--brand-gold);
          outline-offset: 2px;
        }

        .recipebot-icon-btn--send {
          background: var(--brand-gold);
          border-color: var(--brand-gold);
          color: var(--brand-espresso);
        }

        .recipebot-icon-btn--send:hover:not(:disabled) {
          background: var(--brand-amber);
          border-color: var(--brand-amber);
          color: var(--brand-espresso);
        }

        .recipebot-icon-btn--mic-active {
          color: #ef4444;
          border-color: #ef4444;
          background: rgba(239,68,68,0.1);
        }

        @media (max-width: 480px) {
          .recipebot-trigger {
            bottom: calc(16px + env(safe-area-inset-bottom, 0px));
            right: 16px;
          }
          .recipebot-panel {
            bottom: calc(80px + env(safe-area-inset-bottom, 0px));
            right: 16px;
            left: 16px;
            width: auto;
            max-height: calc(100dvh - 160px);
          }
        }
      `}</style>

      {/* Trigger button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            className="recipebot-trigger"
            onClick={() => setIsOpen(true)}
            aria-label="Open COCO recipe assistant chat"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            🥥 What can I cook?
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="recipebot-panel"
            role="dialog"
            aria-label="COCO — ROASTICOCO Chef Assistant"
            aria-modal="true"
            initial={{ opacity: 0, scale: 0.92, y: 20, transformOrigin: 'bottom right' }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Header */}
            <div className="recipebot-header">
              <div className="recipebot-header-info">
                <span className="recipebot-title">COCO 🥥</span>
                <span className="recipebot-subtitle">Your ROASTICOCO Chef Assistant</span>
              </div>
              <button
                className="recipebot-close"
                onClick={() => setIsOpen(false)}
                aria-label="Close recipe assistant"
              >
                ✕
              </button>
            </div>

            {/* Messages */}
            <div
              className="recipebot-messages"
              role="log"
              aria-live="polite"
              aria-atomic="false"
              aria-label="Chat messages"
            >
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`recipebot-msg recipebot-msg--${msg.role}`}
                >
                  <div className={`recipebot-bubble recipebot-bubble--${msg.role}`}>
                    {msg.content}
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="recipebot-loading" aria-label="COCO is typing" role="status">
                  <div className="recipebot-dot" />
                  <div className="recipebot-dot" />
                  <div className="recipebot-dot" />
                </div>
              )}

              <div ref={messagesEndRef} aria-hidden="true" />
            </div>

            {/* Input area */}
            <div className="recipebot-input-area">
              <input
                ref={inputRef}
                type="text"
                className="recipebot-input"
                placeholder="E.g. I have chicken and onions..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                aria-label="Type your message or ingredients"
                disabled={isLoading}
                autoComplete="off"
              />

              {/* Mic button */}
              <button
                className={`recipebot-icon-btn${isListening ? ' recipebot-icon-btn--mic-active' : ''}`}
                onClick={toggleMic}
                aria-label={isListening ? 'Stop listening' : 'Start voice input'}
                aria-pressed={isListening}
                title={isListening ? 'Stop listening' : 'Speak your ingredients'}
                disabled={isLoading}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="9" y="2" width="6" height="11" rx="3"/>
                  <path d="M5 10a7 7 0 0 0 14 0"/>
                  <line x1="12" y1="19" x2="12" y2="22"/>
                  <line x1="8" y1="22" x2="16" y2="22"/>
                </svg>
              </button>

              {/* Send button */}
              <button
                className="recipebot-icon-btn recipebot-icon-btn--send"
                onClick={() => sendMessage(input)}
                aria-label="Send message"
                disabled={isLoading || !input.trim()}
                title="Send message"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="22" y1="2" x2="11" y2="13"/>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                </svg>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
