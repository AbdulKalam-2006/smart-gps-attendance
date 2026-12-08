import React from 'react';
import { getTodayDateStr, calculateHours } from '../../utils/storage';

export default function AdminDashboard({ db }) {
  const today = getTodayDateStr();
  const activeEmployees = db.employees.filter((e) => e.active);
  const todayRecords = db.attendance.filter((a) => a.date === today);

  const presentIds = new Set(todayRecords.map((r) => r.employeeId));
  const presentCount = presentIds.size;
  const absentCount = Math.max(0, activeEmployees.length - presentCount);
  const currentlyWorking = todayRecords.filter((r) => r.checkIn && !r.checkOut).length;
  const lateArrivals = todayRecords.filter((r) => r.isLate).length;
  const earlyDepartures = todayRecords.filter((r) => r.isEarlyDeparture).length;
  const checkInsToday = todayRecords.filter((r) => r.checkIn).length;
  const checkOutsToday = todayRecords.filter((r) => r.checkOut).length;
  const totalHoursToday = todayRecords
    .reduce((sum, r) => sum + calculateHours(r.checkIn, r.checkOut), 0)
    .toFixed(2);

  const stats = [
    { label: 'Total Active Employees', value: activeEmployees.length },
    { label: 'Present Today', value: presentCount },
    { label: 'Absent Today', value: absentCount },
    { label: 'Currently Working', value: currentlyWorking },
    { label: 'Late Arrivals', value: lateArrivals },
    { label: 'Early Departures', value: earlyDepartures },
    { label: "Today's Check-Ins", value: checkInsToday },
    { label: "Today's Check-Outs", value: checkOutsToday },
    { label: 'Total Working Hours (Today)', value: `${totalHoursToday} hrs` },
  ];

  return (
    <div>
      <div className="stats-grid">
        {stats.map((s) => (
          <div className="stat-card" key={s.label}>
            <div className="stat-label">{s.label}</div>
            <div className="stat-value">{s.value}</div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="card-title">Today&apos;s Live Attendance Activity ({today})</div>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Employee ID</th>
                <th>Name</th>
                <th>Check-In</th>
                <th>Check-Out</th>
                <th>Status</th>
                <th>GPS Verification</th>
              </tr>
            </thead>
            <tbody>
              {todayRecords.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', color: '#64748b' }}>
                    No attendance activity recorded today.
                  </td>
                </tr>
              ) : (
                todayRecords.map((r) => (
                  <tr key={r.id}>
                    <td>{r.employeeId}</td>
                    <td>{r.employeeName}</td>
                    <td>{r.checkIn ? new Date(r.checkIn).toLocaleTimeString() : '-'}</td>
                    <td>{r.checkOut ? new Date(r.checkOut).toLocaleTimeString() : 'Working'}</td>
                    <td>
                      <span className={`badge ${r.isLate ? 'badge-warning' : 'badge-success'}`}>
                        {r.isLate ? 'Late' : 'On Time'}
                      </span>
                    </td>
                    <td>
                      <span className="badge badge-info">
                        Verified ({r.checkInDistance}m)
                      </span>
                    </td>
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
