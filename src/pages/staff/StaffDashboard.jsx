import React, { useEffect, useState } from 'react';
import { MapPin, LogIn, LogOut, RefreshCw } from 'lucide-react';
import { getCurrentPositionHighAccuracy, evaluateGeofence } from '../../utils/gps';
import { getTodayDateStr, calculateHours } from '../../utils/storage';

export default function StaffDashboard({ db, updateDB, user }) {
  const [now, setNow] = useState(new Date());
  const [gpsState, setGpsState] = useState({ loading: false, loc: null, evalResult: null, error: '' });
  const [actionMsg, setActionMsg] = useState('');

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const today = getTodayDateStr();
  const todayRecord = db.attendance.find((a) => a.employeeId === user.id && a.date === today);

  const checkLocation = async () => {
    setGpsState({ loading: true, loc: null, evalResult: null, error: '' });
    try {
      const loc = await getCurrentPositionHighAccuracy();
      const evalResult = evaluateGeofence(loc, db.office);
      setGpsState({ loading: false, loc, evalResult, error: evalResult.error || '' });
      return { loc, evalResult };
    } catch (e) {
      setGpsState({ loading: false, loc: null, evalResult: null, error: e.message });
      return null;
    }
  };

  const handleCheckIn = async () => {
    setActionMsg('');
    if (todayRecord) {
      setActionMsg('Attendance already marked for today.');
      return;
    }
    const res = await checkLocation();
    if (!res || !res.evalResult.valid) return;

    const current = new Date();
    const [startH, startM] = db.rules.startTime.split(':').map(Number);
    const lateCutoff = new Date(current);
    lateCutoff.setHours(startH, startM + Number(db.rules.lateThresholdMinutes), 0, 0);

    const newRecord = {
      id: `${user.id}_${today}`,
      employeeId: user.id,
      employeeName: user.name,
      date: today,
      checkIn: current.toISOString(),
      checkOut: null,
      isLate: current > lateCutoff,
      isEarlyDeparture: false,
      checkInDistance: res.evalResult.distance,
      checkInAccuracy: res.evalResult.accuracy,
    };

    updateDB({ ...db, attendance: [newRecord, ...db.attendance] });
    setActionMsg('Check-In recorded successfully!');
  };

  const handleCheckOut = async () => {
    setActionMsg('');
    if (!todayRecord) {
      setActionMsg('Check-in required before check-out.');
      return;
    }
    if (todayRecord.checkOut) {
      setActionMsg('You have already checked out today.');
      return;
    }
    const res = await checkLocation();
    if (!res || !res.evalResult.valid) return;

    const current = new Date();
    const [endH, endM] = db.rules.endTime.split(':').map(Number);
    const earlyCutoff = new Date(current);
    earlyCutoff.setHours(endH, endM - Number(db.rules.earlyDepartureMinutes), 0, 0);

    const updated = db.attendance.map((r) =>
      r.id === todayRecord.id
        ? { ...r, checkOut: current.toISOString(), isEarlyDeparture: current < earlyCutoff }
        : r
    );
    updateDB({ ...db, attendance: updated });
    setActionMsg('Check-Out recorded successfully!');
  };

  return (
    <div>
      <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          {user.photo ? (
            <img src={user.photo} alt={user.name} className="avatar" style={{ width: 56, height: 56 }} />
          ) : (
            <div className="avatar" style={{ width: 56, height: 56, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '1.2rem' }}>
              {user.name.charAt(0)}
            </div>
          )}
          <div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>{user.name}</h3>
            <p style={{ fontSize: '0.85rem', color: '#64748b' }}>{user.id} &bull; {user.department} &bull; {user.designation}</p>
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '1.25rem', fontWeight: 700 }}>{now.toLocaleTimeString()}</div>
          <div style={{ fontSize: '0.85rem', color: '#64748b' }}>{today}</div>
        </div>
      </div>

      {actionMsg && <div className="alert alert-info">{actionMsg}</div>}
      {gpsState.error && <div className="alert alert-error">{gpsState.error}</div>}

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Today&apos;s Status</div>
          <div className="stat-value" style={{ fontSize: '1.2rem' }}>
            {!todayRecord ? 'Not Checked In' : todayRecord.checkOut ? 'Completed' : 'Working'}
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Check-In Time</div>
          <div className="stat-value" style={{ fontSize: '1.2rem' }}>
            {todayRecord?.checkIn ? new Date(todayRecord.checkIn).toLocaleTimeString() : '--:--'}
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Check-Out Time</div>
          <div className="stat-value" style={{ fontSize: '1.2rem' }}>
            {todayRecord?.checkOut ? new Date(todayRecord.checkOut).toLocaleTimeString() : '--:--'}
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Working Hours</div>
          <div className="stat-value" style={{ fontSize: '1.2rem' }}>
            {todayRecord ? `${calculateHours(todayRecord.checkIn, todayRecord.checkOut)} hrs` : '0 hrs'}
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-title">GPS Verification & Attendance Action</div>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 16 }}>
          <button className="btn btn-success" onClick={handleCheckIn} disabled={gpsState.loading || !!todayRecord}>
            <LogIn size={16} /> CHECK IN
          </button>
          <button className="btn btn-danger" onClick={handleCheckOut} disabled={gpsState.loading || !todayRecord || !!todayRecord?.checkOut}>
            <LogOut size={16} /> CHECK OUT
          </button>
          <button className="btn btn-outline" onClick={checkLocation} disabled={gpsState.loading}>
            <RefreshCw size={16} /> {gpsState.loading ? 'Detecting GPS...' : 'Test / Retry GPS'}
          </button>
        </div>

        {gpsState.loc && gpsState.evalResult && (
          <div style={{ fontSize: '0.85rem', color: '#334155', background: '#f8fafc', padding: 12, borderRadius: 6, border: '1px solid #e2e8f0' }}>
            <p><MapPin size={14} style={{ display: 'inline', marginRight: 4 }} />
              <strong>Current:</strong> {gpsState.loc.latitude.toFixed(6)}, {gpsState.loc.longitude.toFixed(6)} |
              <strong> Office:</strong> {db.office.latitude}, {db.office.longitude}
            </p>
            <p style={{ marginTop: 4 }}>
              <strong>Distance:</strong> {gpsState.evalResult.distance}m (Limit: {db.office.radius}m) |
              <strong> GPS Accuracy:</strong> {gpsState.evalResult.accuracy}m (Max: {db.office.maxAccuracy}m) |
              <strong> Result:</strong> {gpsState.evalResult.valid ? 'VERIFIED' : 'REJECTED'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
