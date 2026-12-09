import React from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { COLLEGE_INFO } from '../data/mockData';
import PortalAuthForm from '../components/public/PortalAuthForm';
import {
  ArrowLeft,
  Building2,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Info,
  Lock,
  ShieldCheck,
  Users,
} from 'lucide-react';

const CURRENT_YEAR = new Date().getFullYear();

const TEC_INSTITUTIONAL_ROLES = [
  {
    id: 'faculty',
    title: 'Faculty Login',
    badge: 'Academic & Teaching',
    shortDesc: 'Course schedules, instructional resources, mentoring, and internal marks.',
    description:
      'Dedicated institutional workspace for teaching faculty to manage assigned subjects, instructional materials, student mentoring records, and internal assessments.',
    modules: [
      'Assigned Course Schedules & Lesson Plans',
      'Subject Attendance & Student Mentoring',
      'Internal Assessment & Continuous Evaluation',
    ],
    icon: Users,
  },
  {
    id: 'hod',
    title: 'HOD Login',
    badge: 'Department Administration',
    shortDesc: 'Branch sections, attendance uploads, and faculty workload oversight.',
    description:
      'Department-level administrative console for Heads of Department to oversee student rosters, attendance sheets, faculty allocations, and branch academic reports.',
    modules: [],
    icon: Building2,
  },
  {
    id: 'coe',
    title: 'Controller of Examinations Login',
    badge: 'Examination Cell',
    shortDesc: 'Exam timetables, hall tickets, evaluation, and result publishing.',
    description:
      'Examination branch governance portal for managing autonomous timetables, student hall tickets, centralized evaluation workflows, and official result publications.',
    modules: [
      'Autonomous Examination Notifications & Timetables',
      'Hall Ticket Generation & Seating Management',
      'Evaluation Processing & Semester Result Publishing',
    ],
    icon: ClipboardCheck,
  },
  {
    id: 'principal',
    title: 'Principal Login',
    badge: 'Executive Governance',
    shortDesc: 'Institution-wide academic monitoring, approvals, and analytics.',
    description:
      'Executive administration portal for institutional oversight across all engineering departments, academic quality reviews, statutory compliance, and official approvals.',
    modules: [
      'Cross-Department Academic & Attendance Oversight',
      'Institutional Approvals & Governance Reviews',
      'IQAC, Accreditation & Performance Analytics',
    ],
    icon: ShieldCheck,
  },
];

