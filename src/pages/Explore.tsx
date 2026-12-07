import { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, Filter, ChevronRight, X, ArrowRight } from 'lucide-react';
import { SUBJECTS, CATEGORIES } from '../data';
import type { Subject } from '../types';
import './Explore.css';

const LEVELS = ['All Levels', 'Beginner', 'Intermediate', 'Advanced'] as const;

export default function Explore() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [activeCategory, setActiveCategory] = useState(searchParams.get('category') ?? 'all');
  const [activeLevel, setActiveLevel] = useState<string>('All Levels');
  const [filtersOpen, setFiltersOpen] = useState(false);

  // Sync query from URL
  useEffect(() => {
    const q = searchParams.get('q') ?? '';
    const cat = searchParams.get('category') ?? 'all';
    setQuery(q);
    setActiveCategory(cat);
  }, [searchParams]);

  const updateSearch = (q: string) => {
    setQuery(q);
    const params = new URLSearchParams(searchParams);
    if (q) params.set('q', q); else params.delete('q');
    setSearchParams(params, { replace: true });
  };

  const updateCategory = (cat: string) => {
    setActiveCategory(cat);
    const params = new URLSearchParams(searchParams);
    if (cat !== 'all') params.set('category', cat); else params.delete('category');
    setSearchParams(params, { replace: true });
  };

  const filtered = useMemo<Subject[]>(() => {
    return SUBJECTS.filter(s => {
      const matchesQuery = !query ||
        s.name.toLowerCase().includes(query.toLowerCase()) ||
        s.description.toLowerCase().includes(query.toLowerCase()) ||
        s.category.toLowerCase().includes(query.toLowerCase());
      const matchesCategory = activeCategory === 'all' || s.category === activeCategory;
      const matchesLevel = activeLevel === 'All Levels' || s.level === activeLevel || s.level === 'All Levels';
      return matchesQuery && matchesCategory && matchesLevel;
    });
  }, [query, activeCategory, activeLevel]);

  const clearFilters = () => {
    setQuery('');
    setActiveCategory('all');
    setActiveLevel('All Levels');
    setSearchParams({});
  };

  const hasFilters = query || activeCategory !== 'all' || activeLevel !== 'All Levels';

  return (
    <div className="explore page-enter">
      {/* Header */}
      <section className="explore__hero">
        <div className="container explore__hero-inner">
          <h1>Explore Subjects</h1>
          <p>Browse 500+ subjects across every discipline. Find what you want to learn and dive straight in.</p>
          <form
            className="explore__search"
            onSubmit={e => e.preventDefault()}
            role="search"
            aria-label="Search subjects"
          >
            <div className="explore__search-inner">
              <Search size={18} aria-hidden="true" />
              <input
                type="search"
                className="input"
                placeholder="Search subjects, topics, concepts…"
                value={query}
                onChange={e => updateSearch(e.target.value)}
                aria-label="Search subjects"
                id="explore-search"
              />
              {query && (
                <button type="button" className="btn btn-ghost btn-icon" onClick={() => updateSearch('')} aria-label="Clear search">
                  <X size={16} />
                </button>
              )}
            </div>
          </form>
        </div>
      </section>

      <div className="container explore__body">
        {/* Category filter bar */}
        <div className="explore__categories" role="navigation" aria-label="Filter by category">
          <button
            className={`explore__cat-btn ${activeCategory === 'all' ? 'active' : ''}`}
            onClick={() => updateCategory('all')}
          >
            All
          </button>
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              className={`explore__cat-btn ${activeCategory === cat.id ? 'active' : ''}`}
              onClick={() => updateCategory(cat.id)}
              style={{ '--accent': cat.color } as React.CSSProperties}
            >
              <span aria-hidden="true">{cat.icon}</span>
              {cat.name}
            </button>
          ))}
        </div>

        {/* Level filter + results count */}
        <div className="explore__toolbar">
          <div className="explore__level-filter" role="group" aria-label="Filter by level">
            {LEVELS.map(level => (
              <button
                key={level}
                className={`btn btn-sm ${activeLevel === level ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setActiveLevel(level)}
              >
                {level}
              </button>
            ))}
          </div>
          <div className="explore__results-meta">
            <span className="explore__count">
              {filtered.length} subject{filtered.length !== 1 ? 's' : ''} found
            </span>
            {hasFilters && (
              <button className="btn btn-ghost btn-sm" onClick={clearFilters} id="explore-clear-btn">
                <X size={14} /> Clear filters
              </button>
            )}
          </div>
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="explore__grid">
            {filtered.map(subject => {
              const cat = CATEGORIES.find(c => c.id === subject.category);
              return (
                <Link
                  key={subject.id}
                  to={`/subjects/${subject.id}`}
                  className="explore-subject-card card"
                  aria-label={`Study ${subject.name}`}
                >
                  <div className="explore-subject-card__header">
                    <div
                      className="explore-subject-card__icon"
                      style={{ background: subject.color + '1A', color: subject.color }}
                    >
                      <span aria-hidden="true">{subject.icon}</span>
                    </div>
                    <div className="explore-subject-card__badges">
                      <span className="badge badge-primary">{subject.level}</span>
                    </div>
                  </div>
                  <h2 className="explore-subject-card__title">{subject.name}</h2>
                  <p className="explore-subject-card__desc">{subject.description}</p>
                  <div className="explore-subject-card__footer">
                    <div className="explore-subject-card__meta">
                      <span className="tag" style={{ '--accent': subject.color } as React.CSSProperties}>
                        {cat?.icon} {cat?.name}
                      </span>
                      <span className="explore-subject-card__topics">{subject.topicCount} topics</span>
                    </div>
                    <span className="explore-subject-card__cta">
                      Start <ArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="explore__empty">
            <span className="explore__empty-icon" aria-hidden="true">🔍</span>
            <h2>No subjects found</h2>
            <p>Try a different search term or clear your filters.</p>
            <button className="btn btn-primary" onClick={clearFilters}>Clear filters</button>
          </div>
        )}
      </div>
    </div>
  );
}
