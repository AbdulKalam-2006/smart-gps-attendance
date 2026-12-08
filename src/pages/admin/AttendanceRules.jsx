import React, { useState } from 'react';

export default function AttendanceRules({ db, updateDB }) {
  const [rules, setRules] = useState({ ...db.rules });
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    updateDB({ ...db, rules });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="card">
      <div className="card-title">Attendance Rules & Working Schedule</div>
      {saved && <div className="alert alert-success">Attendance rules updated!</div>}
      <form onSubmit={handleSave}>
        <div className="form-grid">
          <div className="form-group">
            <label>Office Starting Time</label>
            <input
              type="time"
              className="form-control"
              value={rules.startTime}
              onChange={(e) => setRules({ ...rules, startTime: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>Office Closing Time</label>
            <input
              type="time"
              className="form-control"
              value={rules.endTime}
              onChange={(e) => setRules({ ...rules, endTime: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>Late Arrival Threshold (minutes)</label>
            <input
              type="number"
              className="form-control"
              value={rules.lateThresholdMinutes}
              onChange={(e) => setRules({ ...rules, lateThresholdMinutes: Number(e.target.value) })}
            />
          </div>
          <div className="form-group">
            <label>Early Departure Threshold (minutes)</label>
            <input
              type="number"
              className="form-control"
              value={rules.earlyDepartureMinutes}
              onChange={(e) => setRules({ ...rules, earlyDepartureMinutes: Number(e.target.value) })}
            />
          </div>
          <div className="form-group">
            <label>Minimum Working Hours</label>
            <input
              type="number"
              className="form-control"
              value={rules.minWorkingHours}
              onChange={(e) => setRules({ ...rules, minWorkingHours: Number(e.target.value) })}
            />
          </div>
        </div>
        <button type="submit" className="btn btn-primary">Save Rules</button>
      </form>
    </div>
  );
}
