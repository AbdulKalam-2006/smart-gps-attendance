import React, { useState } from 'react';
import { calculateHours } from '../../utils/storage';

export default function AttendanceManagement({ db }) {
  const [search, setSearch] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  const filtered = db.attendance.filter((r) => {
    const matchSearch =
      r.employeeName.toLowerCase().includes(search.toLowerCase()) ||
      r.employeeId.toLowerCase().includes(search.toLowerCase());
    const matchDate = !dateFilter || r.date === dateFilter;
    const matchStatus =
      statusFilter === 'ALL' ||
      (statusFilter === 'LATE' && r.isLate) ||
      (statusFilter === 'EARLY' && r.isEarlyDeparture) ||
      (statusFilter === 'MISSING_OUT' && r.checkIn && !r.checkOut);
    return matchSearch && matchDate && matchStatus;
  });

  return (
    <div className="card">
      <div className="card-title">Attendance Records</div>
      <div className="form-grid" style={{ marginBottom: 16 }}>
        <input
          type="text"
          className="form-control"
          placeholder="Search employee ID or name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <input
          type="date"
          className="form-control"
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value)}
        />
        <select
          className="form-control"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="ALL">All Statuses</option>
          <option value="LATE">Late Arrivals</option>
          <option value="EARLY">Early Departures</option>
          <option value="MISSING_OUT">Missing Check-Out</option>
        </select>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Emp ID</th>
              <th>Name</th>
              <th>Date</th>
              <th>Check-In</th>
              <th>Check-Out</th>
              <th>Duration</th>
              <th>Status</th>
              <th>GPS Verification</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan="8" style={{ textAlign: 'center', color: '#64748b' }}>
                  No matching attendance records found.
                </td>
              </tr>
            ) : (
              filtered.map((r) => (
                <tr key={r.id}>
                  <td>{r.employeeId}</td>
                  <td>{r.employeeName}</td>
                  <td>{r.date}</td>
                  <td>{r.checkIn ? new Date(r.checkIn).toLocaleTimeString() : '-'}</td>
                  <td>{r.checkOut ? new Date(r.checkOut).toLocaleTimeString() : 'Missing'}</td>
                  <td>{calculateHours(r.checkIn, r.checkOut)} hrs</td>
                  <td>
                    {r.isLate ? (
                      <span className="badge badge-warning">Late</span>
                    ) : (
                      <span className="badge badge-success">On Time</span>
                    )}
                    {r.isEarlyDeparture && (
                      <span className="badge badge-danger" style={{ marginLeft: 4 }}>Early Out</span>
                    )}
                  </td>
                  <td>
                    <span className="badge badge-info">
                      {r.checkInDistance}m (Acc: {r.checkInAccuracy}m)
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