export default function TecLoginPage() {
  const { roleId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const returnPath =
    typeof location.state?.from === 'string' && !location.state.from.startsWith('/tec-login')
      ? location.state.from
      : '/';

  const selectedRole = TEC_INSTITUTIONAL_ROLES.find((r) => r.id === roleId) || null;
  const ActiveIcon = selectedRole ? selectedRole.icon : ShieldCheck;

  const handleSelectRole = (nextRoleId) => {
    if (!nextRoleId) {
      navigate('/tec-login', { state: { from: returnPath } });
      return;
    }
    navigate(`/tec-login/${nextRoleId}`, { state: { from: returnPath } });
  };

  return (
    <div
      className={`tec-fullpage-portal ${selectedRole ? 'has-selected-role' : ''}`}
      style={{
        position: 'relative',
        width: '100%',
        backgroundColor: '#f1f5f9',
        backgroundImage: "url('/campus_panorama.png')",
        backgroundSize: 'cover',
        backgroundPosition: 'center center',
        backgroundRepeat: 'no-repeat',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 'clamp(0.85rem, 2.5vw, 1.75rem)',
        paddingBottom: 'calc(clamp(0.85rem, 2.5vw, 1.75rem) + env(safe-area-inset-bottom))',
        boxSizing: 'border-box',
        overflowX: 'clip',
      }}
    >
      {/* Light Translucent Overlay — Keeps Campus Backdrop Bright & Readable */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          background:
            'linear-gradient(140deg, rgba(248, 250, 252, 0.86) 0%, rgba(241, 245, 249, 0.78) 50%, rgba(248, 250, 252, 0.88) 100%)',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />

      {/* Top Portal Utility Bar */}
      <header
        className="tec-portal-topbar"
        style={{
          position: 'relative',
          zIndex: 2,
          width: '100%',
          maxWidth: '1180px',
          margin: '0 auto 1rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
          flexWrap: 'wrap',
        }}
      >
        <Link
          to={returnPath}
          className="tec-back-website-btn"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            padding: '0.52rem 1rem',
            borderRadius: '8px',
            background: '#ffffff',
            border: '1px solid #cbd5e1',
            color: '#0f172a',
            textDecoration: 'none',
            fontSize: '0.84rem',
            fontWeight: 700,
            boxShadow: '0 2px 6px rgba(15, 23, 42, 0.06)',
          }}
        >
          <ArrowLeft size={16} style={{ color: '#b45309' }} />
          <span>Back to Website</span>
        </Link>

        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            padding: '0.42rem 0.9rem',
            borderRadius: '999px',
            background: '#ffffff',
            border: '1px solid #fde68a',
            color: '#92400e',
            fontSize: '0.74rem',
            fontWeight: 700,
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
            boxShadow: '0 2px 6px rgba(15, 23, 42, 0.05)',
          }}
        >
          <Lock size={13} style={{ color: '#d97706' }} />
          <span>EAPCET: {COLLEGE_INFO.eamcetCode} • Autonomous Institutional Portal</span>
        </div>
      </header>

      {/* Main Light-Themed Split-Screen Shell */}
      <main
        id="main-content"
        className="tec-split-shell"
        style={{
          position: 'relative',
          zIndex: 2,
          width: '100%',
          maxWidth: '1180px',
          margin: 'auto',
          display: 'grid',
          borderRadius: '18px',
          overflow: 'hidden',
          border: '1px solid #e2e8f0',
          boxShadow: '0 16px 40px rgba(15, 23, 42, 0.10)',
          background: '#ffffff',
        }}
      >
        {/* LEFT PANEL — One Large Role Selection Panel */}
        <aside
          aria-label="TEC Institutional Role Navigation"
          className="tec-split-sidebar"
          style={{
            background: '#fcfcfd',
            borderRight: '1px solid #e2e8f0',
            padding: 'clamp(1.35rem, 2.5vw, 1.9rem)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '1.25rem',
          }}
        >
          <div>
            {/* College Branding Header */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.9rem',
                paddingBottom: '1.2rem',
                marginBottom: '1.2rem',
                borderBottom: '1px solid #e2e8f0',
              }}
            >
              <img
                src="/college_assets/tec_crest_transparent.png"
                alt="Tirumala Engineering College Logo"
                style={{
                  width: '54px',
                  height: '54px',
                  objectFit: 'contain',
                  objectPosition: 'center',
                  background: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '12px',
                  padding: '5px',
                  flexShrink: 0,
                  display: 'block',
                }}
              />
              <div style={{ minWidth: 0 }}>
                <h1
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.05rem',
                    fontWeight: 900,
                    color: '#0f172a',
                    margin: 0,
                    lineHeight: 1.25,
                  }}
                >
                  Tirumala Engineering College
                </h1>
                <div
                  style={{
                    fontSize: '0.74rem',
                    fontWeight: 800,
                    color: '#b45309',
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    marginTop: '0.2rem',
                  }}
                >
                  Institutional Login Portal
                </div>
              </div>
            </div>

            <div
              style={{
                fontSize: '0.72rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.07em',
                color: '#64748b',
                marginBottom: '0.75rem',
              }}
            >
              Select Official Role
            </div>

            {/* Vertical 4-Role Navigation List (Appears ONLY on Left Side) */}
            <nav aria-label="Institutional Login Roles" className="tec-role-nav-list">
              {TEC_INSTITUTIONAL_ROLES.map((role) => {
                const Icon = role.icon;
                const isSelected = selectedRole?.id === role.id;

                return (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => handleSelectRole(role.id)}
                    aria-current={isSelected ? 'page' : undefined}
                    className={`tec-sidebar-role-btn ${isSelected ? 'active' : ''}`}
                  >
                    <div
                      className="tec-sidebar-role-icon"
                      style={{
                        background: isSelected ? '#fef3c7' : '#f1f5f9',
                        color: isSelected ? '#b45309' : '#334155',
                        border: isSelected ? '1px solid #f59e0b' : '1px solid #e2e8f0',
                      }}
                    >
                      <Icon size={18} />
                    </div>
                    <div style={{ minWidth: 0, flex: 1, textAlign: 'left' }}>
                      <div
                        style={{
                          fontFamily: 'var(--font-heading)',
                          fontSize: '0.92rem',
                          fontWeight: 800,
                          color: '#0f172a',
                          lineHeight: 1.25,
                        }}
                      >
                        {role.title}
                      </div>
                      <div
                        className="tec-sidebar-role-desc"
                        style={{
                          fontSize: '0.76rem',
                          color: isSelected ? '#78350f' : '#64748b',
                          marginTop: '0.22rem',
                          lineHeight: 1.38,
                        }}
                      >
                        {role.shortDesc}
                      </div>
                    </div>
                    <ChevronRight
                      size={16}
                      style={{
                        color: isSelected ? '#d97706' : '#94a3b8',
                        flexShrink: 0,
                      }}
                    />
                  </button>
                );
              })}
            </nav>
          </div>

          <div
            className="tec-sidebar-footer-note"
            style={{
              paddingTop: '1rem',
              borderTop: '1px solid #e2e8f0',
              fontSize: '0.76rem',
              color: '#64748b',
              lineHeight: 1.5,
            }}
          >
            Looking for Student access? Return to the website header and use the dedicated{' '}
            <strong style={{ color: '#0f172a' }}>Student Login</strong> button.
          </div>
        </aside>

        {/* RIGHT PANEL — Dynamic TEC Welcome / Role-Specific Panel */}
        <section
          aria-live="polite"
          aria-label="Role Login Panel"
          className="tec-split-content"
          style={{
            background: '#ffffff',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            minWidth: 0,
          }}
        >
          {!selectedRole ? (
            /* Default Welcome State — Branded TEC Presentation (No Duplicated Role Cards) */
            <div
              style={{
                padding: 'clamp(2rem, 4vw, 3.25rem)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                height: '100%',
              }}
            >
              <div
                style={{
                  width: '108px',
                  height: '108px',
                  borderRadius: '24px',
                  background: 'radial-gradient(circle at center, #ffffff 0%, #fffbeb 100%)',
                  border: '1.5px solid #fde68a',
                  boxShadow: '0 8px 24px rgba(180, 83, 9, 0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '10px',
                  marginBottom: '1.35rem',
                }}
              >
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
              </div>

              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  padding: '0.3rem 0.85rem',
                  borderRadius: '999px',
                  background: '#fffbeb',
                  border: '1px solid #fde68a',
                  color: '#b45309',
                  fontSize: '0.73rem',
                  fontWeight: 800,
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                  marginBottom: '0.95rem',
                }}
              >
                <ShieldCheck size={14} />
                <span>Tirumala Engineering College • Institutional Access</span>
              </div>

              <h2
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(1.55rem, 2.8vw, 2.15rem)',
                  fontWeight: 900,
                  color: '#0f172a',
                  margin: '0 0 0.6rem',
                  lineHeight: 1.2,
                  maxWidth: '520px',
                }}
              >
                Welcome to Tirumala Engineering College
              </h2>

              <p
                style={{
                  margin: '0 0 1.75rem',
                  fontSize: '1rem',
                  color: '#475569',
                  fontWeight: 500,
                  lineHeight: 1.6,
                  maxWidth: '480px',
                }}
              >
                Your institutional access portal. Select your role to continue securely.
              </p>

              {/* Subtle TEC-Branded Institutional Highlights Strip */}
              <div
                style={{
                  width: '100%',
                  maxWidth: '540px',
                  borderTop: '2px solid #fef3c7',
                  paddingTop: '1.35rem',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                  gap: '0.75rem',
                  textAlign: 'left',
                }}
              >
                {[
                  {
                    title: 'Role-Based Entry',
                    detail: 'Separate portals for Faculty, HOD, COE, and Principal.',
                  },
                  {
                    title: 'Academic Governance',
                    detail: 'Centralized oversight for departments and examinations.',
                  },
                  {
                    title: 'Autonomous Standard',
                    detail: `Affiliated to JNTUK • EAPCET Code: ${COLLEGE_INFO.eamcetCode}.`,
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    style={{
                      background: '#f8fafc',
                      border: '1px solid #e2e8f0',
                      borderRadius: '10px',
                      padding: '0.8rem 0.9rem',
                    }}
                  >
                    <div
                      style={{
                        fontSize: '0.78rem',
                        fontWeight: 800,
                        color: '#0f172a',
                        marginBottom: '0.2rem',
                      }}
                    >
                      {item.title}
                    </div>
                    <div style={{ fontSize: '0.73rem', color: '#64748b', lineHeight: 1.4 }}>
                      {item.detail}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : selectedRole.id === 'hod' ? (
            /* Restored Original HOD Login Form in Matching Light Theme */
            <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div
                style={{
                  background: '#ffffff',
                  color: '#0f172a',
                  borderBottom: '1px solid #e2e8f0',
                  borderTop: '4px solid #f59e0b',
                  padding: '1.25rem 1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                  flexWrap: 'wrap',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                  <div
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '10px',
                      background: '#fffbeb',
                      border: '1px solid #fde68a',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Building2 size={21} style={{ color: '#b45309' }} />
                  </div>
                  <div>
                    <h2
                      id="tec-role-panel-heading"
                      style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.2rem',
                        fontWeight: 800,
                        color: '#0f172a',
                        margin: 0,
                      }}
                    >
                      HOD Portal Authentication
                    </h2>
                    <div
                      style={{
                        fontSize: '0.76rem',
                        fontWeight: 700,
                        color: '#b45309',
                        marginTop: '0.15rem',
                      }}
                    >
                      Department Administration Access (EAPCET: {COLLEGE_INFO.eamcetCode})
                    </div>
                  </div>
                </div>
                <span
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    padding: '0.26rem 0.7rem',
                    borderRadius: '999px',
                    background: '#fffbeb',
                    border: '1px solid #fde68a',
                    color: '#92400e',
                  }}
                >
                  {selectedRole.badge}
                </span>
              </div>

              <div style={{ flex: 1 }}>
                <PortalAuthForm
                  role="hod"
                  onCancel={() => handleSelectRole(null)}
                  cancelLabel="Back to Welcome"
                />
              </div>
            </div>
          ) : (
            /* Integration-Ready Light Panels for Faculty, Controller of Examinations & Principal */
            <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div
                style={{
                  background: '#ffffff',
                  color: '#0f172a',
                  borderBottom: '1px solid #e2e8f0',
                  borderTop: '4px solid #f59e0b',
                  padding: '1.25rem 1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                  flexWrap: 'wrap',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                  <div
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '10px',
                      background: '#fffbeb',
                      border: '1px solid #fde68a',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <ActiveIcon size={21} style={{ color: '#b45309' }} />
                  </div>
                  <div>
                    <h2
                      id="tec-role-panel-heading"
                      style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.2rem',
                        fontWeight: 800,
                        color: '#0f172a',
                        margin: 0,
                      }}
                    >
                      {selectedRole.title}
                    </h2>
                    <div
                      style={{
                        fontSize: '0.76rem',
                        fontWeight: 700,
                        color: '#b45309',
                        marginTop: '0.15rem',
                      }}
                    >
                      {selectedRole.badge} (EAPCET: {COLLEGE_INFO.eamcetCode})
                    </div>
                  </div>
                </div>
                <span
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    padding: '0.26rem 0.7rem',
                    borderRadius: '999px',
                    background: '#fffbeb',
                    border: '1px solid #fde68a',
                    color: '#92400e',
                  }}
                >
                  {selectedRole.badge}
                </span>
              </div>

              <div
                style={{
                  padding: 'clamp(1.35rem, 3vw, 2rem)',
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '1.25rem',
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.85rem',
                      paddingBottom: '1rem',
                      marginBottom: '1.15rem',
                      borderBottom: '1px solid #e2e8f0',
                    }}
                  >
                    <img
                      src="/college_assets/tec_crest_transparent.png"
                      alt="Tirumala Engineering College Crest"
                      style={{
                        width: '44px',
                        height: '44px',
                        objectFit: 'contain',
                        objectPosition: 'center',
                        flexShrink: 0,
                        display: 'block',
                      }}
                    />
                    <div>
                      <div style={{ fontWeight: 800, color: '#0f172a', fontSize: '0.96rem' }}>
                        Tirumala Engineering College • {selectedRole.badge}
                      </div>
                      <p
                        style={{
                          margin: '0.2rem 0 0',
                          fontSize: '0.84rem',
                          color: '#475569',
                          lineHeight: 1.5,
                        }}
                      >
                        {selectedRole.description}
                      </p>
                    </div>
                  </div>

                  {/* Role Access Scope Modules */}
                  <div style={{ marginBottom: '1.25rem' }}>
                    <div
                      style={{
                        fontSize: '0.75rem',
                        fontWeight: 800,
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        color: '#475569',
                        marginBottom: '0.6rem',
                      }}
                    >
                      Portal Workspace Scope
                    </div>
                    <div style={{ display: 'grid', gap: '0.55rem' }}>
                      {selectedRole.modules.map((mod) => (
                        <div
                          key={mod}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.6rem',
                            padding: '0.68rem 0.9rem',
                            borderRadius: '8px',
                            background: '#f8fafc',
                            border: '1px solid #e2e8f0',
                            fontSize: '0.84rem',
                            fontWeight: 600,
                            color: '#0f172a',
                          }}
                        >
                          <CheckCircle2 size={16} style={{ color: '#d97706', flexShrink: 0 }} />
                          <span>{mod}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Integration Status Box */}
                  <div
                    role="status"
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.7rem',
                      background: '#fffbeb',
                      border: '1px solid #fde68a',
                      borderLeft: '4px solid #f59e0b',
                      borderRadius: '10px',
                      padding: '1rem 1.1rem',
                      color: '#334155',
                      fontSize: '0.85rem',
                      lineHeight: 1.55,
                    }}
                  >
                    <Info size={18} style={{ color: '#b45309', flexShrink: 0, marginTop: '2px' }} />
                    <div>
                      <div style={{ fontWeight: 800, color: '#0f172a', marginBottom: '0.2rem' }}>
                        {selectedRole.title} Entry Ready for Authentication Integration
                      </div>
                      <span>
                        This institutional portal interface for{' '}
                        <strong>{selectedRole.title}</strong> is active and ready to connect with
                        the official credential authentication service in the upcoming backend
                        integration step.
                      </span>
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    paddingTop: '1rem',
                    borderTop: '1px solid #e2e8f0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.75rem',
                    flexWrap: 'wrap',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => handleSelectRole(null)}
                    className="tec-light-portal-btn-outline"
                  >
                    <ArrowLeft size={15} />
                    <span>Back to Welcome</span>
                  </button>

                  <Link
                    to={returnPath}
                    className="tec-light-portal-btn-gold"
                    style={{ textDecoration: 'none' }}
                  >
                    Back to Website
                  </Link>
                </div>
              </div>
            </div>
          )}
        </section>
      </main>

      <footer
        style={{
          position: 'relative',
          zIndex: 2,
          textAlign: 'center',
          color: '#334155',
          fontSize: '0.76rem',
          fontWeight: 600,
          marginTop: '1rem',
        }}
      >
        © {CURRENT_YEAR} Tirumala Engineering College (Autonomous), Jonnalagadda, Narasaraopet
      </footer>

      <style>{`
        .tec-fullpage-portal {
          min-height: 100vh;
          min-height: 100svh;
        }
        .tec-split-shell {
          grid-template-columns: 400px minmax(0, 1fr);
        }
        .tec-role-nav-list {
          display: flex;
          flex-direction: column;
          gap: 0.7rem;
        }
        .tec-sidebar-role-btn {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 0.85rem;
          padding: 0.92rem 1rem;
          border-radius: 12px;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          cursor: pointer;
          transition: background 0.16s ease, border-color 0.16s ease, transform 0.16s ease;
        }
        .tec-sidebar-role-btn:hover {
          background: #f8fafc;
          border-color: #fcd34d;
          transform: translateX(2px);
        }
        .tec-sidebar-role-btn.active {
          background: #fffbeb;
          border: 1.5px solid #f59e0b;
          box-shadow: 0 4px 12px rgba(245, 158, 11, 0.12);
        }
        .tec-sidebar-role-icon {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .tec-back-website-btn:hover {
          background: #f8fafc !important;
          border-color: #f59e0b !important;
        }
        .tec-light-portal-btn-outline {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.6rem 1.1rem;
          border-radius: 8px;
          border: 1px solid #cbd5e1;
          background: #ffffff;
          color: #334155;
          font-size: 0.85rem;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.15s ease, border-color 0.15s ease;
        }
        .tec-light-portal-btn-outline:hover {
          background: #f1f5f9;
          border-color: #94a3b8;
        }
        .tec-light-portal-btn-gold {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0.62rem 1.3rem;
          border-radius: 8px;
          border: 1px solid #d97706;
          background: #f59e0b;
          color: #0f172a;
          font-size: 0.85rem;
          font-weight: 800;
          cursor: pointer;
          transition: background 0.15s ease;
        }
        .tec-light-portal-btn-gold:hover {
          background: #fbbf24;
        }
        .tec-sidebar-role-btn:focus-visible,
        .tec-back-website-btn:focus-visible,
        .tec-light-portal-btn-outline:focus-visible,
        .tec-light-portal-btn-gold:focus-visible {
          outline: 3px solid #f59e0b;
          outline-offset: 2px;
        }

        @media (max-width: 900px) {
          .tec-split-shell {
            grid-template-columns: minmax(0, 1fr);
          }
          .tec-split-sidebar {
            border-right: none !important;
            border-bottom: 1px solid #e2e8f0;
          }
          .tec-role-nav-list {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 0.6rem;
          }
          .tec-sidebar-role-desc,
          .tec-sidebar-footer-note {
            display: none;
          }
        }
        @media (max-width: 768px) {
          .tec-fullpage-portal.has-selected-role .tec-split-sidebar {
            display: none !important;
          }
          .tec-fullpage-portal:not(.has-selected-role) .tec-split-content {
            display: none !important;
          }
          .tec-sidebar-role-desc,
          .tec-sidebar-footer-note {
            display: block !important;
          }
        }
        @media (max-width: 560px) {
          .tec-role-nav-list {
            grid-template-columns: minmax(0, 1fr);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .tec-sidebar-role-btn {
            transition: none !important;
            transform: none !important;
          }
        }
      `}</style>
    </div>
  );
}
