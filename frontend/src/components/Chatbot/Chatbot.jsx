import React, { useState, useEffect, useRef, useCallback } from 'react';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { getAIResponse } from './chatService';

// Initial welcome message shown when the chatbot opens for the first time
const WELCOME_MESSAGE = {
  id: 1,
  role: 'ai',
  text: "Hi! I'm your SkillOrbit AI Career Assistant. I can help you explore tech roles, skill gaps, market saturation, portfolio project ideas, and interview readiness. What would you like to explore today?",
  timestamp: new Date(),
};

// Helper: renders a single message bubble (AI or User)
function MessageBubble({ message }) {
  const isAI = message.role === 'ai';

  return (
    <div
      className={`flex items-end gap-2.5 ${isAI ? 'justify-start' : 'justify-end'}`}
    >
      {/* AI avatar — left side */}
      {isAI && (
        <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-brand-blue to-brand-purple flex items-center justify-center shrink-0 shadow-md shadow-indigo-500/20">
          <Bot className="w-3.5 h-3.5 text-white" />
        </div>
      )}

      {/* Message bubble */}
      <div
        className={`max-w-[82%] px-4 py-2.5 rounded-2xl text-xs leading-relaxed shadow-sm ${
          isAI
            ? 'bg-white dark:bg-navy-900 border border-surface-border dark:border-navy-800 text-slate-800 dark:text-slate-200 rounded-bl-sm'
            : 'bg-gradient-to-r from-brand-blue to-brand-purple text-white rounded-br-sm shadow-indigo-500/20'
        }`}
      >
        {message.text}
      </div>

      {/* User avatar — right side */}
      {!isAI && (
        <div className="w-7 h-7 rounded-xl bg-indigo-50 dark:bg-navy-800 border border-indigo-200 dark:border-navy-700 flex items-center justify-center shrink-0">
          <User className="w-3.5 h-3.5 text-brand-indigo dark:text-brand-violet" />
        </div>
      )}
    </div>
  );
}

// Helper: animated typing indicator
function TypingIndicator() {
  return (
    <div className="flex items-end gap-2.5 justify-start">
      <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-brand-blue to-brand-purple flex items-center justify-center shrink-0 shadow-md shadow-indigo-500/20">
        <Bot className="w-3.5 h-3.5 text-white" />
      </div>
      <div className="px-4 py-3 rounded-2xl rounded-bl-sm bg-white dark:bg-navy-900 border border-surface-border dark:border-navy-800 flex items-center gap-1.5 shadow-sm">
        <span className="w-1.5 h-1.5 rounded-full bg-brand-blue animate-bounce [animation-delay:-0.3s]" />
        <span className="w-1.5 h-1.5 rounded-full bg-brand-indigo animate-bounce [animation-delay:-0.15s]" />
        <span className="w-1.5 h-1.5 rounded-full bg-brand-purple animate-bounce" />
      </div>
    </div>
  );
}

