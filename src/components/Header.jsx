import { useState, useEffect, useCallback } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';
import { scrollToSection } from './ScrollToTop.jsx';

const navLinks = [
  { label: 'Home',         href: 'top' },
  { label: 'Architecture', href: 'architecture' },
  { label: 'Projects',     href: 'projects' },
  { label: 'Investors',    href: 'investors' },
  { label: 'AI Explainer', href: 'ai-agent' },
  { label: 'Contact',      href: 'contact' },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  /* Lock body scroll when mobile menu is open */
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  /* Close on Escape key */
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  /* Close menu on resize to desktop */
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleNav = useCallback((e, id) => {
    e.preventDefault();
    setOpen(false);
    scrollToSection(id);
  }, []);

  return (
    <>
      <header className="site-header" role="banner">
        {/* Logo */}
        <a
          className="logo"
          href="#top"
          aria-label="4P3X Verse™ — return to top"
          onClick={(e) => handleNav(e, 'top')}
        >
          <span className="logo-mark" aria-hidden="true"><Sparkles size={20} /></span>
          <span>4P3X Verse™</span>
        </a>

        {/* Desktop nav */}
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={`#${link.href}`}
              onClick={(e) => handleNav(e, link.href)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Hamburger */}
        <button
          className="menu-button"
          aria-label="Open navigation menu"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen(true)}
        >
          <Menu size={22} />
        </button>
      </header>

      {/* Mobile nav overlay */}
      <nav
        id="mobile-nav"
        className={`mobile-nav${open ? ' open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!open}
      >
        {/* Close button */}
        <button
          className="mobile-nav-close"
          aria-label="Close navigation menu"
          onClick={() => setOpen(false)}
        >
          <X size={22} />
        </button>

        {/* Brand mark */}
        <div style={{ marginBottom: 28, textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
            <span style={{
              width: 38, height: 38,
              display: 'grid', placeItems: 'center',
              borderRadius: 10,
              background: 'linear-gradient(135deg, var(--gold), var(--purple))',
              color: '#050508',
            }}>
              <Sparkles size={18} />
            </span>
            <span style={{
              fontFamily: "'Orbitron', sans-serif",
              fontSize: '0.95rem',
              fontWeight: 900,
              color: 'var(--gold-light)',
              letterSpacing: '0.06em',
            }}>
              4P3X Verse™
            </span>
          </div>
        </div>

        {/* Nav links */}
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={`#${link.href}`}
            onClick={(e) => handleNav(e, link.href)}
          >
            {link.label}
          </a>
        ))}

        {/* Contact shortcut */}
        <a
          href="mailto:kyzelkreates@gmail.com"
          style={{
            marginTop: 16,
            fontSize: '0.85rem',
            color: 'var(--muted)',
            border: 'none',
            background: 'none',
            padding: '8px 0',
          }}
          onClick={() => setOpen(false)}
        >
          kyzelkreates@gmail.com
        </a>
      </nav>

      {/* Backdrop (closes menu on outside tap) */}
      {open && (
        <div
          aria-hidden="true"
          onClick={() => setOpen(false)}
          style={{
            position: 'fixed', inset: 0, zIndex: 199,
            background: 'rgba(0,0,0,0.5)',
            backdropFilter: 'blur(4px)',
          }}
        />
      )}
    </>
  );
}
