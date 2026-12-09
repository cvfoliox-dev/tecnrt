import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { DEPARTMENTS } from '../../data/mockData';
import { AlertCircle, Sparkles, LogIn } from 'lucide-react';

/**
 * Shared authentication form body reused by both the Student Login modal
 * and the HOD Login panel inside the full-page TEC Institutional Portal.
 */
export default function PortalAuthForm({
  role = 'student',
  onSuccess,
  onCancel,
  cancelLabel = 'Cancel',
}) {
  const { loginWithCredentials } = useAuth();
  const navigate = useNavigate();

  const [hodBranch, setHodBranch] = useState('CSE');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showForgotNotice, setShowForgotNotice] = useState(false);
  const [mfaCode, setMfaCode] = useState('');
  const [requireMfa, setRequireMfa] = useState(false);

  const applyDemoCredentials = useCallback((targetRole, branch = 'CSE') => {
    setError('');
    setShowForgotNotice(false);
    setRequireMfa(false);

    if (targetRole === 'student') {
      setUsername('23NE1A05K3');
      setPassword('23NE1A05K3');
    } else if (targetRole === 'hod') {
      const b = branch || 'CSE';
      setUsername(`hod.${b.toLowerCase()}@tecnrt.org`);
      setPassword(`HOD_${b.toUpperCase()}#2026`);
    }
  }, []);

  useEffect(() => {
    applyDemoCredentials(role, hodBranch);
  }, [role, applyDemoCredentials]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!username.trim() || !password.trim()) {
      setError('Please fill in both identifier and password fields.');
      return;
    }

    if (requireMfa && mfaCode.trim() !== '123456') {
      setError('Invalid 6-digit MFA verification code. (Hint: Use 123456 for demo)');
      return;
    }

    const res = await loginWithCredentials({
      role,
      username,
      password,
      branch: hodBranch,
    });

    if (res?.success) {
      if (onSuccess) onSuccess();
      navigate(`/portal/${role}`);
    } else if (res?.message) {
      setError(res.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="tec-light-auth-form">
      <div className="modal-body" style={{ padding: '1.5rem' }}>
        {/* Role Specific Guidance */}
        <div
          style={{
            background: '#f8fafc',
            border: '1px solid #e2e8f0',
            borderLeft: '3px solid #f59e0b',
            padding: '0.8rem 1rem',
            borderRadius: '8px',
            marginBottom: '1.25rem',
            fontSize: '0.81rem',
            color: '#334155',
            lineHeight: 1.5,
          }}
        >
          {role === 'student' && (
            <div>
              <strong style={{ color: '#0f172a' }}>Student Access:</strong> Enter your 10-digit
              College Roll Number (e.g., <code>21TML0501</code>) and issued temporary password.
              First-time login requires setting a private password.
            </div>
          )}
          {role === 'hod' && (
            <div>
              <strong style={{ color: '#0f172a' }}>HOD Portal:</strong> Head of Department
              administration for Section-wise Student Management, Attendance Upload, and Faculty
              Workload.
            </div>
          )}
        </div>

        {error && (
          <div
            style={{
              background: '#fef2f2',
              border: '1px solid #fecaca',
              color: '#b91c1c',
              padding: '0.65rem 0.85rem',
              borderRadius: '8px',
              fontSize: '0.82rem',
              marginBottom: '1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}
          >
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        {role === 'hod' && (
          <div className="form-group">
            <label
              htmlFor="hod-branch-select"
              className="form-label"
              style={{ fontWeight: 700, color: '#0f172a' }}
            >
              Branch / Academic Department
            </label>
            <select
              id="hod-branch-select"
              className="form-select tec-light-input"
              value={hodBranch}
              onChange={(e) => {
                const b = e.target.value;
                setHodBranch(b);
                setUsername(`hod.${b.toLowerCase()}@tecnrt.org`);
                setPassword(`HOD_${b.toUpperCase()}#2026`);
              }}
              style={{ fontWeight: 600, color: '#0f172a' }}
            >
              {DEPARTMENTS.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.id} — {d.name}
                </option>
              ))}
            </select>
            <div style={{ fontSize: '0.73rem', color: '#64748b', marginTop: '0.28rem' }}>
              HOD session and attendance management will be strictly assigned to this department.
            </div>
          </div>
        )}

        <div className="form-group">
          <label
            htmlFor={`portal-username-${role}`}
            className="form-label"
            style={{ fontWeight: 600, color: '#0f172a' }}
          >
            {role === 'student' ? 'College Roll Number (Identifier)' : 'HOD Email / Administrator ID'}
          </label>
          <input
            id={`portal-username-${role}`}
            type="text"
            autoComplete={role === 'student' ? 'username' : 'email'}
            className="form-input tec-light-input"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder={role === 'student' ? 'e.g., 21TML0501' : 'e.g., hod.cse@tecnrt.org'}
          />
        </div>

        <div className="form-group">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '0.4rem',
            }}
          >
            <label
              htmlFor={`portal-password-${role}`}
              className="form-label"
              style={{ marginBottom: 0, fontWeight: 600, color: '#0f172a' }}
            >
              Password
            </label>
            <button
              type="button"
              onClick={() => setShowForgotNotice(!showForgotNotice)}
              style={{
                background: 'none',
                border: 'none',
                color: '#b45309',
                fontSize: '0.78rem',
                cursor: 'pointer',
                fontWeight: 600,
              }}
            >
              Forgot Password?
            </button>
          </div>
          <input
            id={`portal-password-${role}`}
            type="password"
            autoComplete="current-password"
            className="form-input tec-light-input"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
          />
        </div>

        {/* Simulated MFA Option for Privileged Administration */}
        {role === 'hod' && (
          <div style={{ marginBottom: '1rem' }}>
            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontSize: '0.8rem',
                color: '#475569',
                cursor: 'pointer',
              }}
            >
              <input
                type="checkbox"
                checked={requireMfa}
                onChange={(e) => setRequireMfa(e.target.checked)}
                style={{ accentColor: '#d97706' }}
              />
              <span>Enable Privileged Multi-Factor Authentication (MFA) check</span>
            </label>
            {requireMfa && (
              <div
                style={{
                  marginTop: '0.5rem',
                  padding: '0.75rem',
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                }}
              >
                <div style={{ fontSize: '0.75rem', color: '#64748b', marginBottom: '0.25rem' }}>
                  Enter 6-Digit Authenticator Code (Hint: 123456):
                </div>
                <input
                  type="text"
                  className="form-input tec-light-input"
                  placeholder="123456"
                  value={mfaCode}
                  onChange={(e) => setMfaCode(e.target.value)}
                  maxLength={6}
                />
              </div>
            )}
          </div>
        )}

        {/* Forgot Password Flow (PRD 4.1 Account Recovery) */}
        {showForgotNotice && (
          <div
            style={{
              background: '#fffbeb',
              border: '1px solid #fde68a',
              color: '#92400e',
              padding: '0.75rem',
              borderRadius: '8px',
              fontSize: '0.8rem',
              marginBottom: '1rem',
            }}
          >
            <strong>Account Recovery Workflow (PRD 4.1 &amp; 7.2):</strong>
            <p style={{ marginTop: '0.25rem', color: '#78350f', fontSize: '0.78rem' }}>
              Contact your designated Department HOD or College Examination Section with your original
              College ID card and verified mobile OTP to reset your login credentials.
            </p>
          </div>
        )}

        {/* Quick Demo Pre-fill helper */}
        <div
          style={{
            background: '#fcfcfd',
            padding: '0.65rem 0.85rem',
            borderRadius: '8px',
            border: '1px dashed #cbd5e1',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.5rem',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontSize: '0.75rem',
              color: '#64748b',
            }}
          >
            <Sparkles size={14} style={{ color: '#d97706' }} />
            <span>Need test credentials?</span>
          </div>
          <button
            type="button"
            onClick={() => applyDemoCredentials(role, hodBranch)}
            className="tec-light-demo-btn"
          >
            Auto-fill Demo
          </button>
        </div>
      </div>

      {/* Footer Actions */}
      <div
        className="modal-footer"
        style={{
          background: '#f8fafc',
          borderTop: '1px solid #e2e8f0',
          padding: '1rem 1.5rem',
        }}
      >
        {onCancel && (
          <button type="button" onClick={onCancel} className="tec-light-secondary-btn">
            {cancelLabel}
          </button>
        )}
        <button type="submit" className="tec-gold-submit-btn">
          <LogIn size={16} />
          <span>Authenticate &amp; Access Portal</span>
        </button>
      </div>

      <style>{`
        .tec-light-input {
          border: 1px solid #cbd5e1 !important;
          background: #ffffff !important;
          color: #0f172a !important;
          border-radius: 8px !important;
          font-size: max(16px, 0.92rem) !important;
          min-height: 44px;
          transition: border-color 0.15s ease, box-shadow 0.15s ease;
        }
        .tec-light-input:focus {
          outline: none !important;
          border-color: #d97706 !important;
          box-shadow: 0 0 0 3px rgba(245, 158, 11, 0.18) !important;
        }
        .tec-light-demo-btn {
          font-size: 0.74rem;
          font-weight: 700;
          padding: 0.28rem 0.7rem;
          border-radius: 6px;
          border: 1px solid #fcd34d;
          background: #fffbeb;
          color: #92400e;
          cursor: pointer;
          transition: background 0.15s ease, border-color 0.15s ease;
        }
        .tec-light-demo-btn:hover {
          background: #fef3c7;
          border-color: #f59e0b;
        }
        .tec-light-secondary-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.4rem;
          padding: 0.65rem 1.15rem;
          min-height: 44px;
          border-radius: 8px;
          border: 1px solid #cbd5e1;
          background: #ffffff;
          color: #334155;
          font-size: 0.85rem;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.15s ease, border-color 0.15s ease;
        }
        .tec-light-secondary-btn:hover {
          background: #f1f5f9;
          border-color: #94a3b8;
        }
        .tec-gold-submit-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.45rem;
          padding: 0.65rem 1.45rem;
          min-height: 44px;
          border-radius: 8px;
          border: 1.5px solid #0e2154;
          background: #0e2154;
          color: #ffffff;
          font-size: 0.86rem;
          font-weight: 700;
          cursor: pointer;
          box-shadow: 0 2px 6px rgba(14, 33, 84, 0.16);
          transition: background 0.15s ease, border-color 0.15s ease, transform 0.12s ease;
        }
        .tec-gold-submit-btn svg {
          color: #fbbf24;
        }
        .tec-gold-submit-btn:hover {
          background: #16327a;
          border-color: #d97706;
        }
        .tec-gold-submit-btn:active {
          transform: translateY(1px);
        }
        .tec-gold-submit-btn:focus-visible,
        .tec-light-secondary-btn:focus-visible,
        .tec-light-demo-btn:focus-visible {
          outline: 3px solid #f59e0b;
          outline-offset: 2px;
        }
      `}</style>
    </form>
  );
}
