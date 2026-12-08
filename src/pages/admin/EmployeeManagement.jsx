import React, { useState } from 'react';
import { Plus, Edit, Trash2, KeyRound, Power } from 'lucide-react';

export default function EmployeeManagement({ db, updateDB }) {
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    id: '',
    name: '',
    mobile: '',
    email: '',
    department: 'Operations',
    designation: '',
    joiningDate: '',
    password: '',
    photo: '',
    active: true,
  });

  const generateId = () => {
    const num = db.employees.length + 1;
    return `EMP${String(num).padStart(3, '0')}`;
  };

  const openAdd = () => {
    setEditingId(null);
    setError('');
    setForm({
      id: generateId(),
      name: '',
      mobile: '',
      email: '',
      department: 'Operations',
      designation: '',
      joiningDate: new Date().toISOString().slice(0, 10),
      password: '',
      photo: '',
      active: true,
    });
    setShowForm(true);
  };

  const openEdit = (emp) => {
    setEditingId(emp.id);
    setError('');
    setForm({ ...emp });
    setShowForm(true);
  };

  const handlePhoto = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setForm((prev) => ({ ...prev, photo: reader.result }));
    reader.readAsDataURL(file);
  };

  const handleSave = (e) => {
    e.preventDefault();
    setError('');
    if (form.password.length < 4) {
      setError('Staff password must be at least 4 characters.');
      return;
    }
    if (!editingId && db.employees.some((emp) => emp.id.toLowerCase() === form.id.trim().toLowerCase())) {
      setError('Employee ID already exists.');
      return;
    }

    const updatedEmployees = editingId
      ? db.employees.map((emp) => (emp.id === editingId ? { ...form } : emp))
      : [...db.employees, { ...form, id: form.id.trim() }];

    updateDB({ ...db, employees: updatedEmployees });
    setShowForm(false);
  };

  const toggleActive = (id) => {
    updateDB({
      ...db,
      employees: db.employees.map((e) => (e.id === id ? { ...e, active: !e.active } : e)),
    });
  };

  const deleteEmployee = (id) => {
    if (!window.confirm(`Delete employee ${id}? This cannot be undone.`)) return;
    updateDB({
      ...db,
      employees: db.employees.filter((e) => e.id !== id),
    });
  };

  const resetPassword = (id) => {
    const newPass = window.prompt('Enter new password (min 4 characters):');
    if (newPass === null) return;
    if (newPass.length < 4) {
      alert('Password must be at least 4 characters.');
      return;
    }
    updateDB({
      ...db,
      employees: db.employees.map((e) => (e.id === id ? { ...e, password: newPass } : e)),
    });
  };

  const filtered = db.employees.filter(
    (e) =>
      e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.id.toLowerCase().includes(search.toLowerCase()) ||
      e.department.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <input
            type="text"
            className="form-control"
            style={{ maxWidth: 300 }}
            placeholder="Search by ID, name, or department..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="btn btn-primary" onClick={openAdd}>
            <Plus size={16} /> Add Employee
          </button>
        </div>
      </div>

      {showForm && (
        <div className="card">
          <div className="card-title">{editingId ? `Edit Employee (${editingId})` : 'Add New Employee'}</div>
          {error && <div className="alert alert-error">{error}</div>}
          <form onSubmit={handleSave}>
            <div className="form-grid">
              <div className="form-group">
                <label>Employee ID</label>
                <input
                  className="form-control"
                  value={form.id}
                  disabled={!!editingId}
                  onChange={(e) => setForm({ ...form, id: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Full Name</label>
                <input
                  className="form-control"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Mobile Number</label>
                <input
                  className="form-control"
                  value={form.mobile}
                  onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  className="form-control"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Department</label>
                <select
                  className="form-control"
                  value={form.department}
                  onChange={(e) => setForm({ ...form, department: e.target.value })}
                >
                  <option>Operations</option>
                  <option>Sales & Marketing</option>
                  <option>Engineering</option>
                  <option>Administration</option>
                  <option>Finance</option>
                </select>
              </div>
              <div className="form-group">
                <label>Designation</label>
                <input
                  className="form-control"
                  value={form.designation}
                  onChange={(e) => setForm({ ...form, designation: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Joining Date</label>
                <input
                  type="date"
                  className="form-control"
                  value={form.joiningDate}
                  onChange={(e) => setForm({ ...form, joiningDate: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Staff Password (min 4 chars)</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Profile Photograph</label>
                <input type="file" accept="image/*" className="form-control" onChange={handlePhoto} />
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10, marginTop: 10 }}>
              <button type="submit" className="btn btn-success">Save Employee</button>
              <button type="button" className="btn btn-outline" onClick={() => setShowForm(false)}>Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="card">
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Photo</th>
                <th>ID</th>
                <th>Name</th>
                <th>Department</th>
                <th>Designation</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((emp) => (
                <tr key={emp.id}>
                  <td>
                    {emp.photo ? (
                      <img src={emp.photo} alt={emp.name} className="avatar" />
                    ) : (
                      <div className="avatar" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>
                        {emp.name.charAt(0)}
                      </div>
                    )}
                  </td>
                  <td>{emp.id}</td>
                  <td>{emp.name}</td>
                  <td>{emp.department}</td>
                  <td>{emp.designation}</td>
                  <td>
                    <span className={`badge ${emp.active ? 'badge-success' : 'badge-danger'}`}>
                      {emp.active ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td style={{ display: 'flex', gap: 6 }}>
                    <button className="btn btn-outline" title="Edit" onClick={() => openEdit(emp)}><Edit size={14} /></button>
                    <button className="btn btn-outline" title="Reset Password" onClick={() => resetPassword(emp.id)}><KeyRound size={14} /></button>
                    <button className="btn btn-outline" title="Toggle Active" onClick={() => toggleActive(emp.id)}><Power size={14} /></button>
                    <button className="btn btn-danger" title="Delete" onClick={() => deleteEmployee(emp.id)}><Trash2 size={14} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
