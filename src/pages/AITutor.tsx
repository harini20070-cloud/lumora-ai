import { useState, useRef, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  Sparkles, Send, RotateCcw, BookOpen, ChevronDown,
  Copy, ThumbsUp, ThumbsDown, Lightbulb, X, Paperclip
} from 'lucide-react';
import { SUBJECTS } from '../data';
import type { Subject } from '../types';
import './AITutor.css';

interface Message {
  id: string;
  role: 'user' | 'ai';
  text: string;
  timestamp: Date;
}

const DEMO_EXCHANGES: Record<string, { q: string; a: string }[]> = {
  default: [
    {
      q: 'What is photosynthesis?',
      a: `**Photosynthesis** is the process plants, algae, and some bacteria use to convert light energy into chemical energy (glucose).\n\n**The basic equation:**\n> 6CO₂ + 6H₂O + light energy → C₆H₁₂O₆ + 6O₂\n\n**It happens in two stages:**\n1. **Light-dependent reactions** — in the thylakoids; capture light, split water, produce ATP & NADPH\n2. **Calvin cycle** — in the stroma; uses ATP & NADPH to fix CO₂ into glucose\n\nWant me to explain either stage in more detail? 🌱`,
    },
    {
      q: 'Explain Newton\'s Second Law',
      a: `**Newton's Second Law of Motion** states:\n\n> **F = ma** — Force equals mass times acceleration\n\n**Key takeaways:**\n- A **larger force** produces **greater acceleration** (for the same mass)\n- A **larger mass** requires **more force** to achieve the same acceleration\n- Force and acceleration always point in the **same direction**\n\n**Real-world example:** Pushing a shopping cart — a full cart (more mass) needs more force to reach the same speed as an empty one.\n\nWould you like a worked problem? 🚀`,
    },
    {
      q: 'How does recursion work in Python?',
      a: `**Recursion** is when a function calls itself to solve a smaller version of the same problem.\n\n\`\`\`python\ndef factorial(n):\n    if n == 0:      # Base case — stops recursion\n        return 1\n    return n * factorial(n - 1)  # Recursive call\n\nprint(factorial(5))  # → 120\n\`\`\`\n\n**Two essential parts:**\n1. **Base case** — the condition that stops recursion (prevents infinite loops)\n2. **Recursive case** — calls itself with a simpler input\n\n**How it executes:**\n- factorial(5) → 5 × factorial(4)\n- factorial(4) → 4 × factorial(3) … and so on until factorial(0) = 1\n\nShall I show you a diagram of the call stack? 💡`,
    },
  ],
};

const STARTERS = [
  'Explain this concept simply',
  'Give me a worked example',
  'Test me with a quiz question',
  'What are the key points?',
  'How does this connect to real life?',
];

function formatAIText(text: string): React.ReactNode[] {
  const lines = text.split('\n');
  return lines.map((line, i) => {
    if (line.startsWith('**') && line.endsWith('**')) {
      return <p key={i}><strong>{line.slice(2, -2)}</strong></p>;
    }
    if (line.startsWith('> ')) {
      return <blockquote key={i}>{line.slice(2)}</blockquote>;
    }
    if (line.startsWith('- ')) {
      return <li key={i}>{line.slice(2)}</li>;
    }
    if (line.match(/^\d+\. /)) {
      return <li key={i}>{line.replace(/^\d+\. /, '')}</li>;
    }
    if (line.startsWith('```')) {
      return null;
    }
    // Bold inline: **text**
    const parts = line.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
    const formatted = parts.map((p, j) => {
      if (p.startsWith('**') && p.endsWith('**')) return <strong key={j}>{p.slice(2, -2)}</strong>;
      if (p.startsWith('`') && p.endsWith('`')) return <code key={j}>{p.slice(1, -1)}</code>;
      return p;
    });
    if (line === '') return <br key={i} />;
    return <p key={i}>{formatted}</p>;
  }).filter(Boolean) as React.ReactNode[];
}

