import { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, Moon, Sun, Globe, Menu, X, BookOpen, Sparkles, ChevronDown } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import { useLanguage } from '../../contexts/LanguageContext';
import './Navbar.css';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, languages } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);

  const langRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (searchOpen && searchRef.current) searchRef.current.focus();
  }, [searchOpen]);

  // Close mobile menu on route change
  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/explore?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setSearchOpen(false);
    }
  };

  const navLinks = [
    { to: '/explore', label: 'Explore' },
    { to: '/subjects', label: 'Subjects' },
    { to: '/ai-tutor', label: 'AI Tutor' },
    { to: '/study-planner', label: 'Planner' },
  ];

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} role="banner">
      <div className="navbar__inner container">
        {/* Logo */}
        <Link to="/" className="navbar__logo" aria-label="Lumora AI — Home">
          <div className="navbar__logo-icon">
            <BookOpen size={20} />
            <Sparkles size={10} className="navbar__logo-sparkle" />
          </div>
          <span className="navbar__logo-text">
            Lumora <span className="text-gradient">AI</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="navbar__links hide-mobile" aria-label="Main navigation">
          {navLinks.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className={`navbar__link ${location.pathname.startsWith(link.to) ? 'navbar__link--active' : ''}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="navbar__actions">
          {/* Search */}
          <div className={`navbar__search-wrap ${searchOpen ? 'navbar__search-wrap--open' : ''}`}>
            {searchOpen ? (
              <form className="navbar__search-form" onSubmit={handleSearch} role="search">
                <Search size={16} aria-hidden="true" />
                <input
                  ref={searchRef}
                  type="search"
                  placeholder="Search subjects, topics…"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="navbar__search-input"
                  aria-label="Search"
                />
                <button type="button" className="btn btn-ghost btn-icon" onClick={() => setSearchOpen(false)} aria-label="Close search">
                  <X size={16} />
                </button>
              </form>
            ) : (
              <button className="btn btn-ghost btn-icon" onClick={() => setSearchOpen(true)} aria-label="Open search" id="nav-search-btn">
                <Search size={18} />
              </button>
            )}
          </div>

          {/* Language picker */}
          <div className="navbar__lang" ref={langRef}>
            <button
              className="btn btn-ghost btn-icon navbar__lang-btn"
              onClick={() => setLangOpen(!langOpen)}
              aria-label="Select language"
              aria-expanded={langOpen}
              id="nav-lang-btn"
            >
              <Globe size={18} />
              <span className="navbar__lang-code hide-mobile">{language.code.toUpperCase()}</span>
              <ChevronDown size={12} className={`navbar__lang-chevron ${langOpen ? 'open' : ''}`} />
            </button>
            {langOpen && (
              <div className="navbar__lang-dropdown" role="listbox" aria-label="Available languages">
                <div className="navbar__lang-grid">
                  {languages.map(lang => (
                    <button
                      key={lang.code}
                      className={`navbar__lang-option ${language.code === lang.code ? 'active' : ''}`}
                      onClick={() => { setLanguage(lang); setLangOpen(false); }}
                      role="option"
                      aria-selected={language.code === lang.code}
                    >
                      <span className="navbar__lang-native">{lang.nativeName}</span>
                      <span className="navbar__lang-name">{lang.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Theme */}
          <button
            className="btn btn-ghost btn-icon"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            id="nav-theme-btn"
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          {/* Auth buttons */}
          <Link to="/login" className="btn btn-secondary btn-sm hide-mobile" id="nav-login-btn">
            Sign in
          </Link>
          <Link to="/register" className="btn btn-primary btn-sm hide-mobile" id="nav-register-btn">
            Get started
          </Link>

          {/* Hamburger */}
          <button
            className="btn btn-ghost btn-icon show-mobile"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            id="nav-hamburger-btn"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="navbar__mobile" role="navigation" aria-label="Mobile navigation">
          <nav className="navbar__mobile-links">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`navbar__mobile-link ${location.pathname.startsWith(link.to) ? 'active' : ''}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="navbar__mobile-auth">
            <Link to="/login" className="btn btn-secondary" id="nav-mobile-login-btn">Sign in</Link>
            <Link to="/register" className="btn btn-primary" id="nav-mobile-register-btn">Get started</Link>
          </div>
        </div>
      )}
    </header>
  );
}
