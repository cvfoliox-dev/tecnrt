export const DEPARTMENT_LIST = [
  {
    code: 'cse',
    shortName: 'CSE',
    name: 'Computer Science & Engineering',
    degrees: 'B.Tech (CSE) & M.Tech (CSE)',
    established: 2008,
    intake: 600,
    hodName: 'Dr. Kuppani Sathish',
    hodQual: 'B.Tech, M.Tech, Ph.D, MIE, Sr.IEEE',
    hodImage: '/college_assets/departments/cse/about_department/sathish.png',
    sectionsCount: 30,
  },
  {
    code: 'ece',
    shortName: 'ECE',
    name: 'Electronics & Communication Engineering',
    degrees: 'B.Tech (ECE) & M.Tech (DECS)',
    established: 2008,
    intake: 180,
    hodName: 'Dr. Jagadeesh Thati',
    hodQual: 'B.Tech, M.Tech (JNTUH & BTH Sweden), Ph.D (NIT Rourkela)',
    hodImage: '/college_assets/departments/ece/about_department/jagadeesh.jpg',
    hodImgPos: '42% 28%',
    sectionsCount: 32,
  },
  {
    code: 'aiml',
    shortName: 'AIML',
    name: 'CSE (Artificial Intelligence & Machine Learning)',
    degrees: 'B.Tech (CSE-AIML)',
    established: 2020,
    intake: 300,
    hodName: 'Dr. M. Aparna',
    hodQual: 'B.Tech, M.Tech, Ph.D',
    hodImage: '/college_assets/departments/aiml/about_department/AIML_HOD.jpg',
    sectionsCount: 30,
  },
  {
    code: 'eee',
    shortName: 'EEE',
    name: 'Electrical & Electronics Engineering',
    degrees: 'B.Tech (EEE)',
    established: 2008,
    intake: 30,
    hodName: 'Dr. M. Manoj Kumar',
    hodQual: 'B.Tech, M.Tech, Ph.D',
    hodImage: '/college_assets/departments/eee/about_department/eeehod.jpg',
    sectionsCount: 22,
  },
  {
    code: 'mech',
    shortName: 'MECH',
    name: 'Mechanical Engineering',
    degrees: 'B.Tech (Mechanical Engineering)',
    established: 2010,
    intake: 30,
    hodName: 'Dr. S. Rama Rao',
    hodQual: 'B.Tech, M.Tech, Ph.D',
    hodImage: '/college_assets/departments/mech/about_department/mech_hod.jpg',
    sectionsCount: 18,
  },
  {
    code: 'civil',
    shortName: 'CIVIL',
    name: 'Civil Engineering',
    degrees: 'B.Tech (Civil Engineering)',
    established: 2011,
    intake: 30,
    hodName: 'Mr. K. Midhun Kumar',
    hodQual: 'M.Tech (NIT Surathkal)',
    hodImage: '/college_assets/departments/civil/about_department/hod.jpeg',
    hodImgPos: '54% 18%',
    sectionsCount: 23,
  },
  {
    code: 'it',
    shortName: 'IT',
    name: 'Information Technology',
    degrees: 'B.Tech (Information Technology)',
    established: 2008,
    intake: 120,
    hodName: 'Dr. Jajam NagaRaju',
    hodQual: 'B.Tech, M.Tech, Ph.D',
    hodImage: '/college_assets/departments/it/about_department/Nagaraju.jpg',
    sectionsCount: 23,
  },
  {
    code: 'ash',
    shortName: 'AS&H',
    name: 'Applied Science & Humanities',
    degrees: 'Foundation Courses for All B.Tech Branches',
    established: 2008,
    intake: 'Common to All B.Tech Branches',
    hodName: 'Mr. M. V. Vijaya Kumar',
    hodQual: 'M.Sc, M.Phil',
    hodImage: '/college_assets/departments/ash/about_department/vijay.JPG',
    sectionsCount: 10,
  },
];

const deptCache = new Map();

export async function loadDepartmentData(rawCode) {
  const code = (rawCode || 'cse').toLowerCase();
  const normalized = DEPARTMENT_LIST.some((d) => d.code === code) ? code : 'cse';

  if (deptCache.has(normalized)) {
    return deptCache.get(normalized);
  }

  let mod;
  switch (normalized) {
    case 'ece':
      mod = await import('./ece.json');
      break;
    case 'aiml':
      mod = await import('./aiml.json');
      break;
    case 'eee':
      mod = await import('./eee.json');
      break;
    case 'mech':
      mod = await import('./mech.json');
      break;
    case 'civil':
      mod = await import('./civil.json');
      break;
    case 'it':
      mod = await import('./it.json');
      break;
    case 'ash':
      mod = await import('./ash.json');
      break;
    case 'cse':
    default:
      mod = await import('./cse.json');
      break;
  }

  const data = mod.default || mod;
  deptCache.set(normalized, data);
  return data;
}
