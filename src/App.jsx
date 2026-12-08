import React, { useState } from 'react';
import {
  LayoutDashboard,
  Users,
  CalendarCheck,
  MapPin,
  Sliders,
  FileSpreadsheet,
  Settings,
  LogOut,
  User,
} from 'lucide-react';
import { loadDB, saveDB } from './utils/storage';
import Login from './components/Login';
import AdminDashboard from './pages/admin/AdminDashboard';
import EmployeeManagement from './pages/admin/EmployeeManagement';
import AttendanceManagement from './pages/admin/AttendanceManagement';
import OfficeLocation from './pages/admin/OfficeLocation';
import AttendanceRules from './pages/admin/AttendanceRules';
import Reports from './pages/admin/Reports';
import AdminSettings from './pages/admin/AdminSettings';
import StaffDashboard from './pages/staff/StaffDashboard';
import StaffProfile from './pages/staff/StaffProfile';

export default function App() {
  const [db, setDb] = useState(() => loadDB());
  const [session, setSession] = useState(null);
  const [tab, setTab] = useState('dashboard');

  const updateDB = (nextDb) => {
    saveDB(nextDb);
    setDb(nextDb);
  };

  if (!session) {
    return (
      <Login
        db={db}
        onLogin={(s) => {
          setSession(s);
          setTab('dashboard');
        }}
      />
    );
  }

  const adminNav = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'employees', label: 'Employees', icon: Users },
    { id: 'attendance', label: 'Attendance', icon: CalendarCheck },
    { id: 'location', label: 'Office Location', icon: MapPin },
    { id: 'rules', label: 'Attendance Rules', icon: Sliders },
    { id: 'reports', label: 'Reports & Exports', icon: FileSpreadsheet },
    { id: 'settings', label: 'Admin Settings', icon: Settings },
  ];

  const staffNav = [
    { id: 'dashboard', label: 'Attendance', icon: LayoutDashboard },
    { id: 'profile', label: 'My Profile', icon: User },
  ];

  const navItems = session.role === 'admin' ? adminNav : staffNav;

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="sidebar-brand">STAR ATTENDANCE</div>
          <div className="sidebar-org">Star Associated Group</div>
        </div>
        <nav className="sidebar-nav">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className={`nav-item ${tab === item.id ? 'active' : ''}`}
                onClick={() => setTab(item.id)}
              >
                <Icon size={18} />
                {item.label}
              </button>
            );
          })}
        </nav>
        <div className="sidebar-footer">
          <button className="nav-item" onClick={() => setSession(null)}>
            <LogOut size={18} /> Logout
          </button>
        </div>
      </aside>

      <div className="main-content">
        <header className="topbar">
          <div className="topbar-title">
            {navItems.find((n) => n.id === tab)?.label}
          </div>
          <div style={{ fontSize: '0.85rem', color: '#64748b' }}>
            {session.role === 'admin' ? 'Administrator' : `${session.user.name} (${session.user.id})`}
          </div>
        </header>

        <main className="workspace">
          {session.role === 'admin' ? (
            <>
              {tab === 'dashboard' && <AdminDashboard db={db} />}
              {tab === 'employees' && <EmployeeManagement db={db} updateDB={updateDB} />}
              {tab === 'attendance' && <AttendanceManagement db={db} />}
              {tab === 'location' && <OfficeLocation db={db} updateDB={updateDB} />}
              {tab === 'rules' && <AttendanceRules db={db} updateDB={updateDB} />}
              {tab === 'reports' && <Reports db={db} />}
              {tab === 'settings' && <AdminSettings db={db} updateDB={updateDB} />}
            </>
          ) : (
            <>
              {tab === 'dashboard' && <StaffDashboard db={db} updateDB={updateDB} user={session.user} />}
              {tab === 'profile' && <StaffProfile db={db} user={session.user} />}
            </>
          )}
        </main>
      </div>
    </div>
  );
}
