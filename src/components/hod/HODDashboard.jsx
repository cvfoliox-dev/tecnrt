import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import PortalHeader from '../common/PortalHeader';
import HODOverview from './HODOverview';
import HODFacultyManagement from './HODFacultyManagement';
import HODStudentsAndClasses from './HODStudentsAndClasses';
import HODStudentRecords from './HODStudentRecords';
import HODAttendanceUpload from './HODAttendanceUpload';
import HODMonthlyReports from './HODMonthlyReports';
import HODSettings from './HODSettings';
import { 
  Building2, 
  Users, 
  GraduationCap, 
  Settings,
  FileSpreadsheet,
  FileText,
  UserCheck
} from 'lucide-react';

export default function HODDashboard() {
  const { activeTab, setActiveTab } = useAuth();

  const navItems = [
    { id: 'department-overview', label: 'Department Overview', icon: Building2 },
    { id: 'student-records', label: 'Student Records', icon: UserCheck },
    { id: 'students-classes', label: 'Section & Student Roster', icon: GraduationCap },
    { id: 'attendance-upload', label: 'Attendance Upload & Publish', icon: FileSpreadsheet },
    { id: 'faculty-management', label: 'Faculty Directory & Workload', icon: Users },
    { id: 'monthly-reports', label: 'Monthly Reports', icon: FileText },
    { id: 'settings', label: 'Account Settings', icon: Settings },
  ];

  return (
    <div className="tec-portal-shell" style={{ background: 'var(--color-bg-main)', display: 'flex', flexDirection: 'column' }}>
      <PortalHeader />

      <div className="container-wide tec-portal-body" style={{ padding: 'clamp(0.85rem, 2.5vw, 1.5rem)', flex: 1, display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
        
        {/* Left Sidebar Navigation */}
        <aside style={{ width: '270px', background: '#ffffff', borderRadius: '16px', border: '1px solid #e2e8f0', padding: '0.75rem', flexShrink: 0, position: 'sticky', top: '96px', alignSelf: 'start' }} className="portal-sidebar">
          <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', color: '#94a3b8', letterSpacing: '0.05em', padding: '0.5rem 0.75rem 0.25rem' }}>
            HOD Administration
          </div>

          <div className="portal-sidebar-nav" style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', marginTop: '0.25rem' }}>
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.7rem',
                    padding: '0.68rem 0.85rem',
                    minHeight: '42px',
                    borderRadius: '8px',
                    fontSize: '0.84rem',
                    fontWeight: isActive ? 700 : 500,
                    background: isActive ? '#f3e8ff' : 'transparent',
                    color: isActive ? '#6b21a8' : '#475569',
                    border: 'none',
                    textAlign: 'left',
                    width: '100%',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease'
                  }}
                >
                  <Icon size={17} style={{ color: isActive ? '#6b21a8' : '#64748b', flexShrink: 0 }} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Main Dashboard Content Area */}
        <main style={{ flex: 1, minWidth: 0 }}>
          {activeTab === 'department-overview' && <HODOverview />}
          {activeTab === 'student-records' && <HODStudentRecords />}
          {activeTab === 'students-classes' && <HODStudentsAndClasses />}
          {activeTab === 'attendance-upload' && <HODAttendanceUpload />}
          {activeTab === 'faculty-management' && <HODFacultyManagement />}
          {activeTab === 'monthly-reports' && <HODMonthlyReports />}
          {activeTab === 'settings' && <HODSettings />}
        </main>
      </div>

      <style>{`
        .tec-portal-shell {
          min-height: 100vh;
          min-height: 100svh;
        }
        @media (max-width: 900px) {
          .portal-sidebar { width: 100% !important; position: static !important; }
          .tec-portal-body { flex-direction: column !important; }
          .tec-portal-body > main { width: 100% !important; max-width: 100% !important; min-width: 0 !important; }
          .portal-sidebar-nav { flex-direction: row !important; flex-wrap: nowrap !important; overflow-x: auto !important; gap: 0.45rem !important; padding-bottom: 0.25rem; }
          .portal-sidebar-nav button { width: auto !important; white-space: nowrap !important; flex-shrink: 0 !important; border: 1px solid #e2e8f0 !important; }
        }
      `}</style>
    </div>
  );
}
