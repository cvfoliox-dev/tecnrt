/**
 * Tirumala Engineering College (TEC) - API Service Client
 * Connects React Frontend to Spring Boot 3.3.x Backend (Port 8080)
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

export function getAuthToken() {
  return localStorage.getItem('tec_auth_token') || sessionStorage.getItem('tec_auth_token');
}

export function setAuthToken(token, persist = true) {
  if (token) {
    if (persist) {
      localStorage.setItem('tec_auth_token', token);
    } else {
      sessionStorage.setItem('tec_auth_token', token);
    }
  } else {
    localStorage.removeItem('tec_auth_token');
    sessionStorage.removeItem('tec_auth_token');
  }
}

export async function apiRequest(path, options = {}) {
  const url = `${API_BASE_URL}${path}`;
  const token = getAuthToken();

  const headers = {
    'Accept': 'application/json',
    ...(options.headers || {})
  };

  if (!(options.body instanceof FormData) && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const config = {
    ...options,
    headers
  };

  const response = await fetch(url, config);
  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const errorMsg = data?.message || data?.errors?.join(', ') || `Request failed with status ${response.status}`;
    const error = new Error(errorMsg);
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data;
}

// Authentication API
export const authApi = {
  login: (username, password) => 
    apiRequest('/api/v1/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password })
    }),

  changePassword: (oldPassword, newPassword) =>
    apiRequest('/api/v1/auth/change-password', {
      method: 'POST',
      body: JSON.stringify({ oldPassword, newPassword })
    })
};

// Student Portal API
export const studentApi = {
  getDashboard: () => apiRequest('/api/v1/student/dashboard'),
  getProfile: () => apiRequest('/api/v1/student/profile'),
  updateProfile: (profileData) => 
    apiRequest('/api/v1/student/profile', {
      method: 'PUT',
      body: JSON.stringify(profileData)
    }),
  getAttendance: () => apiRequest('/api/v1/student/attendance'),
  getExams: () => apiRequest('/api/v1/student/exams'),
  getFees: () => apiRequest('/api/v1/student/fees'),
  getNotifications: () => apiRequest('/api/v1/student/notifications')
};

// HOD Administration API
export const hodApi = {
  getOverview: () => apiRequest('/api/v1/hod/overview'),
  getSections: () => apiRequest('/api/v1/hod/sections'),
  createSection: (sectionData) => 
    apiRequest('/api/v1/hod/sections', {
      method: 'POST',
      body: JSON.stringify(sectionData)
    }),
  getStudents: (year, section) => {
    const params = new URLSearchParams();
    if (year) params.append('year', year);
    if (section) params.append('section', section);
    const query = params.toString() ? `?${params.toString()}` : '';
    return apiRequest(`/api/v1/hod/students${query}`);
  },
  createStudent: (studentData) =>
    apiRequest('/api/v1/hod/students', {
      method: 'POST',
      body: JSON.stringify(studentData)
    }),
  batchProvision: (rollNumbers) =>
    apiRequest('/api/v1/hod/students/provision/batch', {
      method: 'POST',
      body: JSON.stringify({ rollNumbers })
    }),
  importStudentsCsv: (formData) =>
    apiRequest('/api/v1/hod/students/import-csv', {
      method: 'POST',
      body: formData
    }),
  validateAttendance: (formData) =>
    apiRequest('/api/v1/hod/attendance/validate', {
      method: 'POST',
      body: formData
    }),
  publishAttendance: (formData) =>
    apiRequest('/api/v1/hod/attendance/publish', {
      method: 'POST',
      body: formData
    }),
  getSubjects: (semester, regulation) => {
    const params = new URLSearchParams();
    if (semester) params.append('semester', semester);
    if (regulation) params.append('regulation', regulation);
    const query = params.toString() ? `?${params.toString()}` : '';
    return apiRequest(`/api/v1/hod/subjects${query}`);
  },
  saveSubject: (subjectData) =>
    apiRequest('/api/v1/hod/subjects', {
      method: 'POST',
      body: JSON.stringify(subjectData)
    }),
  getFaculty: () => apiRequest('/api/v1/hod/faculty'),
  getStatutoryReport: (academicYear, semester) => {
    const params = new URLSearchParams();
    if (academicYear) params.append('academicYear', academicYear);
    if (semester) params.append('semester', semester);
    const query = params.toString() ? `?${params.toString()}` : '';
    return apiRequest(`/api/v1/hod/reports/statutory${query}`);
  },
  overrideDetention: (overrideData) =>
    apiRequest('/api/v1/hod/reports/statutory/override', {
      method: 'POST',
      body: JSON.stringify(overrideData)
    })
};

// Admin Portal API
export const adminApi = {
  getOverview: () => apiRequest('/api/v1/admin/overview'),
  getAuditLogs: () => apiRequest('/api/v1/admin/audit-logs'),
  createHod: (hodData) =>
    apiRequest('/api/v1/admin/hod', {
      method: 'POST',
      body: JSON.stringify(hodData)
    }),
  resetPassword: (username, newPassword) =>
    apiRequest('/api/v1/admin/reset-password', {
      method: 'POST',
      body: JSON.stringify({ username, newPassword })
    })
};

export default {
  auth: authApi,
  student: studentApi,
  hod: hodApi,
  admin: adminApi,
  getAuthToken,
  setAuthToken
};

