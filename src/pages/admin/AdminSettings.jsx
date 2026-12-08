import React, { useState } from 'react';
import { resetDB } from '../../utils/storage';

export default function AdminSettings({ db, updateDB }) {
  const [adminPass, setAdminPass] = useState(db.admin.password);
  const [msg, setMsg] = useState('');

  const handlePasswordSave = (e) => {
    e.preventDefault();
    if (adminPass.length < 8) {
      alert('Admin password must be at least 8 characters.');
      return;
    }
    updateDB({ ...db, admin: { ...db.admin, password: adminPass } });
    setMsg('Admin password updated.');
  };

  const handleBackup = () => {
    const blob = new Blob([JSON.stringify(db, null, 2)], { type: 'application/json' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `star_attendance_backup_${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
  };

  const handleRestore = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        updateDB(parsed);
        setMsg('Backup restored successfully.');
      } catch {
        alert('Invalid JSON backup file.');
      }
    };
    reader.readAsText(file);
  };

  const handleReset = () => {
    if (!window.confirm('Reset all LocalStorage prototype data to defaults?')) return;
    const fresh = resetDB();
    updateDB(fresh);
    setMsg('Prototype data reset to defaults.');
  };

  return (
    <div>
      {msg && <div className="alert alert-success">{msg}</div>}
      <div className="card">
        <div className="card-title">Organization & Admin Security</div>
        <p style={{ fontSize: '0.875rem', marginBottom: 12 }}>
          <strong>Organization:</strong> {db.organization.companyName}
        </p>
        <form onSubmit={handlePasswordSave} style={{ maxWidth: 360 }}>
          <div className="form-group">
            <label>Admin Password (min 8 chars)</label>
            <input
              type="text"
              className="form-control"
              value={adminPass}
              onChange={(e) => setAdminPass(e.target.value)}
            />
          </div>
          <button type="submit" className="btn btn-primary">Update Admin Password</button>
        </form>
      </div>

      <div className="card">
        <div className="card-title">Local Data Backup, Restore & Reset</div>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
          <button className="btn btn-outline" onClick={handleBackup}>Download JSON Backup</button>
          <label className="btn btn-outline" style={{ cursor: 'pointer' }}>
            Restore JSON Backup
            <input type="file" accept=".json" hidden onChange={handleRestore} />
          </label>
          <button className="btn btn-danger" onClick={handleReset}>Dev Reset All Data</button>
        </div>
      </div>
    </div>
  );
}
