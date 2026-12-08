const STORAGE_KEY = 'star_attendance_phase1_db';

export const DEFAULT_DB = {
  admin: {
    username: 'admin',
    password: 'admin1234', // Prototype-only local credential (min 8 chars)
    name: 'System Administrator',
  },
  organization: {
    companyName: 'STAR ASSOCIATED GROUP OF COMPANIES',
    appName: 'STAR ATTENDANCE',
  },
  office: {
    latitude: 10.6609,
    longitude: 77.0048,
    radius: 50,
    maxAccuracy: 10,
  },
  rules: {
    startTime: '09:30',
    endTime: '18:00',
    lateThresholdMinutes: 15,
    earlyDepartureMinutes: 15,
    minWorkingHours: 8,
    workingDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    weeklyHolidays: ['Sun'],
  },
  employees: [
    {
      id: 'EMP001',
      name: 'Sample Staff',
      mobile: '9876543210',
      email: 'staff@starassociated.com',
      department: 'Operations',
      designation: 'Executive',
      joiningDate: '2026-01-01',
      password: '1234', // Prototype-only local credential (min 4 chars)
      active: true,
      photo: '',
    },
  ],
  attendance: [],
};

export function loadDB() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_DB));
      return structuredClone(DEFAULT_DB);
    }
    return JSON.parse(raw);
  } catch {
    return structuredClone(DEFAULT_DB);
  }
}

export function saveDB(db) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

export function resetDB() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_DB));
  return structuredClone(DEFAULT_DB);
}

export function getTodayDateStr() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function calculateHours(checkInIso, checkOutIso) {
  if (!checkInIso || !checkOutIso) return 0;
  const diffMs = new Date(checkOutIso) - new Date(checkInIso);
  return Math.max(0, Number((diffMs / (1000 * 60 * 60)).toFixed(2)));
}
