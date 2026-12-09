import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

/**
 * Shared institutional page layout implementing Responsive Craft's mobile-first
 * two-column architecture: sticky desktop sidebar + fluid content workspace,
 * collapsing to an accessible jump menu and pill bar below 960px.
 */
export default function InstitutionalLayout({
  breadcrumb,
  title,
  subtitle,
  heroRight,
  sidebarTitle,
  navItems = [],
  currentSection,
  sidebarFooter,
  children,
}) {
  const navigate = useNavigate();

  const handleMobileSelect = (e) => {
    const target = navItems.find((item) => item.id === e.target.value);
    if (target) {
      navigate(target.path);
    }
  };

  return (
    <div className="tec-page-shell">
      {/* Unified Institutional Hero Banner */}
      <div className="tec-page-hero">
        <div
          className="tec-page-hero-inner"
          style={
            heroRight
              ? {
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '1.25rem',
                }
              : undefined
          }
        >
          <div style={heroRight ? { flex: '1 1 460px', maxWidth: '700px', minWidth: 0 } : undefined}>
            <div className="tec-page-hero-crumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <span>{breadcrumb}</span>
            </div>
            <h1 className="tec-page-hero-title">{title}</h1>
            {subtitle && <p className="tec-page-hero-sub">{subtitle}</p>}
          </div>
          {heroRight && <div style={{ flex: '0 1 auto', maxWidth: '100%' }}>{heroRight}</div>}
        </div>
      </div>

      {/* Main Responsive Content Container */}
      <div className="tec-page-body">
        <div className="tec-subpage-grid">
          {/* Adaptive Navigation Sidebar (Sticky Desktop Rail / Compact Mobile Switcher) */}
          <aside className="tec-subpage-sidebar" aria-label={sidebarTitle}>
            <div className="tec-subpage-sidebar-head">
              <span>{sidebarTitle}</span>
              <span
                style={{
                  fontSize: '0.7rem',
                  background: 'rgba(245, 158, 11, 0.22)',
                  color: '#fbbf24',
                  padding: '0.12rem 0.48rem',
                  borderRadius: '999px',
                }}
              >
                {navItems.length}
              </span>
            </div>

            {/* Desktop Vertical Navigation (>= 960px) */}
            <nav className="tec-subpage-desktop-nav" aria-label={`${breadcrumb} sections`}>
              {navItems.map((item) => {
                const isActive = currentSection === item.id;
                return (
                  <Link
                    key={item.id}
                    to={item.path}
                    className={`tec-subpage-desktop-link ${isActive ? 'active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <span style={{ lineHeight: 1.35 }}>{item.label}</span>
                    {isActive && <ChevronRight size={14} style={{ color: '#2563eb', flexShrink: 0 }} />}
                  </Link>
                );
              })}

              {sidebarFooter && <div className="tec-subpage-widget-slot">{sidebarFooter}</div>}
            </nav>

            {/* Mobile & Tablet Switcher (< 960px) */}
            <div className="tec-subpage-mobile-nav">
              <label
                htmlFor="tec-subpage-mobile-select"
                style={{
                  display: 'block',
                  fontSize: '0.74rem',
                  fontWeight: 700,
                  color: '#475569',
                  textTransform: 'uppercase',
                  letterSpacing: '0.04em',
                  marginBottom: '0.35rem',
                }}
              >
                Select Section ({navItems.length})
              </label>
              <select
                id="tec-subpage-mobile-select"
                className="tec-subpage-mobile-select"
                value={currentSection}
                onChange={handleMobileSelect}
              >
                {navItems.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </select>

              <div className="tec-subpage-pill-strip">
                {navItems.map((item) => {
                  const isActive = currentSection === item.id;
                  return (
                    <Link
                      key={item.id}
                      to={item.path}
                      className={`tec-subpage-pill-link ${isActive ? 'active' : ''}`}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* Right Workspace Panel */}
          <section className="tec-subpage-content" aria-label={breadcrumb}>
            {children}
          </section>
        </div>
      </div>
    </div>
  );
}
