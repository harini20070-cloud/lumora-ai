import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search, ArrowRight, Sparkles, Brain, Globe, BookOpen,
  Zap, Shield, Star, ChevronRight, Play, TrendingUp
} from 'lucide-react';
import { CATEGORIES, FEATURED_SUBJECTS, STATS, TESTIMONIALS } from '../data';
import './Home.css';

const HERO_WORDS = ['anything', 'Mathematics', 'Physics', 'Python', 'History', 'Languages', 'Economics'];

export default function Home() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  // Rotating hero word animation
  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setWordIndex(i => (i + 1) % HERO_WORDS.length);
        setVisible(true);
      }, 300);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) navigate(`/explore?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  return (
    <div className="home page-enter">
      {/* ── HERO ─────────────────────────────────────── */}
      <section className="hero" aria-labelledby="hero-heading">
        <div className="hero__bg">
          <div className="hero__orb hero__orb--1" aria-hidden="true" />
          <div className="hero__orb hero__orb--2" aria-hidden="true" />
          <div className="hero__orb hero__orb--3" aria-hidden="true" />
          <div className="hero__grid" aria-hidden="true" />
        </div>

        <div className="container hero__inner">
          <div className="hero__badge">
            <Sparkles size={13} />
            <span>AI-Powered Learning Platform</span>
          </div>

          <h1 id="hero-heading" className="hero__title">
            Learn{' '}
            <span className={`hero__word text-gradient ${visible ? 'hero__word--in' : 'hero__word--out'}`}>
              {HERO_WORDS[wordIndex]}
            </span>
            <br />
            Grow Everywhere
          </h1>

          <p className="hero__subtitle">
            Your personal AI tutor explains any concept in your native language.
            Study smarter with personalised notes, quizzes, and an adaptive study planner —
            supporting 40+ languages worldwide.
          </p>

          <form className="hero__search" onSubmit={handleSearch} role="search" aria-label="Search for a subject or topic">
            <div className="hero__search-inner">
              <Search size={20} className="hero__search-icon" aria-hidden="true" />
              <input
                type="search"
                className="hero__search-input"
                placeholder="What do you want to learn today?"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                aria-label="Search subjects, topics, or concepts"
                id="hero-search"
              />
              <button type="submit" className="btn btn-primary hero__search-btn" id="hero-search-btn">
                Search
                <ArrowRight size={16} />
              </button>
            </div>
            <div className="hero__search-suggestions" aria-label="Popular searches">
              {['Python basics', 'Calculus', 'World History', 'IELTS prep', 'Quantum physics'].map(s => (
                <button
                  key={s}
                  type="button"
                  className="tag"
                  onClick={() => { setSearchQuery(s); navigate(`/explore?q=${encodeURIComponent(s)}`); }}
                >
                  {s}
                </button>
              ))}
            </div>
          </form>

          <div className="hero__ctas">
            <Link to="/explore" className="btn btn-primary btn-lg" id="hero-explore-btn">
              Start Learning Free
              <ArrowRight size={18} />
            </Link>
            <Link to="/ai-tutor" className="btn btn-secondary btn-lg" id="hero-tutor-btn">
              <Play size={16} />
              Try AI Tutor
            </Link>
          </div>

          <div className="hero__social-proof">
            <div className="hero__avatars" aria-hidden="true">
              {['🧑‍💻', '👩‍🎓', '🧑‍🏫', '👨‍🔬', '👩‍💼'].map((av, i) => (
                <span key={i} className="hero__avatar">{av}</span>
              ))}
            </div>
            <p>
              <strong>2M+ learners</strong> from 150+ countries trust Lumora AI
            </p>
          </div>
        </div>
      </section>

      {/* ── STATS ─────────────────────────────────────── */}
      <section className="stats section-sm" aria-label="Platform statistics">
        <div className="container stats__inner">
          {STATS.map(stat => (
            <div key={stat.label} className="stats__item">
              <span className="stats__value text-gradient">{stat.value}</span>
              <span className="stats__label">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── CATEGORIES ─────────────────────────────────── */}
      <section className="section categories" aria-labelledby="categories-heading">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-primary"><BookOpen size={12} /> Explore</span>
            <h2 id="categories-heading">Learn Across Every Discipline</h2>
            <p>From mathematics to music theory — every subject is covered and explained by AI in your language.</p>
          </div>
          <div className="categories__grid">
            {CATEGORIES.map(cat => (
              <Link
                key={cat.id}
                to={`/explore?category=${cat.id}`}
                className="category-card"
                style={{ '--accent': cat.color } as React.CSSProperties}
                aria-label={`Explore ${cat.name} — ${cat.description}`}
              >
                <span className="category-card__icon">{cat.icon}</span>
                <div>
                  <h3 className="category-card__name">{cat.name}</h3>
                  <p className="category-card__desc">{cat.description}</p>
                </div>
                <div className="category-card__footer">
                  <span className="category-card__count">{cat.subjectCount} subjects</span>
                  <ChevronRight size={16} className="category-card__arrow" />
                </div>
              </Link>
            ))}
          </div>
          <div className="section-footer">
            <Link to="/explore" className="btn btn-secondary" id="home-all-subjects-btn">
              View all subjects <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── FEATURED SUBJECTS ──────────────────────────── */}
      <section className="section featured" aria-labelledby="featured-heading">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-primary"><TrendingUp size={12} /> Popular</span>
            <h2 id="featured-heading">Top Subjects This Week</h2>
            <p>Discover the most-studied subjects on Lumora AI right now.</p>
          </div>
          <div className="grid-3">
            {FEATURED_SUBJECTS.map(subject => (
              <Link
                key={subject.id}
                to={`/subjects/${subject.id}`}
                className="card subject-card"
                aria-label={`Study ${subject.name}`}
              >
                <div className="subject-card__icon" style={{ background: subject.color + '1A', color: subject.color }}>
                  <span aria-hidden="true">{subject.icon}</span>
                </div>
                <div className="subject-card__body">
                  <div className="subject-card__meta">
                    <span className="badge badge-primary" style={{ '--badge-color': subject.color } as React.CSSProperties}>
                      {subject.category}
                    </span>
                    <span className="tag">{subject.level}</span>
                  </div>
                  <h3 className="subject-card__title">{subject.name}</h3>
                  <p className="subject-card__desc">{subject.description}</p>
                  <div className="subject-card__footer">
                    <span className="subject-card__topics">{subject.topicCount} topics</span>
                    <span className="subject-card__cta">Start learning <ArrowRight size={13} /></span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ──────────────────────────────────── */}
      <section className="section features" aria-labelledby="features-heading">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-primary"><Zap size={12} /> Features</span>
            <h2 id="features-heading">Everything You Need to Learn Effectively</h2>
            <p>Lumora AI combines AI tutoring, structured content, and personalised learning tools in one platform.</p>
          </div>
          <div className="features__grid">
            {[
              {
                icon: <Brain size={24} />,
                color: '#6C63FF',
                title: 'AI Tutor',
                desc: 'Ask anything. Your AI tutor explains concepts clearly, answers follow-up questions, and adapts to your level in real time.',
              },
              {
                icon: <Globe size={24} />,
                color: '#4FC3F7',
                title: '40+ Languages',
                desc: 'Learn in your native language. Lumora AI supports English, Hindi, Spanish, Arabic, Tamil, and 35+ more languages.',
              },
              {
                icon: <BookOpen size={24} />,
                color: '#00C896',
                title: 'AI-Generated Notes',
                desc: 'Generate concise, well-structured notes on any topic instantly. Export to PDF or save to your notebook.',
              },
              {
                icon: <Sparkles size={24} />,
                color: '#FFB347',
                title: 'Smart Quizzes',
                desc: 'Practice with AI-generated quizzes tailored to each topic. Get instant feedback and explanations.',
              },
              {
                icon: <TrendingUp size={24} />,
                color: '#AB47BC',
                title: 'Study Planner',
                desc: 'Create personalised study schedules with daily tasks, deadlines, and progress tracking to stay on track.',
              },
              {
                icon: <Shield size={24} />,
                color: '#EF5350',
                title: 'Trusted Sources',
                desc: 'All content is grounded in verified educational resources. No hallucinations — sources are always cited.',
              },
            ].map(f => (
              <div key={f.title} className="feature-card card">
                <div className="feature-card__icon" style={{ background: f.color + '1A', color: f.color }}>
                  {f.icon}
                </div>
                <h3 className="feature-card__title">{f.title}</h3>
                <p className="feature-card__desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── AI TUTOR DEMO ─────────────────────────────── */}
      <section className="section ai-demo" aria-labelledby="ai-demo-heading">
        <div className="container ai-demo__inner">
          <div className="ai-demo__content">
            <span className="badge badge-primary"><Brain size={12} /> AI Tutor</span>
            <h2 id="ai-demo-heading">Ask Any Question. Get a Clear Answer.</h2>
            <p>
              Lumora's AI tutor doesn't just give you an answer — it walks you through
              the reasoning, checks your understanding, and adapts to your knowledge level.
            </p>
            <ul className="ai-demo__points">
              {[
                'Explains concepts step by step',
                'Generates worked examples',
                'Answers follow-up questions',
                'Responds in your language',
                'Cites educational sources',
              ].map(p => (
                <li key={p} className="ai-demo__point">
                  <span className="ai-demo__check">✓</span>
                  {p}
                </li>
              ))}
            </ul>
            <Link to="/ai-tutor" className="btn btn-primary btn-lg" id="home-try-tutor-btn">
              Try the AI Tutor <ArrowRight size={18} />
            </Link>
          </div>
          <div className="ai-demo__chat" aria-label="AI tutor conversation preview">
            <div className="ai-demo__chat-header">
              <span className="ai-demo__chat-dot" />
              <span>Lumora AI Tutor</span>
            </div>
            <div className="ai-demo__messages">
              <div className="ai-demo__msg ai-demo__msg--user">
                Why does water expand when it freezes?
              </div>
              <div className="ai-demo__msg ai-demo__msg--ai">
                <div className="ai-demo__msg-header">
                  <Sparkles size={12} />
                  <span>Lumora AI</span>
                </div>
                Great question! Water is unusual because it's <strong>denser as a liquid than as a solid</strong>.
                <br /><br />
                When water freezes, its molecules arrange into a <strong>hexagonal crystal lattice</strong> —
                a structure that actually takes up <em>more space</em> than liquid water. This is why:
                <br />
                • Ice floats on water<br />
                • Pipes can burst in winter<br />
                • Lakes freeze from the top down
                <br /><br />
                <span className="ai-demo__msg-footer">Want me to explain the hydrogen bonding behind this? 💡</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ──────────────────────────────── */}
      <section className="section testimonials" aria-labelledby="testimonials-heading">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-primary"><Star size={12} /> Stories</span>
            <h2 id="testimonials-heading">Learners Around the World</h2>
            <p>Real stories from real students, teachers, and self-learners using Lumora AI.</p>
          </div>
          <div className="testimonials__grid">
            {TESTIMONIALS.map(t => (
              <div key={t.id} className="testimonial-card card">
                <div className="testimonial-card__stars" aria-label="5 out of 5 stars">
                  {'★'.repeat(5)}
                </div>
                <p className="testimonial-card__text">"{t.text}"</p>
                <div className="testimonial-card__author">
                  <span className="testimonial-card__avatar" aria-hidden="true">{t.avatar}</span>
                  <div>
                    <p className="testimonial-card__name">{t.name}</p>
                    <p className="testimonial-card__role">{t.role} · {t.country}</p>
                  </div>
                  <span className="tag" style={{ marginLeft: 'auto' }}>{t.subject}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ────────────────────────────────── */}
      <section className="section cta-banner" aria-labelledby="cta-heading">
        <div className="container cta-banner__inner">
          <div className="cta-banner__orb" aria-hidden="true" />
          <div className="cta-banner__content">
            <h2 id="cta-heading">Ready to Start Learning?</h2>
            <p>Join 2 million learners worldwide. It's free to get started.</p>
            <div className="cta-banner__actions">
              <Link to="/register" className="btn btn-primary btn-lg" id="home-cta-register-btn">
                Create Free Account <ArrowRight size={18} />
              </Link>
              <Link to="/explore" className="btn btn-secondary btn-lg" id="home-cta-explore-btn">
                Explore Subjects
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
