import { useState, useEffect } from 'react';
import {
  Plus, CheckCircle2, Circle, Trash2, Calendar,
  Target, TrendingUp, BookOpen, Sparkles, ChevronDown, Flag
} from 'lucide-react';
import { SUBJECTS } from '../data';
import './StudyPlanner.css';

interface Task {
  id: string;
  title: string;
  subjectId: string;
  dueDate: string;
  priority: 'low' | 'medium' | 'high';
  completed: boolean;
  createdAt: string;
}

const PRIORITY_CONFIG = {
  high: { label: 'High', color: '#EF5350', bg: 'rgba(239,83,80,0.1)' },
  medium: { label: 'Medium', color: '#FFB347', bg: 'rgba(255,179,71,0.1)' },
  low: { label: 'Low', color: '#00C896', bg: 'rgba(0,200,150,0.1)' },
};

const INITIAL_TASKS: Task[] = [
  { id: '1', title: 'Study Newton\'s Laws of Motion', subjectId: 'physics', dueDate: getTodayDate(), priority: 'high', completed: false, createdAt: new Date().toISOString() },
  { id: '2', title: 'Complete Algebra worksheet — Linear Equations', subjectId: 'algebra', dueDate: getTodayDate(), priority: 'medium', completed: true, createdAt: new Date().toISOString() },
  { id: '3', title: 'Write Python functions practice file', subjectId: 'python', dueDate: addDays(1), priority: 'medium', completed: false, createdAt: new Date().toISOString() },
  { id: '4', title: 'Review World History: The Roman Empire', subjectId: 'worldhistory', dueDate: addDays(2), priority: 'low', completed: false, createdAt: new Date().toISOString() },
  { id: '5', title: 'Practice Biology — Cell Structure quiz', subjectId: 'biology', dueDate: addDays(3), priority: 'high', completed: false, createdAt: new Date().toISOString() },
];

