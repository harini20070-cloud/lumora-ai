import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  CheckCircle2, XCircle, ChevronRight, Trophy,
  RotateCcw, BookOpen, Sparkles, Timer, Target, BarChart2
} from 'lucide-react';
import { SUBJECTS } from '../data';
import { SAMPLE_QUESTIONS } from '../data/topics';
import type { Question } from '../types';
import './Quizzes.css';

type QuizState = 'select' | 'playing' | 'result';

interface UserAnswer {
  questionId: string;
  selectedIndex: number;
  correct: boolean;
}

export default function Quizzes() {
  const [searchParams] = useSearchParams();
  const subjectParam = searchParams.get('subject') ?? '';

  const [quizState, setQuizState] = useState<QuizState>('select');
  const [selectedSubjectId, setSelectedSubjectId] = useState(subjectParam);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const [timeLeft, setTimeLeft] = useState(30);
  const [timerActive, setTimerActive] = useState(false);
  const [streak, setStreak] = useState(0);

  const availableSubjects = SUBJECTS.filter(s => SAMPLE_QUESTIONS[s.id]?.length > 0);
  const selectedSubject = SUBJECTS.find(s => s.id === selectedSubjectId);

  // Timer
  useEffect(() => {
    if (!timerActive || timeLeft <= 0) return;
    const t = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(t);
  }, [timerActive, timeLeft]);

  useEffect(() => {
    if (timeLeft === 0 && quizState === 'playing') {
      handleAnswer(-1);
    }
  }, [timeLeft]);

  const startQuiz = (subjectId: string) => {
    const qs = SAMPLE_QUESTIONS[subjectId] ?? [];
    setQuestions(qs);
    setSelectedSubjectId(subjectId);
    setCurrentIdx(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setUserAnswers([]);
    setStreak(0);
    setTimeLeft(30);
    setTimerActive(true);
    setQuizState('playing');
  };

  const handleAnswer = (index: number) => {
    if (selectedAnswer !== null) return;
    setTimerActive(false);
    setSelectedAnswer(index);
    setShowExplanation(true);
    const q = questions[currentIdx];
    const correct = index === q.correctIndex;
    if (correct) setStreak(s => s + 1); else setStreak(0);
    setUserAnswers(prev => [...prev, { questionId: q.id, selectedIndex: index, correct }]);
  };

  const nextQuestion = () => {
    if (currentIdx + 1 >= questions.length) {
      setTimerActive(false);
      setQuizState('result');
      return;
    }
    setCurrentIdx(i => i + 1);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setTimeLeft(30);
    setTimerActive(true);
  };

  const resetQuiz = () => {
    setQuizState('select');
    setSelectedSubjectId(subjectParam);
    setTimerActive(false);
  };

  const score = userAnswers.filter(a => a.correct).length;
  const percent = questions.length > 0 ? Math.round((score / questions.length) * 100) : 0;

  const currentQ = questions[currentIdx];

  return (
    <div className="quizzes page-enter">
      {/* ── Select ── */}
      {quizState === 'select' && (
        <div className="quiz-select">
          <div className="container">
            <div className="section-header">
              <span className="badge badge-primary"><Target size={12} /> Quizzes</span>
              <h1>Practice Quizzes</h1>
              <p>Test your knowledge with AI-generated quizzes. Choose a subject to begin.</p>
            </div>

            <div className="quiz-select__grid">
              {availableSubjects.map(subject => {
                const qs = SAMPLE_QUESTIONS[subject.id] ?? [];
                return (
                  <button
                    key={subject.id}
                    className="quiz-subject-card card"
                    onClick={() => startQuiz(subject.id)}
                    style={{ '--accent': subject.color } as React.CSSProperties}
                  >
                    <div className="quiz-subject-card__icon" style={{ background: subject.color + '1A', color: subject.color }}>
                      <span>{subject.icon}</span>
                    </div>
                    <div className="quiz-subject-card__body">
                      <h3>{subject.name}</h3>
                      <p>{qs.length} questions ready</p>
                    </div>
                    <div className="quiz-subject-card__cta">
                      Start quiz <ChevronRight size={15} />
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="quiz-select__info card">
              <Sparkles size={20} className="quiz-select__info-icon" />
              <div>
                <h3>More quizzes coming soon</h3>
                <p>We're adding AI-generated quizzes for every subject and topic. Connect your API key to generate custom quizzes on any topic instantly.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Playing ── */}
      {quizState === 'playing' && currentQ && (
        <div className="quiz-playing">
          <div className="container quiz-playing__inner">
            {/* Header */}
            <div className="quiz-header">
              <div className="quiz-header__info">
                <span className="badge badge-primary">{selectedSubject?.icon} {selectedSubject?.name}</span>
                <span className="quiz-header__progress">
                  {currentIdx + 1} / {questions.length}
                </span>
              </div>
              <div className="quiz-header__right">
                {/* Streak */}
                {streak > 1 && (
                  <div className="quiz-streak">
                    🔥 {streak} streak
                  </div>
                )}
                {/* Timer */}
                <div className={`quiz-timer ${timeLeft <= 10 ? 'quiz-timer--urgent' : ''}`}>
                  <Timer size={15} />
                  <span>{timeLeft}s</span>
                  <div
                    className="quiz-timer__bar"
                    style={{ width: `${(timeLeft / 30) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Progress bar */}
            <div className="quiz-progress-bar" role="progressbar" aria-valuenow={currentIdx + 1} aria-valuemax={questions.length}>
              <div className="quiz-progress-fill" style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }} />
            </div>

            {/* Question card */}
            <div className="quiz-question card">
              <div className="quiz-question__num">Question {currentIdx + 1}</div>
              <h2 className="quiz-question__text">{currentQ.text}</h2>

              <div className="quiz-options">
                {currentQ.options.map((opt, i) => {
                  let state = 'default';
                  if (selectedAnswer !== null) {
                    if (i === currentQ.correctIndex) state = 'correct';
                    else if (i === selectedAnswer && i !== currentQ.correctIndex) state = 'wrong';
                    else state = 'dim';
                  }
                  return (
                    <button
                      key={i}
                      className={`quiz-option quiz-option--${state}`}
                      onClick={() => handleAnswer(i)}
                      disabled={selectedAnswer !== null}
                      aria-pressed={selectedAnswer === i}
                    >
                      <span className="quiz-option__letter">
                        {String.fromCharCode(65 + i)}
                      </span>
                      <span className="quiz-option__text">{opt}</span>
                      {selectedAnswer !== null && i === currentQ.correctIndex && (
                        <CheckCircle2 size={18} className="quiz-option__icon" />
                      )}
                      {selectedAnswer !== null && i === selectedAnswer && i !== currentQ.correctIndex && (
                        <XCircle size={18} className="quiz-option__icon" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Explanation */}
              {showExplanation && (
                <div className={`quiz-explanation ${selectedAnswer === currentQ.correctIndex ? 'quiz-explanation--correct' : 'quiz-explanation--wrong'}`}>
                  <div className="quiz-explanation__header">
                    {selectedAnswer === currentQ.correctIndex
                      ? <><CheckCircle2 size={16} /> Correct!</>
                      : <><XCircle size={16} /> {selectedAnswer === -1 ? 'Time\'s up!' : 'Incorrect'}</>
                    }
                  </div>
                  <p>{currentQ.explanation}</p>
                </div>
              )}

              {selectedAnswer !== null && (
                <div className="quiz-question__footer">
                  <button className="btn btn-primary btn-lg" onClick={nextQuestion} id="quiz-next-btn">
                    {currentIdx + 1 >= questions.length ? 'See Results' : 'Next Question'}
                    <ChevronRight size={18} />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── Results ── */}
      {quizState === 'result' && (
        <div className="quiz-result">
          <div className="container quiz-result__inner">
            <div className="quiz-result__card card">
              {/* Trophy */}
              <div className={`quiz-result__trophy ${percent >= 70 ? 'quiz-result__trophy--gold' : percent >= 40 ? 'quiz-result__trophy--silver' : 'quiz-result__trophy--bronze'}`}>
                <Trophy size={40} />
              </div>

              <h1 className="quiz-result__title">
                {percent >= 80 ? '🎉 Excellent!' : percent >= 60 ? '👍 Good Job!' : '📚 Keep Practicing!'}
              </h1>
              <p className="quiz-result__subtitle">
                You scored <strong>{score} out of {questions.length}</strong> questions correctly
              </p>

              {/* Score circle */}
              <div className="quiz-result__score">
                <svg viewBox="0 0 120 120" className="quiz-result__circle">
                  <circle cx="60" cy="60" r="50" fill="none" stroke="var(--color-border)" strokeWidth="8" />
                  <circle
                    cx="60" cy="60" r="50" fill="none"
                    stroke={percent >= 70 ? '#00C896' : percent >= 40 ? '#FFB347' : '#EF5350'}
                    strokeWidth="8"
                    strokeDasharray={`${2 * Math.PI * 50}`}
                    strokeDashoffset={`${2 * Math.PI * 50 * (1 - percent / 100)}`}
                    strokeLinecap="round"
                    transform="rotate(-90 60 60)"
                    style={{ transition: 'stroke-dashoffset 1s ease' }}
                  />
                </svg>
                <div className="quiz-result__percent">
                  <span className="quiz-result__percent-num">{percent}%</span>
                  <span className="quiz-result__percent-label">Score</span>
                </div>
              </div>

              {/* Per-question summary */}
              <div className="quiz-result__breakdown">
                {questions.map((q, i) => {
                  const answer = userAnswers[i];
                  return (
                    <div key={q.id} className={`quiz-result__row ${answer?.correct ? 'correct' : 'wrong'}`}>
                      <span className="quiz-result__row-icon">
                        {answer?.correct ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                      </span>
                      <span className="quiz-result__row-q">Q{i + 1}: {q.text.slice(0, 55)}{q.text.length > 55 ? '…' : ''}</span>
                    </div>
                  );
                })}
              </div>

              {/* Stats bar */}
              <div className="quiz-result__stats">
                <div className="quiz-result__stat">
                  <span className="quiz-result__stat-val" style={{ color: '#00C896' }}>{score}</span>
                  <span className="quiz-result__stat-label">Correct</span>
                </div>
                <div className="quiz-result__stat">
                  <span className="quiz-result__stat-val" style={{ color: '#EF5350' }}>{questions.length - score}</span>
                  <span className="quiz-result__stat-label">Incorrect</span>
                </div>
                <div className="quiz-result__stat">
                  <span className="quiz-result__stat-val" style={{ color: 'var(--color-primary)' }}>{questions.length}</span>
                  <span className="quiz-result__stat-label">Total</span>
                </div>
              </div>

              <div className="quiz-result__actions">
                <button className="btn btn-primary btn-lg" onClick={() => startQuiz(selectedSubjectId)} id="quiz-retry-btn">
                  <RotateCcw size={18} /> Retry Quiz
                </button>
                <button className="btn btn-secondary btn-lg" onClick={resetQuiz}>
                  <BookOpen size={18} /> Choose Subject
                </button>
                {selectedSubject && (
                  <Link to={`/ai-tutor?subject=${selectedSubject.id}`} className="btn btn-secondary btn-lg">
                    <Sparkles size={18} /> Ask AI Tutor
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
