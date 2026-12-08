import React, { useState } from 'react';
import { Download } from 'lucide-react';
import { exportToCSV, exportToExcel, exportToPDF } from '../../utils/exports';
import { calculateHours, getTodayDateStr } from '../../utils/storage';

export default function Reports({ db }) {
  const [reportType, setReportType] = useState('daily');
  const today = getTodayDateStr();

  const buildRows = () => {
    if (reportType === 'absentee') {
      const presentIds = new Set(db.attendance.filter((a) => a.date === today).map((a) => a.employeeId));
      return db.employees
        .filter((e) => e.active && !presentIds.has(e.id))
        .map((e) => ({
          EmployeeID: e.id,
          Name: e.name,
          Department: e.department,
          Date: today,
          Status: 'Absent',
        }));
    }

    let records = db.attendance;
    if (reportType === 'daily') records = records.filter((r) => r.date === today);
    if (reportType === 'late') records = records.filter((r) => r.isLate);

    return records.map((r) => ({
      EmployeeID: r.employeeId,
      Name: r.employeeName,
      Date: r.date,
      CheckIn: r.checkIn ? new Date(r.checkIn).toLocaleTimeString() : '-',
      CheckOut: r.checkOut ? new Date(r.checkOut).toLocaleTimeString() : '-',
      WorkingHours: calculateHours(r.checkIn, r.checkOut),
      Status: r.isLate ? 'Late' : 'On Time',
      DistanceMeters: r.checkInDistance,
    }));
  };

  const rows = buildRows();

  return (
    <div className="card">
      <div className="card-title">Reports & Exports</div>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center', marginBottom: 16 }}>
        <select
          className="form-control"
          style={{ maxWidth: 260 }}
          value={reportType}
          onChange={(e) => setReportType(e.target.value)}
        >
          <option value="daily">Daily Attendance Report</option>
          <option value="monthly">Monthly / All Attendance Report</option>
          <option value="late">Late Arrival Report</option>
          <option value="absentee">Absentee Report (Today)</option>
          <option value="hours">Working Hours Report</option>
        </select>

        <button className="btn btn-outline" onClick={() => exportToCSV(rows, `star_attendance_${reportType}`)}>
          <Download size={15} /> Export CSV
        </button>
        <button className="btn btn-success" onClick={() => exportToExcel(rows, `star_attendance_${reportType}`)}>
          <Download size={15} /> Export Excel (.xlsx)
        </button>
        <button className="btn btn-primary" onClick={() => exportToPDF(rows, reportType.toUpperCase(), `star_attendance_${reportType}`)}>
          <Download size={15} /> Export PDF
        </button>
      </div>

      <p style={{ fontSize: '0.85rem', color: '#64748b' }}>
        Records ready for export: <strong>{rows.length}</strong>
      </p>
    </div>
  );
}