function getTodayDate() {
  return new Date().toISOString().split('T')[0];
}
function addDays(n: number) {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d.toISOString().split('T')[0];
}
function formatDate(dateStr: string) {
  const d = new Date(dateStr + 'T00:00:00');
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diff = Math.round((d.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  if (diff === 0) return 'Today';
  if (diff === 1) return 'Tomorrow';
  if (diff === -1) return 'Yesterday';
  if (diff < 0) return `${Math.abs(diff)}d overdue`;
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
}
function isOverdue(dateStr: string, completed: boolean) {
  if (completed) return false;
  const d = new Date(dateStr + 'T23:59:59');
  return d < new Date();
}

type FilterType = 'all' | 'today' | 'upcoming' | 'completed';

export default function StudyPlanner() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    try {
      const stored = localStorage.getItem('lumora-tasks');
      return stored ? JSON.parse(stored) : INITIAL_TASKS;
    } catch {
      return INITIAL_TASKS;
    }
  });
  const [filter, setFilter] = useState<FilterType>('all');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    title: '',
    subjectId: '',
    dueDate: getTodayDate(),
    priority: 'medium' as Task['priority'],
  });

  // Persist tasks
  useEffect(() => {
    localStorage.setItem('lumora-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    const task: Task = {
      id: Date.now().toString(),
      title: form.title.trim(),
      subjectId: form.subjectId,
      dueDate: form.dueDate,
      priority: form.priority,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTasks(prev => [task, ...prev]);
    setForm({ title: '', subjectId: '', dueDate: getTodayDate(), priority: 'medium' });
    setShowForm(false);
  };

  const filtered = tasks.filter(t => {
    if (filter === 'today') return t.dueDate === getTodayDate() && !t.completed;
    if (filter === 'upcoming') return t.dueDate > getTodayDate() && !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  }).sort((a, b) => {
    if (a.completed !== b.completed) return a.completed ? 1 : -1;
    const priorityOrder = { high: 0, medium: 1, low: 2 };
    if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    }
    return a.dueDate.localeCompare(b.dueDate);
  });

  const completedCount = tasks.filter(t => t.completed).length;
  const totalCount = tasks.length;
  const todayCount = tasks.filter(t => t.dueDate === getTodayDate() && !t.completed).length;
  const overdueCount = tasks.filter(t => isOverdue(t.dueDate, t.completed)).length;
  const completionPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="planner page-enter">
      <div className="container planner__inner">
        {/* Header */}
        <div className="planner__header">
          <div>
            <div className="planner__badge">
              <Target size={14} />
              <span>Study Planner</span>
            </div>
            <h1 className="planner__title">Your Study Plan</h1>
            <p className="planner__subtitle">Organise your learning, track your progress, stay on schedule.</p>
          </div>
          <button
            className="btn btn-primary btn-lg"
            onClick={() => setShowForm(true)}
            id="planner-add-btn"
          >
            <Plus size={18} /> Add Task
          </button>
        </div>

        {/* Stats */}
        <div className="planner__stats">
          <div className="planner-stat card">
            <div className="planner-stat__icon" style={{ background: 'rgba(108,99,255,0.1)', color: 'var(--color-primary)' }}>
              <TrendingUp size={20} />
            </div>
            <div>
              <div className="planner-stat__value">{completionPercent}%</div>
              <div className="planner-stat__label">Completion</div>
            </div>
            <div className="planner-stat__bar">
              <div className="planner-stat__bar-fill" style={{ width: `${completionPercent}%` }} />
            </div>
          </div>
          <div className="planner-stat card">
            <div className="planner-stat__icon" style={{ background: 'rgba(0,200,150,0.1)', color: '#00C896' }}>
              <CheckCircle2 size={20} />
            </div>
            <div>
              <div className="planner-stat__value">{completedCount}</div>
              <div className="planner-stat__label">Completed</div>
            </div>
          </div>
          <div className="planner-stat card">
            <div className="planner-stat__icon" style={{ background: 'rgba(79,195,247,0.1)', color: '#4FC3F7' }}>
              <Calendar size={20} />
            </div>
            <div>
              <div className="planner-stat__value">{todayCount}</div>
              <div className="planner-stat__label">Due Today</div>
            </div>
          </div>
          <div className="planner-stat card">
            <div className="planner-stat__icon" style={{ background: 'rgba(239,83,80,0.1)', color: '#EF5350' }}>
              <Flag size={20} />
            </div>
            <div>
              <div className="planner-stat__value">{overdueCount}</div>
              <div className="planner-stat__label">Overdue</div>
            </div>
          </div>
        </div>

        {/* Add Task form */}
        {showForm && (
          <div className="planner-form card">
            <h3 className="planner-form__title"><Plus size={18} /> New Study Task</h3>
            <form onSubmit={addTask} className="planner-form__fields" aria-label="Add new task">
              <div className="planner-form__row">
                <input
                  type="text"
                  className="input"
                  placeholder="What do you need to study?"
                  value={form.title}
                  onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                  required
                  autoFocus
                  aria-label="Task title"
                  id="planner-task-title"
                />
              </div>
              <div className="planner-form__row planner-form__row--cols">
                <div className="planner-form__field">
                  <label htmlFor="planner-subject">Subject</label>
                  <select
                    id="planner-subject"
                    className="input"
                    value={form.subjectId}
                    onChange={e => setForm(f => ({ ...f, subjectId: e.target.value }))}
                  >
                    <option value="">Any subject</option>
                    {SUBJECTS.map(s => <option key={s.id} value={s.id}>{s.icon} {s.name}</option>)}
                  </select>
                </div>
                <div className="planner-form__field">
                  <label htmlFor="planner-due">Due Date</label>
                  <input
                    id="planner-due"
                    type="date"
                    className="input"
                    value={form.dueDate}
                    min={getTodayDate()}
                    onChange={e => setForm(f => ({ ...f, dueDate: e.target.value }))}
                  />
                </div>
                <div className="planner-form__field">
                  <label htmlFor="planner-priority">Priority</label>
                  <select
                    id="planner-priority"
                    className="input"
                    value={form.priority}
                    onChange={e => setForm(f => ({ ...f, priority: e.target.value as Task['priority'] }))}
                  >
                    <option value="high">🔴 High</option>
                    <option value="medium">🟡 Medium</option>
                    <option value="low">🟢 Low</option>
                  </select>
                </div>
              </div>
              <div className="planner-form__actions">
                <button type="submit" className="btn btn-primary" id="planner-save-btn">
                  <Plus size={16} /> Add Task
                </button>
                <button type="button" className="btn btn-ghost" onClick={() => setShowForm(false)}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Filter tabs */}
        <div className="planner__filters" role="tablist" aria-label="Filter tasks">
          {(['all', 'today', 'upcoming', 'completed'] as FilterType[]).map(f => (
            <button
              key={f}
              className={`planner__filter-btn ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
              role="tab"
              aria-selected={filter === f}
            >
              {f === 'all' && `All (${tasks.length})`}
              {f === 'today' && `Today (${tasks.filter(t => t.dueDate === getTodayDate() && !t.completed).length})`}
              {f === 'upcoming' && `Upcoming (${tasks.filter(t => t.dueDate > getTodayDate() && !t.completed).length})`}
              {f === 'completed' && `Done (${completedCount})`}
            </button>
          ))}
        </div>

        {/* Task list */}
        <div className="planner__tasks" role="list" aria-label="Study tasks">
          {filtered.length === 0 ? (
            <div className="planner__empty card">
              <BookOpen size={40} className="planner__empty-icon" />
              <h3>No tasks here</h3>
              <p>
                {filter === 'completed' ? 'You haven\'t completed any tasks yet.' : 'Add your first study task to get started.'}
              </p>
              <button className="btn btn-primary" onClick={() => setShowForm(true)}>
                <Plus size={16} /> Add Task
              </button>
            </div>
          ) : (
            filtered.map(task => {
              const subject = SUBJECTS.find(s => s.id === task.subjectId);
              const priority = PRIORITY_CONFIG[task.priority];
              const overdue = isOverdue(task.dueDate, task.completed);
              return (
                <div
                  key={task.id}
                  className={`planner-task card ${task.completed ? 'planner-task--done' : ''} ${overdue ? 'planner-task--overdue' : ''}`}
                  role="listitem"
                >
                  {/* Checkbox */}
                  <button
                    className="planner-task__check"
                    onClick={() => toggleTask(task.id)}
                    aria-label={task.completed ? 'Mark incomplete' : 'Mark complete'}
                    aria-pressed={task.completed}
                    style={{ color: task.completed ? '#00C896' : 'var(--color-border-strong)' }}
                  >
                    {task.completed
                      ? <CheckCircle2 size={22} />
                      : <Circle size={22} />
                    }
                  </button>

                  {/* Content */}
                  <div className="planner-task__content">
                    <p className="planner-task__title">{task.title}</p>
                    <div className="planner-task__meta">
                      {subject && (
                        <span className="planner-task__subject" style={{ background: subject.color + '18', color: subject.color }}>
                          {subject.icon} {subject.name}
                        </span>
                      )}
                      <span
                        className={`planner-task__date ${overdue ? 'overdue' : ''}`}
                      >
                        <Calendar size={12} />
                        {formatDate(task.dueDate)}
                      </span>
                      <span
                        className="planner-task__priority"
                        style={{ background: priority.bg, color: priority.color }}
                      >
                        <Flag size={11} /> {priority.label}
                      </span>
                    </div>
                  </div>

                  {/* Delete */}
                  <button
                    className="planner-task__delete btn btn-ghost btn-icon"
                    onClick={() => deleteTask(task.id)}
                    aria-label="Delete task"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* AI Suggestion banner */}
        <div className="planner__ai-banner card">
          <div className="planner__ai-banner-icon">
            <Sparkles size={22} />
          </div>
          <div>
            <h3>Let AI build your study plan</h3>
            <p>
              Tell Lumora AI your exam date and subjects — it will generate a personalised daily study schedule,
              estimate time needed, and adjust based on your progress.
            </p>
          </div>
          <button className="btn btn-primary planner__ai-banner-btn" id="planner-ai-btn">
            <Sparkles size={16} /> Generate with AI
          </button>
        </div>
      </div>
    </div>
  );
}
