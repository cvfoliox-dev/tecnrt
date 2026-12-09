import React, { useState, useEffect, useCallback } from 'react';
import {
  Download,
  ExternalLink,
  FileText,
  Quote,
  ChevronLeft,
  ChevronRight,
  X,
  ZoomIn,
  AlertCircle,
  PlayCircle,
  UserCheck,
} from 'lucide-react';

function renderSegments(segments, fallbackText) {
  if (!segments || segments.length === 0) return fallbackText;
  return segments.map((seg, idx) => {
    if (seg.type === 'br') return <br key={idx} />;
    if (seg.type === 'strong') return <strong key={idx} style={{ color: '#0f172a', fontWeight: 700 }}>{seg.text}</strong>;
    if (seg.type === 'link') {
      if (!seg.isAvailable || !seg.href) {
        return (
          <span
            key={idx}
            title="Document unavailable on official source archive"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.25rem',
              color: '#64748b',
              fontSize: '0.85em',
              background: '#f1f5f9',
              padding: '0.1rem 0.45rem',
              borderRadius: '4px',
            }}
          >
            {seg.text} (Unavailable)
          </span>
        );
      }
      return (
        <a
          key={idx}
          href={seg.href}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            color: '#1d4ed8',
            fontWeight: 600,
            textDecoration: 'underline',
            textUnderlineOffset: '2px',
          }}
        >
          {seg.text}
        </a>
      );
    }
    return <React.Fragment key={idx}>{seg.text}</React.Fragment>;
  });
}

function getFileExtension(href) {
  if (!href) return 'FILE';
  const match = href.match(/\.([a-zA-Z0-9]+)(?:$|\?)/);
  return match ? match[1].toUpperCase() : 'LINK';
}

function ActionLinkChip({ link }) {
  if (!link.isAvailable || !link.href) {
    return (
      <span
        title="Unavailable on official source server (HTTP 404)"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.3rem',
          fontSize: '0.78rem',
          fontWeight: 600,
          color: '#64748b',
          background: '#f1f5f9',
          border: '1px solid #e2e8f0',
          padding: '0.25rem 0.6rem',
          borderRadius: '6px',
        }}
      >
        <AlertCircle size={13} />
        {link.text} (Unavailable)
      </span>
    );
  }

  const isExternal = /^https?:\/\//i.test(link.href);
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.35rem',
        fontSize: '0.8rem',
        fontWeight: 600,
        color: '#0e2154',
        background: '#eff6ff',
        border: '1px solid #bfdbfe',
        padding: '0.28rem 0.68rem',
        borderRadius: '6px',
        textDecoration: 'none',
        transition: 'background 0.15s ease, border-color 0.15s ease',
      }}
    >
      {isExternal ? <ExternalLink size={13} /> : <Download size={13} />}
      <span>{link.text}</span>
    </a>
  );
}