export default function AITutor() {
  const [searchParams] = useSearchParams();
  const subjectId = searchParams.get('subject') ?? '';
  const topicParam = searchParams.get('topic') ?? '';

  const subject: Subject | undefined = SUBJECTS.find(s => s.id === subjectId);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'ai',
      text: subject
        ? `Hello! I'm your Lumora AI tutor for **${subject.name}**. ${topicParam ? `Let's explore **${topicParam}** together.` : 'Ask me anything about this subject — I\'ll explain step by step!'}`
        : `Hello! I'm **Lumora AI**, your personal learning tutor. I can explain any concept, give worked examples, quiz you, and answer follow-up questions in 40+ languages.\n\nWhat would you like to learn today? 🎓`,
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [subjectOpen, setSubjectOpen] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState<Subject | undefined>(subject);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [likedIds, setLikedIds] = useState<Set<string>>(new Set());

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const demoIdx = useRef(0);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const getDemoAnswer = (q: string): string => {
    const pool = DEMO_EXCHANGES.default;
    const matched = pool.find(p => q.toLowerCase().includes(p.q.toLowerCase().slice(0, 12)));
    if (matched) return matched.a;
    const next = pool[demoIdx.current % pool.length];
    demoIdx.current++;
    return next.a;
  };

  const sendMessage = (text: string = input.trim()) => {
    if (!text || isTyping) return;
    const userMsg: Message = { id: Date.now().toString(), role: 'user', text, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate AI typing delay (realistic)
    const delay = 1200 + Math.random() * 800;
    setTimeout(() => {
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'ai',
        text: getDemoAnswer(text),
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
    }, delay);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const copyMessage = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const clearChat = () => {
    setMessages([{
      id: 'welcome',
      role: 'ai',
      text: selectedSubject
        ? `Hello! I'm your Lumora AI tutor for **${selectedSubject.name}**. Ask me anything!`
        : `Hello! I'm **Lumora AI**. What would you like to learn today? 🎓`,
      timestamp: new Date(),
    }]);
    demoIdx.current = 0;
  };

  return (
    <div className="ai-tutor">
      {/* Sidebar */}
      <aside className="tutor-sidebar">
        <div className="tutor-sidebar__header">
          <div className="tutor-sidebar__logo">
            <Sparkles size={18} />
            <span>AI Tutor</span>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={clearChat} title="New conversation" id="tutor-clear-btn">
            <RotateCcw size={15} /> New chat
          </button>
        </div>

        {/* Subject selector */}
        <div className="tutor-sidebar__section">
          <p className="tutor-sidebar__label">Study subject</p>
          <div className="tutor-subject-picker">
            <button
              className="tutor-subject-btn"
              onClick={() => setSubjectOpen(!subjectOpen)}
              id="tutor-subject-btn"
            >
              <span>{selectedSubject ? `${selectedSubject.icon} ${selectedSubject.name}` : '📚 All subjects'}</span>
              <ChevronDown size={14} className={subjectOpen ? 'rotate-180' : ''} />
            </button>
            {subjectOpen && (
              <div className="tutor-subject-dropdown">
                <button
                  className={`tutor-subject-option ${!selectedSubject ? 'active' : ''}`}
                  onClick={() => { setSelectedSubject(undefined); setSubjectOpen(false); }}
                >
                  📚 All subjects
                </button>
                {SUBJECTS.map(s => (
                  <button
                    key={s.id}
                    className={`tutor-subject-option ${selectedSubject?.id === s.id ? 'active' : ''}`}
                    onClick={() => { setSelectedSubject(s); setSubjectOpen(false); }}
                  >
                    {s.icon} {s.name}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Prompt starters */}
        <div className="tutor-sidebar__section">
          <p className="tutor-sidebar__label">Quick prompts</p>
          <div className="tutor-starters">
            {STARTERS.map(s => (
              <button key={s} className="tutor-starter" onClick={() => sendMessage(s)}>
                <Lightbulb size={13} /> {s}
              </button>
            ))}
          </div>
        </div>

        {/* Demo note */}
        <div className="tutor-sidebar__demo-note">
          <Sparkles size={14} />
          <p>Running in <strong>demo mode</strong>. Connect an API key in settings to unlock full AI responses.</p>
        </div>
      </aside>

      {/* Chat area */}
      <div className="tutor-chat">
        {/* Chat header */}
        <div className="tutor-chat__header">
          <div className="tutor-chat__header-info">
            <div className="tutor-chat__avatar">
              <Sparkles size={16} />
            </div>
            <div>
              <p className="tutor-chat__name">Lumora AI Tutor</p>
              <p className="tutor-chat__status">
                <span className="tutor-status-dot" />
                {selectedSubject ? `Studying ${selectedSubject.name}` : 'Ready to help'}
              </p>
            </div>
          </div>
          {selectedSubject && (
            <Link to={`/subjects/${selectedSubject.id}`} className="btn btn-secondary btn-sm">
              <BookOpen size={14} /> View subject
            </Link>
          )}
        </div>

        {/* Messages */}
        <div className="tutor-messages" role="log" aria-live="polite" aria-label="Conversation">
          {messages.map(msg => (
            <div key={msg.id} className={`tutor-msg tutor-msg--${msg.role}`}>
              {msg.role === 'ai' && (
                <div className="tutor-msg__avatar">
                  <Sparkles size={14} />
                </div>
              )}
              <div className="tutor-msg__bubble">
                <div className="tutor-msg__content">
                  {msg.role === 'ai' ? formatAIText(msg.text) : <p>{msg.text}</p>}
                </div>
                {msg.role === 'ai' && (
                  <div className="tutor-msg__actions">
                    <button
                      className="tutor-msg__action"
                      onClick={() => copyMessage(msg.id, msg.text)}
                      title="Copy"
                    >
                      <Copy size={13} />
                      {copiedId === msg.id ? 'Copied!' : 'Copy'}
                    </button>
                    <button
                      className={`tutor-msg__action ${likedIds.has(msg.id) ? 'active' : ''}`}
                      onClick={() => setLikedIds(prev => new Set([...prev, msg.id]))}
                      title="Helpful"
                    >
                      <ThumbsUp size={13} />
                    </button>
                    <button className="tutor-msg__action" title="Not helpful">
                      <ThumbsDown size={13} />
                    </button>
                    <span className="tutor-msg__time">
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* Typing indicator */}
          {isTyping && (
            <div className="tutor-msg tutor-msg--ai">
              <div className="tutor-msg__avatar">
                <Sparkles size={14} />
              </div>
              <div className="tutor-msg__bubble tutor-msg__bubble--typing">
                <span className="tutor-typing-dot" />
                <span className="tutor-typing-dot" />
                <span className="tutor-typing-dot" />
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input area */}
        <div className="tutor-input-area">
          <form
            className="tutor-input-form"
            onSubmit={e => { e.preventDefault(); sendMessage(); }}
            aria-label="Send a message"
          >
            <textarea
              ref={inputRef}
              className="tutor-input"
              placeholder={selectedSubject
                ? `Ask anything about ${selectedSubject.name}…`
                : 'Ask me anything — any subject, any level…'}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              rows={1}
              aria-label="Your message"
              id="tutor-input"
            />
            <button
              type="submit"
              className={`tutor-send-btn ${input.trim() ? 'active' : ''}`}
              disabled={!input.trim() || isTyping}
              aria-label="Send message"
              id="tutor-send-btn"
            >
              <Send size={18} />
            </button>
          </form>
          <p className="tutor-input-hint">
            Press <kbd>Enter</kbd> to send · <kbd>Shift+Enter</kbd> for new line
          </p>
        </div>
      </div>
    </div>
  );
}
