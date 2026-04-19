import { useState, useEffect, memo } from 'react';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { useLanguage, LANGUAGES } from '../../shared/contexts/LanguageContext';
import { useContent } from '../../shared/hooks/useContent';
import { BRAND } from '../../content/shared/brand';
import logoImg from '../../assets/logo-nabvar.png';

function Navbar() {
  const [isShrunk, setIsShrunk] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { language, setLanguage } = useLanguage();
  const { nav } = useContent();

  useEffect(() => {
    const handleScroll = () => setIsShrunk(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu when a link is clicked
  const handleLinkClick = () => setMobileOpen(false);

  // Prevent body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <>
      <nav className={`navbar ${isShrunk ? 'shrink' : ''}`}>
        <a href="/" className="logo">
          <img src={logoImg} alt={BRAND.name} className="navbar-logo" />
        </a>

        {/* Desktop links */}
        <ul className="nav-links">
          {nav.links.map((link, i) => (
            <li key={i}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
          <li>
            <select
              className="lang-select"
              value={language}
              onChange={e => setLanguage(e.target.value)}
              aria-label="Seleccionar idioma"
            >
              <option value={LANGUAGES.ES}>ES</option>
              <option value={LANGUAGES.EN}>EN</option>
              <option value={LANGUAGES.AR}>عربي</option>
            </select>
          </li>
          <li>
            <a href={nav.cta.shop.href} target="_blank" rel="noopener noreferrer" className="nav-cta flex items-center gap-2">
              <ShoppingBag size={14} />
              {nav.cta.shop.label}
            </a>
          </li>
        </ul>

        {/* Hamburger toggle */}
        <button
          className="mobile-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu overlay */}
      {mobileOpen && (
        <div className="mobile-menu-overlay" onClick={handleLinkClick} />
      )}

      <div className={`mobile-menu ${mobileOpen ? 'open' : ''}`} aria-hidden={!mobileOpen}>
        {/* Menu header */}
        <div className="mobile-menu-header">
          <a href="/" className="logo" onClick={handleLinkClick}>
            <img src={logoImg} alt={BRAND.name} className="navbar-logo" />
          </a>
          <button
            className="mobile-menu-close"
            onClick={() => setMobileOpen(false)}
            aria-label="Cerrar menú"
          >
            <X size={22} />
          </button>
        </div>

        {/* Nav links */}
        <nav className="mobile-nav-links">
          {nav.links.map((link, i) => (
            <a key={i} href={link.href} className="mobile-nav-link" onClick={handleLinkClick}>
              {link.label}
            </a>
          ))}
        </nav>

        {/* Action buttons */}
        <div className="mobile-menu-actions">
          <select
              className="lang-select mobile-lang-select"
              value={language}
              onChange={e => { setLanguage(e.target.value); setMobileOpen(false); }}
              aria-label="Seleccionar idioma"
            >
              <option value={LANGUAGES.ES}>Español</option>
              <option value={LANGUAGES.EN}>English</option>
              <option value={LANGUAGES.AR}>عربي</option>
            </select>
          <a
            href={nav.cta.shop.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mobile-btn-shop"
            onClick={handleLinkClick}
          >
            <ShoppingBag size={16} />
            {nav.cta.shop.label}
          </a>
        </div>
      </div>
    </>
  );
}

export default memo(Navbar);