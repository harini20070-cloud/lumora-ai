import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, BarChart2, BookOpen, Sparkles, ChevronRight, CheckCircle2, Lock } from 'lucide-react';
import { SUBJECTS, CATEGORIES } from '../data';
import { TOPICS_BY_SUBJECT } from '../data/topics';
import './SubjectPage.css';

export default function SubjectPage() {
  const { subjectId } = useParams<{ subjectId: string }>();
  const navigate = useNavigate();
  const [activeTopic, setActiveTopic] = useState<string | null>(null);

  const subject = SUBJECTS.find(s => s.id === subjectId);
  const topics = subjectId ? (TOPICS_BY_SUBJECT[subjectId] ?? []) : [];
  const category = subject ? CATEGORIES.find(c => c.id === subject.category) : undefined;

  useEffect(() => {
    if (!subject) navigate('/explore', { replace: true });
  }, [subject, navigate]);

  if (!subject) return null;

  const difficultyColor: Record<string, string> = {
    Easy: '#00C896',
    Medium: '#FFB347',
    Hard: '#EF5350',
  };

  return (
    <div className="subject-page page-enter">
      {/* Hero */}
      <section className="subject-hero" style={{ '--accent': subject.color } as React.CSSProperties}>
        <div className="subject-hero__bg" aria-hidden="true" />
        <div className="container subject-hero__inner">
          <Link to="/explore" className="btn btn-secondary btn-sm subject-hero__back">
            <ArrowLeft size={15} /> Back to Explore
          </Link>
          <div className="subject-hero__content">
            <div className="subject-hero__icon">
              <span aria-hidden="true">{subject.icon}</span>
            </div>
            <div>
              <div className="subject-hero__meta">
                {category && <Link to={`/explore?category=${category.id}`} className="tag">{category.icon} {category.name}</Link>}
                <span className="badge badge-primary">{subject.level}</span>
              </div>
              <h1 className="subject-hero__title">{subject.name}</h1>
              <p className="subject-hero__desc">{subject.description}</p>
              <div className="subject-hero__stats">
                <span><BookOpen size={15} /> {subject.topicCount} topics</span>
                <span><Clock size={15} /> {Math.round(topics.reduce((a, t) => a + t.estimatedMinutes, 0) / 60 * 10) / 10}h total</span>
                <span><BarChart2 size={15} /> {subject.level}</span>
              </div>
            </div>
          </div>
          <div className="subject-hero__ctas">
            <Link to={`/ai-tutor?subject=${subject.id}`} className="btn btn-primary btn-lg">
              <Sparkles size={18} /> Ask AI Tutor
            </Link>
            <Link to={`/quizzes?subject=${subject.id}`} className="btn btn-secondary btn-lg">
              Practice Quiz
            </Link>
          </div>
        </div>
      </section>

      <div className="container subject-page__body">
        <div className="subject-page__layout">
          {/* Topics list */}
          <aside className="subject-sidebar" aria-label="Topics list">
            <h2 className="subject-sidebar__title">Topics</h2>
            {topics.length > 0 ? (
              <nav className="subject-sidebar__nav">
                {topics.map((topic, i) => (
                  <button
                    key={topic.id}
                    className={`subject-sidebar__item ${activeTopic === topic.id ? 'active' : ''}`}
                    onClick={() => setActiveTopic(topic.id)}
                  >
                    <span className="subject-sidebar__num">{i + 1}</span>
                    <div className="subject-sidebar__info">
                      <span className="subject-sidebar__name">{topic.title}</span>
                      <div className="subject-sidebar__meta">
                        <span
                          className="subject-sidebar__diff"
                          style={{ color: difficultyColor[topic.difficulty] }}
                        >
                          {topic.difficulty}
                        </span>
                        <span><Clock size={11} /> {topic.estimatedMinutes}m</span>
                      </div>
                    </div>
                    <ChevronRight size={14} className="subject-sidebar__arrow" />
                  </button>
                ))}
              </nav>
            ) : (
              <p className="subject-sidebar__empty">More topics coming soon.</p>
            )}
          </aside>

          {/* Topic detail / default prompt */}
          <main className="subject-main">
            {activeTopic ? (
              <TopicView
                topic={topics.find(t => t.id === activeTopic)!}
                subject={subject}
              />
            ) : (
              <div className="subject-main__welcome">
                <div className="subject-main__welcome-icon" aria-hidden="true">
                  <span>{subject.icon}</span>
                </div>
                <h2>Welcome to {subject.name}</h2>
                <p>
                  Select a topic from the sidebar to start learning, or use the AI Tutor
                  to ask any question about {subject.name}.
                </p>
                <div className="subject-main__welcome-actions">
                  <button
                    className="btn btn-primary btn-lg"
                    onClick={() => topics[0] && setActiveTopic(topics[0].id)}
                    disabled={topics.length === 0}
                  >
                    Start First Topic <ChevronRight size={18} />
                  </button>
                  <Link to={`/ai-tutor?subject=${subject.id}`} className="btn btn-secondary btn-lg">
                    <Sparkles size={16} /> Ask AI Tutor
                  </Link>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

// ── Topic View ─────────────────────────────────────────────────────────────────
import type { Topic, Subject } from '../types';

function TopicView({ topic, subject }: { topic: Topic; subject: Subject }) {
  const [noteGenerated, setNoteGenerated] = useState(false);
  const [noteText, setNoteText] = useState('');
  const [generatingNote, setGeneratingNote] = useState(false);

  const difficultyColor: Record<string, string> = {
    Easy: '#00C896',
    Medium: '#FFB347',
    Hard: '#EF5350',
  };

  const handleGenerateNotes = () => {
    setGeneratingNote(true);
    // Simulate AI note generation
    setTimeout(() => {
      setNoteText(
        `# ${topic.title}\n\n` +
        `**Subject:** ${subject.name}\n\n` +
        `## Overview\n${topic.description}\n\n` +
        `## Key Points\n- This topic covers the fundamentals of ${topic.title.toLowerCase()}\n` +
        `- Estimated study time: ${topic.estimatedMinutes} minutes\n` +
        `- Difficulty: ${topic.difficulty}\n\n` +
        `## Tags\n${topic.tags.map(t => `\`${t}\``).join(' ')}\n\n` +
        `---\n*Generated by Lumora AI. Configure your AI API key to get full personalised notes.*`
      );
      setNoteGenerated(true);
      setGeneratingNote(false);
    }, 1500);
  };

  return (
    <article className="topic-view">
      <header className="topic-view__header">
        <div className="topic-view__meta">
          <span
            className="badge"
            style={{ background: difficultyColor[topic.difficulty] + '20', color: difficultyColor[topic.difficulty] }}
          >
            {topic.difficulty}
          </span>
          <span className="topic-view__time"><Clock size={13} /> {topic.estimatedMinutes} min</span>
        </div>
        <h2 className="topic-view__title">{topic.title}</h2>
        <p className="topic-view__desc">{topic.description}</p>
        <div className="topic-view__tags">
          {topic.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
        </div>
      </header>

      <div className="topic-view__actions">
        <Link to={`/ai-tutor?subject=${subject.id}&topic=${topic.id}`} className="btn btn-primary">
          <Sparkles size={15} /> Ask AI about this topic
        </Link>
        <button
          className="btn btn-secondary"
          onClick={handleGenerateNotes}
          disabled={generatingNote || noteGenerated}
          id="topic-gen-notes-btn"
        >
          {generatingNote ? (
            <><span className="spinner" />Generating…</>
          ) : noteGenerated ? (
            <><CheckCircle2 size={15} />Notes Generated</>
          ) : (
            <><BookOpen size={15} />Generate Notes</>
          )}
        </button>
        <Link to={`/quizzes?subject=${subject.id}&topic=${topic.id}`} className="btn btn-secondary">
          Practice Quiz
        </Link>
      </div>

      {noteGenerated && (
        <div className="topic-view__notes">
          <div className="topic-view__notes-header">
            <h3>AI-Generated Notes</h3>
            <button className="btn btn-ghost btn-sm" onClick={() => { setNoteGenerated(false); setNoteText(''); }}>
              Clear
            </button>
          </div>
          <pre className="topic-view__notes-content">{noteText}</pre>
          <p className="topic-view__notes-hint">
            💡 Connect your AI API key in settings to get rich, personalised notes with explanations, worked examples, and diagrams.
          </p>
        </div>
      )}

      <div className="topic-view__ai-prompt">
        <div className="topic-view__ai-prompt-icon"><Sparkles size={20} /></div>
        <div>
          <h3>Learn with AI</h3>
          <p>
            The Lumora AI Tutor can explain every aspect of <strong>{topic.title}</strong> at your level,
            give worked examples, quiz you, and answer follow-up questions.
            Connect your API key in settings or use our demo mode.
          </p>
          <Link
            to={`/ai-tutor?subject=${subject.id}&topic=${topic.id}`}
            className="btn btn-primary"
            style={{ marginTop: 'var(--space-4)' }}
          >
            Open AI Tutor for this topic <ChevronRight size={15} />
          </Link>
        </div>
      </div>
    </article>
  );
}
