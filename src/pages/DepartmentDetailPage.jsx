import React, { useState, useEffect, useRef } from 'react';
import { useParams, useSearchParams, useLocation, Link } from 'react-router-dom';
import { Award, ChevronRight, Layers, Info } from 'lucide-react';
import { DEPARTMENT_LIST, loadDepartmentData } from '../data/departments';
import DepartmentSectionRenderer from '../components/departments/DepartmentSectionRenderer';
import TecLogoMotion from '../components/common/TecLogoMotion';

export default function DepartmentDetailPage() {
  const { deptCode } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const contentPanelRef = useRef(null);

  const normalizedCode = (deptCode || 'cse').toLowerCase();
  const deptMeta = DEPARTMENT_LIST.find((d) => d.code === normalizedCode) || DEPARTMENT_LIST[0];

  const [deptData, setDeptData] = useState(null);
  const [clickedSection, setClickedSection] = useState(null);

  useEffect(() => {
    let cancelled = false;
    loadDepartmentData(deptMeta.code).then((loaded) => {
      if (!cancelled) {
        setDeptData(loaded);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [deptMeta.code]);

  const activeDeptData = deptData && deptData.code === deptMeta.code ? deptData : null;
  const loading = !activeDeptData;

  const requestedSectionId = searchParams.get('section');
  const pendingClick =
    clickedSection &&
    clickedSection.code === deptMeta.code &&
    clickedSection.prevSearch === location.search
      ? clickedSection.id
      : null;
  const effectiveSectionId = pendingClick || requestedSectionId;

  const activeSection = activeDeptData
    ? activeDeptData.sections.find((s) => s.id === effectiveSectionId) || activeDeptData.sections[0] || null
    : null;

  const handleSelectSection = (secId, scrollToContent = false) => {
    if (!activeDeptData) return;
    setClickedSection({ code: deptMeta.code, id: secId, prevSearch: location.search });
    if (activeDeptData.sections[0]?.id === secId) {
      setSearchParams({}, { replace: true });
    } else {
      setSearchParams({ section: secId }, { replace: true });
    }
    if (scrollToContent && contentPanelRef.current && window.innerWidth <= 900) {
      contentPanelRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="tec-page-shell">
      {/* Header Banner */}
      <div
        className="tec-page-hero"
        style={{
          background: 'linear-gradient(135deg, #0e2154 0%, #1e3a8a 100%)',
          color: '#ffffff',
        }}
      >
        <div className="tec-page-hero-inner">
          {/* Top Bar: Breadcrumb + Degree Pill (Left) & Compact HOD Card (Top-Right) */}
          <div
            className="dept-header-top-row"
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              flexWrap: 'wrap',
              gap: '1rem',
              marginBottom: '0.75rem',
            }}
          >
            <div>
              <div className="tec-page-hero-crumb">
                <Link to="/">Home</Link>
                <span>/</span>
                <Link to="/departments/cse">Departments</Link>
                <span>/</span>
                <span>{deptMeta.shortName}</span>
              </div>

              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  background: 'rgba(245, 158, 11, 0.18)',
                  border: '1px solid #f59e0b',
                  color: '#fbbf24',
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  padding: '0.25rem 0.75rem',
                  borderRadius: '999px',
                }}
              >
                <Award size={13} /> {deptMeta.degrees}
              </div>
            </div>

            {/* TOP-RIGHT: Compact HOD Profile Card */}
            <div
              className="dept-hod-header-card"
              style={{
                background: 'rgba(14, 33, 84, 0.72)',
                border: '1px solid rgba(147, 197, 253, 0.25)',
                padding: '0.6rem 1rem',
                borderRadius: '10px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.8rem',
                maxWidth: '100%',
              }}
            >
              {deptMeta.hodImage && (
                <img
                  src={deptMeta.hodImage}
                  alt={deptMeta.hodName}
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    objectPosition: deptMeta.hodImgPos || 'top center',
                    border: '2px solid #f59e0b',
                    background: '#ffffff',
                    flexShrink: 0,
                  }}
                />
              )}
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: '0.68rem', color: '#fbbf24', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', lineHeight: 1.2 }}>
                  Head of Department
                </div>
                <div style={{ fontSize: '0.94rem', fontWeight: 800, color: '#ffffff', marginTop: '0.12rem', lineHeight: 1.25 }}>
                  {deptMeta.hodName}
                </div>
                <div style={{ fontSize: '0.76rem', color: '#cbd5e1', lineHeight: 1.3 }}>
                  {deptMeta.hodQual}
                </div>
              </div>
            </div>
          </div>

          {/* Main Department Title */}
          <div>
            <h1 className="tec-page-hero-title">
              Department of {deptMeta.name}
            </h1>
            <p className="tec-page-hero-sub">
              Estd. {deptMeta.established} • Intake: {deptMeta.intake} {typeof deptMeta.intake === 'number' ? 'Seats' : ''} • Official Department Information
            </p>
          </div>

          {/* Horizontal Department Switcher Strip */}
          <nav
            aria-label="Switch Engineering Department"
            className="dept-switcher-strip"
            style={{
              marginTop: '1.25rem',
              paddingTop: '1rem',
              borderTop: '1px solid rgba(255,255,255,0.14)',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.45rem',
            }}
          >
            {DEPARTMENT_LIST.map((d) => {
              const isSelected = d.code === deptMeta.code;
              return (
                <Link
                  key={d.code}
                  to={`/departments/${d.code}`}
                  aria-current={isSelected ? 'page' : undefined}
                  style={{
                    padding: '0.5rem 0.9rem',
                    minHeight: '38px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    borderRadius: '8px',
                    fontSize: '0.82rem',
                    fontWeight: isSelected ? 800 : 600,
                    textDecoration: 'none',
                    color: isSelected ? '#0e2154' : '#e2e8f0',
                    background: isSelected ? '#f59e0b' : 'rgba(255, 255, 255, 0.08)',
                    border: '1px solid',
                    borderColor: isSelected ? '#f59e0b' : 'rgba(255, 255, 255, 0.16)',
                    transition: 'all 0.15s ease',
                  }}
                >
                  {d.shortName}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Main Two-Column Section Layout */}
      <div className="tec-page-body">
        <div className="tec-subpage-grid">
          {/* LEFT SIDE – DEPARTMENT SECTION NAVIGATION */}
          <aside
            aria-label={`${deptMeta.shortName} section navigation`}
            className="tec-subpage-sidebar"
          >
            <div
              style={{
                background: '#0e2154',
                color: '#ffffff',
                padding: '0.9rem 1.1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.5rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 800, fontSize: '0.86rem', letterSpacing: '0.03em', textTransform: 'uppercase' }}>
                <Layers size={15} style={{ color: '#fbbf24' }} />
                <span>{deptMeta.shortName} Sections</span>
              </div>
              {activeDeptData && (
                <span
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    background: 'rgba(245, 158, 11, 0.2)',
                    color: '#fbbf24',
                    padding: '0.12rem 0.48rem',
                    borderRadius: '999px',
                  }}
                >
                  {activeDeptData.sections.length}
                </span>
              )}
            </div>

            {/* Desktop Vertical Navigation List */}
            <nav
              className="dept-desktop-nav tec-subpage-desktop-nav"
              role="tablist"
              aria-label="Department sections"
              style={{
                maxHeight: 'calc(100svh - var(--tec-sticky-offset) - 3.5rem)',
                overflowY: 'auto',
                padding: 0,
                gap: 0,
              }}
            >
              {(activeDeptData?.sections || []).map((sec) => {
                const isActive = activeSection?.id === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSelectSection(sec.id, false)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.5rem',
                      width: '100%',
                      textAlign: 'left',
                      padding: '0.72rem 1rem',
                      border: 'none',
                      borderBottom: '1px solid #f1f5f9',
                      borderLeft: isActive ? '4px solid #f59e0b' : '4px solid transparent',
                      background: isActive ? '#0e2154' : '#ffffff',
                      color: isActive ? '#ffffff' : '#334155',
                      fontSize: '0.86rem',
                      fontWeight: isActive ? 700 : 500,
                      cursor: 'pointer',
                      transition: 'background 0.15s ease, color 0.15s ease',
                    }}
                  >
                    <span style={{ lineHeight: 1.35 }}>{sec.label}</span>
                    {isActive && <ChevronRight size={15} style={{ color: '#fbbf24', flexShrink: 0 }} />}
                  </button>
                );
              })}
            </nav>

            {/* Mobile Section Selector Dropdown + Quick Scroll Pills */}
            <div className="tec-subpage-mobile-nav">
              <label
                htmlFor="dept-mobile-section-select"
                style={{ display: 'block', fontSize: '0.76rem', fontWeight: 700, color: '#475569', textTransform: 'uppercase', marginBottom: '0.4rem' }}
              >
                Select Section ({activeDeptData?.sections?.length || 0} Available)
              </label>
              <select
                id="dept-mobile-section-select"
                className="tec-subpage-mobile-select"
                value={activeSection?.id || ''}
                onChange={(e) => handleSelectSection(e.target.value, true)}
              >
                {(activeDeptData?.sections || []).map((sec) => (
                  <option key={sec.id} value={sec.id}>
                    {sec.label}
                  </option>
                ))}
              </select>

              <div
                style={{
                  display: 'flex',
                  gap: '0.45rem',
                  overflowX: 'auto',
                  paddingTop: '0.65rem',
                  paddingBottom: '0.2rem',
                  WebkitOverflowScrolling: 'touch',
                }}
              >
                {(activeDeptData?.sections || []).map((sec) => {
                  const isActive = activeSection?.id === sec.id;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => handleSelectSection(sec.id, true)}
                      style={{
                        whiteSpace: 'nowrap',
                        padding: '0.4rem 0.75rem',
                        borderRadius: '999px',
                        border: '1px solid',
                        borderColor: isActive ? '#0e2154' : '#cbd5e1',
                        background: isActive ? '#0e2154' : '#ffffff',
                        color: isActive ? '#ffffff' : '#334155',
                        fontSize: '0.78rem',
                        fontWeight: isActive ? 700 : 500,
                        cursor: 'pointer',
                        flexShrink: 0,
                      }}
                    >
                      {sec.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* RIGHT SIDE – DEPARTMENT CONTENT PANEL */}
          <section
            ref={contentPanelRef}
            className="tec-subpage-content"
            aria-label={`${deptMeta.name} section content`}
          >
            {loading || !activeDeptData ? (
              <div style={{ padding: '3rem 1rem', display: 'flex', justifyContent: 'center' }}>
                <TecLogoMotion
                  size={72}
                  variant="inline"
                  showCaption={true}
                  captionText={`Loading ${deptMeta.shortName} Department`}
                  subCaption="Fetching official department records..."
                />
              </div>
            ) : activeSection ? (
              <div>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '0.75rem',
                    paddingBottom: '1rem',
                    marginBottom: '1.5rem',
                    borderBottom: '2px solid #f1f5f9',
                  }}
                >
                  <div>
                    <div style={{ fontSize: '0.74rem', fontWeight: 700, color: '#b45309', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      Department of {deptMeta.name}
                    </div>
                    <h2
                      style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: 'clamp(1.25rem, 2.5vw, 1.65rem)',
                        fontWeight: 900,
                        color: '#0e2154',
                        margin: '0.15rem 0 0',
                      }}
                    >
                      {activeSection.label}
                    </h2>
                  </div>
                </div>

                {activeSection.sourceNote && activeSection.blocks.length > 0 && (
                  <div
                    role="note"
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.65rem',
                      padding: '0.8rem 1rem',
                      marginBottom: '1.25rem',
                      borderRadius: '10px',
                      background: '#fffbeb',
                      border: '1px solid #fde68a',
                      color: '#78350f',
                      fontSize: '0.84rem',
                      lineHeight: 1.5,
                    }}
                  >
                    <Info size={16} style={{ color: '#d97706', flexShrink: 0, marginTop: '2px' }} />
                    <span>{activeSection.sourceNote}</span>
                  </div>
                )}

                <DepartmentSectionRenderer
                  key={`${deptMeta.code}-${activeSection.id}`}
                  blocks={activeSection.blocks}
                  sourceNote={activeSection.sourceNote}
                />
              </div>
            ) : null}
          </section>
        </div>
      </div>

      <style>{`
        .dept-desktop-nav {
          scrollbar-width: thin;
          scrollbar-color: #cbd5e1 transparent;
        }
        .dept-desktop-nav::-webkit-scrollbar {
          width: 6px;
        }
        .dept-desktop-nav::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 999px;
        }
      `}</style>
    </div>
  );
}