export default function DepartmentSectionRenderer({ blocks = [], sourceNote = '' }) {
  const [lightboxState, setLightboxState] = useState(null); // { items, index }

  const closeLightbox = useCallback(() => setLightboxState(null), []);

  const stepLightbox = useCallback((delta) => {
    setLightboxState((prev) => {
      if (!prev || !prev.items?.length) return null;
      const nextIdx = (prev.index + delta + prev.items.length) % prev.items.length;
      return { ...prev, index: nextIdx };
    });
  }, []);

  useEffect(() => {
    if (!lightboxState) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') stepLightbox(1);
      if (e.key === 'ArrowLeft') stepLightbox(-1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxState, closeLightbox, stepLightbox]);

  if (!blocks || blocks.length === 0) {
    return (
      <div
        role="status"
        style={{
          padding: '2rem 1.5rem',
          textAlign: 'center',
          color: '#475569',
          background: '#f8fafc',
          borderRadius: '12px',
          border: '1px solid #e2e8f0',
          lineHeight: 1.6,
        }}
      >
        <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.5rem', color: '#d97706' }}>
          <AlertCircle size={22} />
        </div>
        <div style={{ fontWeight: 700, color: '#0e2154', marginBottom: '0.3rem' }}>
          No Content Panel on Official Source Page
        </div>
        <div style={{ fontSize: '0.88rem', maxWidth: '580px', margin: '0 auto' }}>
          {sourceNote || 'The official department page lists this menu item in navigation, but no content panel is available for it on the source site.'}
        </div>
      </div>
    );
  }

  return (
    <div className="dept-blocks-stack" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {blocks.map((block, bIdx) => {
        if (block.type === 'heading') {
          const level = block.level || 3;
          const isMajor = level <= 2;
          return (
            <div
              key={bIdx}
              style={{
                marginTop: bIdx === 0 ? 0 : isMajor ? '1rem' : '0.4rem',
                paddingBottom: isMajor ? '0.5rem' : 0,
                borderBottom: isMajor ? '2px solid #e2e8f0' : 'none',
              }}
            >
              <h3
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: level === 1 ? '1.45rem' : level === 2 ? '1.25rem' : level === 3 ? '1.08rem' : '0.98rem',
                  fontWeight: 800,
                  color: '#0e2154',
                  margin: 0,
                  lineHeight: 1.35,
                }}
              >
                {block.text}
              </h3>
            </div>
          );
        }

        if (block.type === 'paragraph') {
          return (
            <p
              key={bIdx}
              style={{
                color: '#334155',
                fontSize: '0.96rem',
                lineHeight: 1.72,
                margin: 0,
                textAlign: 'left',
              }}
            >
              {renderSegments(block.segments, block.text)}
            </p>
          );
        }

        if (block.type === 'list') {
          const Tag = block.ordered ? 'ol' : 'ul';
          return (
            <Tag
              key={bIdx}
              style={{
                margin: 0,
                paddingLeft: '1.35rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem',
                color: '#334155',
                fontSize: '0.95rem',
                lineHeight: 1.65,
              }}
            >
              {block.items.map((item, iIdx) => (
                <li key={iIdx}>{renderSegments(item.segments, item.text)}</li>
              ))}
            </Tag>
          );
        }

        if (block.type === 'figure') {
          return (
            <div
              key={bIdx}
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '1.25rem',
                padding: '1.25rem',
                background: '#f8fafc',
                borderRadius: '14px',
                border: '1px solid #e2e8f0',
              }}
            >
              {block.img && (
                <button
                  type="button"
                  onClick={() => setLightboxState({ items: [{ src: block.img, alt: block.alt, caption: block.captionLines?.join(' — ') }], index: 0 })}
                  aria-label={`View portrait of ${block.captionLines?.[0] || 'profile'}`}
                  style={{
                    padding: 0,
                    border: '3px solid #f59e0b',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    background: '#ffffff',
                    cursor: 'pointer',
                    flexShrink: 0,
                    boxShadow: '0 4px 12px rgba(14, 33, 84, 0.1)',
                  }}
                >
                  <img
                    src={block.img}
                    alt={block.alt || 'Department profile photo'}
                    loading="lazy"
                    style={{
                      width: '145px',
                      height: '175px',
                      objectFit: 'cover',
                      objectPosition: 'top center',
                      display: 'block',
                    }}
                  />
                </button>
              )}
              <div style={{ flex: 1, minWidth: '200px' }}>
                {block.captionLines?.map((line, lIdx) => (
                  <div
                    key={lIdx}
                    style={{
                      fontSize: lIdx === 0 ? '1.15rem' : '0.92rem',
                      fontWeight: lIdx === 0 ? 800 : 600,
                      color: lIdx === 0 ? '#0e2154' : '#b45309',
                      marginBottom: '0.25rem',
                    }}
                  >
                    {line}
                  </div>
                ))}
                {block.link && (
                  <div style={{ marginTop: '0.85rem' }}>
                    <ActionLinkChip link={block.link} />
                  </div>
                )}
              </div>
            </div>
          );
        }

        if (block.type === 'facultyCards') {
          return (
            <div
              key={bIdx}
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(min(230px, 100%), 1fr))',
                gap: '1rem',
              }}
            >
              {block.cards.map((card, cIdx) => (
                <div
                  key={cIdx}
                  style={{
                    background: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '12px',
                    padding: '1rem',
                    display: 'flex',
                    gap: '0.85rem',
                    alignItems: 'center',
                    boxShadow: '0 2px 6px rgba(15, 23, 42, 0.03)',
                  }}
                >
                  {card.img ? (
                    <img
                      src={card.img}
                      alt={card.name}
                      loading="lazy"
                      style={{
                        width: '68px',
                        height: '80px',
                        objectFit: 'cover',
                        objectPosition: 'top center',
                        borderRadius: '8px',
                        border: '1px solid #cbd5e1',
                        flexShrink: 0,
                      }}
                    />
                  ) : (
                    <div
                      style={{
                        width: '68px',
                        height: '80px',
                        borderRadius: '8px',
                        background: '#eff6ff',
                        color: '#0e2154',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <UserCheck size={24} />
                    </div>
                  )}
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div style={{ fontWeight: 700, color: '#0e2154', fontSize: '0.92rem', lineHeight: 1.3 }}>
                      {card.name}
                    </div>
                    {card.qual && (
                      <div style={{ fontSize: '0.78rem', fontWeight: 600, color: '#b45309', marginTop: '0.15rem' }}>
                        {card.qual}
                      </div>
                    )}
                    {card.desig && (
                      <div style={{ fontSize: '0.78rem', color: '#475569', marginTop: '0.15rem' }}>
                        {card.desig}
                      </div>
                    )}
                    {card.link && (
                      <div style={{ marginTop: '0.45rem' }}>
                        <ActionLinkChip link={card.link} />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          );
        }

        if (block.type === 'table') {
          const headerCount = block.headerRowCount || 0;
          const headRows = block.rows.slice(0, headerCount);
          const bodyRows = block.rows.slice(headerCount);

          return (
            <div key={bIdx} style={{ marginTop: '0.25rem' }}>
              {block.caption && (
                <div
                  style={{
                    fontWeight: 700,
                    fontSize: '0.96rem',
                    color: '#0e2154',
                    marginBottom: '0.6rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                  }}
                >
                  <span style={{ width: '4px', height: '16px', background: '#f59e0b', borderRadius: '2px', display: 'inline-block' }} />
                  <span>{block.caption}</span>
                </div>
              )}
              <div className="table-responsive">
                <table className="table">
                  {headRows.length > 0 && (
                    <thead>
                      {headRows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <th
                              key={cIdx}
                              colSpan={cell.colspan}
                              rowSpan={cell.rowspan}
                            >
                              {cell.text}
                            </th>
                          ))}
                        </tr>
                      ))}
                    </thead>
                  )}
                  <tbody>
                    {bodyRows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            colSpan={cell.colspan}
                            rowSpan={cell.rowspan}
                          >
                            {cell.imgs && cell.imgs.length > 0 && (
                              <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginBottom: cell.text ? '0.35rem' : 0 }}>
                                {cell.imgs.map((im, imIdx) => (
                                  <img
                                    key={imIdx}
                                    src={im.src}
                                    alt={im.alt}
                                    loading="lazy"
                                    style={{ maxWidth: '120px', maxHeight: '80px', borderRadius: '6px', border: '1px solid #e2e8f0' }}
                                  />
                                ))}
                              </div>
                            )}
                            {cell.links && cell.links.length > 0 ? (
                              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.4rem' }}>
                                {cell.text &&
                                  !cell.links.some((l) => l.text.toLowerCase() === cell.text.toLowerCase()) && (
                                    <span>{cell.text}</span>
                                  )}
                                {cell.links.map((lnk, lIdx) => (
                                  <ActionLinkChip key={lIdx} link={lnk} />
                                ))}
                              </div>
                            ) : cell.unavailable ? (
                              <span style={{ color: '#64748b', fontSize: '0.8rem', fontStyle: 'italic' }}>
                                {cell.text}
                              </span>
                            ) : (
                              cell.text || '—'
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          );
        }

        if (block.type === 'imageGallery') {
          const singleWide = block.items.length === 1;
          return (
            <div
              key={bIdx}
              style={{
                display: 'grid',
                gridTemplateColumns: singleWide
                  ? 'minmax(0, 1fr)'
                  : 'repeat(auto-fill, minmax(min(220px, 100%), 1fr))',
                gap: '0.9rem',
              }}
            >
              {block.items.map((item, iIdx) => (
                <div
                  key={iIdx}
                  style={{
                    background: '#f8fafc',
                    borderRadius: '10px',
                    border: '1px solid #e2e8f0',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxState({ items: block.items, index: iIdx })}
                    aria-label={item.caption || item.alt || `Open image ${iIdx + 1}`}
                    style={{
                      padding: 0,
                      border: 'none',
                      background: '#ffffff',
                      cursor: 'pointer',
                      position: 'relative',
                      width: '100%',
                      display: 'block',
                      overflow: 'hidden',
                    }}
                  >
                    <img
                      src={item.src}
                      alt={item.alt || item.caption || 'Department photo'}
                      loading="lazy"
                      style={{
                        width: '100%',
                        height: singleWide ? 'auto' : '185px',
                        maxHeight: singleWide ? '560px' : '185px',
                        objectFit: singleWide ? 'contain' : 'cover',
                        display: 'block',
                      }}
                    />
                    <span
                      style={{
                        position: 'absolute',
                        bottom: '8px',
                        right: '8px',
                        background: 'rgba(14, 33, 84, 0.78)',
                        color: '#ffffff',
                        borderRadius: '6px',
                        padding: '0.25rem 0.4rem',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.2rem',
                        fontSize: '0.72rem',
                        fontWeight: 600,
                      }}
                    >
                      <ZoomIn size={12} /> View
                    </span>
                  </button>
                  {(item.caption || item.externalHref) && (
                    <div
                      style={{
                        padding: '0.65rem 0.8rem',
                        fontSize: '0.82rem',
                        color: '#1e293b',
                        fontWeight: 600,
                        lineHeight: 1.4,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.4rem',
                      }}
                    >
                      {item.caption && <span>{item.caption}</span>}
                      {item.externalHref && (
                        <a
                          href={item.externalHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            color: '#1d4ed8',
                            fontSize: '0.78rem',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.25rem',
                            textDecoration: 'none',
                          }}
                        >
                          <ExternalLink size={12} /> Open Reference Link
                        </a>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          );
        }

        if (block.type === 'downloads') {
          return (
            <div
              key={bIdx}
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(min(260px, 100%), 1fr))',
                gap: '0.75rem',
              }}
            >
              {block.items.map((item, dIdx) => {
                const ext = getFileExtension(item.originalHref || item.href);
                if (!item.isAvailable || !item.href) {
                  return (
                    <div
                      key={dIdx}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '0.75rem',
                        padding: '0.85rem 1rem',
                        borderRadius: '10px',
                        background: '#f8fafc',
                        border: '1px solid #e2e8f0',
                        color: '#64748b',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', minWidth: 0 }}>
                        <AlertCircle size={17} style={{ flexShrink: 0 }} />
                        <div style={{ fontSize: '0.86rem', fontWeight: 600 }}>{item.text}</div>
                      </div>
                      <span style={{ fontSize: '0.7rem', fontWeight: 700, padding: '0.2rem 0.5rem', borderRadius: '6px', background: '#e2e8f0', whiteSpace: 'nowrap' }}>
                        Unavailable (404)
                      </span>
                    </div>
                  );
                }

                return (
                  <a
                    key={dIdx}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.75rem',
                      padding: '0.85rem 1rem',
                      borderRadius: '10px',
                      background: '#f8fafc',
                      border: '1px solid #cbd5e1',
                      color: '#0e2154',
                      textDecoration: 'none',
                      transition: 'border-color 0.15s ease, background 0.15s ease',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', minWidth: 0 }}>
                      <FileText size={18} style={{ color: '#2563eb', flexShrink: 0 }} />
                      <div style={{ fontSize: '0.88rem', fontWeight: 700, lineHeight: 1.35, wordBreak: 'break-word' }}>
                        {item.text}
                      </div>
                    </div>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.3rem',
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        padding: '0.28rem 0.58rem',
                        borderRadius: '6px',
                        background: '#0e2154',
                        color: '#ffffff',
                        flexShrink: 0,
                      }}
                    >
                      <Download size={12} /> {ext}
                    </span>
                  </a>
                );
              })}
            </div>
          );
        }

        if (block.type === 'quotes') {
          return (
            <div
              key={bIdx}
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(260px, 100%), 1fr))',
                gap: '1rem',
              }}
            >
              {block.items.map((item, qIdx) => (
                <div
                  key={qIdx}
                  style={{
                    background: '#f8fafc',
                    borderRadius: '12px',
                    border: '1px solid #e2e8f0',
                    borderLeft: '4px solid #f59e0b',
                    padding: '1.15rem 1.25rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '0.85rem',
                  }}
                >
                  <div>
                    <Quote size={18} style={{ color: '#f59e0b', marginBottom: '0.5rem' }} />
                    <p style={{ margin: 0, color: '#334155', fontSize: '0.92rem', lineHeight: 1.65 }}>
                      “{item.quote}”
                    </p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    {item.img && (
                      <img
                        src={item.img}
                        alt={item.author}
                        loading="lazy"
                        style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #f59e0b' }}
                      />
                    )}
                    <div style={{ fontWeight: 700, color: '#0e2154', fontSize: '0.84rem' }}>
                      {item.author}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          );
        }

        if (block.type === 'videos') {
          return (
            <div
              key={bIdx}
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px, 100%), 1fr))',
                gap: '1rem',
              }}
            >
              {block.items.map((vid, vIdx) => (
                <div
                  key={vIdx}
                  style={{
                    background: '#0f172a',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    border: '1px solid #e2e8f0',
                  }}
                >
                  <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0 }}>
                    <iframe
                      src={vid.src}
                      title={`Department Video Testimonial ${vIdx + 1}`}
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        border: 0,
                      }}
                    />
                  </div>
                  <div
                    style={{
                      padding: '0.55rem 0.85rem',
                      background: '#f8fafc',
                      color: '#0e2154',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                    }}
                  >
                    <PlayCircle size={14} style={{ color: '#2563eb' }} />
                    <span>Alumni Video Testimonial {vIdx + 1}</span>
                  </div>
                </div>
              ))}
            </div>
          );
        }

        return null;
      })}

      {/* Interactive Image Lightbox Modal */}
      {lightboxState && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
          onClick={closeLightbox}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: 'rgba(15, 23, 42, 0.88)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.25rem',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'relative',
              maxWidth: '960px',
              width: '100%',
              background: '#ffffff',
              borderRadius: '14px',
              overflow: 'hidden',
              boxShadow: '0 24px 60px rgba(0,0,0,0.45)',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '0.8rem 1.1rem',
                borderBottom: '1px solid #e2e8f0',
                background: '#f8fafc',
              }}
            >
              <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#0e2154' }}>
                {lightboxState.items[lightboxState.index]?.caption ||
                  lightboxState.items[lightboxState.index]?.alt ||
                  `Image ${lightboxState.index + 1} of ${lightboxState.items.length}`}
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close preview"
                style={{
                  background: '#0e2154',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '8px',
                  width: '40px',
                  height: '40px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  flexShrink: 0,
                }}
              >
                <X size={18} />
              </button>
            </div>
            <div
              style={{
                background: '#0f172a',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                minHeight: '260px',
                maxHeight: '78dvh',
              }}
            >
              <img
                src={lightboxState.items[lightboxState.index]?.src}
                alt={lightboxState.items[lightboxState.index]?.alt || 'Preview'}
                style={{
                  maxWidth: '100%',
                  maxHeight: '76dvh',
                  objectFit: 'contain',
                  display: 'block',
                }}
              />
              {lightboxState.items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => stepLightbox(-1)}
                    aria-label="Previous image"
                    style={{
                      position: 'absolute',
                      left: '12px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'rgba(14, 33, 84, 0.85)',
                      color: '#ffffff',
                      border: '1px solid rgba(255,255,255,0.2)',
                      borderRadius: '999px',
                      width: '40px',
                      height: '40px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                    }}
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepLightbox(1)}
                    aria-label="Next image"
                    style={{
                      position: 'absolute',
                      right: '12px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'rgba(14, 33, 84, 0.85)',
                      color: '#ffffff',
                      border: '1px solid rgba(255,255,255,0.2)',
                      borderRadius: '999px',
                      width: '40px',
                      height: '40px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                    }}
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}
            </div>
            {lightboxState.items.length > 1 && (
              <div
                style={{
                  padding: '0.55rem 1rem',
                  background: '#f8fafc',
                  textAlign: 'center',
                  fontSize: '0.8rem',
                  color: '#475569',
                  fontWeight: 600,
                }}
              >
                {lightboxState.index + 1} / {lightboxState.items.length}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
