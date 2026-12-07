import { Link } from 'react-router-dom';
import { BookOpen, Sparkles, Github, Twitter, Linkedin, Mail } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  const links = {
    product: [
      { label: 'Explore Subjects', to: '/explore' },
      { label: 'AI Tutor', to: '/ai-tutor' },
      { label: 'Study Planner', to: '/study-planner' },
      { label: 'Quizzes', to: '/quizzes' },
    ],
    company: [
      { label: 'About Lumora', to: '/about' },
      { label: 'Blog', to: '/blog' },
      { label: 'Careers', to: '/careers' },
      { label: 'Press Kit', to: '/press' },
    ],
    support: [
      { label: 'Help Centre', to: '/help' },
      { label: 'Privacy Policy', to: '/privacy' },
      { label: 'Terms of Service', to: '/terms' },
      { label: 'Contact Us', to: '/contact' },
    ],
  };

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer__inner container">
        <div className="footer__brand">
          <Link to="/" className="footer__logo">
            <div className="footer__logo-icon">
              <BookOpen size={18} />
              <Sparkles size={9} className="footer__logo-sparkle" />
            </div>
            <span>Lumora <span className="text-gradient">AI</span></span>
          </Link>
          <p className="footer__tagline">
            Learn Anything. Grow Everywhere.
            <br />
            Your AI-powered multilingual learning companion.
          </p>
          <div className="footer__social">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="footer__social-link">
              <Github size={18} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter / X" className="footer__social-link">
              <Twitter size={18} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="footer__social-link">
              <Linkedin size={18} />
            </a>
            <a href="mailto:hello@lumora.ai" aria-label="Email us" className="footer__social-link">
              <Mail size={18} />
            </a>
          </div>
        </div>

        <div className="footer__links">
          <div>
            <h3 className="footer__heading">Product</h3>
            <ul className="footer__list">
              {links.product.map(l => (
                <li key={l.to}><Link to={l.to} className="footer__link">{l.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="footer__heading">Company</h3>
            <ul className="footer__list">
              {links.company.map(l => (
                <li key={l.to}><Link to={l.to} className="footer__link">{l.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="footer__heading">Support</h3>
            <ul className="footer__list">
              {links.support.map(l => (
                <li key={l.to}><Link to={l.to} className="footer__link">{l.label}</Link></li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p className="footer__copy">
            © {new Date().getFullYear()} Lumora AI. All rights reserved.
          </p>
          <p className="footer__made">
            Made with ❤️ for learners everywhere
          </p>
        </div>
      </div>
    </footer>
  );
}
