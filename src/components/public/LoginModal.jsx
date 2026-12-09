import React, { useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { COLLEGE_INFO } from '../../data/mockData';
import PortalAuthForm from './PortalAuthForm';
import { X, GraduationCap, Building2 } from 'lucide-react';

export default function LoginModal() {
  const { loginModalOpen, setLoginModalOpen, loginModalRole } = useAuth();
  const activeRole = loginModalRole === 'hod' ? 'hod' : 'student';

  // Apple HIG Modality - Dismiss on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && loginModalOpen) {
        setLoginModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [loginModalOpen, setLoginModalOpen]);

  if (!loginModalOpen) return null;

  return (
    <div
      className="modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) setLoginModalOpen(false);
      }}
      style={{
        background: 'rgba(15, 23, 42, 0.48)',
        backdropFilter: 'blur(3px)',
        WebkitBackdropFilter: 'blur(3px)',
      }}
    >
      <div
        className="modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="login-modal-title"
        style={{
          maxWidth: '520px',
          background: '#ffffff',
          border: '1px solid #e2e8f0',
          borderRadius: '14px',
          boxShadow: '0 20px 48px rgba(15, 23, 42, 0.16)',
          overflow: 'hidden',
        }}
      >
        {/* Clean Light TEC-Branded Header */}
        <div
          className="modal-header"
          style={{
            background: 'linear-gradient(180deg, #fffdf5 0%, #ffffff 100%)',
            color: '#0e2154',
            borderBottom: '1px solid #e2e8f0',
            borderTop: '4px solid #d97706',
            padding: '1rem 1.25rem',
            gap: '0.75rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', minWidth: 0, flex: 1 }}>
            <div
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                background: '#fffbeb',
                border: '1px solid #fde68a',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '4px',
                flexShrink: 0,
              }}
            >
              {activeRole === 'hod' ? (
                <Building2 size={21} style={{ color: '#b45309' }} />
              ) : (
                <img
                  src="/college_assets/tec_crest_transparent.png"
                  alt="Tirumala Engineering College Crest"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    objectPosition: 'center',
                    display: 'block',
                  }}
                />
              )}
            </div>
            <div style={{ minWidth: 0, flex: 1 }}>
              <h3
                id="login-modal-title"
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(0.95rem, 3.6vw, 1.08rem)',
                  fontWeight: 800,
                  color: '#0e2154',
                  margin: 0,
                  lineHeight: 1.2,
                }}
              >
                {activeRole === 'hod' ? 'HOD Portal Authentication' : 'Student Portal Authentication'}
              </h3>
              <div
                style={{
                  fontSize: '0.74rem',
                  fontWeight: 700,
                  color: '#b45309',
                  marginTop: '0.15rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                }}
              >
                {activeRole !== 'hod' && <GraduationCap size={13} style={{ color: '#0e2154' }} />}
                <span>
                  {activeRole === 'hod'
                    ? `Department Administration Access (EAPCET: ${COLLEGE_INFO.eamcetCode})`
                    : `Tirumala Engineering College • EAPCET: ${COLLEGE_INFO.eamcetCode}`}
                </span>
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setLoginModalOpen(false)}
            aria-label="Close portal authentication dialog"
            style={{
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              color: '#475569',
              cursor: 'pointer',
              width: '40px',
              height: '40px',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              transition: 'background 0.15s ease, color 0.15s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#f1f5f9';
              e.currentTarget.style.color = '#0f172a';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '#f8fafc';
              e.currentTarget.style.color = '#475569';
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Shared Light-Themed Portal Auth Form */}
        <PortalAuthForm
          role={activeRole}
          onSuccess={() => setLoginModalOpen(false)}
          onCancel={() => setLoginModalOpen(false)}
          cancelLabel="Cancel"
        />
      </div>
    </div>
  );
}
