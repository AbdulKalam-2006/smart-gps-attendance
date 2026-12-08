import React from 'react';
import { calculateHours } from '../../utils/storage';

export default function StaffProfile({ db, user }) {
  const myRecords = db.attendance.filter((a) => a.employeeId === user.id);

  return (
    <div>
      <div className="card">
        <div className="card-title">My Profile</div>
        <div className="form-grid" style={{ fontSize: '0.9rem' }}>
          <div><strong>Employee ID:</strong> {user.id}</div>
          <div><strong>Name:</strong> {user.name}</div>
          <div><strong>Department:</strong> {user.department}</div>
          <div><strong>Designation:</strong> {user.designation}</div>
          <div><strong>Mobile:</strong> {user.mobile}</div>
          <div><strong>Email:</strong> {user.email}</div>
          <div><strong>Joining Date:</strong> {user.joiningDate}</div>
        </div>
      </div>

      <div className="card">
        <div className="card-title">My Attendance History</div>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Check-In</th>
                <th>Check-Out</th>
                <th>Hours</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {myRecords.length === 0 ? (
                <tr><td colSpan="5" style={{ textAlign: 'center', color: '#64748b' }}>No attendance history yet.</td></tr>
              ) : (
                myRecords.map((r) => (
                  <tr key={r.id}>
                    <td>{r.date}</td>
                    <td>{r.checkIn ? new Date(r.checkIn).toLocaleTimeString() : '-'}</td>
                    <td>{r.checkOut ? new Date(r.checkOut).toLocaleTimeString() : '-'}</td>
                    <td>{calculateHours(r.checkIn, r.checkOut)} hrs</td>
                    <td>{r.isLate ? 'Late' : 'On Time'}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