// Main Chatbot component
export default function Chatbot({ selectedRole }) {
  useTheme();

  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [hasOpened, setHasOpened] = useState(false);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [isOpen]);

  const handleToggle = useCallback(() => {
    setIsOpen((prev) => {
      const nextOpen = !prev;
      if (nextOpen && !hasOpened) {
        setMessages([WELCOME_MESSAGE]);
        setHasOpened(true);
      }
      return nextOpen;
    });
  }, [hasOpened]);

  const handleSend = useCallback(async () => {
    const trimmed = inputValue.trim();
    if (!trimmed || isTyping) return;

    if (trimmed.length > 500) {
      alert('Please keep your message under 500 characters.');
      return;
    }

    const userMessage = {
      id: Date.now(),
      role: 'user',
      text: trimmed,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    try {
      const reply = await getAIResponse(trimmed, selectedRole);
      const aiMessage = {
        id: Date.now() + 1,
        role: 'ai',
        text: reply,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error('[Chatbot] Error getting AI response:', error);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: 'ai',
          text: 'Sorry, something went wrong on my end. Please try again in a moment!',
          timestamp: new Date(),
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  }, [inputValue, isTyping, selectedRole]);

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
    },
    [handleSend]
  );

  return (
    <>
      {/* Chatbot Window */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="AI Career Assistant"
          aria-modal="true"
          className="
            fixed bottom-24 right-4 sm:right-6
            w-[calc(100vw-2rem)] sm:w-[380px] md:w-[400px]
            max-h-[75vh]
            flex flex-col
            bg-white dark:bg-navy-950
            border border-surface-border dark:border-navy-800
            rounded-3xl
            shadow-2xl shadow-indigo-500/10 dark:shadow-black/60
            z-50
            overflow-hidden
            transition-colors duration-200
          "
          style={{ animation: 'chatSlideUp 0.22s ease-out both' }}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-surface-border dark:border-navy-800 bg-surface-subtle dark:bg-navy-900/70 shrink-0">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-blue to-brand-purple flex items-center justify-center shadow-md shadow-indigo-500/25">
                  <Bot className="w-4.5 h-4.5 text-white" />
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-white dark:border-navy-900" />
              </div>

              <div>
                <h2 className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
                  SkillOrbit Assistant
                </h2>
                <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse inline-block" />
                  Ready to help
                </p>
              </div>
            </div>

            <button
              onClick={handleToggle}
              aria-label="Close chat"
              className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors"
            >
              <X className="w-4.5 h-4.5" />
            </button>
          </div>

          {/* Messages area */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 min-h-0 scroll-smooth">
            {messages.length === 0 && (
              <p className="text-center text-xs text-slate-400 dark:text-slate-500 mt-8">
                Starting conversation…
              </p>
            )}

            {messages.map((msg) => (
              <MessageBubble key={msg.id} message={msg} />
            ))}

            {isTyping && <TypingIndicator />}
            <div ref={messagesEndRef} />
          </div>

          {/* Suggested starter questions */}
          {messages.length === 1 && !isTyping && (
            <div className="px-4 pb-3 shrink-0">
              <p className="text-[10px] text-slate-400 dark:text-slate-500 mb-2 font-medium uppercase tracking-wider">
                Try asking:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {[
                  'Skills for a Data Analyst?',
                  'Best project ideas for my portfolio?',
                  'What is market saturation?',
                  'How to prepare for job readiness?',
                ].map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => {
                      setInputValue(suggestion);
                      inputRef.current?.focus();
                    }}
                    className="px-2.5 py-1 rounded-full text-[10px] font-medium bg-surface-subtle dark:bg-navy-800 border border-surface-border dark:border-navy-700 text-slate-600 dark:text-slate-300 hover:border-brand-blue hover:text-brand-blue dark:hover:text-brand-violet transition-colors"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input row */}
          <div className="px-4 py-3 border-t border-surface-border dark:border-navy-800 bg-white/90 dark:bg-navy-950/90 backdrop-blur-sm shrink-0 flex items-center gap-2">
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about skills, roles, projects…"
              maxLength={500}
              disabled={isTyping}
              aria-label="Type your message"
              className="flex-1 bg-slate-50 dark:bg-navy-900 border border-surface-border dark:border-navy-800 rounded-xl px-4 py-2.5 text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-brand-blue dark:focus:border-brand-purple focus:ring-1 focus:ring-brand-blue/30 transition-colors disabled:opacity-60"
            />

            <button
              onClick={handleSend}
              disabled={!inputValue.trim() || isTyping}
              aria-label="Send message"
              className="w-9 h-9 rounded-xl bg-gradient-to-r from-brand-blue to-brand-purple hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed text-white flex items-center justify-center shrink-0 shadow-md shadow-indigo-500/25 transition-opacity"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Floating Action Button (FAB) */}
      <button
        onClick={handleToggle}
        aria-label={isOpen ? 'Close AI Career Assistant' : 'Open AI Career Assistant'}
        title="AI Career Assistant"
        className={`
          fixed bottom-5 right-4 sm:right-6
          w-14 h-14
          rounded-2xl
          flex items-center justify-center
          shadow-xl shadow-indigo-500/25
          transition-all duration-200
          z-50
          group
          ${
            isOpen
              ? 'bg-slate-700 dark:bg-navy-800 hover:bg-slate-600 dark:hover:bg-navy-700 ring-2 ring-slate-400/30'
              : 'bg-gradient-to-br from-brand-blue via-brand-indigo to-brand-purple hover:scale-105 hover:shadow-2xl hover:shadow-indigo-500/35 ring-2 ring-brand-blue/30'
          }
        `}
      >
        {isOpen ? (
          <X className="w-5 h-5 text-white transition-transform duration-200" />
        ) : (
          <MessageCircle className="w-6 h-6 text-white transition-transform duration-200 group-hover:scale-110" />
        )}

        {!isOpen && !hasOpened && (
          <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-brand-cyan border-2 border-white dark:border-navy-900 flex items-center justify-center">
            <span className="w-full h-full rounded-full bg-brand-cyan animate-ping opacity-75 absolute" />
          </span>
        )}
      </button>

      <style>{`
        @keyframes chatSlideUp {
          from {
            opacity: 0;
            transform: translateY(16px) scale(0.97);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>
    </>
  );
}
