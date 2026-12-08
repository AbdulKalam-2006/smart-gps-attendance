import React, { useState } from 'react';
import { ShieldCheck, UserCheck } from 'lucide-react';

export default function Login({ db, onLogin }) {
  const [role, setRole] = useState('staff');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (role === 'admin') {
      if (password.length < 8) {
        setError('Admin password must be at least 8 characters.');
        return;
      }
      if (username === db.admin.username && password === db.admin.password) {
        onLogin({ role: 'admin', user: db.admin });
      } else {
        setError('Invalid administrator credentials.');
      }
    } else {
      if (password.length < 4) {
        setError('Staff password must be at least 4 characters.');
        return;
      }
      const emp = db.employees.find(
        (item) =>
          (item.id.toLowerCase() === username.trim().toLowerCase() ||
            item.email.toLowerCase() === username.trim().toLowerCase()) &&
          item.password === password
      );
      if (!emp) {
        setError('Invalid Employee ID or password.');
        return;
      }
      if (!emp.active) {
        setError('Your account is deactivated. Contact the administrator.');
        return;
      }
      onLogin({ role: 'staff', user: emp });
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div style={{ textAlign: 'center', marginBottom: 20 }}>
          <h2 style={{ color: '#0b192c', fontSize: '1.35rem', fontWeight: 700 }}>
            STAR ATTENDANCE
          </h2>
          <p style={{ color: '#64748b', fontSize: '0.8rem', marginTop: 4 }}>
            STAR ASSOCIATED GROUP OF COMPANIES
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8, marginBottom: 18 }}>
          <button
            type="button"
            className={`btn ${role === 'staff' ? 'btn-primary' : 'btn-outline'}`}
            style={{ flex: 1 }}
            onClick={() => { setRole('staff'); setError(''); }}
          >
            <UserCheck size={16} /> Staff Login
          </button>
          <button
            type="button"
            className={`btn ${role === 'admin' ? 'btn-primary' : 'btn-outline'}`}
            style={{ flex: 1 }}
            onClick={() => { setRole('admin'); setError(''); }}
          >
            <ShieldCheck size={16} /> Admin Login
          </button>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>{role === 'admin' ? 'Admin Username' : 'Employee ID or Email'}</label>
            <input
              type="text"
              className="form-control"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder={role === 'admin' ? 'admin' : 'EMP001'}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={role === 'admin' ? 'Min 8 characters' : 'Min 4 characters'}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: 8 }}>
            Sign In as {role === 'admin' ? 'Administrator' : 'Staff'}
          </button>
        </form>

        <div className="alert alert-info" style={{ marginTop: 16, marginBottom: 0, fontSize: '0.75rem' }}>
          <strong>Phase 1 Prototype-Only Authentication:</strong> Credentials are stored locally in browser LocalStorage.
        </div>
      </div>
    </div>
  );
}
