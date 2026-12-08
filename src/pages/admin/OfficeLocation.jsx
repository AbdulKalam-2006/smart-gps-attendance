import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { MapPin, Save } from 'lucide-react';
import { getCurrentPositionHighAccuracy } from '../../utils/gps';

export default function OfficeLocation({ db, updateDB }) {
  const [office, setOffice] = useState({ ...db.office });
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const markerRef = useRef(null);
  const circleRef = useRef(null);

  useEffect(() => {
    if (!mapRef.current || mapInstance.current) return;

    const map = L.map(mapRef.current).setView([office.latitude, office.longitude], 17);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map);

    const marker = L.marker([office.latitude, office.longitude]).addTo(map);
    const circle = L.circle([office.latitude, office.longitude], {
      color: '#2563eb',
      fillColor: '#3b82f6',
      fillOpacity: 0.2,
      radius: Number(office.radius),
    }).addTo(map);

    map.on('click', (e) => {
      setOffice((prev) => ({
        ...prev,
        latitude: Number(e.latlng.lat.toFixed(6)),
        longitude: Number(e.latlng.lng.toFixed(6)),
      }));
    });

    mapInstance.current = map;
    markerRef.current = marker;
    circleRef.current = circle;

    return () => {
      map.remove();
      mapInstance.current = null;
    };
  }, []);

  useEffect(() => {
    if (markerRef.current && circleRef.current && mapInstance.current) {
      const latlng = [Number(office.latitude), Number(office.longitude)];
      markerRef.current.setLatLng(latlng);
      circleRef.current.setLatLng(latlng);
      circleRef.current.setRadius(Number(office.radius) || 50);
      mapInstance.current.panTo(latlng);
    }
  }, [office.latitude, office.longitude, office.radius]);

  const detectCurrent = async () => {
    setErr('');
    setMsg('');
    try {
      const pos = await getCurrentPositionHighAccuracy();
      setOffice((prev) => ({
        ...prev,
        latitude: Number(pos.latitude.toFixed(6)),
        longitude: Number(pos.longitude.toFixed(6)),
      }));
      setMsg(`Detected current location (Accuracy: ${Math.round(pos.accuracy)}m).`);
    } catch (e) {
      setErr(e.message);
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    updateDB({ ...db, office: { ...office } });
    setMsg('Office location and geofence settings saved locally.');
  };

  return (
    <div className="card">
      <div className="card-title">Office Location & Geofence Management</div>
      {msg && <div className="alert alert-success">{msg}</div>}
      {err && <div className="alert alert-error">{err}</div>}

      <form onSubmit={handleSave}>
        <div className="form-grid">
          <div className="form-group">
            <label>Office Latitude</label>
            <input
              type="number"
              step="any"
              className="form-control"
              value={office.latitude}
              onChange={(e) => setOffice({ ...office, latitude: Number(e.target.value) })}
              required
            />
          </div>
          <div className="form-group">
            <label>Office Longitude</label>
            <input
              type="number"
              step="any"
              className="form-control"
              value={office.longitude}
              onChange={(e) => setOffice({ ...office, longitude: Number(e.target.value) })}
              required
            />
          </div>
          <div className="form-group">
            <label>Attendance Radius (metres)</label>
            <input
              type="number"
              className="form-control"
              value={office.radius}
              onChange={(e) => setOffice({ ...office, radius: Number(e.target.value) })}
              required
            />
          </div>
          <div className="form-group">
            <label>Required GPS Accuracy (max metres)</label>
            <input
              type="number"
              className="form-control"
              value={office.maxAccuracy}
              onChange={(e) => setOffice({ ...office, maxAccuracy: Number(e.target.value) })}
              required
            />
          </div>
        </div>

        <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
          <button type="button" className="btn btn-outline" onClick={detectCurrent}>
            <MapPin size={16} /> Detect Current GPS Location
          </button>
          <button type="submit" className="btn btn-primary">
            <Save size={16} /> Save Office Settings
          </button>
        </div>
      </form>

      <p style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: 8 }}>
        Click anywhere on the map to update office coordinates. Blue circle represents the {office.radius}m geofence.
      </p>
      <div ref={mapRef} style={{ height: 380, width: '100%', borderRadius: 8, border: '1px solid #e2e8f0' }} />
    </div>
  );
}
